"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, type, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const isPassword = type === "password";
    const [visible, setVisible] = React.useState(false);
    const t = useTranslations("common");

    const resolvedType = isPassword ? (visible ? "text" : "password") : type;

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--iufip-text)]"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={inputId}
            ref={ref}
            type={resolvedType}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={cn(
              "h-11 w-full rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]",
              "placeholder:text-[var(--iufip-text-muted)] transition-colors duration-100",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)] focus-visible:bg-white",
              "disabled:cursor-not-allowed disabled:opacity-50",
              isPassword && "pr-10",
              error && "ring-2 ring-[var(--iufip-error)]",
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setVisible((prev) => !prev)}
              aria-label={visible ? t("hidePassword") : t("showPassword")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--iufip-text-muted)] hover:text-[var(--iufip-text)] cursor-pointer"
            >
              <HugeiconsIcon
                icon={visible ? ViewOffIcon : ViewIcon}
                size={18}
                strokeWidth={1.75}
              />
            </button>
          )}
        </div>
        {error && (
          <p
            id={`${inputId}-error`}
            className="text-xs font-medium text-[var(--iufip-error)]"
          >
            {error}
          </p>
        )}
        {!error && hint && (
          <p className="text-xs text-[var(--iufip-text-muted)]">{hint}</p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
