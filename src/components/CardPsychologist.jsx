import { useState } from "react";
import ScheduleModal from "./ScheduleModal";

export default function CardPsychologist({ psychologist }) {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="card-psi">
        <h3>{psychologist.user?.name}</h3>

        <p><strong>Especialidade:</strong> {psychologist.specialty}</p>
        <p><strong>Cidade:</strong> {psychologist.user?.city}</p>
        <p><strong>Atendimento:</strong> {psychologist.attendanceType}</p>

        <button
          className="btn btn--primary"
          onClick={() => setOpenModal(true)}
        >
          Agendar consulta
        </button>
      </div>

      {openModal && (
        <ScheduleModal
          psychologist={psychologist}
          onClose={() => setOpenModal(false)}
        />
      )}
    </>
  );
}