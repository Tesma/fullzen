import type { ToastData } from './ToastType';
import style from './Toast.module.css';

interface ToastProps {
  toast: ToastData;
  onClose: (id: number) => void;
  time?: number;
}

export default function Toast({ toast, onClose }: ToastProps) {
  return (
    <div
      className={`${style.toast} ${style[toast.type]}`}
      role={toast.type === 'error' ? 'alert' : 'status'}
    >
      {typeof toast.message === 'string' ? (
        <span>{toast.message}</span>
      ) : (
        toast.message
      )}

      <button onClick={() => onClose(toast.id)} aria-label="Close notification">
        &times;
      </button>

      <div className={style.progressContainer}>
        <div
          className={style.progress}
          key={toast.id}
          style={{ animationDuration: `${toast.time}ms` }}
        />
      </div>
    </div>
  );
}
