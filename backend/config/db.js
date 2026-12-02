import mongoose from 'mongoose'
import dns from 'node:dns'

const connectDB = async () => {
  try {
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

    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEOUT') {
      console.error(`MongoDB DNS lookup failed (${error.code}). Check that the configured DNS resolver is reachable.`)
    } else {
      console.error(`MongoDB connection failed: ${error.message}`)
    }
    process.exit(1)
  }
}

export default connectDB
