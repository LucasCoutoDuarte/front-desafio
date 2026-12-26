import { useState } from "react";
import { Leaf, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import Button from "./Button";

const linksByRole = {
  PATIENT: [
    ["/dashboard", "Psicólogos"],
    ["/appointments", "Consultas"],
    ["/requests", "Pedidos de ajuda"],
  ],
  PSYCHOLOGIST: [
    ["/requests", "Pedidos de ajuda"],
    ["/appointments", "Consultas"],
  ],
  ADMIN: [
    ["/admin", "Aprovações"],
    ["/requests", "Pedidos de ajuda"],
    ["/appointments", "Consultas"],
  ],
};

export default function Navbar() {
  const { user, status, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={close}>
          <Leaf aria-hidden="true" /> ApoioBem
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav id="menu" className={`navbar__menu ${open ? "is-open" : ""}`}>
          {user ? (
            <>
              {linksByRole[user.role].map(([to, text]) => (
                <NavLink key={to} to={to} onClick={close}>
                  {text}
                </NavLink>
              ))}
              <NavLink to="/profile" className="navbar__user" onClick={close}>
                {user.name.split(" ")[0]}
              </NavLink>
              <Button variant="outline" onClick={() => { close(); logout(); }}>
                Sair
              </Button>
            </>
          ) : (
            status !== "loading" && (
              <>
                <Link to="/login" onClick={close}>Entrar</Link>
                <Link to="/register" className="btn btn--primary" onClick={close}>
                  Cadastrar
                </Link>
              </>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
