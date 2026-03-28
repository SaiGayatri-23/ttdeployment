import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CourseDetails from "./pages/CourseDetails";
import RegisterCourse from "./pages/RegisterCourse";
import MyCourses from "./pages/MyCourses";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import PrivateRoute from "./PrivateRoute";
import RoleSelect from "./pages/RoleSelect";

function AdminRoute({ children }) {
  const raw = localStorage.getItem("admin");
  if (!raw) return <Navigate to="/admin-login" replace />;
  try {
    const admin = JSON.parse(raw);
    if (!admin.email) return <Navigate to="/admin-login" replace />;
    return children;
  } catch {
    return <Navigate to="/admin-login" replace />;
  }
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing — Role Selector */}
        <Route path="/" element={<RoleSelect />} />

        {/* Student routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/course-details/:id" element={<PrivateRoute><CourseDetails /></PrivateRoute>} />
        <Route path="/register-course/:id" element={<PrivateRoute><RegisterCourse /></PrivateRoute>} />
        <Route path="/mycourses" element={<PrivateRoute><MyCourses /></PrivateRoute>} />

        {/* Admin routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-register" element={<AdminRegister />} />
        <Route path="/admin-dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;


