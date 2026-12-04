export const stageNames = {
  'not-started': 'Not started',
  working: 'In progress',
  finished: 'Completed',
}

export function isCalendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T12:00:00Z`)
  return (
    Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value &&
    value >= '2000-01-01' &&
    value <= '2100-12-31'
  )
}

export function validateAssessment(input) {
  const fields = {}
  if (!input || typeof input !== 'object' || Array.isArray(input))
    return { fields: { taskName: 'Enter the coursework details.' } }
  const taskName = typeof input.taskName === 'string' ? input.taskName.trim() : ''
  const moduleName = typeof input.moduleName === 'string' ? input.moduleName.trim() : ''
  const details = typeof input.details === 'string' ? input.details.trim() : ''
  const { deadlineDate, plannedHours, stage } = input
  if (!taskName || taskName.length > 120)
    fields.taskName = 'Enter a coursework name of 1–120 characters.'
  if (!moduleName || moduleName.length > 80)
    fields.moduleName = 'Enter a module name of 1–80 characters.'
  if (!isCalendarDate(deadlineDate))
    fields.deadlineDate = 'Choose a valid date between 2000 and 2100.'
  if (
    typeof plannedHours !== 'number' ||
    !Number.isFinite(plannedHours) ||
    plannedHours < 0.5 ||
    plannedHours > 500 ||
    !Number.isInteger(plannedHours * 2)
  )
    fields.plannedHours = 'Enter 0.5–500 hours, in half-hour steps.'
  if (!Object.hasOwn(stageNames, stage)) fields.stage = 'Choose a valid progress status.'
  if ((input.details !== undefined && typeof input.details !== 'string') || details.length > 1000)
    fields.details = 'Keep notes to 1,000 characters or fewer.'
  return { fields, value: { taskName, moduleName, deadlineDate, plannedHours, stage, details } }
}
