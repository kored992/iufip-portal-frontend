"use client";

import { cn } from "@/lib/utils";
import * as React from "react";

export interface ColumnDef<T> {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading = false,
  emptyTitle,
  emptyDescription,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg bg-[var(--iufip-white)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[var(--iufip-row-alt)] text-left text-[var(--iufip-text-secondary)]">
            {columns.map((c) => (
              <th
                key={c.key}
                className={cn(
                  "h-[52px] whitespace-nowrap px-4 text-xs font-semibold uppercase tracking-wide",
                  c.className
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr
                key={`skel-${i}`}
                className="h-[52px] border-b border-[var(--iufip-row-alt)]"
              >
                {columns.map((c) => (
                  <td key={c.key} className="px-4">
                    <div className="h-4 w-full max-w-[160px] animate-pulse rounded bg-[var(--iufip-input-bg)]" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center">
                <p className="text-sm font-semibold text-[var(--iufip-text)]">
                  {emptyTitle}
                </p>
                {emptyDescription && (
                  <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
                    {emptyDescription}
                  </p>
                )}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={rowKey(row)}
                className="h-[52px] border-b border-[var(--iufip-row-alt)] transition-colors even:bg-[var(--iufip-row-alt)] odd:bg-white hover:bg-[var(--iufip-selected)]"
              >
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={cn("whitespace-nowrap px-4", c.className)}
                  >
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
