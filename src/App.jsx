import { Link, Navigate, Route, Routes } from 'react-router-dom'
import StudyNavigation from './components/StudyNavigation.jsx'
import Overview from './pages/Overview.jsx'
import DeadlineBoard from './pages/DeadlineBoard.jsx'
import DeadlineEditor from './pages/DeadlineEditor.jsx'
import UserGuide from './pages/UserGuide.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <StudyNavigation />
      <main className="workspace" id="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/deadlines" element={<DeadlineBoard />} />
          <Route path="/new-deadline" element={<DeadlineEditor key="new" />} />
          <Route path="/deadlines/:entryId/revise" element={<DeadlineEditor key="edit" />} />
          <Route path="/guide" element={<UserGuide />} />
          <Route
            path="*"
            element={
              <section>
                <h1>Page not found</h1>
                <Link to="/overview">Back to overview</Link>
              </section>
            }
          />
        </Routes>
      </main>
      <footer className="site-footer">
        <div>
          <Link className="footer-brand" to="/overview">
            dueboard.
          </Link>
          <span>A little structure for your study week.</span>
        </div>
        <Link to="/guide">User guide</Link>
      </footer>
    </>
  )
}
