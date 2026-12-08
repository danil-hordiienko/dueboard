import { Link } from 'react-router-dom'
import { stageNames } from '../../shared/assessment.js'
import { dueDescription, formatDate, planningSignal } from '../../shared/planning.js'

export default function AssessmentCard({ entry, reference, on_remove, removing }) {
  const priority = planningSignal(entry, reference)
  const calendar_date = new Date(entry.deadlineDate + 'T12:00:00Z')
  const month = calendar_date.toLocaleDateString('en-IE', { month: 'short', timeZone: 'UTC' })

  return (
    <article className="assessment-card">
      <div className="card-date">
        <span>{entry.deadlineDate.slice(8)}</span>
        <span>{month}</span>
        <span>{entry.deadlineDate.slice(0, 4)}</span>
      </div>
      <div className="card-body">
        <p className="module-label">{entry.moduleName}</p>
        <h3>
          <Link to={'/deadlines/' + entry._id + '/revise'}>{entry.taskName}</Link>
        </h3>
        <div className="card-meta">
          <span>{stageNames[entry.stage]}</span>
          <span>
            {entry.plannedHours}h {entry.stage === 'finished' ? 'last estimate' : 'remaining'}
          </span>
          <span>
            {entry.stage === 'finished'
              ? 'Deadline ' + formatDate(entry.deadlineDate)
              : dueDescription(entry.deadlineDate, reference)}
          </span>
        </div>
        {entry.details && <p className="card-notes">{entry.details}</p>}
      </div>
      <div className="card-actions">
        <span className={'badge ' + priority.tone}>{priority.label}</span>
        <div className="card-buttons">
          <Link
            className="text-button"
            to={'/deadlines/' + entry._id + '/revise'}
            aria-label={'Edit ' + entry.taskName}
          >
            Edit
          </Link>
          {on_remove && (
            <button
              className="text-button destructive"
              onClick={() => on_remove(entry)}
              disabled={removing}
              aria-label={'Delete ' + entry.taskName}
            >
              {removing ? 'Deleting...' : 'Delete'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
