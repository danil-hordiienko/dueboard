import { useState } from 'react'
import { Link } from 'react-router-dom'
import { assessmentApi, requestMessage } from '../assessmentApi.js'

export default function AssessmentForm({ entry, on_saved }) {
  const [task_name, set_task_name] = useState(entry?.taskName || '')
  const [module_name, set_module_name] = useState(entry?.moduleName || '')
  const [deadline_date, set_deadline_date] = useState(entry?.deadlineDate || '')
  const [planned_hours, set_planned_hours] = useState(entry?.plannedHours || '')
  const [stage, set_stage] = useState(entry?.stage || 'not-started')
  const [details, set_details] = useState(entry?.details || '')
  const [saving, set_saving] = useState(false)
  const [failure, set_failure] = useState('')

  async function save_coursework(event) {
    event.preventDefault()
    if (saving) return
    const values = {
      taskName: task_name.trim(),
      moduleName: module_name.trim(),
      deadlineDate: deadline_date,
      plannedHours: Number(planned_hours),
      stage,
      details: details.trim(),
    }
    set_saving(true)
    set_failure('')
    try {
      if (entry) await assessmentApi.put('/assessments/' + entry._id, values)
      else await assessmentApi.post('/assessments', values)
      on_saved()
    } catch (error) {
      set_failure(requestMessage(error))
      set_saving(false)
    }
  }

  return (
    <form className="assessment-form" onSubmit={save_coursework}>
      {failure && (
        <p className="form-error" role="alert">
          {failure}
        </p>
      )}
      <fieldset disabled={saving}>
        <legend>Coursework details</legend>
        <p className="form-introduction">All fields are required except notes.</p>
        <div className="form-field">
          <label htmlFor="taskName">Coursework name</label>
          <input
            id="taskName"
            value={task_name}
            onChange={(event) => set_task_name(event.target.value)}
            required
            maxLength={120}
            pattern=".*\S.*"
          />
        </div>
        <div className="form-field">
          <label htmlFor="moduleName">Module</label>
          <input
            id="moduleName"
            value={module_name}
            onChange={(event) => set_module_name(event.target.value)}
            required
            maxLength={80}
            pattern=".*\S.*"
          />
        </div>
        <div className="form-columns">
          <div className="form-field">
            <label htmlFor="deadlineDate">Deadline date</label>
            <input
              id="deadlineDate"
              type="date"
              value={deadline_date}
              onChange={(event) => set_deadline_date(event.target.value)}
              required
              min="2000-01-01"
              max="2100-12-31"
            />
          </div>
          <div className="form-field">
            <label htmlFor="plannedHours">Remaining hours</label>
            <input
              id="plannedHours"
              type="number"
              value={planned_hours}
              onChange={(event) => set_planned_hours(event.target.value)}
              required
              min="0.5"
              max="500"
              step="0.5"
            />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="stage">Progress</label>
          <select id="stage" value={stage} onChange={(event) => set_stage(event.target.value)}>
            <option value="not-started">Not started</option>
            <option value="working">In progress</option>
            <option value="finished">Completed</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="details">Notes (optional)</label>
          <textarea
            id="details"
            value={details}
            onChange={(event) => set_details(event.target.value)}
            rows={4}
            maxLength={1000}
          />
        </div>
        <div className="form-actions">
          <button className="button primary" type="submit">
            {saving ? 'Saving...' : entry ? 'Save changes' : 'Save deadline'}
          </button>
          {!saving && (
            <Link className="button secondary" to="/deadlines">
              Cancel
            </Link>
          )}
        </div>
      </fieldset>
    </form>
  )
}
