export default function StatusFilter({ label, options, all = "Todos", value = "", onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {Object.entries({ "": all, ...options }).map(([key, text]) => (
        <button
          key={key}
          type="button"
          className="chip"
          aria-pressed={value === key}
          onClick={() => onChange(key)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
