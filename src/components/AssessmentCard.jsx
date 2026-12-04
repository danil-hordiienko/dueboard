import { Link } from 'react-router-dom'
import { stageNames } from '../../shared/assessment.js'
import { dueDescription, formatDate, planningSignal } from '../../shared/planning.js'

export default function AssessmentCard({ entry, reference, onRemove }) {
  const signal = planningSignal(entry, reference)
  return (
    <article className={`assessment-card ${entry.stage === 'finished' ? 'finished-card' : ''}`}>
      <div className="card-date">
        <span>{entry.deadlineDate.slice(8)}</span>
        <span>
          {formatDate(entry.deadlineDate, { month: 'short' })
            .split(' ')
            .find((part) => /[a-z]/i.test(part))}
        </span>
        <span>{entry.deadlineDate.slice(0, 4)}</span>
      </div>
      <div className="card-body">
        <p className="module-label">{entry.moduleName}</p>
        <h3>
          <Link to={`/deadlines/${entry._id}/revise`}>{entry.taskName}</Link>
        </h3>
        <div className="card-meta">
          <span>{stageNames[entry.stage]}</span>
          <span>
            {entry.plannedHours}h {entry.stage === 'finished' ? 'last estimate' : 'remaining'}
          </span>
          <span>
            {entry.stage === 'finished'
              ? `Deadline ${formatDate(entry.deadlineDate)}`
              : dueDescription(entry.deadlineDate, reference)}
          </span>
        </div>
        {entry.details ? <p className="card-notes">{entry.details}</p> : null}
      </div>
      <div className="card-actions">
        <span className={`badge ${signal.tone}`}>{signal.label}</span>
        <div className="card-buttons">
          <Link
            className="text-button"
            to={`/deadlines/${entry._id}/revise`}
            aria-label={`Edit ${entry.taskName}`}
          >
            Edit
          </Link>
          <button
            className="text-button destructive"
            onClick={() => onRemove(entry)}
            aria-label={`Delete ${entry.taskName}`}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}
