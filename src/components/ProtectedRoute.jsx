import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import Button from "./Button";

export default function ProtectedRoute({ roles }) {
  const { user, status, retry } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <p className="container page" role="status">Carregando sua conta...</p>;
  }

  if (status === "error") {
    return (
      <div className="container page">
        <div className="notice" role="alert">
          <p>Não foi possível carregar sua conta. Verifique sua conexão.</p>
          <Button onClick={retry}>Tentar de novo</Button>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
