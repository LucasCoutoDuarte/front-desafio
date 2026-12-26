import { useForm } from "react-hook-form";
import { Link, Navigate, useLocation } from "react-router-dom";
import Button from "../components/Button";
import Field from "../components/Field";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/useAuth";
import { useAction } from "../hooks/useAction";
import { DEMO_PASSWORD, demoAccounts } from "../services/demo/accounts";
import { email } from "../utils/rules";

const demoMode = import.meta.env.MODE === "demo";

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { email: "", password: "" },
  });
  const { run, pending, error } = useAction();

  const onSubmit = (credentials) => run(() => login(credentials));

  // volta para a página que pediu o login
  if (user) {
    return <Navigate to={location.state?.from ?? "/dashboard"} replace />;
  }

  return (
    <div className="container auth">
      <PageHeader title="Entrar" />

      {demoMode && (
        <div className="demo-accounts">
          <p>Escolha um perfil para explorar:</p>
          {demoAccounts.map((account) => (
            <Button
              key={account.email}
              variant="outline"
              disabled={pending}
              onClick={() => onSubmit({ email: account.email, password: DEMO_PASSWORD })}
            >
              {account.label}
            </Button>
          ))}
        </div>
      )}

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          error={formState.errors.email?.message}
          {...register("email", email)}
        />
        <Field
          label="Senha"
          type="password"
          autoComplete="current-password"
          error={formState.errors.password?.message}
          {...register("password", { required: "Informe sua senha" })}
        />

        {error && <p className="alert alert--error" role="alert">{error}</p>}

        <Button type="submit" disabled={pending}>
          {pending ? "Entrando..." : "Entrar"}
        </Button>
      </form>

      <p>
        Não tem conta? <Link to="/register">Cadastre-se</Link>
      </p>
    </div>
  );
}
