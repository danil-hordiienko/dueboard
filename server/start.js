import mongoose from 'mongoose'
import { createApplication } from './app.js'
import { apiPort, readDatabaseConfig } from './config.js'

let listener
let closing = false

async function shutdown() {
  if (closing) return
  closing = true
  const deadline = setTimeout(() => process.exit(1), 10000)
  deadline.unref()
  if (listener) await new Promise((resolve) => listener.close(resolve))
  await mongoose.disconnect()
  clearTimeout(deadline)
}

try {
  const configuration = readDatabaseConfig()
  await mongoose.connect(configuration.uri, {
    dbName: configuration.database,
    serverSelectionTimeoutMS: 8000,
    socketTimeoutMS: 10000,
    maxPoolSize: 5,
  })
  listener = createApplication().listen(apiPort, '127.0.0.1', () =>
    console.log(`Dueboard: http://127.0.0.1:${apiPort}`),
  )
  listener.on('error', async () => {
    console.error(`Port ${apiPort} is unavailable. Stop the other server and try again.`)
    await shutdown()
    process.exitCode = 1
  })
} catch (error) {
  console.error(
    error.message.startsWith('Set MONGODB_') ||
      error.message.startsWith('MONGODB_') ||
      error.message.startsWith('Replace the placeholder')
      ? error.message
      : 'Cannot connect to MongoDB Atlas. Check .env, database access and the Atlas network access list.',
  )
  await mongoose.disconnect()
  process.exitCode = 1
}

process.once('SIGINT', () => {
  shutdown().catch(() => {
    process.exitCode = 1
  })
})
process.once('SIGTERM', () => {
  shutdown().catch(() => {
    process.exitCode = 1
  })
})
