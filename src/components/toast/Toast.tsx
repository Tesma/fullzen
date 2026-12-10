import type { ToastData } from './ToastType';

interface ToastProps {
  toast: ToastData;
  onClose: (id: number) => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
  return (
    <div
      className={`toast toast-${toast.type}`}
      role={toast.type === 'error' ? 'alert' : 'status'}
    >
      <span>{toast.message}</span>

      <button onClick={() => onClose(toast.id)} aria-label="Close notification">
        &times;
      </button>
    </div>
  );
}
