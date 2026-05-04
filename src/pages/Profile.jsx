import { useEffect, useState } from "react";
import api from "../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchProfile() {
      const res = await api.get("/users/profile");
      setUser(res.data);
    }

    fetchProfile();
  }, []);

  if (!user) return <p>Carregando...</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Perfil</h2>

      <p><strong>Nome:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Cidade:</strong> {user.city}</p>
      <p><strong>Tipo:</strong> {user.role}</p>
    </div>
  );
}