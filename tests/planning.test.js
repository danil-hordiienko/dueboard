import test from 'node:test'
import assert from 'node:assert/strict'
import { isCalendarDate, validateAssessment } from '../shared/assessment.js'
import { compareFocus, daysUntil, dayAfter, planningSignal, todayKey } from '../shared/planning.js'
import { readDatabaseConfig, apiPort } from '../server/config.js'

const valid = {
  taskName: 'Prepare lab report',
  moduleName: 'Networks',
  deadlineDate: '2026-12-11',
  plannedHours: 6,
  stage: 'working',
  details: '',
}

test('calendar validation rejects rollover dates and accepts leap days', () => {
  assert.equal(isCalendarDate('2026-02-29'), false)
  assert.equal(isCalendarDate('2026-02-31'), false)
  assert.equal(isCalendarDate('2028-02-29'), true)
  assert.equal(isCalendarDate('2026-12-11T16:00:00Z'), false)
  assert.equal(isCalendarDate('1999-12-31'), false)
  assert.equal(isCalendarDate('2101-01-01'), false)
})

test('calendar arithmetic remains stable across daylight saving changes', () => {
  assert.equal(daysUntil('2026-03-30', '2026-03-28'), 2)
  assert.equal(dayAfter('2026-10-24', 2), '2026-10-26')
  assert.equal(todayKey(new Date('2026-07-01T23:30:00Z')), '2026-07-02')
  assert.equal(todayKey(new Date('2026-12-01T23:30:00Z')), '2026-12-01')
})

test('validation strips unknown fields and rejects invalid types and hours', () => {
  const checked = validateAssessment({
    ...valid,
    taskName: '  Prepare lab report  ',
    ignored: true,
    $set: { stage: 'finished' },
  })
  assert.deepEqual(checked.fields, {})
  assert.deepEqual(checked.value, valid)
  for (const plannedHours of [0, -1, 0.1, 1.25, 501, NaN, Infinity, '6', null])
    assert.ok(validateAssessment({ ...valid, plannedHours }).fields.plannedHours)
  for (const input of [null, [], 'invalid', { ...valid, taskName: { $ne: null } }])
    assert.ok(Object.keys(validateAssessment(input).fields).length)
  assert.ok(validateAssessment({ ...valid, stage: '__proto__' }).fields.stage)
})

test('priority accounts for remaining hours, includes today and excludes completed work', () => {
  const reference = '2026-12-04'
  const heavy = { ...valid, deadlineDate: '2026-12-06', plannedHours: 9 }
  assert.equal(planningSignal(heavy, reference).dailyHours, 3)
  assert.equal(planningSignal(heavy, reference).label, 'High workload')
  assert.equal(planningSignal({ ...heavy, plannedHours: 6 }, reference).label, 'Due soon')
  const overdue = { ...heavy, deadlineDate: '2026-12-03' }
  const today = { ...heavy, deadlineDate: reference }
  const finished = { ...overdue, stage: 'finished' }
  assert.deepEqual(
    [finished, heavy, today, overdue].sort((a, b) => compareFocus(a, b, reference)),
    [overdue, today, heavy, finished],
  )
  assert.equal(planningSignal(finished, reference).dailyHours, 0)
})

test('normal startup requires explicit Atlas configuration and the fixed API port', () => {
  assert.equal(apiPort, 4000)
  assert.throws(() => readDatabaseConfig({}), /Set MONGODB_URI/)
  assert.throws(
    () => readDatabaseConfig({ MONGODB_URI: 'mongodb://127.0.0.1:27017' }),
    /mongodb\+srv/,
  )
  assert.throws(
    () =>
      readDatabaseConfig({ MONGODB_URI: 'mongodb+srv://<user>:<password>@example.mongodb.net/' }),
    /placeholder/,
  )
  assert.throws(
    () =>
      readDatabaseConfig({
        MONGODB_URI: 'mongodb+srv://example.mongodb.net/',
        MONGODB_DATABASE: 'bad/name',
      }),
    /MONGODB_DATABASE/,
  )
})
