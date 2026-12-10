import { useState } from 'react';

import { ToastContext } from './ToastContext';
import type { ToastData, ToastType } from './ToastType';

import Toast from './Toast';

import style from './ToastProvider.module.css';

interface ToastProviderProps {
  children: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  function addToast(message: string, type: ToastType, time?: number): number {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, message, type }]);

    if (!time) time = 6000;
    setTimeout(() => {
      removeToast(id);
    }, time);

    return id;
  }

  function removeToast(id: number) {
    if (id) {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }
  }

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}

      <div className={style.toastContainer}>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
