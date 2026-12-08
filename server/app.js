import express from 'express'
import mongoose from 'mongoose'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { AssessmentEntry } from './AssessmentEntry.js'
import { validateAssessment } from '../shared/assessment.js'

const distribution = fileURLToPath(new URL('../dist/', import.meta.url))

function requireEntryId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.entryId))
    return res.status(400).json({ error: 'The coursework identifier is invalid.' })
  next()
}

function parseEntry(req, res, next) {
  const result = validateAssessment(req.body)
  if (Object.keys(result.fields).length)
    return res.status(400).json({ error: 'Please check the coursework details.', fields: result.fields })
  res.locals.assessment = result.value
  next()
}

export function createApplication() {
  const application = express()
  application.disable('x-powered-by')
  application.use((req, res, next) => {
    res.set('X-Content-Type-Options', 'nosniff')
    res.set('Referrer-Policy', 'same-origin')
    next()
  })
  application.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    const origin = req.get('origin')
    if (
      origin &&
      ![
        'http://127.0.0.1:4000',
        'http://localhost:4000',
        'http://127.0.0.1:5173',
        'http://localhost:5173',
        'http://127.0.0.1:4173',
        'http://localhost:4173',
      ].includes(origin)
    )
      return res.status(403).json({ error: 'This origin cannot access the coursework API.' })
    next()
  })
  application.use(express.json({ limit: '16kb' }))
  application.get('/api/readiness', (req, res) => {
    const connected = mongoose.connection.readyState === 1
    res.status(connected ? 200 : 503).json({ status: connected ? 'ready' : 'unavailable' })
  })
  application.use('/api/assessments', (req, res, next) => {
    if (mongoose.connection.readyState !== 1)
      return res
        .status(503)
        .json({ error: 'The coursework database is unavailable. Try again shortly.' })
    if (['POST', 'PUT'].includes(req.method) && !req.is('application/json'))
      return res.status(415).json({ error: 'Send coursework details as application/json.' })
    next()
  })
  application.get('/api/assessments', async (req, res) => {
    const entries = await AssessmentEntry.find({}).sort({ deadlineDate: 1, createdAt: 1 }).lean()
    res.json(entries)
  })
  application.post('/api/assessments', parseEntry, async (req, res) => {
    const savedEntry = await AssessmentEntry.create(res.locals.assessment)
    res.status(201).json(savedEntry)
  })
  application.get('/api/assessments/:entryId', requireEntryId, async (req, res) => {
    const foundEntry = await AssessmentEntry.findById(req.params.entryId).lean()
    if (!foundEntry)
      return res.status(404).json({ error: 'This coursework entry no longer exists.' })
    res.json(foundEntry)
  })
  application.put('/api/assessments/:entryId', requireEntryId, parseEntry, async (req, res) => {
    const changedEntry = await AssessmentEntry.findByIdAndUpdate(
      req.params.entryId,
      { $set: res.locals.assessment },
      { returnDocument: 'after', runValidators: true },
    ).lean()
    if (!changedEntry)
      return res.status(404).json({ error: 'This coursework entry no longer exists.' })
    res.json(changedEntry)
  })
  application.delete('/api/assessments/:entryId', requireEntryId, async (req, res) => {
    const removedEntry = await AssessmentEntry.findByIdAndDelete(req.params.entryId)
    if (!removedEntry)
      return res.status(404).json({ error: 'This coursework entry has already been removed.' })
    res.status(204).end()
  })
  application.use('/api', (req, res) =>
    res.status(404).json({ error: 'This API endpoint does not exist.' }),
  )
  if (existsSync(distribution)) {
    application.use(express.static(distribution))
    application.get(
      ['/', '/overview', '/deadlines', '/new-deadline', '/deadlines/:entryId/revise', '/guide'],
      (req, res) => {
        res.sendFile(fileURLToPath(new URL('../dist/index.html', import.meta.url)))
      },
    )
  }
  application.use((req, res) => res.status(404).json({ error: 'Page not found.' }))
  application.use((error, req, res, next) => {
    if (res.headersSent) return next(error)
    if (error.type === 'entity.parse.failed')
      return res.status(400).json({ error: 'The request contains invalid JSON.' })
    if (error.type === 'entity.too.large')
      return res.status(413).json({ error: 'The coursework details are too large.' })
    if (error instanceof mongoose.Error.ValidationError)
      return res.status(400).json({ error: 'The coursework details could not be accepted.' })
    console.error('Coursework request failed:', error.name)
    res
      .status(503)
      .json({ error: 'The coursework could not be saved or loaded. Try again shortly.' })
  })
  return application
}
