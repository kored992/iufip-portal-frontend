"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "max-w-[400px]",
  md: "max-w-[480px]",
  lg: "max-w-[640px]",
  xl: "max-w-[800px]",
};

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
}: DialogProps) {
  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      onClick={onClose}
    >
      <div
        className={cn(
          "w-full rounded-2xl bg-[var(--iufip-white)] p-6 shadow-lg",
          sizeClasses[size]
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4">
          <h2
            id="dialog-title"
            className="text-lg font-semibold text-[var(--iufip-text)]"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
              {description}
            </p>
          )}
        </div>
        {children && <div className="mb-6">{children}</div>}
        {footer && (
          <div className="flex items-center justify-end gap-3">{footer}</div>
        )}
      </div>
    </div>
  );
}
