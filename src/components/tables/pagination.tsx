"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { useTranslations } from "next-intl";

export interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export function Pagination({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
}: PaginationProps) {
  const t = useTranslations("common.pagination");
  const pageCount = Math.max(1, Math.ceil(total / limit));
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--iufip-text-secondary)]">
      <p>{t("showing", { from, to, total })}</p>
      <div className="flex items-center gap-3">
        <Select
          aria-label={t("perPage")}
          className="h-9 w-[92px] text-xs"
          value={String(limit)}
          onValueChange={(v) => onLimitChange(Number(v))}
          options={[10, 25, 50, 100].map((n) => ({
            value: String(n),
            label: String(n),
          }))}
        />
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            {t("previous")}
          </Button>
          <span className="text-xs font-medium">
            {t("pageOf", { page, total: pageCount })}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={page >= pageCount}
            onClick={() => onPageChange(page + 1)}
          >
            {t("next")}
          </Button>
        </div>
      </div>
    </div>
  );
}
