import { useState } from "react";
import api from "../services/api";

export default function ScheduleModal({ psychologist, onClose }) {
  const [date, setDate] = useState("");
  const [attendanceType, setAttendanceType] = useState("ONLINE");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post("/appointments", {
        psychologistId: psychologist.id,
        date,
        attendanceType,
      });

      setMessage("Consulta agendada com sucesso!");
    } catch (err) {
      setMessage("Erro ao agendar consulta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Agendar consulta</h2>

        <form onSubmit={handleSubmit}>
          <label>Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Tipo de atendimento</label>
          <select
            value={attendanceType}
            onChange={(e) => setAttendanceType(e.target.value)}
          >
            <option value="ONLINE">Online</option>
            <option value="PRESENTIAL">Presencial</option>
          </select>

          {message && <p className="modal-msg">{message}</p>}

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn--ghost">
              Cancelar
            </button>

            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? "Agendando..." : "Confirmar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}