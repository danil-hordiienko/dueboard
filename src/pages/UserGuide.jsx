import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'

export default function UserGuide() {
  return (
    <>
      <PageHeading
        eyebrow="A little help"
        heading="Your plan, explained."
        description="Get started with deadlines and understand what the overview is telling you."
      />
      <div className="guide-layout">
        <nav className="guide-navigation" aria-label="Guide sections">
          <a href="#getting-started">Getting started</a>
          <a href="#priorities">Priority order</a>
          <a href="#weekly-workload">Weekly workload</a>
          <a href="#keeping-current">Keep it current</a>
          <a href="#problems">If something goes wrong</a>
        </nav>
        <div className="guide-content">
          <section id="getting-started">
            <h2>Start with one deadline</h2>
            <p>
              Choose Add deadline. Enter the coursework name, module, deadline date and remaining
              hours. Half-hour estimates are accepted. Pick a progress status, add any notes, and
              save.
            </p>
            <p>
              The date does not include a submission time. Keep the exact time in your notes and
              check the official assignment instructions.
            </p>
            <Link className="button primary" to="/new-deadline">
              Add a deadline
            </Link>
          </section>
          <section id="priorities">
            <h2>Understand “Focus first”</h2>
            <p>
              Completed coursework is left out. Open coursework is grouped in this order: overdue,
              due today, high workload, then other upcoming deadlines.
            </p>
            <p>
              Estimated daily work is remaining hours divided by the calendar days left, including
              today. For example, 9 hours due in two days means 9 ÷ 3 = 3 hours per day. More than 2
              hours per day is labelled High workload.
            </p>
            <p>
              Within each group, the largest daily workload comes first, then the earliest deadline.
              This is a planning guide, not a guarantee of how long a task will take. Each task is
              assessed separately; the rule does not distribute time across all tasks.
            </p>
          </section>
          <section id="weekly-workload">
            <h2>Read the seven-day overview</h2>
            <p>
              The overview counts today and the next six calendar days in Europe/Dublin. Each bar
              shows the remaining hours for open coursework due on that date. It does not assign
              work sessions to that day.
            </p>
            <p>
              Overdue coursework is counted separately. Completed coursework does not contribute to
              open deadlines or workload.
            </p>
          </section>
          <section id="keeping-current">
            <h2>Keep your plan useful</h2>
            <p>
              Choose Edit on a coursework entry to change its details. Reduce the remaining hours as
              you make progress, and choose Completed when you finish. Completed entries remain
              available through the list’s progress filter.
            </p>
            <p>
              Use search to find a coursework or module name. Filter by progress or overdue status,
              and sort by priority, deadline date or remaining hours.
            </p>
            <p>
              Delete opens a confirmation. Keep deadline cancels it; Delete deadline permanently
              removes the entry.
            </p>
          </section>
          <section id="problems">
            <h2>If something goes wrong</h2>
            <p>
              If a list cannot load, check your connection and choose Try again. If a form cannot
              save, your values stay in place so you can correct them or retry. A timeout does not
              always mean a save failed; check the list before submitting the same work again.
            </p>
            <p>
              Dueboard uses a shared coursework collection and has no user accounts or reminders. It
              is intended for a local, single-user study workflow. Keep your official deadlines
              somewhere you can access independently.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
