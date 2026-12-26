import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../components/Button";
import CardPsychologist from "../components/CardPsychologist";
import Field from "../components/Field";
import ListView from "../components/ListView";
import PageHeader from "../components/PageHeader";
import ScheduleModal from "../components/ScheduleModal";
import { useFilters } from "../hooks/useFilters";
import { useList } from "../hooks/useList";
import { attendanceTypes } from "../utils/labels";

const noFilters = { specialty: "", city: "", attendanceType: "" };

export default function Dashboard() {
  const [filters, setFilters] = useFilters();
  const list = useList("/psychologists", { limit: 12, ...filters });
  const [selected, setSelected] = useState(null);

  const { register, handleSubmit } = useForm({ values: { ...noFilters, ...filters } });

  const onSubmit = ({ specialty, city, attendanceType }) =>
    setFilters({ specialty: specialty.trim(), city: city.trim(), attendanceType });

  return (
    <div className="container page">
      <PageHeader title="Psicólogos disponíveis">
        Todos são voluntários e tiveram o cadastro conferido pela equipe.
      </PageHeader>

      <form className="filters" role="search" onSubmit={handleSubmit(onSubmit)}>
        <Field label="Especialidade" placeholder="Ex.: trauma" {...register("specialty")} />
        <Field label="Cidade" placeholder="Ex.: Porto Alegre" {...register("city")} />
        <Field label="Atendimento" as="select" {...register("attendanceType")}>
          <option value="">Qualquer um</option>
          <option value="ONLINE">{attendanceTypes.ONLINE}</option>
          <option value="PRESENTIAL">{attendanceTypes.PRESENTIAL}</option>
        </Field>
        <Button type="submit">Buscar</Button>
      </form>

      <ListView
        list={list}
        onPageChange={(page) => setFilters({ page })}
        empty={
          <>
            <p>Nenhum psicólogo encontrado com esses filtros.</p>
            <Button variant="outline" onClick={() => setFilters(noFilters)}>
              Limpar filtros
            </Button>
          </>
        }
        renderItem={(psychologist) => (
          <CardPsychologist
            psychologist={psychologist}
            onSchedule={() => setSelected(psychologist)}
          />
        )}
      />

      {selected && (
        <ScheduleModal psychologist={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
