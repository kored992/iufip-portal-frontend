import { cn } from "@/lib/utils";
import * as React from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  onValueChange?: (value: string) => void;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      error,
      options,
      placeholder,
      id,
      onValueChange,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-[var(--iufip-text)]"
          >
            {label}
          </label>
        )}
        <select
          id={selectId}
          ref={ref}
          aria-invalid={Boolean(error)}
          className={cn(
            "h-11 w-full rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)] focus-visible:bg-white",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "ring-2 ring-[var(--iufip-error)]",
            className
          )}
          onChange={(e) => onValueChange?.(e.target.value)}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="text-xs font-medium text-[var(--iufip-error)]">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Select.displayName = "Select";
