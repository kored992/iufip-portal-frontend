"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  className?: string;
};

const LIMIT_OPTIONS = [10, 25, 50, 100] as const;

export function Pagination({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
  className,
}: PaginationProps) {
  const t = useTranslations("common.pagination");
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 px-1 py-3 text-sm text-[var(--iufip-text-secondary)]",
        className
      )}
    >
      <div className="flex items-center gap-2">
        <span>{t("perPage")}</span>
        <select
          value={limit}
          onChange={(e) => onLimitChange(Number(e.target.value))}
          aria-label={t("perPage")}
          className="h-9 rounded-md border border-[var(--iufip-row-alt)] bg-[var(--iufip-input-bg)] px-2 text-sm text-[var(--iufip-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
        >
          {LIMIT_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3">
        <span>{t("showing", { from, to, total })}</span>
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
          >
            {t("previous")}
          </Button>
          <span className="px-2 tabular-nums">
            {t("pageOf", { page, total: totalPages })}
          </span>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
          >
            {t("next")}
          </Button>
        </div>
      </div>
    </div>
  );
}
