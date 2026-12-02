import { useEffect, useRef, type KeyboardEventHandler, type ReactNode } from "react";
import { FiX } from "react-icons/fi";

type SiteDialogProps = {
  id: string;
  title: string;
  open: boolean;
  onClose: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
  wide?: boolean;
  children: ReactNode;
};

const SiteDialog = ({ id, title, open, onClose, onKeyDown, wide, children }: SiteDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={wide ? "site-dialog site-dialog-wide" : "site-dialog"}
      aria-labelledby={id}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-panel">
        <header className="dialog-header">
          <h2 id={id}>{title}</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog">
            <FiX aria-hidden="true" />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
};

export default SiteDialog;
