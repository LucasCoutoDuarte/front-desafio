import { useAction } from "../hooks/useAction";
import Button from "./Button";
import Modal from "./Modal";

export default function ConfirmModal({ title, text, confirmLabel, onConfirm, onClose }) {
  const { run, pending, error } = useAction();

  const handleConfirm = async () => {
    if (await run(onConfirm)) onClose();
  };

  return (
    <Modal title={title} onClose={onClose}>
      <p>{text}</p>
      {error && <p className="alert alert--error" role="alert">{error}</p>}

      <div className="modal__actions">
        <Button variant="ghost" onClick={onClose}>
          Voltar
        </Button>
        <Button variant="danger" onClick={handleConfirm} disabled={pending}>
          {pending ? "Aguarde..." : confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
