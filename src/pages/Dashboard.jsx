import { useEffect, useState } from "react";
import api from "../services/api";
import CardPsychologist from "../components/CardPsychologist";

export default function Dashboard() {
  const [psychologists, setPsychologists] = useState([]);

  useEffect(() => {
    async function fetchPsychologists() {
      const res = await api.get("/psychologists");
      setPsychologists(res.data);
    }

    fetchPsychologists();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Psicólogos disponíveis</h2>

      <div style={{ display: "grid", gap: "20px" }}>
        {psychologists.map((p) => (
          <CardPsychologist key={p.id} psychologist={p} />
        ))}
      </div>
    </div>
  );
}