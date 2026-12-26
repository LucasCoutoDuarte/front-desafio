import { DEMO_PASSWORD } from "./accounts";

const HOUR = 60 * 60 * 1000;

// horário cheio, contado a partir de hoje
const at = (days, hour) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const hoursAgo = (hours) => new Date(Date.now() - hours * HOUR).toISOString();

const user = (id, name, email, city, role) => ({
  id,
  name,
  email: `${email}@example.com`,
  password: DEMO_PASSWORD,
  phone: `(51) 5550-01${String(id).padStart(2, "0")}`,
  city,
  role,
  createdAt: hoursAgo(24 * 30),
});

const psychologist = (id, userId, crp, specialty, attendanceType, approved = true) => ({
  id,
  userId,
  crp,
  specialty,
  attendanceType,
  approved,
  available: true,
});

// pessoas e registros fictícios
export const createDemoData = () => ({
  users: [
    user(1, "Marina Alves", "paciente", "Porto Alegre", "PATIENT"),
    user(2, "Helena Duarte", "psicologa", "Porto Alegre", "PSYCHOLOGIST"),
    user(3, "Equipe ApoioBem", "admin", "Porto Alegre", "ADMIN"),
    user(4, "Rafael Nunes", "rafael", "Canoas", "PSYCHOLOGIST"),
    user(5, "Beatriz Rocha", "beatriz", "São Leopoldo", "PSYCHOLOGIST"),
    user(6, "Tiago Menezes", "tiago", "Petrópolis", "PSYCHOLOGIST"),
    user(7, "Camila Freitas", "camila", "Recife", "PSYCHOLOGIST"),
    user(8, "João Pereira", "joao", "Canoas", "PATIENT"),
    user(9, "Lúcia Santos", "lucia", "Eldorado do Sul", "PATIENT"),
  ],
  psychologists: [
    psychologist(1, 2, "00/00001", "Trauma e luto", "BOTH"),
    psychologist(2, 4, "00/00002", "Ansiedade", "ONLINE"),
    psychologist(3, 5, "00/00003", "Crianças e adolescentes", "PRESENTIAL"),
    psychologist(4, 6, "00/00004", "Situações de emergência", "BOTH"),
    psychologist(5, 7, "00/00005", "Terapia familiar", "ONLINE", false),
  ],
  requests: [
    {
      id: 1,
      patientId: 9,
      psychologistId: null,
      urgencyLevel: "HIGH",
      description: "Perdi minha casa na enchente e não consigo dormir desde então.",
      status: "OPEN",
      createdAt: hoursAgo(5),
    },
    {
      id: 2,
      patientId: 8,
      psychologistId: null,
      urgencyLevel: "MEDIUM",
      description: "Meu filho tem medo sempre que começa a chover. Queria orientação.",
      status: "OPEN",
      createdAt: hoursAgo(30),
    },
    {
      id: 3,
      patientId: 1,
      psychologistId: 1,
      urgencyLevel: "MEDIUM",
      description: "Voltei para casa depois do alagamento e me sinto ansiosa o tempo todo.",
      status: "IN_PROGRESS",
      createdAt: hoursAgo(72),
    },
  ],
  appointments: [
    {
      id: 1,
      patientId: 1,
      psychologistId: 1,
      date: at(3, 14),
      attendanceType: "ONLINE",
      notes: "Prefiro conversar por vídeo.",
      status: "CONFIRMED",
      createdAt: hoursAgo(48),
    },
    {
      id: 2,
      patientId: 8,
      psychologistId: 1,
      date: at(4, 10),
      attendanceType: "PRESENTIAL",
      notes: null,
      status: "PENDING",
      createdAt: hoursAgo(20),
    },
  ],
});
