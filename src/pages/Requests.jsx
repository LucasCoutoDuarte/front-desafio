import { useState } from "react";
import Badge from "../components/Badge";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModal";
import Contact from "../components/Contact";
import ListView from "../components/ListView";
import PageHeader from "../components/PageHeader";
import RequestModal from "../components/RequestModal";
import StatusFilter from "../components/StatusFilter";
import { useAuth } from "../context/useAuth";
import { useAction } from "../hooks/useAction";
import { useFilters } from "../hooks/useFilters";
import { useList } from "../hooks/useList";
import api from "../services/api";
import { formatDate } from "../utils/dates";
import { requestStatus, urgencyLevels } from "../utils/labels";

const descriptions = {
  PATIENT: "Conte o que está acontecendo e um psicólogo voluntário assume o seu caso.",
  PSYCHOLOGIST: "Os casos mais urgentes aparecem primeiro. O contato é liberado quando você assume.",
  ADMIN: "Todos os pedidos, dos mais urgentes para os menos urgentes.",
};

function RequestList() {
  const { user } = useAuth();
  const [filters, setFilters] = useFilters();
  const list = useList("/requests", { limit: 12, ...filters });
  const { run, pending, error } = useAction();
  const [creating, setCreating] = useState(false);
  const [closing, setClosing] = useState(null);

  const isPatient = user.role === "PATIENT";

  const changeStatus = async (request, status) => {
    await api.put(`/requests/${request.id}`, { status });
    list.reload();
  };

  const renderRequest = (request) => {
    const { status, patient } = request;
    const isMine = isPatient || request.psychologistId === user.psychologist?.id;
    const canClose = status !== "CLOSED" && (isMine || user.role === "ADMIN");

    return (
      <article className="card">
        <div className="card__badges">
          <Badge value={request.urgencyLevel} labels={urgencyLevels} />
          <Badge value={status} labels={requestStatus} />
        </div>
        {!isPatient && (
          <h2>
            {patient.name}, {patient.city}
          </h2>
        )}
        <p className="card__text">{request.description}</p>
        <p className="card__meta">Pedido em {formatDate(request.createdAt)}</p>
        {!isPatient && status === "IN_PROGRESS" && patient.email && (
          <Contact person={patient} />
        )}

        {user.role === "PSYCHOLOGIST" && status === "OPEN" && (
          <Button
            disabled={pending}
            onClick={() => run(() => changeStatus(request, "IN_PROGRESS"))}
          >
            Assumir caso
          </Button>
        )}
        {canClose && (
          <Button variant="outline" onClick={() => setClosing(request)}>
            Encerrar pedido
          </Button>
        )}
      </article>
    );
  };

  return (
    <>
      <PageHeader
        title="Pedidos de ajuda"
        action={isPatient && <Button onClick={() => setCreating(true)}>Pedir ajuda</Button>}
      >
        {descriptions[user.role]}
      </PageHeader>

      <StatusFilter
        label="Filtrar por situação"
        options={requestStatus}
        value={filters.status}
        onChange={(status) => setFilters({ status })}
      />

      {error && <p className="alert alert--error" role="alert">{error}</p>}

      <ListView
        list={list}
        onPageChange={(page) => setFilters({ page })}
        empty={<p>Nenhum pedido por aqui.</p>}
        renderItem={renderRequest}
      />

      {creating && (
        <RequestModal onCreated={list.reload} onClose={() => setCreating(false)} />
      )}
      {closing && (
        <ConfirmModal
          title="Encerrar pedido?"
          text="O pedido sai da fila e não pode ser reaberto."
          confirmLabel="Encerrar pedido"
          onConfirm={() => changeStatus(closing, "CLOSED")}
          onClose={() => setClosing(null)}
        />
      )}
    </>
  );
}

export default function Requests() {
  const { user, retry } = useAuth();

  return (
    <div className="container page">
      {user.role === "PSYCHOLOGIST" && !user.psychologist.approved ? (
        <>
          <PageHeader title="Cadastro em análise" />
          <div className="notice">
            <p>
              A equipe vai conferir o seu CRP. Depois da aprovação, os pedidos de ajuda aparecem
              aqui e os pacientes podem agendar com você.
            </p>
            <Button variant="outline" onClick={retry}>
              Verificar de novo
            </Button>
          </div>
        </>
      ) : (
        <RequestList />
      )}
    </div>
  );
}
