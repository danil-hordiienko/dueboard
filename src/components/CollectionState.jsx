import { Link } from 'react-router-dom'

export default function CollectionState({ loading, failure, refresh, empty, children }) {
  if (loading)
    return (
      <p className="state-panel" role="status">
        Loading coursework...
      </p>
    )
  if (failure)
    return (
      <div className="state-panel" role="alert">
        <p>{failure}</p>
        <button className="button secondary" onClick={refresh}>
          Try again
        </button>
      </div>
    )
  if (empty)
    return (
      <div className="empty-panel">
        <h2>No coursework yet</h2>
        <p>Add your first deadline to start planning.</p>
        <Link className="button primary" to="/new-deadline">
          Add deadline
        </Link>
      </div>
    )
  return children
}
