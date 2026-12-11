import { useState } from 'react';
import type { ReactNode } from 'react';

import { ToastContext } from './ToastContext';
import type { ToastData, ToastType } from './ToastType';

import Toast from './Toast';

import style from './ToastProvider.module.css';

interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  function addToast(
    message: ReactNode,
    type: ToastType,
    time: number = 6000,
  ): number {
    const id = Date.now() + Math.random();

    setToasts((prev) => [...prev, { id, message, type, time }]);

    setTimeout(() => {
      removeToast(id);
    }, time);

    return id;
  }

  function removeToast(id: number) {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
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
