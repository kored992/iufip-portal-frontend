import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "success" | "warning" | "error" | "info" | "neutral";

const badgeVariants: Record<BadgeVariant, string> = {
  success: "bg-[var(--iufip-success-tint)] text-[var(--iufip-success-fg)]",
  warning: "bg-[var(--iufip-warning-tint)] text-[var(--iufip-warning-fg)]",
  error: "bg-[var(--iufip-error-tint)] text-[var(--iufip-error-fg)]",
  info: "bg-[var(--iufip-info-tint)] text-[var(--iufip-info-fg)]",
  neutral: "bg-[var(--iufip-input-bg)] text-[var(--iufip-text-secondary)]",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
}
