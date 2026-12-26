import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, expect, test, vi } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import AppRoutes from "../routes/AppRoutes";
import api, { tokenStorage } from "../services/api";
import { DEMO_PASSWORD } from "../services/demo/accounts";
import { createDemoAdapter } from "../services/demo/adapter";

// contas de services/demo/data.js
const PATIENT = "demo-1";
const PSYCHOLOGIST = "demo-2";
const ADMIN = "demo-3";

beforeEach(() => {
  api.defaults.adapter = createDemoAdapter();
});

const openApp = (path, token) => {
  if (token) tokenStorage.set(token);

  render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </MemoryRouter>
  );

  return userEvent.setup();
};

const heading = (name) => screen.findByRole("heading", { name });
const cardOf = (text) => screen.getByText(text).closest("article");

test("rota protegida pede login e depois volta para a página pedida", async () => {
  const user = openApp("/appointments");

  await user.type(await screen.findByLabelText("Email"), "paciente@example.com");
  await user.type(screen.getByLabelText("Senha"), DEMO_PASSWORD);
  await user.click(screen.getByRole("button", { name: "Entrar" }));

  expect(await heading("Consultas")).toBeVisible();
});

test("login com senha errada mostra a mensagem da API", async () => {
  const user = openApp("/login");

  await user.type(screen.getByLabelText("Email"), "paciente@example.com");
  await user.type(screen.getByLabelText("Senha"), "senha-errada");
  await user.click(screen.getByRole("button", { name: "Entrar" }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Email ou senha inválidos");
});

test("a sessão continua depois de recarregar a página", async () => {
  openApp("/profile", PATIENT);

  expect(await screen.findByLabelText("Nome")).toHaveValue("Marina Alves");
});

test("token vencido encerra a sessão e volta para o login", async () => {
  openApp("/profile", "vencido");

  expect(await heading("Entrar")).toBeVisible();
  expect(tokenStorage.get()).toBeNull();
});

test("paciente filtra psicólogos e agenda informando o fuso horário", async () => {
  const user = openApp("/dashboard", PATIENT);
  const post = vi.spyOn(api, "post");

  await heading("Helena Duarte");
  await user.type(screen.getByLabelText("Cidade"), "canoas");
  await user.click(screen.getByRole("button", { name: "Buscar" }));
  await waitFor(() => expect(screen.queryByText("Helena Duarte")).not.toBeInTheDocument());

  await user.click(screen.getByRole("button", { name: "Agendar consulta com Rafael Nunes" }));
  const nextYear = new Date().getFullYear() + 1;
  await user.type(screen.getByLabelText("Data e horário"), `${nextYear}-03-10T14:00`);
  await user.click(screen.getByRole("button", { name: "Confirmar" }));

  expect(await heading("Consulta agendada")).toBeVisible();
  expect(post).toHaveBeenCalledWith(
    "/appointments",
    expect.objectContaining({
      psychologistId: 2,
      attendanceType: "ONLINE",
      date: new Date(`${nextYear}-03-10T14:00`).toISOString(),
    })
  );
});

test("agendamento no passado é barrado antes de chegar à API", async () => {
  const user = openApp("/dashboard", PATIENT);
  const post = vi.spyOn(api, "post");

  await user.click(
    await screen.findByRole("button", { name: "Agendar consulta com Helena Duarte" })
  );
  await user.type(screen.getByLabelText("Data e horário"), "2020-01-01T10:00");
  await user.click(screen.getByRole("button", { name: "Confirmar" }));

  expect(await screen.findByText("Escolha um horário no futuro")).toBeVisible();
  expect(post).not.toHaveBeenCalled();
});

test("cadastro de psicólogo exige CRP e aguarda aprovação", async () => {
  const user = openApp("/register?perfil=psicologo");

  await user.type(screen.getByLabelText("Nome"), "Ana Lima");
  await user.type(screen.getByLabelText("Email"), "ana@example.com");
  await user.type(screen.getByLabelText("Senha"), "uma-senha-boa");
  await user.type(screen.getByLabelText("Telefone"), "51999990000");
  await user.type(screen.getByLabelText("Cidade"), "Pelotas");
  await user.type(screen.getByLabelText("Especialidade"), "Luto");
  await user.click(screen.getByRole("button", { name: "Criar conta" }));
  expect(await screen.findByText("Informe seu CRP")).toBeVisible();

  await user.type(screen.getByLabelText("CRP"), "00/12345");
  await user.click(screen.getByRole("button", { name: "Criar conta" }));
  expect(await heading("Cadastro em análise")).toBeVisible();
});

test("paciente não envia campos de psicólogo no cadastro", async () => {
  const user = openApp("/register");
  const post = vi.spyOn(api, "post");

  await user.type(screen.getByLabelText("Nome"), "Davi Reis");
  await user.type(screen.getByLabelText("Email"), "davi@example.com");
  await user.type(screen.getByLabelText("Senha"), "uma-senha-boa");
  await user.type(screen.getByLabelText("Telefone"), "51999990000");
  await user.type(screen.getByLabelText("Cidade"), "Pelotas");
  await user.click(screen.getByRole("button", { name: "Criar conta" }));

  expect(await heading("Psicólogos disponíveis")).toBeVisible();
  expect(post.mock.calls[0][1]).not.toHaveProperty("crp");
});

test("o contato do paciente só aparece depois que o psicólogo assume o caso", async () => {
  const user = openApp("/requests", PSYCHOLOGIST);
  await heading("Lúcia Santos, Eldorado do Sul");

  const description = /Perdi minha casa/;
  expect(within(cardOf(description)).queryByText("lucia@example.com")).toBeNull();

  await user.click(within(cardOf(description)).getByRole("button", { name: "Assumir caso" }));

  expect(await screen.findByText("lucia@example.com")).toBeVisible();
});

test("paciente confirma antes de cancelar uma consulta", async () => {
  const user = openApp("/appointments", PATIENT);

  await user.click(await screen.findByRole("button", { name: "Cancelar consulta" }));
  const dialog = await screen.findByRole("dialog");
  await user.click(within(dialog).getByRole("button", { name: "Cancelar consulta" }));

  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  expect(await screen.findByText("Cancelada", { selector: ".badge" })).toBeVisible();
});

test("administrador aprova um psicólogo", async () => {
  const user = openApp("/admin?approved=false", ADMIN);

  await heading("Camila Freitas");
  await user.click(screen.getByRole("button", { name: "Aprovar" }));

  expect(await screen.findByText("Nenhum cadastro por aqui.")).toBeVisible();
});

test("paciente é redirecionado ao abrir a tela de administração", async () => {
  openApp("/admin", PATIENT);

  expect(await heading("Psicólogos disponíveis")).toBeVisible();
});

test("falha de conexão mostra o erro e permite tentar de novo", async () => {
  const demo = createDemoAdapter();
  let online = false;
  api.defaults.adapter = (config) =>
    config.url === "/psychologists" && !online
      ? Promise.reject(new Error("Network Error"))
      : demo(config);

  const user = openApp("/dashboard", PATIENT);
  expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível conectar");

  online = true;
  await user.click(screen.getByRole("button", { name: "Tentar de novo" }));
  expect(await heading("Helena Duarte")).toBeVisible();
});
