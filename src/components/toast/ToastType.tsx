export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastData {
  id: number;
  message: string;
  type: ToastType;
  time?: number;
}

export interface ToastContextType {
  addToast: (message: string, type: ToastType, time?: number) => number;
  removeToast: (id: number) => void;
}
