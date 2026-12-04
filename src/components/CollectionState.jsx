import { Link } from 'react-router-dom'

export default function CollectionState({ loading, failure, refresh, empty, children }) {
  if (loading)
    return (
      <div className="state-panel" role="status">
        <span className="loading-line" />
        Loading your coursework…
      </div>
    )
  if (failure)
    return (
      <div className="state-panel error-panel" role="alert">
        <h2>Coursework could not be loaded</h2>
        <p>{failure}</p>
        <button className="button secondary" onClick={refresh}>
          Try again
        </button>
      </div>
    )
  if (empty)
    return (
      <div className="empty-panel">
        <span className="empty-calendar" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
        <h2>A little planning goes a long way.</h2>
        <p>Add your first coursework deadline to see what needs your attention.</p>
        <Link className="button primary" to="/new-deadline">
          Add your first deadline
        </Link>
      </div>
    )
  return children
}
