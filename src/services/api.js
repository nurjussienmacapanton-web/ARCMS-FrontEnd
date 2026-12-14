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

const DEMO_USERS = [
  {
    id: 1,
    fullName: 'OQAMS Administrator',
    username: 'oqams_admin',
    email: 'oqams.admin@msunaawan.edu.ph',
    role: 'ADMIN',
    roleLabel: 'OQAMS Personnel',
    status: 'ACTIVE',
    statusLabel: 'Active',
    office: 'Office of the Quality Assurance and Management System',
    program: 'All CBIT programs',
    programs: [],
    institution: 'Mindanao State University at Naawan',
  },
  {
    id: 2,
    fullName: 'Nur Jussien',
    username: 'nurjussien.admin',
    email: 'nurjussien@msunaawan.edu.ph',
    role: 'ADMIN',
    roleLabel: 'OQAMS Personnel',
    status: 'ACTIVE',
    statusLabel: 'Active',
    office: 'Office of the Quality Assurance and Management System',
    program: 'All CBIT programs',
    programs: [],
    institution: 'Mindanao State University at Naawan',
  },
  {
    id: 3,
    fullName: 'Nur Jussien',
    username: 'nurjussien.faculty',
    email: 'nurjussien@msunaawan.edu.ph',
    role: 'FACULTY',
    roleLabel: 'CBIT Faculty',
    status: 'ACTIVE',
    statusLabel: 'Active',
    employeeId: 'CBIT-2026-010',
    department: 'Information Technology',
    program: 'BSIT',
    programs: ['BSIT'],
    institution: 'Mindanao State University at Naawan',
  },
  {
    id: 4,
    fullName: 'Nur Jussien',
    username: 'nurjussien.accreditor',
    email: 'nurjussien@msunaawan.edu.ph',
    role: 'ACCREDITOR',
    roleLabel: 'AACCUP Accreditor',
    status: 'ACTIVE',
    statusLabel: 'Active',
    office: 'AACCUP Accreditation Team',
    program: 'BSIT',
    programs: ['BSIT', 'BSHM', 'BSHRM', 'BSMM'],
    institution: 'Mindanao State University at Naawan',
  },
  {
    id: 5,
    fullName: 'Juan Dela Cruz',
    username: 'j.delacruz',
    email: 'juan.delacruz@msunaawan.edu.ph',
    role: 'FACULTY',
    roleLabel: 'CBIT Faculty',
    status: 'ACTIVE',
    statusLabel: 'Active',
    employeeId: 'CBIT-2026-001',
    department: 'Information Technology',
    program: 'BSIT',
    programs: ['BSIT'],
    institution: 'Mindanao State University at Naawan',
  },
  {
    id: 6,
    fullName: 'Angela Ramos',
    username: 'a.ramos',
    email: 'angela.ramos@msunaawan.edu.ph',
    role: 'ACCREDITOR',
    roleLabel: 'AACCUP Accreditor',
    status: 'ACTIVE',
    statusLabel: 'Active',
    office: 'AACCUP Accreditation Team',
    program: 'BSIT',
    programs: ['BSIT', 'BSHM'],
    institution: 'Mindanao State University at Naawan',
  },
]

const isNetworkError = (err) => !err?.response

function mapModeToRole(mode) {
  const m = String(mode || '').toLowerCase()
  if (m === 'admin') return 'ADMIN'
  if (m === 'accreditor') return 'ACCREDITOR'
  return 'FACULTY'
}

export const authApi = {
  async login(payload) {
    try {
      return await api.post('/auth/login', payload)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      const id = String(payload?.username || '').trim().toLowerCase()
      const role = mapModeToRole(payload?.mode)
      const matched =
        DEMO_USERS.find(
          (u) =>
            u.role === role &&
            (u.email.toLowerCase() === id || u.username.toLowerCase() === id)
        ) ||
        DEMO_USERS.find(
          (u) => u.email.toLowerCase() === id || u.username.toLowerCase() === id
        )

      if (!matched || payload?.password !== 'password123') {
        const error = new Error('Invalid username/email or password.')
        error.response = { data: { error: 'Invalid username/email or password.' } }
        throw error
      }
      if (matched.role !== role) {
        const error = new Error(`This account is registered as ${matched.role}.`)
        error.response = {
          data: {
            error: `This account is registered as ${matched.role}. Please use the matching sign-in mode.`,
          },
        }
        throw error
      }
      return { data: { token: 'arcms-demo-token', user: matched } }
    }
  },
  async register(payload) {
    try {
      return await api.post('/auth/register', payload)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return {
        data: {
          message: 'Registration submitted for OQAMS approval.',
          user: { fullName: payload?.fullName, email: payload?.email, status: 'PENDING' },
        },
      }
    }
  },
  async me() {
    try {
      return await api.get('/auth/me')
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { user: getStoredUser() } }
    }
  },
  async updateProfile(payload) {
    try {
      return await api.put('/auth/profile', payload)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      const updated = { ...(getStoredUser() || {}), ...payload }
      return { data: { message: 'Profile updated.', user: updated } }
    }
  },
  async changePassword(payload) {
    try {
      return await api.post('/auth/change-password', payload)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Password updated successfully.' } }
    }
  },
  async forgotPassword(email) {
    try {
      return await api.post('/auth/forgot-password', { email })
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return {
        data: {
          message: 'Password reset approved.',
          request: { id: Date.now(), email, status: 'Approved', resetToken: 'demo-reset' },
        },
      }
    }
  },
  async resetPassword(payload) {
    try {
      return await api.post('/auth/reset-password', payload)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Password changed successfully.' } }
    }
  },
}

export const usersApi = {
  async list(params) {
    try {
      return await api.get('/users', { params })
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return {
        data: {
          users: DEMO_USERS,
          summary: {
            registeredAccounts: DEMO_USERS.length,
            activeAccounts: DEMO_USERS.length,
            cbitPrograms: 4,
            pendingRequests: 2,
          },
        },
      }
    }
  },
  update: (id, payload) => api.patch(`/users/${id}`, payload),
  async updatePrograms(id, programs) {
    try {
      return await api.put(`/users/${id}/programs`, { programs })
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Program assignments updated.' } }
    }
  },
  async approvals(params) {
    try {
      return await api.get('/account-approvals', { params })
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return {
        data: {
          requests: [
            {
              id: 101,
              fullName: 'Sample Faculty',
              username: 'sample.faculty',
              email: 'sample.faculty@msunaawan.edu.ph',
              roleLabel: 'CBIT Faculty',
              program: 'BSIT',
              document: 'Institutional ID',
              submitted: '2026-12-10',
              status: 'Pending',
              reason: '',
            },
            {
              id: 102,
              fullName: 'Dr. Lorna Bautista',
              username: 'l.bautista',
              email: 'lorna.bautista@aaccup.org.ph',
              roleLabel: 'AACCUP Accreditor',
              program: 'BSHM',
              document: 'AACCUP Appointment Letter',
              submitted: '2026-12-11',
              status: 'Pending',
              reason: '',
            },
          ],
        },
      }
    }
  },
  async approveAccount(id, payload) {
    try {
      return await api.post(`/account-approvals/${id}/approve`, payload)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Account approved.' } }
    }
  },
  async rejectAccount(id, reason) {
    try {
      return await api.post(`/account-approvals/${id}/reject`, { reason })
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Account rejected.' } }
    }
  },
  async passwordResets() {
    try {
      return await api.get('/password-resets')
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return {
        data: {
          requests: [
            {
              id: 201,
              email: 'carlo.santos@msunaawan.edu.ph',
              user: { fullName: 'Carlo Santos', username: 'c.santos' },
              date: '2026-12-12',
              status: 'Pending',
            },
          ],
        },
      }
    }
  },
  async approvePasswordReset(id) {
    try {
      return await api.post(`/password-resets/${id}/approve`)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Password reset approved.' } }
    }
  },
  async rejectPasswordReset(id) {
    try {
      return await api.post(`/password-resets/${id}/reject`)
    } catch (err) {
      if (!isNetworkError(err)) throw err
      return { data: { message: 'Password reset rejected.' } }
    }
  },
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
