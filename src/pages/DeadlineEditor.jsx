import { useEffect, useState } from 'react'
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import AssessmentForm from '../components/AssessmentForm.jsx'
import { assessmentApi, requestMessage } from '../assessmentApi.js'

export default function DeadlineEditor() {
  const { entryId } = useParams()
  const { saveEntry, announce } = useOutletContext()
  const navigate = useNavigate()
  const [existing, setExisting] = useState(null)
  const [loading, setLoading] = useState(Boolean(entryId))
  const [failure, setFailure] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!entryId) {
      setLoading(false)
      setFailure('')
      setExisting(null)
      return
    }
    const controller = new AbortController()
    setLoading(true)
    setFailure('')
    assessmentApi
      .get(`/assessments/${encodeURIComponent(entryId)}`, { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) setExisting(data)
      })
      .catch((error) => {
        if (!controller.signal.aborted) setFailure(requestMessage(error))
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [entryId, attempt])

  async function save(values) {
    await saveEntry(values, entryId)
    announce(entryId ? `Updated “${values.taskName}”.` : `Added “${values.taskName}”.`)
    navigate('/deadlines')
  }

  return (
    <>
      <PageHeading
        eyebrow={entryId ? 'Keep your plan current' : 'A small step towards a clearer week'}
        heading={entryId ? 'Edit deadline.' : 'Add a deadline.'}
        description={
          entryId
            ? 'Update your coursework details and the work still ahead.'
            : 'Set the date, estimate the work, and give it a place in your plan.'
        }
      />
      {loading ? (
        <p className="state-panel" role="status">
          Loading coursework…
        </p>
      ) : failure ? (
        <div className="state-panel error-panel" role="alert">
          <h2>Coursework could not be opened</h2>
          <p>{failure}</p>
          <div className="dialog-buttons">
            <button className="button secondary" onClick={() => setAttempt((value) => value + 1)}>
              Try again
            </button>
            <Link className="inline-link" to="/deadlines">
              Back to deadlines
            </Link>
          </div>
        </div>
      ) : (
        <div className="editor-grid">
          <AssessmentForm
            key={entryId || 'new'}
            initialEntry={entryId ? existing : null}
            onSave={save}
          />
          <aside className="editor-aside">
            <h2>
              Plan the work,
              <br />
              not just the date.
            </h2>
            <p>
              A useful estimate is the time you still need, rather than the time you have already
              spent.
            </p>
            <div className="aside-rule" />
            <h3>Keep it manageable</h3>
            <p>
              Break a large piece of coursework into smaller sessions. Revisit your estimate as you
              make progress.
            </p>
            <Link className="inline-link" to="/guide">
              Read the user guide
            </Link>
          </aside>
        </div>
      )}
    </>
  )
}
