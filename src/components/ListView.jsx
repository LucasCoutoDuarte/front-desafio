import Button from "./Button";

// trata carregamento, erro, lista vazia e paginação de qualquer listagem
export default function ListView({ list, empty, onPageChange, renderItem }) {
  const { items, meta, loading, error, reload } = list;

  if (error && !loading) {
    return (
      <div className="notice" role="alert">
        <p>{error}</p>
        <Button variant="outline" onClick={reload}>
          Tentar de novo
        </Button>
      </div>
    );
  }

  if (loading && items.length === 0) {
    return (
      <div className="card-grid" role="status" aria-label="Carregando">
        {[1, 2, 3].map((item) => (
          <div key={item} className="card card--skeleton" />
        ))}
      </div>
    );
  }

  return (
    <>
      {items.length === 0 ? (
        <div className="notice">{empty}</div>
      ) : (
        <ul className="card-grid" aria-busy={loading}>
          {items.map((item) => (
            <li key={item.id}>{renderItem(item)}</li>
          ))}
        </ul>
      )}

      {(meta.totalPages > 1 || meta.page > 1) && (
        <nav className="pagination" aria-label="Paginação">
          <Button
            variant="outline"
            disabled={meta.page <= 1}
            onClick={() => onPageChange(meta.page - 1)}
          >
            Anterior
          </Button>
          <span>
            Página {meta.page} de {Math.max(meta.totalPages, 1)}
          </span>
          <Button
            variant="outline"
            disabled={meta.page >= meta.totalPages}
            onClick={() => onPageChange(meta.page + 1)}
          >
            Próxima
          </Button>
        </nav>
      )}
    </>
  );
}
