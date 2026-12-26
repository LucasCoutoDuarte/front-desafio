import { useId } from "react";

// rótulo, campo e erro ligados entre si para leitores de tela
export default function Field({ label, error, hint, as: Tag = "input", ...props }) {
  const id = useId();
  const message = error || hint;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? `${id}-message` : undefined}
        {...props}
      />
      {message && (
        <p id={`${id}-message`} className={error ? "field__error" : "field__hint"}>
          {message}
        </p>
      )}
    </div>
  );
}
