import { EventEmitter } from 'events'
import snap7 from 'snap7-node-addon-api'
import pino from 'pino'
import PlcConnection from '../../../lib/PlcConnection.js'

const logger = pino()

class PLC extends EventEmitter {
  constructor (plc) {
    super()
    this.connection = new PlcConnection(new snap7.S7Client(), {
      onDisconnectError: error => logger.error({ err: error }, 'PLC disconnect failed')
    })
    this.params = plc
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
          const { area, dbNumber, start, amount, wordLen } = def.DATA_READ
          const buffer = await this.connection.run(client => client.readArea(area, dbNumber, start, amount, wordLen))
          await this.update(buffer, obj)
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

  async update (buffer, data) {
    let offset = 0
    for (let i = 0; i < data.length; i++) {
      data[i] = buffer.readInt16BE(offset)
      offset += 2
    }
  }
}

export default PLC
