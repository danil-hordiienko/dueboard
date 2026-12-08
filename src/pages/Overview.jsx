import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assessmentApi, requestMessage } from '../assessmentApi.js'
import { compareFocus, daysUntil, formatDate, todayKey } from '../../shared/planning.js'
import PageHeading from '../components/PageHeading.jsx'
import AssessmentCard from '../components/AssessmentCard.jsx'
import CollectionState from '../components/CollectionState.jsx'
import WorkloadSummary from '../components/WorkloadSummary.jsx'

export default function Overview() {
  const [entries, set_entries] = useState([])
  const [loading, set_loading] = useState(true)
  const [failure, set_failure] = useState('')
  const [attempt, set_attempt] = useState(0)
  const reference = todayKey()

  useEffect(() => {
    const request = new AbortController()
    set_loading(true)
    set_failure('')
    assessmentApi
      .get('/assessments', { signal: request.signal })
      .then(({ data }) => {
        if (!request.signal.aborted) set_entries(data)
      })
      .catch((error) => {
        if (!request.signal.aborted) set_failure(requestMessage(error))
      })
      .finally(() => {
        if (!request.signal.aborted) set_loading(false)
      })
    return () => request.abort()
  }, [attempt])

  const active = entries.filter((entry) => entry.stage !== 'finished')
  const this_week = active.filter(
    (entry) => {
      const days_left = daysUntil(entry.deadlineDate, reference)
      return days_left >= 0 && days_left < 7
    },
  )
  const overdue = active.filter((entry) => daysUntil(entry.deadlineDate, reference) < 0)
  const focus = [...active]
    .sort((first, second) => compareFocus(first, second, reference))
    .slice(0, 4)
  const hours = this_week.reduce((total, entry) => total + entry.plannedHours, 0)
  const metrics = [
    ['Open deadlines', active.length],
    ['Due this week', this_week.length],
    ['Hours due this week', hours],
    ['Overdue', overdue.length],
  ]

  return (
    <>
      <PageHeading
        eyebrow="Your study planner"
        heading={
          <>
            Make room for
            <br />
            what's due next<span className="accent-text">.</span>
          </>
        }
        description="A clearer view of your coursework, one deadline at a time."
        action={
          <div className="today-block">
            <span>Today · Dublin</span>
            <strong>{formatDate(reference, { weekday: 'long', year: 'numeric' })}</strong>
          </div>
        }
      />
      <section className="metrics" aria-label="Coursework summary">
        {metrics.map(([label, amount]) => (
          <div className="metric" key={label}>
            <h2>{label}</h2>
            <strong>{loading || failure ? '—' : amount}</strong>
          </div>
        ))}
      </section>
      <CollectionState loading={loading} failure={failure} refresh={() => set_attempt(attempt + 1)}>
        <div className="overview-grid">
          <section>
            <div className="section-heading">
              <h2>Focus first</h2>
              <Link className="inline-link" to="/deadlines">
                View all deadlines
              </Link>
            </div>
            <p className="section-description">Prioritised by deadline and remaining workload.</p>
            {focus.map((entry) => (
              <AssessmentCard key={entry._id} entry={entry} reference={reference} />
            ))}
            {focus.length === 0 && (
              <div className="empty-panel">
                <h3>No open deadlines</h3>
                <p>Add a deadline or check your completed work.</p>
                <Link className="button secondary" to="/new-deadline">
                  Add deadline
                </Link>
              </div>
            )}
          </section>
          <WorkloadSummary entries={entries} reference={reference} />
        </div>
      </CollectionState>
      <div className="planning-tip">
        <strong>Keep your estimates current</strong>
        <p>
          Update remaining hours as you make progress. Completed coursework is excluded from the
          workload.
        </p>
        <Link className="inline-link" to="/guide">
          How priorities work
        </Link>
      </div>
    </>
  )
}
