import { useForm } from "react-hook-form";
import { useAction } from "../hooks/useAction";
import api from "../services/api";
import Button from "./Button";
import Field from "./Field";
import Modal from "./Modal";

export default function RequestModal({ onCreated, onClose }) {
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { urgencyLevel: "MEDIUM", description: "" },
  });
  const { run, pending, error } = useAction();

  const onSubmit = async (data) => {
    if (await run(() => api.post("/requests", data))) {
      onCreated();
      onClose();
    }
  };

  return (
    <Modal title="Pedir ajuda" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Field
          label="O que está acontecendo?"
          as="textarea"
          rows={5}
          maxLength={2000}
          hint="Escreva do seu jeito. Só a equipe e psicólogos aprovados leem."
          error={formState.errors.description?.message}
          {...register("description", {
            validate: (value) => value.trim() !== "" || "Conte em poucas palavras",
          })}
        />
        <Field label="Qual é a urgência?" as="select" {...register("urgencyLevel")}>
          <option value="LOW">Baixa: posso esperar alguns dias</option>
          <option value="MEDIUM">Média: preciso de apoio em breve</option>
          <option value="HIGH">Alta: preciso de apoio o quanto antes</option>
        </Field>

        {error && <p className="alert alert--error" role="alert">{error}</p>}

        <div className="modal__actions">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Enviando..." : "Enviar pedido"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
