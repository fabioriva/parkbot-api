import pino from 'pino'
import snap7 from 'snap7-node-addon-api'
import PlcConnection from '../../../lib/PlcConnection.js'
import { updateBits } from '../../../models/Bit.js'

const logger = pino()

class PLC {
  constructor () {
    this.connection = new PlcConnection(new snap7.S7Client(), {
      onDisconnectError: error => logger.error({ err: error }, 'PLC disconnect failed')
    })
  }

  async main (def, obj) {
    const { area, dbNumber, start, amount, wordLen } = def.DATA_READ_SH
    const buffer = await this.connection.run(client => client.readArea(area, dbNumber, start, amount, wordLen))
    await Promise.all([
      updateBits(def.DB_DATA_INIT_AB_SH, buffer, obj.abSH),
      updateBits(def.DB_DATA_INIT_EB_SH, buffer, obj.ebSH)
    ])
  }

  async run (def, obj) {
    try {
      const { ip, rack, slot } = def.PLC_SH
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
          await this.main(def, obj)
        } else {
          const { ip, rack, slot } = def.PLC_SH
          if (await this.connection.connectTo(ip, rack, slot)) logger.info('Connected to PLC %s', ip)
        }
      } catch (error) {
        await this.connection.disconnect()
        logger.error(error)
      } finally {
        this.forever(def, obj)
      }
    }, def.PLC_SH.polling_time)
  }
}

export default PLC
