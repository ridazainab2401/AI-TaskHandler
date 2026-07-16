const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}

export const api = {
  health: () => request('/health'),
  getNotes: () => request('/notes'),
  addNote: (text, mood) =>
    request('/notes', { method: 'POST', body: JSON.stringify({ text, mood }) }),
  ask: (question) =>
    request('/ask', { method: 'POST', body: JSON.stringify({ question }) }),
  exportNote: (id) => request(`/notes/${id}/export`),
}
