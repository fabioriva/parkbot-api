import { EventEmitter } from 'events'
import net from 'net'
import pino from 'pino'
import snap7 from 'snap7-node-addon-api'
import PlcConnection from '../../../../../lib/PlcConnection.js'
import { WriteArea } from '../../../../../lib/utils7.js'
import { getPlcDateTime } from './utils7.js'
import { updateBays } from '../models/Bay.js'
import { updateBits } from '../models/Bit.js'
import { updateDevices } from '../models/Device.js'
import { updateQueue } from '../models/Queue.js'
import { updateStalls } from '../models/Stall.js'

const logger = pino()

const LOG_LEN = 32

class Log {
  constructor (buffer) {
    this.stx = buffer.readInt16BE(0)
    this.system = buffer.readInt16BE(2)
    this.device = buffer.readInt16BE(4)
    this.mode = buffer.readInt16BE(6)
    this.operation = buffer.readInt16BE(8)
    this.stall = buffer.readInt16BE(10)
    this.card = buffer.readInt16BE(12)
    this.size = buffer.readInt16BE(14)
    this.alarm = buffer.readInt16BE(16)
    this.event = buffer.readInt16BE(18)
    this.date = getPlcDateTime(buffer.readInt16BE(20), buffer.readInt32BE(22))
    this.elapsed = buffer.readInt32BE(26)
    this.etx = buffer.readInt16BE(30)
  }
}

class PLC extends EventEmitter {
  constructor (plc) {
    super()
    this.connection = new PlcConnection(new snap7.S7Client(), {
      onDisconnectError: error => logger.error({ err: error }, 'PLC disconnect failed')
    })
    this.params = plc
  }

  async writeArea (area, dbNumber, start, amount, wordLen, buffer) {
    try {
      return await this.connection.run(client => WriteArea(client, area, dbNumber, start, amount, wordLen, buffer))
    } catch (error) {
      logger.error(error)
      return false
    }
  }

  async data (def, obj) {
    const { area, dbNumber, start, amount, wordLen } = def.DATA_READ
    const buffer = await this.connection.run(client => client.readArea(area, dbNumber, start, amount, wordLen))
    await Promise.all([
      updateBays(def.DB_DATA_INIT_BAY, buffer, def.BAY_OFFSET, obj.bays),
      updateBits(def.DB_DATA_INIT_MB, buffer, obj.mb),
      updateDevices(
        def.DB_DATA_INIT_DEVICE,
        buffer,
        def.DEVICE_OFFSET,
        obj.devices
      ),
      updateQueue(
        def.DB_DATA_INIT_QUEUE,
        buffer,
        def.QUEUE_OFFSET,
        obj.queue
      )
    ])
    obj.next.bay = buffer.readInt16BE(def.DB_DATA_INIT_NEXT)
    obj.next.message = buffer.readInt16BE(def.DB_DATA_INIT_NEXT + 2)
    //
    obj.map.occupancy = {
      total: 224,
      available: buffer.readInt16BE(def.DB_DATA_INIT_SCREEN + 0),
      high: buffer.readInt16BE(def.DB_DATA_INIT_SCREEN + 2),
      medium: buffer.readInt16BE(def.DB_DATA_INIT_SCREEN + 4),
      low: buffer.readInt16BE(def.DB_DATA_INIT_SCREEN + 6)
    }
  }

  async map (def, obj) {
    if (def.MAP_READ !== undefined) {
      const { area, dbNumber, start, amount, wordLen } = def.MAP_READ
      const buffer = await this.connection.run(client => client.readArea(area, dbNumber, start, amount, wordLen))
      await updateStalls(0, buffer, def.STALL_LEN, obj.stalls)
    }
  }

  async run (def, obj) {
    try {
      const { ip, rack, slot } = this.params
      await this.connection.connectTo(ip, rack, slot)
    } catch (error) {
      logger.error(error)
    } finally {
      this.forever(def, obj)
    }
  }

  forever (def, obj) {
    setTimeout(async () => {
      try {
        if (this.connection.connected) {
          await this.data(def, obj)
          await this.map(def, obj)
        } else {
          const { ip, rack, slot } = this.params
          if (await this.connection.connectTo(ip, rack, slot)) logger.info('Connected to PLC %s', ip)
        }
      } catch (error) {
        await this.connection.disconnect()
        logger.error(error)
      } finally {
        this.forever(def, obj)
      }
    }, this.params.polling_time)
  }

  log (def, obj) {
    const plc = this
    const server = net.createServer()
    server.listen(def.PORT, def.HOST, () =>
      logger.info('TCP log server is running on port ' + def.PORT + '.')
    )
    server.on('connection', function (sock) {
      const client = sock.remoteAddress + ':' + sock.remotePort
      logger.info('socket connected ' + client)
      sock.on('data', function (data) {
        logger.info('socket data ' + sock.remoteAddress + ': ' + data)
        const buffer = Buffer.alloc(LOG_LEN, data)
        const log = new Log(buffer)
        if (log.etx === 0x03 && log.stx === 0x264) {
          switch (log.operation) {
            case 1: // alarm in
            case 2: // alarm out
              plc.alarms(def, obj)
              break
            case 4: // PIN
              plc.cards(def, obj)
              break
            case 5: // in
            case 6: // out
            case 7: // shuffle in
            case 8: // shuffle out
            case 9: // reserve stall
              plc.stall(def, obj, log.stall) // plc.map(def, obj)
              break
          }
        }
        plc.emit('log', log)
      })
      sock.on('close', function () {
        logger.info('socket close ' + client)
      })
      sock.on('end', function () {
        logger.info('socket end ', client)
      })
      sock.on('error', function (e) {
        logger.error('socket error ', client, e)
      })
    })
  }

  publish (channel, data) {
    this.emit('pub', { channel, data: Buffer.from(JSON.stringify(data)) })
  }
}

export default PLC
