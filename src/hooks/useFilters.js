import { useSearchParams } from "react-router-dom";

// mantém filtros e página na URL, para funcionar com o botão voltar e com links
export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const setFilters = (changes) => {
    const next = { ...Object.fromEntries(searchParams), ...changes };

    // mudar um filtro volta para a primeira página
    if (!("page" in changes)) delete next.page;

    setSearchParams(
      Object.fromEntries(Object.entries(next).filter(([, value]) => value))
    );
  };

  return [Object.fromEntries(searchParams), setFilters];
}
