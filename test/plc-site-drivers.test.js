import assert from 'node:assert/strict'
import test from 'node:test'
import ExitScreen from '../aps/ae/exit-screen/Plc.js'
import Shuttle from '../aps/ch/hdante/shuttle.js'
import Bugrashov from '../aps/il/bugrashov/api/lib/Plc.js'
import BugrashovRouter from '../aps/il/bugrashov/api/lib/Router.js'
import { MESG, SEVERITY } from '../aps/il/bugrashov/api/lib/json.js'

const params = { ip: '127.0.0.1', rack: 0, slot: 1, polling_time: 750 }
const read = { area: 0x84, dbNumber: 5, start: 0, amount: 8, wordLen: 0x02 }
const variants = [
  { name: 'Daman exit screen', create: () => new ExitScreen(params), def: { DATA_READ: read }, obj: [0] },
  {
    name: 'Hotel Dante shuttle',
    create: () => new Shuttle(),
    def: { PLC_SH: params, DATA_READ_SH: read },
    obj: { abSH: [], ebSH: [] }
  },
  {
    name: 'Bugrashov',
    create: () => new Bugrashov(params),
    def: { DATA_READ: read, DB_DATA_INIT_NEXT: 0, DB_DATA_INIT_SCREEN: 0 },
    obj: { bays: [], mb: [], devices: [], queue: [], next: {}, map: {} }
  }
]

for (const { name, create, def, obj } of variants) {
  test(`${name} resumes polling after connection and read failures`, async t => {
    const callbacks = []
    t.mock.method(globalThis, 'setTimeout', (callback, delay) => {
      assert.equal(delay, params.polling_time)
      callbacks.push(callback)
    })
    const plc = create()
    const writes = []
    let connections = 0
    let reads = 0
    plc.connection.client = {
      async connectTo (...args) {
        assert.deepEqual(args, [params.ip, params.rack, params.slot])
        if (++connections === 1) throw new Error('simulated connect failure')
      },
      async disconnect () { writes.push('disconnect') },
      async readArea (...args) {
        assert.deepEqual(args, [read.area, read.dbNumber, read.start, read.amount, read.wordLen])
        if (++reads === 1) throw new Error('simulated read failure')
        return Buffer.alloc(read.amount)
      }
    }

    await plc.run(def, obj)
    assert.equal(plc.connection.connected, false)
    await callbacks.shift()()
    assert.equal(plc.connection.connected, true)
    await callbacks.shift()()
    assert.equal(plc.connection.connected, false)
    assert.deepEqual(writes, ['disconnect'])
    await callbacks.shift()()
    await callbacks.shift()()
    assert.equal(connections, 3)
    assert.equal(reads, 2)
    assert.equal(plc.connection.connected, true)
    assert.equal(callbacks.length, 1)
  })
}

test('Bugrashov sends one binary byte for a bit command and reports a lost PLC session', async () => {
  const plc = new Bugrashov(params)
  const writes = []
  plc.connection.client = {
    async connectTo () {},
    async disconnect () {},
    async writeArea (...args) { writes.push(args) }
  }
  const routes = new Map()
  const app = { get: (path, handler) => routes.set(path, handler) }
  const command = { area: 0x84, dbNumber: 5, start: 16, amount: 1, wordLen: 0x01 }
  new BugrashovRouter(app, plc).run({ E1_CLS: command }, { overview: { bays: [{ status: 4 }] } })
  const confirm = routes.get('/api/entry/close')
  const req = { getHeader: () => '', getMethod: () => 'get', getUrl: () => '/api/entry/close', getQuery: () => 'bay=1' }
  let response
  const res = {
    onAborted () {},
    cork: callback => callback(),
    writeStatus () { return this },
    writeHeader () { return this },
    end (body) { response = JSON.parse(body) }
  }

  await plc.connection.connectTo(params.ip, params.rack, params.slot)
  await confirm(res, req)
  assert.deepEqual(response, { severity: SEVERITY.SUCCESS, message: MESG.GATE_OK })
  assert.deepEqual(writes, [[command.area, command.dbNumber, command.start, command.wordLen, Buffer.of(1)]])
  await plc.connection.disconnect()
  await confirm(res, req)
  assert.deepEqual(response, { severity: SEVERITY.ERROR, message: MESG.WRITE_ERROR })
  assert.equal(writes.length, 1)
})
