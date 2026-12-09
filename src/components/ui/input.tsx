import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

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
        <input
          id={inputId}
          ref={ref}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "h-11 w-full rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]",
            "placeholder:text-[var(--iufip-text-muted)] transition-colors duration-100",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)] focus-visible:bg-white",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "ring-2 ring-[var(--iufip-error)]",
            className
          )}
          {...props}
        />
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
