import { after, before, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import axios from 'axios'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { createApplication } from '../server/app.js'
import { AssessmentEntry } from '../server/AssessmentEntry.js'

let temporaryDatabase
let listener
let client
const specimen = {
  taskName: 'Sample coursework',
  moduleName: 'Sample module',
  deadlineDate: '2026-12-11',
  plannedHours: 6,
  stage: 'not-started',
  details: '',
}

async function openApi() {
  listener = createApplication().listen(0, '127.0.0.1')
  await once(listener, 'listening')
  client = axios.create({
    baseURL: `http://127.0.0.1:${listener.address().port}/api`,
    timeout: 10000,
    validateStatus: () => true,
  })
}

async function closeApi() {
  if (listener?.listening) await new Promise((resolve) => listener.close(resolve))
}

before(async () => {
  temporaryDatabase = await MongoMemoryServer.create({ binary: { version: '8.0.16' } })
  await mongoose.connect(temporaryDatabase.getUri(), {
    dbName: 'dueboard_isolated_tests',
    serverSelectionTimeoutMS: 3000,
  })
  await AssessmentEntry.init()
  await openApi()
})

beforeEach(async () => {
  await AssessmentEntry.deleteMany({})
})

after(async () => {
  await closeApi()
  await mongoose.disconnect()
  await temporaryDatabase?.stop()
})

test('create, list, fetch, revise and delete operate on actual MongoDB documents', async () => {
  assert.deepEqual((await client.get('/assessments')).data, [])
  const created = await client.post('/assessments', specimen)
  assert.equal(created.status, 201)
  assert.match(created.data._id, /^[a-f0-9]{24}$/)
  const entryId = created.data._id
  assert.equal((await AssessmentEntry.findById(entryId)).taskName, specimen.taskName)
  assert.equal((await client.get(`/assessments/${entryId}`)).data.moduleName, specimen.moduleName)
  assert.equal((await client.get('/assessments')).data.length, 1)
  const revised = await client.put(`/assessments/${entryId}`, {
    ...specimen,
    stage: 'finished',
    plannedHours: 0.5,
  })
  assert.equal(revised.status, 200)
  assert.equal(revised.data.stage, 'finished')
  assert.equal((await AssessmentEntry.findById(entryId)).plannedHours, 0.5)
  assert.equal((await client.delete(`/assessments/${entryId}`)).status, 204)
  assert.equal(await AssessmentEntry.findById(entryId), null)
  assert.equal((await client.get(`/assessments/${entryId}`)).status, 404)
  assert.equal((await client.delete(`/assessments/${entryId}`)).status, 404)
})

test('stored coursework survives API and database connection restart', async () => {
  const created = await client.post('/assessments', specimen)
  await closeApi()
  await mongoose.disconnect()
  await mongoose.connect(temporaryDatabase.getUri(), { dbName: 'dueboard_isolated_tests' })
  await openApi()
  const list = await client.get('/assessments')
  assert.equal(list.status, 200)
  assert.equal(list.data[0]._id, created.data._id)
})

test('invalid fields, dates, object identifiers and payloads are rejected', async () => {
  for (const invalid of [
    { ...specimen, deadlineDate: '2026-02-31' },
    { ...specimen, taskName: '   ' },
    { ...specimen, plannedHours: '6' },
    { ...specimen, details: 'x'.repeat(1001) },
    { ...specimen, moduleName: { $ne: null } },
  ]) {
    const response = await client.post('/assessments', invalid)
    assert.equal(response.status, 400)
    assert.ok(response.data.fields)
  }
  assert.equal(await AssessmentEntry.countDocuments(), 0)
  for (const method of ['get', 'delete'])
    assert.equal((await client[method]('/assessments/bad-id')).status, 400)
  assert.equal((await client.put('/assessments/bad-id', specimen)).status, 400)
  assert.equal((await client.get('/assessments/000000000000000000000001')).status, 404)
  assert.equal((await client.put('/assessments/000000000000000000000001', specimen)).status, 404)
  const malformed = await client.post('/assessments', '{', {
    headers: { 'Content-Type': 'application/json' },
    transformRequest: [(value) => value],
  })
  assert.equal(malformed.status, 400)
  const oversized = await client.post('/assessments', { ...specimen, details: 'x'.repeat(20000) })
  assert.equal(oversized.status, 413)
  const wrongType = await client.post('/assessments', 'hello', {
    headers: { 'Content-Type': 'text/plain' },
  })
  assert.equal(wrongType.status, 415)
})

test('unknown properties cannot change database identifiers or progress', async () => {
  const result = await client.post('/assessments', {
    ...specimen,
    _id: '000000000000000000000001',
    $set: { stage: 'finished' },
    isAdmin: true,
  })
  assert.equal(result.status, 201)
  assert.notEqual(result.data._id, '000000000000000000000001')
  assert.equal(result.data.stage, 'not-started')
  assert.equal(Object.hasOwn(result.data, 'isAdmin'), false)
})

test('simultaneous deletes return success once and not-found once', async () => {
  const { data } = await client.post('/assessments', specimen)
  const replies = await Promise.all([
    client.delete(`/assessments/${data._id}`),
    client.delete(`/assessments/${data._id}`),
  ])
  assert.deepEqual(replies.map((reply) => reply.status).sort(), [204, 404])
})

test('origin restriction and API errors stay explicit and never return the client HTML', async () => {
  assert.equal(
    (
      await client.post('/assessments', specimen, {
        headers: { Origin: 'https://unrelated.example' },
      })
    ).status,
    403,
  )
  const missing = await client.get('/not-a-route')
  assert.equal(missing.status, 404)
  assert.equal(typeof missing.data.error, 'string')
  assert.equal((await client.get('/readiness')).data.status, 'ready')
})

test('database disconnect produces a recoverable 503 response', async () => {
  await mongoose.disconnect()
  try {
    assert.equal((await client.get('/readiness')).status, 503)
    const unavailable = await client.get('/assessments')
    assert.equal(unavailable.status, 503)
    assert.equal(typeof unavailable.data.error, 'string')
  } finally {
    await mongoose.connect(temporaryDatabase.getUri(), { dbName: 'dueboard_isolated_tests' })
  }
})
