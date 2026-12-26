import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../components/Button";
import Field from "../components/Field";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/useAuth";
import { useAction } from "../hooks/useAction";
import api from "../services/api";
import { attendanceTypes, roles } from "../utils/labels";
import { required } from "../utils/rules";

function Availability() {
  const { user, setUser } = useAuth();
  const { run, pending, error } = useAction();
  const { psychologist } = user;

  const toggle = () =>
    run(async () => {
      const { data } = await api.put("/psychologists/availability", {
        available: !psychologist.available,
      });
      setUser({ ...user, psychologist: data.psychologist });
    });

  return (
    <section className="card">
      <h2>Atendimento</h2>
      <p>
        CRP {psychologist.crp}, {psychologist.specialty},{" "}
        {attendanceTypes[psychologist.attendanceType].toLowerCase()}.
      </p>
      <label className="switch">
        <input
          type="checkbox"
          role="switch"
          checked={psychologist.available}
          disabled={pending}
          onChange={toggle}
        />
        Aceitando novas consultas
      </label>
      {!psychologist.approved && <p className="card__meta">Seu cadastro ainda está em análise.</p>}
      {error && <p className="alert alert--error" role="alert">{error}</p>}
    </section>
  );
}

export default function Profile() {
  const { user, setUser } = useAuth();
  const { run, pending, error } = useAction();
  const [saved, setSaved] = useState(false);
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { name: user.name, phone: user.phone, city: user.city },
  });

  const onSubmit = async (form) => {
    setSaved(false);

    const ok = await run(async () => {
      const { data } = await api.put("/users/profile", form);
      setUser(data.user);
    });
    setSaved(ok);
  };

  return (
    <div className="container page">
      <PageHeader title="Meu perfil">
        {roles[user.role]}, {user.email}
      </PageHeader>

      <div className="profile">
        <form className="card form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Field
            label="Nome"
            autoComplete="name"
            error={formState.errors.name?.message}
            {...register("name", required("Informe seu nome"))}
          />
          <Field
            label="Telefone"
            type="tel"
            autoComplete="tel"
            error={formState.errors.phone?.message}
            {...register("phone", required("Informe seu telefone", 30))}
          />
          <Field
            label="Cidade"
            autoComplete="address-level2"
            error={formState.errors.city?.message}
            {...register("city", required("Informe sua cidade"))}
          />

          {error && <p className="alert alert--error" role="alert">{error}</p>}
          {saved && <p className="alert alert--success" role="status">Alterações salvas.</p>}

          <Button type="submit" disabled={pending}>
            {pending ? "Salvando..." : "Salvar alterações"}
          </Button>
        </form>

        {user.psychologist && <Availability />}
      </div>
    </div>
  );
}
