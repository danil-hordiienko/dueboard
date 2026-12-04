import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import CollectionState from '../components/CollectionState.jsx'
import AssessmentCard from '../components/AssessmentCard.jsx'
import { stageNames } from '../../shared/assessment.js'
import { compareFocus, daysUntil } from '../../shared/planning.js'

export default function DeadlineBoard() {
  const { entries, loading, failure, refresh, reference, askRemove } = useOutletContext()
  const [search, setSearch] = useState('')
  const [stage, setStage] = useState('active')
  const [arrangement, setArrangement] = useState('focus')
  const query = search.trim().toLocaleLowerCase()
  const visible = entries
    .filter((entry) => {
      const matchesText = `${entry.taskName} ${entry.moduleName}`
        .toLocaleLowerCase()
        .includes(query)
      const matchesStage =
        stage === 'all' ||
        (stage === 'active'
          ? entry.stage !== 'finished'
          : stage === 'overdue'
            ? entry.stage !== 'finished' && daysUntil(entry.deadlineDate, reference) < 0
            : entry.stage === stage)
      return matchesText && matchesStage
    })
    .sort((a, b) =>
      arrangement === 'focus'
        ? compareFocus(a, b, reference)
        : arrangement === 'hours'
          ? b.plannedHours - a.plannedHours || a.deadlineDate.localeCompare(b.deadlineDate)
          : a.deadlineDate.localeCompare(b.deadlineDate),
    )
  return (
    <>
      <PageHeading
        eyebrow="Your coursework"
        heading="All deadlines."
        description="Everything you’re working towards, in one place."
        action={
          <Link className="button primary" to="/new-deadline">
            Add deadline
          </Link>
        }
      />
      <div className="filter-bar">
        <div className="search-field">
          <label htmlFor="coursework-search">Search coursework</label>
          <input
            id="coursework-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Coursework or module name"
          />
        </div>
        <div>
          <label htmlFor="coursework-status">Show</label>
          <select
            id="coursework-status"
            value={stage}
            onChange={(event) => setStage(event.target.value)}
          >
            <option value="active">Open deadlines</option>
            <option value="all">All coursework</option>
            {Object.entries(stageNames).map(([value, name]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
            <option value="overdue">Overdue</option>
          </select>
        </div>
        <div>
          <label htmlFor="coursework-sort">Sort by</label>
          <select
            id="coursework-sort"
            value={arrangement}
            onChange={(event) => setArrangement(event.target.value)}
          >
            <option value="focus">Priority</option>
            <option value="date">Deadline date</option>
            <option value="hours">Remaining hours</option>
          </select>
        </div>
      </div>
      <CollectionState
        loading={loading}
        failure={failure}
        refresh={refresh}
        empty={!entries.length}
      >
        <p className="result-count" role="status">
          {visible.length} {visible.length === 1 ? 'deadline' : 'deadlines'} shown
        </p>
        {visible.length ? (
          <section aria-label="Matching coursework">
            <h2 className="visually-hidden">Matching coursework</h2>
            <div className="assessment-list">
              {visible.map((entry) => (
                <AssessmentCard
                  key={entry._id}
                  entry={entry}
                  reference={reference}
                  onRemove={askRemove}
                />
              ))}
            </div>
          </section>
        ) : (
          <div className="empty-panel compact">
            <h2>No matching deadlines</h2>
            <p>Try a different search or progress filter.</p>
            <button
              className="button secondary"
              onClick={() => {
                setSearch('')
                setStage('all')
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </CollectionState>
    </>
  )
}
