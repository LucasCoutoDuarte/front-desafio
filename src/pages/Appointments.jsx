import { useState } from "react";
import { Link } from "react-router-dom";
import Badge from "../components/Badge";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModal";
import Contact from "../components/Contact";
import ListView from "../components/ListView";
import PageHeader from "../components/PageHeader";
import StatusFilter from "../components/StatusFilter";
import { useAuth } from "../context/useAuth";
import { useAction } from "../hooks/useAction";
import { useFilters } from "../hooks/useFilters";
import { useList } from "../hooks/useList";
import api from "../services/api";
import { formatDateTime } from "../utils/dates";
import { appointmentStatus, attendanceTypes } from "../utils/labels";

export default function Appointments() {
  const { user } = useAuth();
  const [filters, setFilters] = useFilters();
  const list = useList("/appointments", { limit: 12, ...filters });
  const { run, pending, error } = useAction();
  const [canceling, setCanceling] = useState(null);

  const isPatient = user.role === "PATIENT";

  const changeStatus = async (appointment, status) => {
    await api.put(`/appointments/${appointment.id}/status`, { status });
    list.reload();
  };

  const renderAppointment = (appointment) => {
    const { status, patient, psychologist } = appointment;
    const active = ["PENDING", "CONFIRMED"].includes(status);

    return (
      <article className="card">
        <Badge value={status} labels={appointmentStatus} />
        <h2>{formatDateTime(appointment.date)}</h2>
        <p className="card__lead">
          {user.role === "ADMIN"
            ? `${patient.name} com ${psychologist.user.name}`
            : (isPatient ? psychologist.user : patient).name}
          , {attendanceTypes[appointment.attendanceType].toLowerCase()}
        </p>
        {appointment.notes && <p>{appointment.notes}</p>}
        {active && user.role !== "ADMIN" && (
          <Contact person={isPatient ? psychologist.user : patient} />
        )}

        {isPatient && active && (
          <Button variant="outline" onClick={() => setCanceling(appointment)}>
            Cancelar consulta
          </Button>
        )}
        {user.role === "PSYCHOLOGIST" && status === "PENDING" && (
          <Button
            disabled={pending}
            onClick={() => run(() => changeStatus(appointment, "CONFIRMED"))}
          >
            Confirmar
          </Button>
        )}
        {user.role === "PSYCHOLOGIST" && status === "CONFIRMED" && (
          <Button
            disabled={pending}
            onClick={() => run(() => changeStatus(appointment, "COMPLETED"))}
          >
            Marcar como finalizada
          </Button>
        )}
      </article>
    );
  };

  return (
    <div className="container page">
      <PageHeader title="Consultas" />

      <StatusFilter
        label="Filtrar por situação"
        all="Todas"
        options={appointmentStatus}
        value={filters.status}
        onChange={(status) => setFilters({ status })}
      />

      {error && <p className="alert alert--error" role="alert">{error}</p>}

      <ListView
        list={list}
        onPageChange={(page) => setFilters({ page })}
        empty={
          <>
            <p>Nenhuma consulta por aqui.</p>
            {isPatient && (
              <Link to="/dashboard" className="btn btn--primary">
                Encontrar um psicólogo
              </Link>
            )}
          </>
        }
        renderItem={renderAppointment}
      />

      {canceling && (
        <ConfirmModal
          title="Cancelar consulta?"
          text={`A consulta de ${formatDateTime(canceling.date)} será cancelada e o horário ficará livre.`}
          confirmLabel="Cancelar consulta"
          onConfirm={() => changeStatus(canceling, "CANCELED")}
          onClose={() => setCanceling(null)}
        />
      )}
    </div>
  );
}
