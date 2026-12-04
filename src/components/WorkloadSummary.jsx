import { dayAfter, formatDate } from '../../shared/planning.js'

export default function WorkloadSummary({ entries, reference }) {
  const week = Array.from({ length: 7 }, (_, offset) => {
    const calendarDate = dayAfter(reference, offset)
    const due = entries.filter(
      (entry) => entry.stage !== 'finished' && entry.deadlineDate === calendarDate,
    )
    return {
      calendarDate,
      hours: due.reduce((total, entry) => total + entry.plannedHours, 0),
      count: due.length,
    }
  })
  const largest = Math.max(1, ...week.map((day) => day.hours))
  return (
    <aside className="workload-panel" aria-labelledby="week-heading">
      <div className="section-heading">
        <h2 id="week-heading">The next 7 days</h2>
        <span className="small-label">Hours due</span>
      </div>
      <ol className="week-chart">
        {week.map((day, index) => (
          <li key={day.calendarDate}>
            <div className="week-label">
              <span>
                {index === 0
                  ? 'Today'
                  : formatDate(day.calendarDate, { weekday: 'short' }).split(',')[0]}
              </span>
              <span>{formatDate(day.calendarDate)}</span>
            </div>
            <div className="bar-track" aria-hidden="true">
              <span style={{ width: `${(day.hours / largest) * 100}%` }} />
            </div>
            <span
              className="bar-value"
              aria-label={`${day.hours} hours across ${day.count} deadlines`}
            >
              {day.hours}h
            </span>
          </li>
        ))}
      </ol>
      <p className="panel-note">
        Remaining work grouped by deadline date. This is a workload overview, not a daily schedule.
      </p>
    </aside>
  )
}
