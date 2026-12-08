import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'

export default function UserGuide() {
  return (
    <>
      <PageHeading
        eyebrow="User guide"
        heading="Plan your coursework."
        description="Add deadlines, track progress and see what needs attention."
      />
      <div className="guide-content">
        <section>
          <h2>Add a deadline</h2>
          <p>
            Choose Add deadline. Enter the coursework name, module, date, remaining hours and
            progress. Notes are optional. Save to store the entry.
          </p>
          <Link className="button primary" to="/new-deadline">
            Add deadline
          </Link>
        </section>
        <section>
          <h2>Find and update your work</h2>
          <p>
            All deadlines lets you search by coursework or module name, filter by progress, and
            change the sort order. Choose Edit to update an entry, reduce its remaining hours or
            mark it Completed.
          </p>
        </section>
        <section>
          <h2>Delete a deadline</h2>
          <p>
            Choose Delete on the All deadlines page. The browser asks for confirmation. Cancel keeps
            the entry. Confirming permanently deletes it from the database.
          </p>
        </section>
        <section>
          <h2>Understand the overview</h2>
          <p>
            Open deadlines excludes completed entries. Due this week includes today and the next six
            calendar days in Europe/Dublin. Hours due this week adds their remaining hours. Overdue
            counts unfinished work due before today.
          </p>
        </section>
        <section>
          <h2>Understand priority</h2>
          <p>
            Overdue work comes first, then work due today, high workload, and other upcoming work.
            Daily workload is remaining hours divided by the days left, including today. More than
            two hours a day is High workload. The weekly bars group hours by deadline date; they do
            not assign study sessions.
          </p>
        </section>
        <section>
          <h2>If a request fails</h2>
          <p>
            Try again reloads a list. A failed save keeps the form filled in. If a request times
            out, check the list before submitting again, because the server may have received it.
            This app has a shared collection and no accounts or automatic reminders.
          </p>
        </section>
      </div>
    </>
  )
}
