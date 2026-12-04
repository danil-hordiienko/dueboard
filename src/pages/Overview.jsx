import { Link, useOutletContext } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import AssessmentCard from '../components/AssessmentCard.jsx'
import CollectionState from '../components/CollectionState.jsx'
import WorkloadSummary from '../components/WorkloadSummary.jsx'
import { compareFocus, daysUntil, formatDate } from '../../shared/planning.js'

export default function Overview() {
  const { entries, loading, failure, refresh, reference, askRemove } = useOutletContext()
  const active = entries.filter((entry) => entry.stage !== 'finished')
  const dueWeek = active.filter((entry) => {
    const days = daysUntil(entry.deadlineDate, reference)
    return days >= 0 && days < 7
  })
  const overdue = active.filter((entry) => daysUntil(entry.deadlineDate, reference) < 0)
  const focus = [...active].sort((a, b) => compareFocus(a, b, reference)).slice(0, 4)
  const available = !loading && !failure
  const metrics = [
    ['Open deadlines', active.length, 'Coursework still to finish'],
    ['Due this week', dueWeek.length, 'Today and the next six days'],
    [
      'Hours due this week',
      dueWeek.reduce((sum, entry) => sum + entry.plannedHours, 0),
      'Your remaining work estimate',
    ],
    ['Overdue', overdue.length, 'Open deadlines before today'],
  ]
  return (
    <>
      <PageHeading
        eyebrow="Your study planner"
        heading={
          <>
            Make room for
            <br />
            what’s due next<span className="accent-text">.</span>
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
        {metrics.map(([label, amount, description]) => (
          <div className="metric" key={label}>
            <h2>{label}</h2>
            <strong>{available ? amount : '—'}</strong>
            <p>{description}</p>
          </div>
        ))}
      </section>
      <CollectionState loading={loading} failure={failure} refresh={refresh}>
        <div className="overview-grid">
          <section aria-labelledby="focus-heading">
            <div className="section-heading">
              <h2 id="focus-heading">Focus first</h2>
              <Link className="inline-link" to="/deadlines">
                View all deadlines
              </Link>
            </div>
            <p className="section-description">Prioritised by deadline and remaining workload.</p>
            {entries.length === 0 ? (
              <CollectionState empty />
            ) : focus.length ? (
              <div className="assessment-list">
                {focus.map((entry) => (
                  <AssessmentCard
                    key={entry._id}
                    entry={entry}
                    reference={reference}
                    onRemove={askRemove}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-panel compact">
                <h3>You’re all caught up.</h3>
                <p>Your saved coursework is complete. Add your next deadline when you’re ready.</p>
                <Link className="button secondary" to="/new-deadline">
                  Add a deadline
                </Link>
              </div>
            )}
          </section>
          <WorkloadSummary entries={entries} reference={reference} />
        </div>
        <div className="planning-tip">
          <strong>A useful starting point</strong>
          <p>
            Break a deadline into smaller sessions. Update your remaining hours as you go, so the
            plan reflects the work still ahead.
          </p>
          <Link className="inline-link" to="/guide">
            How priorities work
          </Link>
        </div>
      </CollectionState>
    </>
  )
}
