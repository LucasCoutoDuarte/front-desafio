import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__dot" />
        <span className="navbar__logo">ApoioBem</span>
      </div>

      <div className="navbar__links">
        <Link to="/">Home</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
      </div>

      <div className="navbar__actions">
        {user ? (
          <>
            <span>{user.name}</span>
            <button className="btn btn--ghost" onClick={logout}>
              Sair
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn--ghost">
              Entrar
            </Link>
            <Link to="/register" className="btn btn--primary">
              Cadastrar
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}