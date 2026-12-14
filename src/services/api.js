import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const TOKEN_KEY = 'arcms_token'
const USER_KEY = 'arcms_user'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function setAuthSession(token, user) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getApiError(err, fallback = 'Something went wrong. Please try again.') {
  return err?.response?.data?.error || err?.message || fallback
}

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
  me: () => api.get('/auth/me'),
  updateProfile: (payload) => api.put('/auth/profile', payload),
  changePassword: (payload) => api.post('/auth/change-password', payload),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
}

export const usersApi = {
  list: (params) => api.get('/users', { params }),
  update: (id, payload) => api.patch(`/users/${id}`, payload),
  updatePrograms: (id, programs) => api.put(`/users/${id}/programs`, { programs }),
  approvals: (params) => api.get('/account-approvals', { params }),
  approveAccount: (id, payload) => api.post(`/account-approvals/${id}/approve`, payload),
  rejectAccount: (id, reason) => api.post(`/account-approvals/${id}/reject`, { reason }),
  passwordResets: () => api.get('/password-resets'),
  approvePasswordReset: (id) => api.post(`/password-resets/${id}/approve`),
  rejectPasswordReset: (id) => api.post(`/password-resets/${id}/reject`),
}

export const programsApi = {
  list: () => api.get('/programs'),
  areas: () => api.get('/programs/areas'),
  get: (code) => api.get(`/programs/${code}`),
  promote: (code, payload) => api.post(`/programs/${code}/promote`, payload),
}

export const checklistApi = {
  listIndicators: (params) => api.get('/checklist/indicators', { params }),
  createIndicator: (payload) => api.post('/checklist/indicators', payload),
  updateIndicator: (id, payload) => api.put(`/checklist/indicators/${id}`, payload),
  deleteIndicator: (id) => api.delete(`/checklist/indicators/${id}`),
  markReused: (id, isReused = true) =>
    api.patch(`/checklist/indicators/${id}/reuse`, { isReused }),
}

export const evidenceApi = {
  list: (params) => api.get('/evidence', { params }),
  upload: (formData) =>
    api.post('/evidence', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  markViewed: (id) => api.patch(`/evidence/${id}/view`),
  review: (id, payload) => api.patch(`/evidence/${id}/review`, payload),
  remove: (id) => api.delete(`/evidence/${id}`),
  listRequests: (params) => api.get('/evidence/requests', { params }),
  createRequest: (payload) => api.post('/evidence/requests', payload),
}

export const revisionsApi = {
  list: (params) => api.get('/revisions', { params }),
  resubmit: (id, note) => api.post(`/revisions/${id}/resubmit`, { note }),
  resolve: (id) => api.post(`/revisions/${id}/resolve`),
}

export const ratingsApi = {
  getInternal: (program) => api.get('/ratings/internal', { params: { program } }),
  saveInternal: (program, ratings) => api.post('/ratings/internal', { program, ratings }),
  getAreas: (program) => api.get('/ratings/areas', { params: { program } }),
  saveArea: (payload) => api.post('/ratings/areas', payload),
  getFaculty: (params) => api.get('/ratings/faculty', { params }),
  saveFaculty: (payload) => api.post('/ratings/faculty', payload),
}

export const reportsApi = {
  generate: (type, params) => api.get(`/reports/${type}`, { params }),
}

export const notificationsApi = {
  list: () => api.get('/notifications'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch('/notifications/read-all'),
  dismiss: (id) => api.delete(`/notifications/${id}`),
}

export default api
