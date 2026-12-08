import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assessmentApi, requestMessage } from '../assessmentApi.js'
import { stageNames } from '../../shared/assessment.js'
import { compareFocus, daysUntil, todayKey } from '../../shared/planning.js'
import PageHeading from '../components/PageHeading.jsx'
import AssessmentCard from '../components/AssessmentCard.jsx'
import CollectionState from '../components/CollectionState.jsx'

export default function DeadlineBoard() {
  const [entries, set_entries] = useState([])
  const [loading, set_loading] = useState(true)
  const [failure, set_failure] = useState('')
  const [attempt, set_attempt] = useState(0)
  const [removing, set_removing] = useState('')
  const [notice, set_notice] = useState('')
  const [search, set_search] = useState('')
  const [stage, set_stage] = useState('active')
  const [arrangement, set_arrangement] = useState('focus')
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

  async function remove_coursework(entry) {
    if (removing || !window.confirm('Delete "' + entry.taskName + '"? This cannot be undone.'))
      return
    set_removing(entry._id)
    set_notice('')
    try {
      await assessmentApi.delete('/assessments/' + entry._id)
      set_entries((current) => current.filter((saved_entry) => saved_entry._id !== entry._id))
      set_notice('Deleted "' + entry.taskName + '".')
    } catch (error) {
      set_notice(requestMessage(error))
    } finally {
      set_removing('')
    }
  }

  const query = search.trim().toLowerCase()
  const visible = entries.filter((entry) => {
    if (!(entry.taskName + ' ' + entry.moduleName).toLowerCase().includes(query)) return false
    if (stage === 'active') return entry.stage !== 'finished'
    if (stage === 'overdue')
      return entry.stage !== 'finished' && daysUntil(entry.deadlineDate, reference) < 0
    return stage === 'all' || entry.stage === stage
  })
  if (arrangement === 'focus')
    visible.sort((first, second) => compareFocus(first, second, reference))
  if (arrangement === 'date')
    visible.sort((first, second) => first.deadlineDate.localeCompare(second.deadlineDate))
  if (arrangement === 'hours')
    visible.sort((first, second) => second.plannedHours - first.plannedHours)

  return (
    <>
      <PageHeading
        eyebrow="Your coursework"
        heading="All deadlines."
        description="Everything you are working towards, in one place."
        action={
          <Link className="button primary" to="/new-deadline">
            Add deadline
          </Link>
        }
      />
      <div className="filter-bar">
        <div>
          <label htmlFor="coursework-search">Search coursework</label>
          <input
            id="coursework-search"
            type="search"
            value={search}
            onChange={(event) => set_search(event.target.value)}
            placeholder="Coursework or module name"
          />
        </div>
        <div>
          <label htmlFor="coursework-status">Show</label>
          <select
            id="coursework-status"
            value={stage}
            onChange={(event) => set_stage(event.target.value)}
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
            onChange={(event) => set_arrangement(event.target.value)}
          >
            <option value="focus">Priority</option>
            <option value="date">Deadline date</option>
            <option value="hours">Remaining hours</option>
          </select>
        </div>
      </div>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      <CollectionState
        loading={loading}
        failure={failure}
        refresh={() => set_attempt(attempt + 1)}
        empty={entries.length === 0}
      >
        <p className="result-count" role="status">
          {visible.length} deadlines shown
        </p>
        {visible.map((entry) => (
          <AssessmentCard
            key={entry._id}
            entry={entry}
            reference={reference}
            on_remove={remove_coursework}
            removing={Boolean(removing)}
          />
        ))}
        {visible.length === 0 && (
          <p className="empty-panel">
            No matching deadlines. Try another search or progress filter.
          </p>
        )}
      </CollectionState>
    </>
  )
}
