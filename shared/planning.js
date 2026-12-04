const dublinCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Dublin',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
const calendarDay = 86_400_000

export function todayKey(clock = new Date()) {
  const pieces = Object.fromEntries(
    dublinCalendar.formatToParts(clock).map((piece) => [piece.type, piece.value]),
  )
  return `${pieces.year}-${pieces.month}-${pieces.day}`
}

export function daysUntil(deadlineDate, reference = todayKey()) {
  return Math.round(
    (Date.parse(`${deadlineDate}T00:00:00Z`) - Date.parse(`${reference}T00:00:00Z`)) / calendarDay,
  )
}

export function dayAfter(reference, offset) {
  return new Date(Date.parse(`${reference}T00:00:00Z`) + offset * calendarDay)
    .toISOString()
    .slice(0, 10)
}

export function formatDate(value, options = {}) {
  return new Intl.DateTimeFormat('en-IE', {
    day: 'numeric',
    month: 'short',
    ...options,
    timeZone: 'UTC',
  }).format(new Date(`${value}T12:00:00Z`))
}

export function planningSignal(entry, reference = todayKey()) {
  const remainingDays = daysUntil(entry.deadlineDate, reference)
  const dailyHours = entry.plannedHours / Math.max(remainingDays + 1, 1)
  if (entry.stage === 'finished')
    return { label: 'Completed', tone: 'quiet', dailyHours: 0, order: 0 }
  if (remainingDays < 0) return { label: 'Overdue', tone: 'urgent', dailyHours, order: 4 }
  if (remainingDays === 0) return { label: 'Due today', tone: 'urgent', dailyHours, order: 3 }
  if (dailyHours > 2) return { label: 'High workload', tone: 'urgent', dailyHours, order: 2 }
  return {
    label: remainingDays <= 7 ? 'Due soon' : 'On track',
    tone: remainingDays <= 7 ? 'accent' : 'quiet',
    dailyHours,
    order: 1,
  }
}

export function compareFocus(first, second, reference = todayKey()) {
  const a = planningSignal(first, reference)
  const b = planningSignal(second, reference)
  return (
    b.order - a.order ||
    b.dailyHours - a.dailyHours ||
    first.deadlineDate.localeCompare(second.deadlineDate) ||
    first.taskName.localeCompare(second.taskName)
  )
}

export function dueDescription(value, reference = todayKey()) {
  const difference = daysUntil(value, reference)
  if (difference < 0) return `${Math.abs(difference)} ${difference === -1 ? 'day' : 'days'} overdue`
  if (difference === 0) return 'Due today'
  if (difference === 1) return 'Due tomorrow'
  return `Due in ${difference} days`
}
