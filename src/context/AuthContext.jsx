import { useEffect, useState } from "react";
import api, { SESSION_EXPIRED, tokenStorage } from "../services/api";
import { AuthContext } from "./useAuth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // com token salvo, a sessão só é conhecida depois de consultar a API
  const [status, setStatus] = useState(() =>
    tokenStorage.get() ? "loading" : "ready"
  );

  useEffect(() => {
    if (status !== "loading") return;

    const controller = new AbortController();

    api
      .get("/users/profile", { signal: controller.signal })
      .then(({ data }) => {
        setUser(data);
        setStatus("ready");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        // conta removida: o token não serve mais. Sem resposta: permite tentar de novo
        if (error.response?.status === 404) tokenStorage.clear();
        setStatus(tokenStorage.get() ? "error" : "ready");
      });

    return () => controller.abort();
  }, [status]);

  useEffect(() => {
    const endSession = () => setUser(null);

    window.addEventListener(SESSION_EXPIRED, endSession);
    return () => window.removeEventListener(SESSION_EXPIRED, endSession);
  }, []);

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);

    tokenStorage.set(data.token);
    setUser(data.user);
    setStatus("ready");
  };

  const logout = () => {
    tokenStorage.clear();
    setUser(null);
    setStatus("ready");
  };

  const retry = () => setStatus("loading");

  return (
    <AuthContext.Provider value={{ user, status, login, logout, retry, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
