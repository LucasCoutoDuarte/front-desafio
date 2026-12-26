import { useState } from "react";
import { getErrorMessage } from "../services/api";

// executa uma ação da tela, guardando o andamento e o erro
export function useAction() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const run = async (action) => {
    setPending(true);
    setError("");

    try {
      await action();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setPending(false);
    }
  };

  return { run, pending, error };
}
