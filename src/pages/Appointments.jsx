import { useEffect, useState } from "react";
import api from "../services/api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    async function fetchAppointments() {
      const res = await api.get("/appointments");
      setAppointments(res.data);
    }

    fetchAppointments();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Consultas</h2>

      {appointments.map((a) => (
        <div key={a.id} style={{ marginBottom: "10px" }}>
          <p>Data: {new Date(a.date).toLocaleDateString()}</p>
          <p>Status: {a.status}</p>
        </div>
      ))}
    </div>
  );
}