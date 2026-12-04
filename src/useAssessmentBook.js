import { useCallback, useEffect, useRef, useState } from 'react'
import { assessmentApi, requestMessage } from './assessmentApi.js'

export function useAssessmentBook() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [failure, setFailure] = useState('')
  const request = useRef(null)

  const refresh = useCallback(async () => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setLoading(true)
    setFailure('')
    try {
      const { data } = await assessmentApi.get('/assessments', { signal: controller.signal })
      if (!Array.isArray(data)) throw new Error('Invalid coursework response')
      if (!controller.signal.aborted) setEntries(data)
    } catch (error) {
      if (!controller.signal.aborted) setFailure(requestMessage(error))
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    return () => request.current?.abort()
  }, [refresh])

  async function saveEntry(values, entryId) {
    const { data } = entryId
      ? await assessmentApi.put(`/assessments/${entryId}`, values)
      : await assessmentApi.post('/assessments', values)
    request.current?.abort()
    setLoading(false)
    setEntries((previous) => [...previous.filter((entry) => entry._id !== data._id), data])
    await refresh()
    return data
  }

  async function removeEntry(entryId) {
    await assessmentApi.delete(`/assessments/${entryId}`)
    request.current?.abort()
    setLoading(false)
    setEntries((previous) => previous.filter((entry) => entry._id !== entryId))
    await refresh()
  }

  return { entries, loading, failure, refresh, saveEntry, removeEntry }
}
