"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Icon } from "@iconify-icon/react";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastOptions {
  message: string;
  title?: string;
  type?: ToastType;
  duration?: number;
}

interface ToastMessage {
  id: string;
  message: string;
  title?: string;
  type: ToastType;
  duration: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const toastTypeStyles: Record<ToastType, { container: string; icon: string; iconClass: string }> = {
  success: {
    container: "border-emerald-200 bg-emerald-50 text-emerald-900 shadow-emerald-100",
    icon: "text-emerald-500",
    iconClass: "icon-[line-md--confirm-circle]",
  },
  error: {
    container: "border-orange-200 bg-orange-50 text-orange-900 shadow-orange-100",
    icon: "text-orange-500",
    iconClass: "icon-[line-md--alert-circle]",
  },
  warning: {
    container: "border-amber-200 bg-amber-50 text-amber-900 shadow-amber-100",
    icon: "text-amber-500",
    iconClass: "icon-[line-md--alert]",
  },
  info: {
    container: "border-sky-200 bg-sky-50 text-sky-900 shadow-sky-100",
    icon: "text-sky-500",
    iconClass: "icon-[line-md--information-circle]",
  },
};

function getToastLabel(type: ToastType) {
  switch (type) {
    case "success":
      return "Éxito";
    case "warning":
      return "Atención";
    case "info":
      return "Info";
    default:
      return "Error";
  }
}

export const ToastProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((options: ToastOptions) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const toast: ToastMessage = {
      id,
      type: options.type ?? "error",
      title: options.title,
      duration: options.duration ?? 5000,
      message: options.message,
    };

    setToasts((current) => [toast, ...current]);
  }, []);

  useEffect(() => {
    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        removeToast(toast.id);
      }, toast.duration),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [removeToast, toasts]);

  const contextValue = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-3 px-4 sm:items-end sm:px-6">
        {toasts.map((toast) => {
          const styles = toastTypeStyles[toast.type];
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex w-full max-w-sm gap-3 overflow-hidden rounded-xl border p-4 shadow-lg transition-all duration-300 ${styles.container}`}
            >
              <div className={`mt-0.5 shrink-0 flex items-center justify-center ${styles.icon}`}>
                <span className={`${styles.iconClass} text-xl`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-current">
                  {toast.title ?? getToastLabel(toast.type)}
                </h3>
                <p className="mt-1 text-sm opacity-90 leading-relaxed text-current">
                  {toast.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="shrink-0 -mr-1 -mt-1 p-1 text-current/40 transition hover:text-current/80 rounded-lg hover:bg-current/5 flex items-center justify-center"
                aria-label="Cerrar"
              >
                <span className="icon-[line-md--close] text-base" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast debe usarse dentro de ToastProvider");
  }
  return context;
}
