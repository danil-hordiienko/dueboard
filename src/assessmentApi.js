import axios from 'axios'

export const assessmentApi = axios.create({ baseURL: '/api', timeout: 12000 })

export function requestMessage(error) {
  const field_errors = error.response?.data?.fields
  if (field_errors) return Object.values(field_errors)[0]
  if (typeof error.response?.data?.error === 'string') return error.response.data.error
  if (error.code === 'ECONNABORTED')
    return 'The request timed out. Check your connection and try again.'
  return 'Could not reach the coursework server. Check that it is running and try again.'
}
