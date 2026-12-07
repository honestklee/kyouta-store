"use client";

import * as React from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextType | null>(null);

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const addToast = React.useCallback((message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-3 max-w-sm w-full px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="alert"
            className={`flex items-center gap-3 p-4 rounded-xl border-2 shadow-xl animate-fade-up cursor-pointer transition-all ${
              toast.type === "success"
                ? "bg-emerald-600 border-emerald-800 dark:border-emerald-300 text-white"
                : toast.type === "error"
                ? "bg-rose-600 border-rose-800 dark:border-rose-300 text-white"
                : "bg-brand-600 border-brand-800 dark:border-brand-300 text-white"
            }`}
            onClick={() => removeToast(toast.id)}
          >
            {toast.type === "success" && (
              <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0" />
            )}
            {toast.type === "error" && (
              <XCircle className="h-5 w-5 text-white flex-shrink-0" />
            )}
            {toast.type === "info" && (
              <Info className="h-5 w-5 text-white flex-shrink-0" />
            )}
            <p className="font-body text-sm font-semibold flex-1 leading-snug">
              {toast.message}
            </p>
            <X className="h-4 w-4 text-white/80 hover:text-white flex-shrink-0" />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
