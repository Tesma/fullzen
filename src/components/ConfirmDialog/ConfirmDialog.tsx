import { useEffect, useId, useRef } from 'react';
import style from './ConfirmDialog.module.css';

type clickTypes = 'bad' | 'good' | 'normal';

interface ConfirmDialogProps {
  open: boolean;
  message: string;
  cancelMsg: string;
  confirmMsg: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmType?: clickTypes;
  cancelType?: clickTypes;
  description?: string | null;
}

export function ConfirmDialog({
  open,
  message,
  cancelMsg,
  confirmMsg,
  onConfirm,
  onCancel,
  confirmType = 'normal',
  cancelType = 'normal',
  description = null,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const messageId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onCancel}
      aria-labelledby={messageId}
      className={style.dialog}
    >
      <p id={messageId} className={style.message}>
        {message}
      </p>
      {description !== null && (
        <p className={style.description}>{description}</p>
      )}
      <span className={style.buttons}>
        <button
          data-type={cancelType}
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            onCancel();
          }}
        >
          {cancelMsg}
        </button>
        <button
          data-type={confirmType}
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            onConfirm();
          }}
        >
          {confirmMsg}
        </button>
      </span>
    </dialog>
  );
}
