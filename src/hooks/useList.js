import { useCallback, useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";

const EMPTY = { items: [], meta: null, error: "" };

// busca uma listagem paginada e refaz a busca quando os filtros mudam
export function useList(path, params) {
  const [version, setVersion] = useState(0);
  const [result, setResult] = useState({ key: null, ...EMPTY });

  const query = JSON.stringify(params);
  const key = `${path} ${query} ${version}`;

  useEffect(() => {
    const controller = new AbortController();

    api
      .get(path, { params: JSON.parse(query), signal: controller.signal })
      .then(({ data }) =>
        setResult({ key, items: data.data, meta: data.meta, error: "" })
      )
      .catch((error) => {
        // resposta de um filtro antigo não pode sobrescrever a atual
        if (controller.signal.aborted) return;
        setResult({ key, ...EMPTY, error: getErrorMessage(error) });
      });

    return () => controller.abort();
  }, [path, query, key]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);

  return { ...result, loading: result.key !== key, reload };
}
