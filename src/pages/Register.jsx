import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    role: "PATIENT",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Erro ao cadastrar");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Cadastro</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Nome" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" type="password" placeholder="Senha" onChange={handleChange} />
          <input name="phone" placeholder="Telefone" onChange={handleChange} />
          <input name="city" placeholder="Cidade" onChange={handleChange} />

          <select name="role" onChange={handleChange}>
            <option value="PATIENT">Paciente</option>
            <option value="PSYCHOLOGIST">Psicólogo</option>
          </select>

          {error && <p className="error">{error}</p>}

          <button type="submit">Cadastrar</button>
        </form>
      </div>
    </div>
  );
}