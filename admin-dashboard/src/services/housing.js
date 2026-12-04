import { apiRequest } from './api.js'

// The editor loads the public listings and saves changes through the protected admin API.
export const housingApi = {
  list: () => apiRequest('/api/housing'),
  // `form` is a FormData so images can be uploaded together with the fields.
  create: (form) => apiRequest('/api/admin/housing', { method: 'POST', body: form }),
  update: (id, form) => {
    form.append('_method', 'PUT') // PHP only parses multipart bodies on POST
    return apiRequest(`/api/admin/housing/${id}`, { method: 'POST', body: form })
  },
  remove: (id) => apiRequest(`/api/admin/housing/${id}`, { method: 'DELETE' }),
}
