import type { ToastData } from './ToastType';
import style from './Toast.module.css';

interface ToastProps {
  toast: ToastData;
  onClose: (id: number) => void;
}

export default function Toast({ toast, onClose }: ToastProps) {
  return (
    <div
      className={`${style.toast} ${style[toast.type]}`}
      role={toast.type === 'error' ? 'alert' : 'status'}
    >
      <span>{toast.message}</span>

      <button onClick={() => onClose(toast.id)} aria-label="Close notification">
        &times;
      </button>
    </div>
  );
}
