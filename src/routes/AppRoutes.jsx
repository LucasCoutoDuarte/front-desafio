import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "../components/Layout";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../context/useAuth";
import Appointments from "../pages/Appointments";
import Approvals from "../pages/Approvals";
import Dashboard from "../pages/Dashboard";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Profile from "../pages/Profile";
import Register from "../pages/Register";
import Requests from "../pages/Requests";

// cada perfil começa pela tela que mais usa
function StartPage() {
  const { user } = useAuth();

  if (user.role === "PSYCHOLOGIST") return <Navigate to="/requests" replace />;
  if (user.role === "ADMIN") return <Navigate to="/admin" replace />;

  return <Dashboard />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* protegidas */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<StartPage />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
          <Route path="/admin" element={<Approvals />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
