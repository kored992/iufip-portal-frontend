"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <Card className="space-y-3" aria-busy="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-10 w-full animate-pulse rounded-lg bg-[var(--iufip-input-bg)]"
        />
      ))}
    </Card>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}) {
  const t = useTranslations("common");
  return (
    <Card className="flex flex-col items-center justify-center py-12 text-center">
      <h3 className="text-base font-semibold text-[var(--iufip-text)]">
        {title ?? t("emptyTitle")}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--iufip-text-secondary)]">
        {description ?? t("emptyDescription")}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
}: {
  title?: string;
  description?: string;
  onRetry?: () => void;
}) {
  const t = useTranslations("common");
  return (
    <Card className="flex flex-col items-center justify-center py-12 text-center">
      <h3 className="text-base font-semibold text-[var(--iufip-error-fg)]">
        {title ?? t("errorTitle")}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--iufip-text-secondary)]">
        {description ?? t("errorDescription")}
      </p>
      {onRetry && (
        <div className="mt-4">
          <Button variant="workflow" size="md" onClick={onRetry}>
            {t("retry")}
          </Button>
        </div>
      )}
    </Card>
  );
}

export function ForbiddenState() {
  const t = useTranslations("common");
  return (
    <Card className="flex flex-col items-center justify-center py-12 text-center">
      <h3 className="text-base font-semibold text-[var(--iufip-error-fg)]">
        {t("forbiddenTitle")}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--iufip-text-secondary)]">
        {t("forbiddenDescription")}
      </p>
    </Card>
  );
}
