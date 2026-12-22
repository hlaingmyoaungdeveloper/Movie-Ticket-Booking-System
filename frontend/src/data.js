import { useCallback, useEffect, useState } from 'react'

export function errorMessage(error, fallback) {
  const message = error?.response?.data?.message
  return typeof message === 'string' && message.trim() ? message : fallback
}
export async function getAllPages(api) {
  const response = await api.getAll()
  const first = response.data?.data
  const result = [...(first?.data || [])]
  for (let page = 1; page < (first?.totalPages || 1); page++) {
    const next = await api.getAll(page)
    result.push(...(next.data?.data?.data || []))
  }
  return result
}
export function useData(loader, fallback) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [revision, setRevision] = useState(0)
  const reload = useCallback(() => setRevision(n => n + 1), [])
  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    loader().then(result => { if (active) setData(result) }).catch(err => {
      if (active) setError(errorMessage(err, fallback))
    }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [loader, fallback, revision])
  return { data, loading, error, reload }
}
export const money = value => '$' + Number(value || 0).toFixed(2)
export const dateTime = value => value ? new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '—'
export const time = value => value ? new Date(value).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '—'

