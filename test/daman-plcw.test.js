import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import test from 'node:test'

const errors = []
globalThis.damanPlcwTestLogger = { info () {}, error: (...args) => errors.push(args) }
const hooks = registerHooks({
  resolve (specifier, context, nextResolve) {
    if (/\/aps\/ae\/daman-[ns]\/PlcW\.js$/.test(context.parentURL)) {
      if (specifier === 'pino') return { url: 'data:text/javascript,export default () => globalThis.damanPlcwTestLogger', shortCircuit: true }
    }
    return nextResolve(specifier, context)
  }
})
const { default: DamanNorth } = await import('../aps/ae/daman-n/PlcW.js')
const { default: DamanSouth } = await import('../aps/ae/daman-s/PlcW.js')
hooks.deregister()

const def = {
  PLC: { ip: '127.0.0.1', rack: 0, slot: 1, polling_time: 750 },
  DATA_READ: { area: 0x84, dbNumber: 6, start: 0, amount: 4, wordLen: 0x02 }
}

function setup (t, PLC = DamanNorth) {
  const timers = []
  t.mock.method(globalThis, 'setTimeout', (callback, delay) => {
    assert.equal(delay, def.PLC.polling_time)
    timers.push(callback)
    return timers.length
  })
  errors.length = 0
  const plc = new PLC()
  plc.connection.client = {
    async connectTo (...args) {
      assert.deepEqual(args, [def.PLC.ip, def.PLC.rack, def.PLC.slot])
    },
    async disconnect () {}
  }
  plc.client = plc.connection.client
  return { plc, timers }
}

for (const PLC of [DamanNorth, DamanSouth]) {
  const site = PLC === DamanNorth ? 'Daman North' : 'Daman South'
  test(`${site} waits for the current control read before scheduling another poll`, async t => {
    const { plc, timers } = setup(t, PLC)
    const read = Promise.withResolvers()
    let reads = 0
    plc.connection.client.readArea = (...args) => {
      assert.deepEqual(args, [0x84, 6, 0, 4, 0x02])
      reads++
      return read.promise
    }
    await plc.run(def, {})
    assert.equal(timers.length, 1)
    assert.equal(plc.connection.ready, false)

    const pending = timers.shift()()
    await new Promise(resolve => setImmediate(resolve))
    assert.equal(reads, 1)
    assert.equal(timers.length, 0)
    read.resolve(Buffer.alloc(4))
    await pending
    assert.equal(plc.connection.ready, true)
    assert.equal(timers.length, 1)
  })
}

test('a failed read disconnects and retries before issuing another read', async t => {
  const { plc, timers } = setup(t)
  let disconnects = 0
  let connects = 0
  let reads = 0
  plc.connection.client.disconnect = async () => { disconnects++ }
  const connectTo = plc.connection.client.connectTo
  plc.connection.client.connectTo = async (...args) => {
    connects++
    await connectTo(...args)
  }
  plc.connection.client.readArea = async () => {
    reads++
    throw Object.assign(new Error('PLC read failed'), { code: 12345 })
  }
  await plc.run(def, {})
  await timers.shift()()
  assert.equal(plc.online, false)
  assert.equal(disconnects, 1)
  assert.equal(reads, 1)
  assert.equal(errors[0][0].code, 12345)
  assert.equal(timers.length, 1)

  await timers.shift()()
  assert.equal(plc.online, true)
  assert.equal(connects, 2)
  assert.equal(reads, 1)
  assert.equal(timers.length, 1)
})

test('a reconnection exception leaves the polling loop running', async t => {
  const { plc, timers } = setup(t)
  const failure = new Error('Connection failed')
  const connectTo = plc.connection.client.connectTo
  plc.connection.client.connectTo = async () => { throw failure }
  plc.forever(def, {})
  await timers.shift()()
  assert.equal(plc.online, false)
  assert.equal(errors[0][0], failure)
  assert.equal(timers.length, 1)

  plc.connection.client.connectTo = connectTo
  await timers.shift()()
  assert.equal(plc.online, true)
  assert.equal(timers.length, 1)
})

test('initial connection and disconnect exceptions still allow a later retry', async t => {
  const { plc, timers } = setup(t)
  const connectFailure = new Error('Initial connection failed')
  const disconnectFailure = new Error('Disconnect failed')
  const connectTo = plc.connection.client.connectTo
  plc.connection.client.connectTo = async () => { throw connectFailure }
  plc.connection.client.disconnect = async () => { throw disconnectFailure }
  await plc.run(def, {})
  assert.equal(plc.online, false)
  assert.equal(errors[0][0].err, disconnectFailure)
  assert.equal(errors[1][0], connectFailure)
  assert.equal(timers.length, 1)

  plc.connection.client.connectTo = connectTo
  await timers.shift()()
  assert.equal(plc.online, true)
  assert.equal(timers.length, 1)
})
