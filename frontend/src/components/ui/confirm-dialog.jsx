import { useId, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { Alert } from "../ui/alert";

const BUTTON_CLASS = {
  danger: "btn btn-danger",
  normal: "btn btn-primary",
};

export function ConfirmDialog(props) {
  const {
    open,
    title,
    confirmText = "Confirmar",
    loadingText = "Procesando…",
    type = "normal",
    ConfirmIcon,
    loading = false,
    error = "",
    onConfirm,
    onCancel,
    children,
  } = props;

  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector("[data-autofocus]")?.focus();
    }

    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={dialogRef} className="dialog">
      <button type="button" className="dialog-close" onClick={onCancel}>
        <X size={22} />
      </button>

      <h2 id={titleId} className="dialog-title">{title}</h2>

      {children}

      {error && <Alert type="error">{error}</Alert>}

      <div className="dialog-actions">
        <button
          type="button"
          className="btn btn-secondary"
          data-autofocus
          onClick={onCancel}
        >
          Cancelar
        </button>

        <button
          type="button"
          className={BUTTON_CLASS[type]}
          onClick={onConfirm}
          disabled={loading}
        >
          {ConfirmIcon && <ConfirmIcon size={20} />}
          {loading ? loadingText : confirmText}
        </button>
      </div>
    </dialog>
  );
}