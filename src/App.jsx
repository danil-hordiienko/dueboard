import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { useAssessmentBook } from './useAssessmentBook.js'
import { todayKey } from '../shared/planning.js'
import StudyNavigation from './components/StudyNavigation.jsx'
import DeleteConfirmation from './components/DeleteConfirmation.jsx'
import Overview from './pages/Overview.jsx'
import DeadlineBoard from './pages/DeadlineBoard.jsx'
import DeadlineEditor from './pages/DeadlineEditor.jsx'
import UserGuide from './pages/UserGuide.jsx'

function StudyWorkspace() {
  const book = useAssessmentBook()
  const location = useLocation()
  const [reference, setReference] = useState(todayKey)
  const [selectedEntry, setSelectedEntry] = useState(null)
  const [notice, setNotice] = useState('')
  const removalTrigger = useRef(null)
  useEffect(() => {
    const interval = setInterval(() => setReference(todayKey()), 30000)
    const updateDate = () => setReference(todayKey())
    window.addEventListener('focus', updateDate)
    return () => {
      clearInterval(interval)
      window.removeEventListener('focus', updateDate)
    }
  }, [])
  useEffect(() => {
    const heading = document.querySelector('main h1')
    heading?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    document.title = `${location.pathname === '/overview' ? 'Overview' : location.pathname === '/deadlines' ? 'All deadlines' : location.pathname === '/guide' ? 'User guide' : location.pathname === '/new-deadline' ? 'Add deadline' : 'Edit deadline'} · Dueboard`
  }, [location.pathname])

  async function confirmRemoval(entry) {
    await book.removeEntry(entry._id)
    setSelectedEntry(null)
    setNotice(`Deleted “${entry.taskName}”.`)
    requestAnimationFrame(() => document.querySelector('main h1')?.focus({ preventScroll: true }))
  }

  function askRemove(entry) {
    removalTrigger.current = document.activeElement
    setSelectedEntry(entry)
  }

  function cancelRemoval() {
    setSelectedEntry(null)
    requestAnimationFrame(() => {
      if (removalTrigger.current?.isConnected) removalTrigger.current.focus()
    })
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <StudyNavigation />
      <main className="workspace" id="main-content">
        <div className="notice-region" role="status" aria-live="polite" aria-atomic="true">
          {notice ? (
            <div className="notice">
              <span>{notice}</span>
              <button
                className="text-button"
                onClick={() => setNotice('')}
                aria-label="Dismiss notification"
              >
                Dismiss
              </button>
            </div>
          ) : null}
        </div>
        <Outlet context={{ ...book, reference, askRemove, announce: setNotice }} />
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
      {selectedEntry ? (
        <DeleteConfirmation
          entry={selectedEntry}
          onCancel={cancelRemoval}
          onConfirm={confirmRemoval}
        />
      ) : null}
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<StudyWorkspace />}>
        <Route index element={<Navigate to="/overview" replace />} />
        <Route path="overview" element={<Overview />} />
        <Route path="deadlines" element={<DeadlineBoard />} />
        <Route path="new-deadline" element={<DeadlineEditor />} />
        <Route path="deadlines/:entryId/revise" element={<DeadlineEditor />} />
        <Route path="guide" element={<UserGuide />} />
        <Route
          path="*"
          element={
            <div className="empty-panel">
              <h1 tabIndex={-1}>Page not found.</h1>
              <p>This page does not exist. Your coursework is on the deadline board.</p>
              <Link className="button primary" to="/deadlines">
                Go to deadlines
              </Link>
            </div>
          }
        />
      </Route>
    </Routes>
  )
}
