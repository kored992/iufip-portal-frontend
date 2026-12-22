"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import * as React from "react";

export type ToastVariant = "success" | "error" | "info";

export interface ToastInput {
  variant: ToastVariant;
  title: string;
  description?: string;
}

interface ToastItem extends ToastInput {
  id: number;
}

const ToastContext = React.createContext<((input: ToastInput) => void) | null>(
  null
);

const accentClasses: Record<ToastVariant, string> = {
  success: "border-l-[var(--iufip-success)]",
  error: "border-l-[var(--iufip-error)]",
  info: "border-l-[var(--iufip-info)]",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const tCommon = useTranslations("common");
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  const push = React.useCallback((input: ToastInput) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-3), { ...input, id }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      5000
    );
  }, []);

  const dismiss = React.useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 top-4 z-[60] flex w-[360px] max-w-[calc(100vw-2rem)] flex-col gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              "pointer-events-auto rounded-lg border border-[var(--iufip-row-alt)] border-l-4 bg-[var(--iufip-white)] p-4 shadow-lg",
              accentClasses[t.variant]
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[var(--iufip-text)]">
                  {t.title}
                </p>
                {t.description && (
                  <p className="mt-0.5 text-xs text-[var(--iufip-text-secondary)]">
                    {t.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label={tCommon("dismiss")}
                className="rounded px-1 text-[var(--iufip-text-muted)] hover:text-[var(--iufip-text)]"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
