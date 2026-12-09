import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "create"
  | "workflow"
  | "secondary"
  | "neutral"
  | "destructive"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  create:
    "bg-[var(--iufip-black)] text-white hover:bg-[#262626] focus-visible:ring-[var(--iufip-blue)]",
  workflow:
    "bg-[var(--iufip-blue)] text-white hover:bg-[#1e4b8f] focus-visible:ring-[var(--iufip-blue)]",
  secondary:
    "bg-[var(--iufip-selected)] text-[var(--iufip-navy)] hover:bg-[#d5e3f7] focus-visible:ring-[var(--iufip-blue)]",
  neutral:
    "bg-[var(--iufip-input-bg)] text-[var(--iufip-text)] hover:bg-[#dce2eb] focus-visible:ring-[var(--iufip-blue)]",
  destructive:
    "bg-[var(--iufip-red)] text-white hover:bg-[#a92020] focus-visible:ring-[var(--iufip-red)]",
  ghost:
    "bg-transparent text-[var(--iufip-text)] hover:bg-[var(--iufip-input-bg)] focus-visible:ring-[var(--iufip-blue)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
  xl: "h-14 px-8 text-base",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "workflow",
      size = "md",
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-100",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
