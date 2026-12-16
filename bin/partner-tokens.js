import { config } from 'dotenv'
import { MongoClient, ObjectId } from 'mongodb'
import { generatePartnerToken, hashPartnerToken, PARTNER_TOKEN_COLLECTION } from '../lib/partner-tokens.js'

const usage = `node bin/partner-tokens.js issue <cliente> <scadenza YYYY-MM-DD> <aps> [altri aps...]
node bin/partner-tokens.js revoke <id-token>`

async function main ([command, ...args]) {
  if (command === '--help' && args.length === 0) {
    console.log(usage)
    return
  }

  const [customer, expiry, ...aps] = args
  const expiresAt = new Date(expiry + 'T00:00:00.000Z')
  const issuing = command === 'issue' && Boolean(customer?.trim()) &&
    /^\d{4}-\d{2}-\d{2}$/.test(expiry) && expiresAt > new Date() &&
    expiresAt.toISOString().slice(0, 10) === expiry &&
    aps.length > 0 && aps.every(id => /^[A-Za-z0-9_-]+$/.test(id))
  const revoking = command === 'revoke' && args.length === 1 && /^[a-f0-9]{24}$/i.test(args[0])
  if (!issuing && !revoking) {
    console.error(usage)
    process.exitCode = 1
    return
  }

  config({ quiet: true })
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI è obbligatoria')
  }
  const client = new MongoClient(process.env.MONGODB_URI)
  try {
    const tokens = client.db('parkbot-auth').collection(PARTNER_TOKEN_COLLECTION)
    if (issuing) {
      await tokens.createIndex({ tokenHash: 1 }, { unique: true })
      const token = generatePartnerToken()
      const { insertedId } = await tokens.insertOne({
        customer: customer.trim(),
        tokenHash: hashPartnerToken(token),
        aps: [...new Set(aps)],
        createdAt: new Date(),
        expiresAt,
        revokedAt: null
      })
      console.log(`ID ${insertedId}\nToken ${token}`)
      return
    }

    const { modifiedCount } = await tokens.updateOne(
      { _id: new ObjectId(args[0]), revokedAt: null },
      { $set: { revokedAt: new Date() } }
    )
    if (modifiedCount === 0) {
      console.error('Token inesistente o già revocato')
      process.exitCode = 1
      return
    }
    console.log('Token revocato')
  } finally {
    await client.close()
  }
}

try {
  await main(process.argv.slice(2))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
