import { useId, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";

export function Dialog(props) {
  const { open, title, onClose, children } = props;

  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={dialogRef} className="dialog" onClose={onClose}>
      <button type="button" className="dialog-close" onClick={onClose}>
        <X size={22} />
      </button>

      <h2 id={titleId} className="dialog-title">{title}</h2>

      {children}
    </dialog>
  );
}