import { useEffect, useRef, useState } from 'react'
import { requestMessage } from '../assessmentApi.js'

export default function DeleteConfirmation({ entry, onCancel, onConfirm }) {
  const dialog = useRef(null)
  const [pending, setPending] = useState(false)
  const [failure, setFailure] = useState('')
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  async function confirmRemoval() {
    if (pending) return
    setPending(true)
    setFailure('')
    try {
      await onConfirm(entry)
    } catch (error) {
      setFailure(requestMessage(error))
      setPending(false)
    }
  }

  return (
    <dialog
      ref={dialog}
      className="confirmation-dialog"
      aria-labelledby="delete-heading"
      aria-describedby="delete-description"
      onCancel={(event) => {
        if (pending) event.preventDefault()
        else onCancel()
      }}
    >
      <p className="eyebrow">Remove coursework</p>
      <h2 id="delete-heading">Delete this deadline?</h2>
      <p id="delete-description">
        “{entry.taskName}” will be permanently removed from your coursework. This cannot be undone.
      </p>
      {failure ? (
        <p className="form-error" role="alert">
          {failure}
        </p>
      ) : null}
      <div className="dialog-buttons">
        <button className="button secondary" autoFocus disabled={pending} onClick={onCancel}>
          Keep deadline
        </button>
        <button className="button danger" disabled={pending} onClick={confirmRemoval}>
          {pending ? 'Deleting…' : 'Delete deadline'}
        </button>
      </div>
    </dialog>
  )
}
