
import { Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/login"
        element={<h1>ARCMS Login Page</h1>}
      />

      <Route
        path="/dashboard"
        element={<h1>ARCMS Dashboard</h1>}
      />

      <Route
        path="*"
        element={<h1>404 - Page Not Found</h1>}
      />
    </Routes>
  )
}

export default App
