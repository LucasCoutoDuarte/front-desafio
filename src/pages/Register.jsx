import { useForm, useWatch } from "react-hook-form";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import Field from "../components/Field";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/useAuth";
import { useAction } from "../hooks/useAction";
import api from "../services/api";
import { attendanceTypes } from "../utils/labels";
import { email, newPassword, required } from "../utils/rules";

export default function Register() {
  const { user, login } = useAuth();
  const [searchParams] = useSearchParams();
  const { run, pending, error } = useAction();
  const { register, handleSubmit, control, formState } = useForm({
    // os campos de psicólogo só são enviados quando estão na tela
    shouldUnregister: true,
    defaultValues: {
      role: searchParams.get("perfil") === "psicologo" ? "PSYCHOLOGIST" : "PATIENT",
      name: "",
      email: "",
      password: "",
      phone: "",
      city: "",
      crp: "",
      specialty: "",
      attendanceType: "BOTH",
    },
  });
  const role = useWatch({ control, name: "role" });
  const { errors } = formState;

  const onSubmit = (form) =>
    run(async () => {
      await api.post("/auth/register", form);
      await login({ email: form.email, password: form.password });
    });

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="container auth">
      <PageHeader title="Criar conta">O ApoioBem é gratuito para quem precisa de apoio.</PageHeader>

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <fieldset className="choice">
          <legend>Como você quer participar?</legend>
          <label>
            <input type="radio" value="PATIENT" {...register("role")} />
            Preciso de apoio
          </label>
          <label>
            <input type="radio" value="PSYCHOLOGIST" {...register("role")} />
            Sou psicólogo(a)
          </label>
        </fieldset>

        <Field
          label="Nome"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", required("Informe seu nome"))}
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email", email)}
        />
        <Field
          label="Senha"
          type="password"
          autoComplete="new-password"
          hint="Pelo menos 8 caracteres"
          error={errors.password?.message}
          {...register("password", newPassword)}
        />
        <div className="form__row">
          <Field
            label="Telefone"
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone", required("Informe seu telefone", 30))}
          />
          <Field
            label="Cidade"
            autoComplete="address-level2"
            error={errors.city?.message}
            {...register("city", required("Informe sua cidade"))}
          />
        </div>

        {role === "PSYCHOLOGIST" && (
          <>
            <div className="form__row">
              <Field
                label="CRP"
                placeholder="Ex.: 07/12345"
                error={errors.crp?.message}
                {...register("crp", required("Informe seu CRP", 20))}
              />
              <Field
                label="Especialidade"
                placeholder="Ex.: trauma"
                error={errors.specialty?.message}
                {...register("specialty", required("Informe sua especialidade"))}
              />
            </div>
            <Field
              label="Tipo de atendimento"
              as="select"
              hint="Seu cadastro passa por aprovação antes de aparecer para os pacientes."
              {...register("attendanceType")}
            >
              {Object.entries(attendanceTypes).map(([value, text]) => (
                <option key={value} value={value}>
                  {text}
                </option>
              ))}
            </Field>
          </>
        )}

        {error && <p className="alert alert--error" role="alert">{error}</p>}

        <Button type="submit" disabled={pending}>
          {pending ? "Criando conta..." : "Criar conta"}
        </Button>
      </form>

      <p>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </div>
  );
}
