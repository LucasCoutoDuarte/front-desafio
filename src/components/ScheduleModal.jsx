import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useAction } from "../hooks/useAction";
import api from "../services/api";
import { formatDateTime, toInputDateTime } from "../utils/dates";
import { attendanceTypes } from "../utils/labels";
import Button from "./Button";
import Field from "./Field";
import Modal from "./Modal";

export default function ScheduleModal({ psychologist, onClose }) {
  const options =
    psychologist.attendanceType === "BOTH"
      ? ["ONLINE", "PRESENTIAL"]
      : [psychologist.attendanceType];

  const { register, handleSubmit, formState } = useForm({
    defaultValues: { date: "", attendanceType: options[0], notes: "" },
  });
  const { run, pending, error } = useAction();
  const [booked, setBooked] = useState(null);
  const [minDate] = useState(() => toInputDateTime(new Date()));

  const onSubmit = ({ date, attendanceType, notes }) =>
    run(async () => {
      const { data } = await api.post("/appointments", {
        psychologistId: psychologist.id,
        // a API exige o fuso horário, que o campo do navegador não informa
        date: new Date(date).toISOString(),
        attendanceType,
        notes,
      });
      setBooked(data.appointment);
    });

  if (booked) {
    return (
      <Modal title="Consulta agendada" onClose={onClose}>
        <p role="status">
          {formatDateTime(booked.date)}, com {psychologist.user.name}. Agora é só aguardar a
          confirmação.
        </p>
        <div className="modal__actions">
          <Button variant="ghost" onClick={onClose}>
            Fechar
          </Button>
          <Link to="/appointments" className="btn btn--primary">
            Ver minhas consultas
          </Link>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="Agendar consulta" onClose={onClose}>
      <p>
        {psychologist.user.name}, {psychologist.specialty}. A consulta dura 60 minutos.
      </p>

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Field
          label="Data e horário"
          type="datetime-local"
          min={minDate}
          error={formState.errors.date?.message}
          {...register("date", {
            required: "Escolha a data e o horário",
            validate: (value) =>
              new Date(value) > new Date() || "Escolha um horário no futuro",
          })}
        />

        <Field label="Tipo de atendimento" as="select" {...register("attendanceType")}>
          {options.map((option) => (
            <option key={option} value={option}>
              {attendanceTypes[option]}
            </option>
          ))}
        </Field>

        <Field
          label="Observações (opcional)"
          as="textarea"
          rows={3}
          maxLength={1000}
          {...register("notes")}
        />

        {error && <p className="alert alert--error" role="alert">{error}</p>}

        <div className="modal__actions">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Agendando..." : "Confirmar"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
