
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AccreditorDashboard from "./pages/accreditor/AccreditorDashboard";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import Register from "./pages/auth/Register";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/accreditor/dashboard" element={<AccreditorDashboard />} />
      <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
