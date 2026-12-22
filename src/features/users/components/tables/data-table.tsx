"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import * as React from "react";

export type ColumnDef<T> = {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
  headerClassName?: string;
};

type DataTableProps<T> = {
  columns: ColumnDef<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  /** Optional row-click handler; if provided, rows get a pointer + hover state */
  onRowClick?: (row: T) => void;
  className?: string;
};

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading,
  emptyTitle,
  emptyDescription,
  onRowClick,
  className,
}: DataTableProps<T>) {
  const t = useTranslations("common");
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  if (loading && rows.length === 0) {
    return (
      <div className="overflow-hidden rounded-lg border border-[var(--iufip-row-alt)]">
        <div className="h-12 bg-[var(--iufip-row-alt)]" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-[52px] animate-pulse border-t border-[var(--iufip-row-alt)] px-4 py-4"
          >
            <div className="h-4 w-1/3 rounded bg-[var(--iufip-input-bg)]" />
          </div>
        ))}
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--iufip-row-alt)] bg-[var(--iufip-white)] px-6 py-16 text-center">
        <p className="text-base font-medium text-[var(--iufip-text)]">
          {emptyTitle ?? t("noResults")}
        </p>
        {emptyDescription && (
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {emptyDescription}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "overflow-x-auto rounded-lg border border-[var(--iufip-row-alt)] bg-[var(--iufip-white)]",
        className
      )}
    >
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[var(--iufip-row-alt)] text-left text-[var(--iufip-text-secondary)]">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "h-12 whitespace-nowrap px-4 text-xs font-semibold uppercase tracking-wide",
                  col.headerClassName
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const id = rowKey(row);
            const isHovered = hoveredId === id;
            return (
              <tr
                key={id}
                onMouseEnter={() => setHoveredId(id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  "h-[52px] border-t border-[var(--iufip-row-alt)] transition-colors duration-150",
                  idx % 2 === 0
                    ? "bg-[var(--iufip-white)]"
                    : "bg-[var(--iufip-row-alt)]/50",
                  onRowClick && "cursor-pointer"
                )}
                style={
                  isHovered
                    ? { backgroundColor: "var(--iufip-selected)" }
                    : undefined
                }
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-4 align-middle text-[var(--iufip-text)]",
                      col.className
                    )}
                  >
                    {col.cell(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
