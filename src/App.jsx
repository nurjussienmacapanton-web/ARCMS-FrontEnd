import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/auth/Login'
import AdminLogin from './pages/auth/AdminLogin'
import Register from './pages/auth/Register'
import AdminDashboard from './pages/admin/AdminDashboard'
import AccreditorDashboard from './pages/accreditor/AccreditorDashboard'
import FacultyDashboard from './pages/faculty/FacultyDashboard'
import { getAuthToken, getStoredUser } from './services/api'

function AdminRoute({ children }) {
  const token = getAuthToken()
  const user = getStoredUser()
  if (!token || user?.role !== 'ADMIN') {
    return <Navigate to="/admin/login" replace />
  }
  return children
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route path="/accreditor/dashboard" element={<AccreditorDashboard />} />
      <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  )
}

export default App
