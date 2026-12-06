import mongoose from 'mongoose'
import dns from 'node:dns'

const transientErrorCodes = new Set([
  'ECONNREFUSED',
  'ECONNRESET',
  'EAI_AGAIN',
  'ENOTFOUND',
  'ETIMEOUT',
  'ETIMEDOUT',
])

const isTransientConnectionError = (error) => {
  let currentError = error

  while (currentError) {
    if (transientErrorCodes.has(currentError.code)) {
      return true
    }
    currentError = currentError.cause
  }

  return error.name === 'MongoServerSelectionError'
}

const connectDB = async () => {
  if (process.env.DNS) {
    const servers = process.env.DNS.split(',').map((server) => server.trim()).filter(Boolean)
    if (!servers.length) {
      throw new Error('DNS must include at least one DNS server')
    }
    dns.setServers(servers)
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not set')
  }

  let attempt = 0

  try {
    while (true) {
      try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`MongoDB Connected: ${conn.connection.host}`)
        return
      } catch (error) {
        if (!isTransientConnectionError(error)) {
          throw error
        }

        attempt += 1
        const delay = Math.min(1000 * (2 ** Math.min(attempt - 1, 5)), 30000)
        const code = error.code || error.cause?.code || error.name
        console.error(
          `MongoDB connection attempt ${attempt} failed (${code}). Retrying in ${delay / 1000}s. ` +
          'Check that the configured DNS resolver is reachable and that Atlas is accessible.'
        )
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
    throw error
  }
}

export default connectDB
