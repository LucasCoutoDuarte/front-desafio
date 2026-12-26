// Responde às chamadas do Axios com dados em memória, seguindo o mesmo
// contrato e as mesmas regras da API. Usado na demonstração e nos testes.
import { AxiosError } from "axios";
import { createDemoData } from "./data";

const CONSULTATION = 60 * 60 * 1000;
const urgencyOrder = { HIGH: 0, MEDIUM: 1, LOW: 2 };

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const pick = (source, keys) =>
  Object.fromEntries(keys.map((key) => [key, source[key]]));

const publicUser = (user) => pick(user, ["id", "name", "city"]);
const contactUser = (user) => pick(user, ["id", "name", "city", "email", "phone"]);

const includes = (text, term = "") => text.toLowerCase().includes(term.toLowerCase());
const matches = (value, filter) => !filter || String(value) === String(filter);

const paginate = (items, { page = 1, limit = 20 }) => ({
  data: items.slice((page - 1) * limit, page * limit),
  meta: {
    page: Number(page),
    limit: Number(limit),
    total: items.length,
    totalPages: Math.ceil(items.length / limit),
  },
});

const createRoutes = (db) => {
  const byId = (table, id) => {
    const found = db[table].find((item) => item.id === Number(id));
    if (!found) throw new HttpError(404, "Registro não encontrado");
    return found;
  };

  const insert = (table, data) => {
    const item = {
      id: Math.max(0, ...db[table].map(({ id }) => id)) + 1,
      createdAt: new Date().toISOString(),
      ...data,
    };
    db[table].push(item);
    return item;
  };

  const profileOf = (user) => db.psychologists.find(({ userId }) => userId === user.id);

  const ownUser = (user) => ({
    ...contactUser(user),
    role: user.role,
    createdAt: user.createdAt,
    psychologist: profileOf(user) ?? null,
  });

  const psychologistWith = (select) => (psychologist) => ({
    ...psychologist,
    user: select(byId("users", psychologist.userId)),
  });

  const fullAppointment = (appointment) => ({
    ...appointment,
    patient: contactUser(byId("users", appointment.patientId)),
    psychologist: psychologistWith(contactUser)(
      byId("psychologists", appointment.psychologistId)
    ),
  });

  const allow = (condition, message = "Você não tem permissão para esta ação") => {
    if (!condition) throw new HttpError(403, message);
  };

  return {
    "POST /auth/login": ({ body }) => {
      const user = db.users.find(({ email }) => email === body.email);
      if (user?.password !== body.password) {
        throw new HttpError(401, "Email ou senha inválidos");
      }
      return { token: `demo-${user.id}`, user: ownUser(user) };
    },

    "POST /auth/register": ({ body }) => {
      const { crp, specialty, attendanceType, ...data } = body;

      if (db.users.some(({ email }) => email === data.email)) {
        throw new HttpError(409, "Email já cadastrado");
      }
      if (crp && db.psychologists.some((item) => item.crp === crp)) {
        throw new HttpError(409, "CRP já cadastrado");
      }

      const user = insert("users", data);
      if (data.role === "PSYCHOLOGIST") {
        insert("psychologists", {
          userId: user.id,
          crp,
          specialty,
          attendanceType,
          approved: false,
          available: true,
        });
      }
      return { user: ownUser(user) };
    },

    "GET /users/profile": ({ user }) => ownUser(user),

    "PUT /users/profile": ({ user, body }) => {
      Object.assign(user, body);
      return { user: ownUser(user) };
    },

    "GET /psychologists": ({ params }) =>
      paginate(
        db.psychologists
          .filter(({ approved, available }) => approved && available)
          .map(psychologistWith(publicUser))
          .filter(
            (item) =>
              includes(item.specialty, params.specialty) &&
              includes(item.user.city, params.city) &&
              (!params.attendanceType ||
                ["BOTH", params.attendanceType].includes(item.attendanceType))
          ),
        params
      ),

    "PUT /psychologists/availability": ({ user, body }) => {
      allow(user.role === "PSYCHOLOGIST");
      const psychologist = Object.assign(profileOf(user), body);
      return { psychologist: { ...psychologist } };
    },

    "GET /requests": ({ user, params }) => {
      const own = profileOf(user);

      const visible = db.requests.filter(
        (request) =>
          user.role === "ADMIN" ||
          request.patientId === user.id ||
          (own && (request.status === "OPEN" || request.psychologistId === own.id))
      );

      const items = visible
        .filter(({ status }) => matches(status, params.status))
        .sort(
          (a, b) =>
            urgencyOrder[a.urgencyLevel] - urgencyOrder[b.urgencyLevel] ||
            a.createdAt.localeCompare(b.createdAt)
        )
        .map((request) => {
          // o contato só aparece para quem assumiu o caso
          const hidden = own && request.psychologistId !== own.id;
          const select = hidden ? publicUser : contactUser;
          return { ...request, patient: select(byId("users", request.patientId)) };
        });

      return paginate(items, params);
    },

    "POST /requests": ({ user, body }) => {
      allow(user.role === "PATIENT");
      return insert("requests", {
        ...body,
        patientId: user.id,
        psychologistId: null,
        status: "OPEN",
      });
    },

    "PUT /requests/:id": ({ user, id, body }) => {
      const request = byId("requests", id);
      const own = profileOf(user);

      if (body.status === "IN_PROGRESS") {
        allow(own?.approved, "Seu cadastro de psicólogo ainda não foi aprovado");
        if (request.status !== "OPEN") {
          throw new HttpError(409, "Esta solicitação não está mais aberta");
        }
        request.psychologistId = own.id;
      } else {
        allow(
          user.role === "ADMIN" ||
            request.patientId === user.id ||
            (own && request.psychologistId === own.id)
        );
      }

      request.status = body.status;
      return { ...request };
    },

    "GET /appointments": ({ user, params }) =>
      paginate(
        db.appointments
          .filter(
            (item) =>
              user.role === "ADMIN" ||
              item.patientId === user.id ||
              item.psychologistId === profileOf(user)?.id
          )
          .filter(({ status }) => matches(status, params.status))
          .sort((a, b) => a.date.localeCompare(b.date))
          .map(fullAppointment),
        params
      ),

    "POST /appointments": ({ user, body }) => {
      allow(user.role === "PATIENT");

      const conflict = db.appointments.some(
        (item) =>
          ["PENDING", "CONFIRMED"].includes(item.status) &&
          (item.patientId === user.id || item.psychologistId === body.psychologistId) &&
          Math.abs(new Date(item.date) - new Date(body.date)) < CONSULTATION
      );
      if (conflict) throw new HttpError(409, "Já existe uma consulta nesse horário");

      const appointment = insert("appointments", {
        ...body,
        patientId: user.id,
        status: "PENDING",
      });
      return { appointment: fullAppointment(appointment) };
    },

    "PUT /appointments/:id/status": ({ user, id, body }) => {
      const appointment = byId("appointments", id);

      allow(
        body.status === "CANCELED"
          ? appointment.patientId === user.id
          : appointment.psychologistId === profileOf(user)?.id
      );

      appointment.status = body.status;
      return { appointment: fullAppointment(appointment) };
    },

    "GET /admin/psychologists": ({ user, params }) => {
      allow(user.role === "ADMIN");
      return paginate(
        db.psychologists
          .filter(({ approved }) => matches(approved, params.approved))
          .map(psychologistWith(contactUser)),
        params
      );
    },

    "PUT /admin/psychologists/:id/approval": ({ user, id, body }) => {
      allow(user.role === "ADMIN");
      const psychologist = Object.assign(byId("psychologists", id), body);
      return { psychologist: psychologistWith(contactUser)(psychologist) };
    },
  };
};

export const createDemoAdapter = (db = createDemoData()) => {
  const routes = createRoutes(db);

  const handle = (config) => {
    const method = config.method.toUpperCase();
    const id = config.url.match(/\/(\d+)/)?.[1];
    const route = routes[`${method} ${config.url.replace(/\/\d+/, "/:id")}`];
    if (!route) throw new HttpError(404, "Rota não encontrada");

    const token = String(config.headers.Authorization ?? "").replace("Bearer demo-", "");
    const user = db.users.find((item) => String(item.id) === token);
    if (!user && !config.url.startsWith("/auth/")) {
      throw new HttpError(401, "Token inválido ou expirado");
    }

    return route({
      user,
      id,
      params: config.params ?? {},
      body: config.data ? JSON.parse(config.data) : {},
    });
  };

  return async (config) => {
    const respond = (status, data) => ({ status, data, headers: {}, config });

    try {
      return respond(200, handle(config));
    } catch (error) {
      if (!(error instanceof HttpError)) throw error;

      const response = respond(error.status, { error: error.message });
      throw new AxiosError(error.message, "ERR_BAD_REQUEST", config, null, response);
    }
  };
};
