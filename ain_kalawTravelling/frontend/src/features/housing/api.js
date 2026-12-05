import { siteUrl } from '../../sitePaths.js'

export async function fetchHousing({ id, signal }) {
  const path = id === undefined ? '/api/housing' : `/api/housing/${encodeURIComponent(id)}`
  const response = await fetch(siteUrl(path), { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) {
    const error = new Error('Could not load housing listings.')
    error.status = response.status
    throw error
  }
  return response.json()
}
