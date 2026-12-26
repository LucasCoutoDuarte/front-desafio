import Button from "../components/Button";
import Contact from "../components/Contact";
import ListView from "../components/ListView";
import PageHeader from "../components/PageHeader";
import StatusFilter from "../components/StatusFilter";
import { useAction } from "../hooks/useAction";
import { useFilters } from "../hooks/useFilters";
import { useList } from "../hooks/useList";
import api from "../services/api";
import { attendanceTypes } from "../utils/labels";

export default function Approvals() {
  const [filters, setFilters] = useFilters();
  const list = useList("/admin/psychologists", { limit: 12, ...filters });
  const { run, pending, error } = useAction();

  const setApproval = (psychologist) =>
    run(async () => {
      await api.put(`/admin/psychologists/${psychologist.id}/approval`, {
        approved: !psychologist.approved,
      });
      list.reload();
    });

  return (
    <div className="container page">
      <PageHeader title="Aprovação de psicólogos">
        Confira o CRP antes de aprovar. Só aprovados aparecem para os pacientes.
      </PageHeader>

      <StatusFilter
        label="Filtrar por aprovação"
        options={{ false: "Em análise", true: "Aprovados" }}
        value={filters.approved}
        onChange={(approved) => setFilters({ approved })}
      />

      {error && <p className="alert alert--error" role="alert">{error}</p>}

      <ListView
        list={list}
        onPageChange={(page) => setFilters({ page })}
        empty={<p>Nenhum cadastro por aqui.</p>}
        renderItem={(psychologist) => (
          <article className="card">
            <span className={`badge badge--${psychologist.approved ? "good" : "wait"}`}>
              {psychologist.approved ? "Aprovado" : "Em análise"}
            </span>
            <h2>{psychologist.user.name}</h2>
            <p className="card__lead">
              CRP {psychologist.crp}, {psychologist.specialty}
            </p>
            <p>
              {psychologist.user.city}, {attendanceTypes[psychologist.attendanceType].toLowerCase()}
            </p>
            <Contact person={psychologist.user} />
            <Button
              variant={psychologist.approved ? "outline" : "primary"}
              disabled={pending}
              onClick={() => setApproval(psychologist)}
            >
              {psychologist.approved ? "Remover aprovação" : "Aprovar"}
            </Button>
          </article>
        )}
      />
    </div>
  );
}
