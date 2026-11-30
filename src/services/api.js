const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) throw new Error(`API request failed (${response.status})`)
  return response.json()
}

export const api = {
  cameras: {
    list: () => request('/cameras'),
    register: (camera) => request('/cameras', { method: 'POST', body: JSON.stringify(camera) }),
  },
  incidents: {
    list: (params = '') => request(`/incidents${params}`),
    get: (id) => request(`/incidents/${id}`),
  },
  video: {
    analyze: (formData) => fetch(`${API_BASE_URL}/analyze-video`, { method: 'POST', body: formData }).then((r) => r.ok ? r.json() : Promise.reject(new Error('Video analysis failed'))),
  },
  analytics: { summary: () => request('/analytics') },
  reports: { generate: (payload) => request('/reports', { method: 'POST', body: JSON.stringify(payload) }) },
}

export { API_BASE_URL }
