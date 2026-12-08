import mongoose from 'mongoose'
import { createApplication } from './app.js'
import { apiPort, readDatabaseConfig } from './config.js'

let server

async function start_server() {
  const configuration = readDatabaseConfig()
  await mongoose.connect(configuration.uri, {
    dbName: configuration.database,
    serverSelectionTimeoutMS: 8000,
    socketTimeoutMS: 10000,
  })
  server = createApplication().listen(apiPort, '127.0.0.1', () =>
    console.log('Dueboard: http://127.0.0.1:' + apiPort),
  )
  server.on('error', async () => {
    console.error('Port 4000 is unavailable. Stop the other server and try again.')
    await mongoose.disconnect()
    process.exitCode = 1
  })
}

async function stop_server() {
  if (server) await new Promise((resolve) => server.close(resolve))
  await mongoose.disconnect()
}

start_server().catch(async () => {
  console.error(
    'Cannot connect to MongoDB Atlas. Check MONGODB_URI in .env, database access and the IP access list.',
  )
  await mongoose.disconnect()
  process.exitCode = 1
})

process.once('SIGINT', () =>
  stop_server().catch(() => {
    process.exitCode = 1
  }),
)
process.once('SIGTERM', () =>
  stop_server().catch(() => {
    process.exitCode = 1
  }),
)
