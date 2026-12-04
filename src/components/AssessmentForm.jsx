import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { stageNames, validateAssessment } from '../../shared/assessment.js'
import { requestMessage } from '../assessmentApi.js'

const emptyAssessment = {
  taskName: '',
  moduleName: '',
  deadlineDate: '',
  plannedHours: '',
  stage: 'not-started',
  details: '',
}
const fieldLabels = {
  taskName: 'Coursework name',
  moduleName: 'Module',
  deadlineDate: 'Deadline date',
  plannedHours: 'Remaining hours',
  stage: 'Progress',
  details: 'Notes',
}

export default function AssessmentForm({ initialEntry, onSave }) {
  const [values, setValues] = useState(
    initialEntry
      ? Object.fromEntries(Object.keys(emptyAssessment).map((key) => [key, initialEntry[key]]))
      : emptyAssessment,
  )
  const [fields, setFields] = useState({})
  const [failure, setFailure] = useState('')
  const [pending, setPending] = useState(false)
  const summary = useRef(null)

  function updateField(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setFields((previous) => ({ ...previous, [name]: undefined }))
    setFailure('')
  }

  function checkField(event) {
    const field = event.target.name
    const currentValues = { ...values, [field]: event.target.value }
    setValues(currentValues)
    const result = validateAssessment({
      ...currentValues,
      plannedHours: Number(currentValues.plannedHours),
    })
    setFields((previous) => ({ ...previous, [field]: result.fields[field] }))
  }

  async function submitAssessment(event) {
    event.preventDefault()
    if (pending) return
    const submitted = Object.fromEntries(new FormData(event.currentTarget))
    const checked = validateAssessment({
      ...submitted,
      plannedHours: Number(submitted.plannedHours),
    })
    setFields(checked.fields)
    setFailure('')
    if (Object.keys(checked.fields).length) {
      requestAnimationFrame(() => summary.current?.focus())
      return
    }
    setPending(true)
    try {
      await onSave(checked.value)
    } catch (error) {
      setFailure(requestMessage(error))
      setFields(error.response?.data?.fields || {})
      setPending(false)
      requestAnimationFrame(() => summary.current?.focus())
    }
  }

  function fieldProperties(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: updateField,
      onBlur: checkField,
      'aria-invalid': Boolean(fields[name]),
      'aria-describedby': `${name}-hint${fields[name] ? ` ${name}-error` : ''}`,
    }
  }

  function fieldError(name) {
    return fields[name] ? (
      <p className="field-error" id={`${name}-error`}>
        {fields[name]}
      </p>
    ) : null
  }

  const errors = Object.entries(fields).filter(([, message]) => message)
  return (
    <form className="assessment-form" noValidate onSubmit={submitAssessment}>
      {errors.length || failure ? (
        <div ref={summary} className="error-summary" tabIndex={-1} role="alert">
          <h2>{failure || 'Check your coursework details'}</h2>
          {errors.length ? (
            <ul>
              {errors.map(([name, message]) => (
                <li key={name}>
                  <a
                    href={`#${name}`}
                    onClick={(event) => {
                      event.preventDefault()
                      document.getElementById(name)?.focus()
                    }}
                  >
                    {fieldLabels[name]}: {message}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      <fieldset disabled={pending}>
        <legend>Coursework details</legend>
        <p className="form-introduction">All fields are required except notes.</p>
        <div className="form-field">
          <label htmlFor="taskName">Coursework name</label>
          <input
            {...fieldProperties('taskName')}
            type="text"
            maxLength={120}
            required
            autoComplete="off"
            placeholder="e.g. Data Representation project"
          />
          <p className="field-hint" id="taskName-hint">
            Use a name you will recognise in your deadline list.
          </p>
          {fieldError('taskName')}
        </div>
        <div className="form-field">
          <label htmlFor="moduleName">Module</label>
          <input
            {...fieldProperties('moduleName')}
            type="text"
            maxLength={80}
            required
            autoComplete="off"
            placeholder="e.g. Data Representation"
          />
          <p className="field-hint" id="moduleName-hint">
            The module this coursework belongs to.
          </p>
          {fieldError('moduleName')}
        </div>
        <div className="form-columns">
          <div className="form-field">
            <label htmlFor="deadlineDate">Deadline date</label>
            <input
              {...fieldProperties('deadlineDate')}
              type="date"
              min="2000-01-01"
              max="2100-12-31"
              required
            />
            <p className="field-hint" id="deadlineDate-hint">
              Date only. Check the submission time separately.
            </p>
            {fieldError('deadlineDate')}
          </div>
          <div className="form-field">
            <label htmlFor="plannedHours">Remaining hours</label>
            <input
              {...fieldProperties('plannedHours')}
              type="number"
              min="0.5"
              max="500"
              step="0.5"
              inputMode="decimal"
              required
              placeholder="e.g. 6"
            />
            <p className="field-hint" id="plannedHours-hint">
              Your estimate of work still to do, in half-hour steps.
            </p>
            {fieldError('plannedHours')}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="stage">Progress</label>
          <select {...fieldProperties('stage')}>
            {Object.entries(stageNames).map(([key, name]) => (
              <option value={key} key={key}>
                {name}
              </option>
            ))}
          </select>
          <p className="field-hint" id="stage-hint">
            Completed coursework is excluded from active workload.
          </p>
          {fieldError('stage')}
        </div>
        <div className="form-field">
          <label htmlFor="details">
            Notes <span className="optional">(optional)</span>
          </label>
          <textarea
            {...fieldProperties('details')}
            rows={4}
            maxLength={1000}
            placeholder="Requirements, links, or your next small step"
          />
          <p className="field-hint" id="details-hint">
            Up to 1,000 characters. Add an exact submission time here if needed.
          </p>
          {fieldError('details')}
        </div>
        <div className="form-actions">
          <button className="button primary" type="submit">
            {pending ? 'Saving…' : initialEntry ? 'Save changes' : 'Save deadline'}
          </button>
          {pending ? (
            <span className="muted">Please wait…</span>
          ) : (
            <Link className="button secondary" to="/deadlines">
              Cancel
            </Link>
          )}
        </div>
      </fieldset>
    </form>
  )
}
