import { NavLink } from 'react-router-dom'

export default function StudyNavigation() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand" to="/overview" aria-label="Dueboard overview">
          <span className="brand-mark" aria-hidden="true">
            d.
          </span>
          <span>
            dueboard<span className="brand-period">.</span>
          </span>
        </NavLink>
        <nav className="primary-navigation" aria-label="Main navigation">
          <NavLink to="/overview">Overview</NavLink>
          <NavLink to="/deadlines">All deadlines</NavLink>
          <NavLink to="/guide">User guide</NavLink>
        </nav>
        <NavLink className="button primary header-action" to="/new-deadline">
          Add deadline
        </NavLink>
      </div>
    </header>
  )
}
