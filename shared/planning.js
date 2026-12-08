const calendar_day = 86400000

export function todayKey(clock = new Date()) {
  return clock.toLocaleDateString('en-CA', { timeZone: 'Europe/Dublin' })
}

export function daysUntil(deadline_date, reference = todayKey()) {
  return Math.round(
    (Date.parse(deadline_date + 'T00:00:00Z') - Date.parse(reference + 'T00:00:00Z')) /
      calendar_day,
  )
}

export function dayAfter(reference, days) {
  return new Date(Date.parse(reference + 'T00:00:00Z') + days * calendar_day)
    .toISOString()
    .slice(0, 10)
}

export function formatDate(value, options = {}) {
  return new Date(value + 'T12:00:00Z').toLocaleDateString('en-IE', {
    day: 'numeric',
    month: 'short',
    ...options,
    timeZone: 'UTC',
  })
}

export function planningSignal(entry, reference = todayKey()) {
  const remaining_days = daysUntil(entry.deadlineDate, reference)
  const daily_hours = entry.plannedHours / Math.max(remaining_days + 1, 1)
  if (entry.stage === 'finished')
    return { label: 'Completed', tone: 'quiet', dailyHours: 0, order: 0 }
  if (remaining_days < 0)
    return { label: 'Overdue', tone: 'urgent', dailyHours: daily_hours, order: 4 }
  if (remaining_days === 0)
    return { label: 'Due today', tone: 'urgent', dailyHours: daily_hours, order: 3 }
  if (daily_hours > 2)
    return { label: 'High workload', tone: 'urgent', dailyHours: daily_hours, order: 2 }
  return {
    label: remaining_days <= 7 ? 'Due soon' : 'On track',
    tone: remaining_days <= 7 ? 'accent' : 'quiet',
    dailyHours: daily_hours,
    order: 1,
  }
}

export function compareFocus(first, second, reference = todayKey()) {
  const first_priority = planningSignal(first, reference)
  const second_priority = planningSignal(second, reference)
  return (
    second_priority.order - first_priority.order ||
    second_priority.dailyHours - first_priority.dailyHours ||
    first.deadlineDate.localeCompare(second.deadlineDate) ||
    first.taskName.localeCompare(second.taskName)
  )
}

export function dueDescription(value, reference = todayKey()) {
  const days = daysUntil(value, reference)
  if (days < 0) return Math.abs(days) + (days === -1 ? ' day overdue' : ' days overdue')
  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  return 'Due in ' + days + ' days'
}
