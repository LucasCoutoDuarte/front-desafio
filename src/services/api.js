import axios from "axios";

const TOKEN_KEY = "token";

export const SESSION_EXPIRED = "session-expired";

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  timeout: 15000,
});

// interceptor para enviar token automaticamente
api.interceptors.request.use((config) => {
  const token = tokenStorage.get();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// token vencido: encerra a sessão (no login, 401 significa apenas senha errada)
api.interceptors.response.use(undefined, (error) => {
  const isAuthRoute = error.config?.url?.startsWith("/auth/");

  if (error.response?.status === 401 && !isAuthRoute) {
    tokenStorage.clear();
    window.dispatchEvent(new Event(SESSION_EXPIRED));
  }

  return Promise.reject(error);
});

export const getErrorMessage = (error) => {
  if (!error.response) {
    return "Não foi possível conectar ao servidor. Verifique sua conexão e tente de novo.";
  }

  const { errors, error: message } = error.response.data ?? {};

  if (errors?.length) {
    return errors.map(({ msg }) => msg).join(". ");
  }

  return message || "Algo deu errado. Tente novamente.";
};

export default api;
