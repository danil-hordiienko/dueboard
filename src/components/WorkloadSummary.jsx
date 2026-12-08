import { dayAfter, formatDate } from '../../shared/planning.js'

export default function WorkloadSummary({ entries, reference }) {
  const week = []
  for (let day = 0; day < 7; day++) {
    const calendar_date = dayAfter(reference, day)
    let hours = 0
    for (const entry of entries)
      if (entry.stage !== 'finished' && entry.deadlineDate === calendar_date)
        hours += entry.plannedHours
    week.push({ calendar_date, hours })
  }
  const largest = Math.max(1, ...week.map((day) => day.hours))

  return (
    <aside className="workload-panel" aria-labelledby="week-heading">
      <div className="section-heading">
        <h2 id="week-heading">The next 7 days</h2>
        <span className="small-label">Hours due</span>
      </div>
      <ol className="week-chart">
        {week.map((day, index) => (
          <li key={day.calendar_date}>
            <div className="week-label">
              <span>
                {index === 0
                  ? 'Today'
                  : new Date(day.calendar_date + 'T12:00:00Z').toLocaleDateString('en-IE', {
                      weekday: 'short',
                      timeZone: 'UTC',
                    })}
              </span>
              <span>{formatDate(day.calendar_date)}</span>
            </div>
            <div className="bar-track" aria-hidden="true">
              <span style={{ width: (day.hours / largest) * 100 + '%' }} />
            </div>
            <span className="bar-value">{day.hours}h</span>
          </li>
        ))}
      </ol>
      <p className="panel-note">
        Remaining work grouped by deadline date. This is a workload overview, not a daily schedule.
      </p>
    </aside>
  )
}
