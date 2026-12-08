import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { assessmentApi, requestMessage } from '../assessmentApi.js'
import PageHeading from '../components/PageHeading.jsx'
import AssessmentForm from '../components/AssessmentForm.jsx'

export default function DeadlineEditor() {
  const { entryId: entry_id } = useParams()
  const navigate = useNavigate()
  const [entry, set_entry] = useState(null)
  const [loading, set_loading] = useState(Boolean(entry_id))
  const [failure, set_failure] = useState('')
  const [attempt, set_attempt] = useState(0)

  useEffect(() => {
    if (!entry_id) return
    const request = new AbortController()
    set_loading(true)
    set_failure('')
    assessmentApi
      .get('/assessments/' + entry_id, { signal: request.signal })
      .then(({ data }) => {
        if (!request.signal.aborted) set_entry(data)
      })
      .catch((error) => {
        if (!request.signal.aborted) set_failure(requestMessage(error))
      })
      .finally(() => {
        if (!request.signal.aborted) set_loading(false)
      })
    return () => request.abort()
  }, [entry_id, attempt])

  return (
    <>
      <PageHeading
        eyebrow="Your coursework"
        heading={entry_id ? 'Edit deadline.' : 'Add a deadline.'}
        description="Set the date and estimate how much work is still left."
      />
      {loading && (
        <p className="state-panel" role="status">
          Loading coursework...
        </p>
      )}
      {failure && (
        <div className="state-panel" role="alert">
          <p>{failure}</p>
          <button className="button secondary" onClick={() => set_attempt(attempt + 1)}>
            Try again
          </button>
          <Link className="inline-link" to="/deadlines">
            Back to deadlines
          </Link>
        </div>
      )}
      {!loading && !failure && (
        <AssessmentForm
          key={entry_id || 'new'}
          entry={entry}
          on_saved={() => navigate('/deadlines')}
        />
      )}
    </>
  )
}
