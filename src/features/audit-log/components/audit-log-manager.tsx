"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Pagination } from "@/components/tables/pagination";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/feedback/state-views";
import { useAuditLogs } from "../hooks/use-audit-logs";
import type { AuditLogEntry, AuditAction } from "../types";

const ACTION_OPTIONS: AuditAction[] = [
  "USER_INVITED",
  "USER_ROLE_CHANGED",
  "USER_DEACTIVATED",
  "USER_REACTIVATED",
  "LOGIN_SUCCESS",
  "LOGIN_FAILED",
  "PASSWORD_RESET",
];

const ACTION_VARIANTS: Record<AuditAction, "success" | "info" | "warning" | "error" | "neutral"> = {
  USER_INVITED: "info",
  USER_ROLE_CHANGED: "info",
  USER_DEACTIVATED: "warning",
  USER_REACTIVATED: "success",
  LOGIN_SUCCESS: "success",
  LOGIN_FAILED: "error",
  PASSWORD_RESET: "warning",
};

export function AuditLogManager() {
  const t = useTranslations("auditLog");
  const tActions = useTranslations("auditActions");
  const locale = useLocale();
  
  const {
    data,
    isLoading,
    hasError,
    page,
    limit,
    search,
    action,
    updateParams,
    refetch,
  } = useAuditLogs();

  const [searchInput, setSearchInput] = React.useState(search);

  // Debounce search
  React.useEffect(() => {
    if (searchInput === "") {
      if (search !== "") updateParams({ search: "", page: "1" });
      return;
    }
    const id = setTimeout(() => {
      if (searchInput !== search) {
        updateParams({ search: searchInput, page: "1" });
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchInput, search, updateParams]);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));

  const columns: ColumnDef<AuditLogEntry>[] = [
    {
      key: "timestamp",
      header: t("colTimestamp"),
      cell: (log) => (
        <span className="whitespace-nowrap tabular-nums">
          {formatDate(log.timestamp)}
        </span>
      ),
    },
    {
      key: "action",
      header: t("colAction"),
      cell: (log) => (
        <Badge variant={ACTION_VARIANTS[log.action]}>
          {tActions(log.action)}
        </Badge>
      ),
    },
    {
      key: "actor",
      header: t("colActor"),
      cell: (log) => (
        <div className="flex flex-col">
          <span className="font-medium">{log.actorName}</span>
          <span className="text-xs text-[var(--iufip-text-secondary)]">{log.actorEmail}</span>
        </div>
      ),
    },
    {
      key: "target",
      header: t("colTarget"),
      cell: (log) =>
        log.targetName ? (
          <div className="flex flex-col">
            <span className="font-medium">{log.targetName}</span>
            <span className="text-xs text-[var(--iufip-text-secondary)]">{log.targetEmail}</span>
          </div>
        ) : (
          <span className="text-[var(--iufip-text-secondary)]">—</span>
        ),
    },
    {
      key: "ip",
      header: t("colIp"),
      cell: (log) => (
        <span className="tabular-nums text-[var(--iufip-text-secondary)]">
          {log.ipAddress || "—"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("description")}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="w-full sm:w-[320px]">
          <Input
            type="search"
            placeholder={t("searchPlaceholder")}
            className="rounded-full"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label={t("searchPlaceholder")}
          />
        </div>
        <Select
          className="w-full sm:w-[240px]"
          aria-label={t("actionLabel")}
          value={action}
          onValueChange={(v) => updateParams({ action: v, page: "1" })}
          options={ACTION_OPTIONS.map((a) => ({ value: a, label: tActions(a) }))}
          placeholder={t("allActions")}
        />
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : (
        <>
          <DataTable<AuditLogEntry>
            columns={columns}
            rows={data?.data ?? []}
            rowKey={(log) => log.id}
            loading={isLoading}
            emptyTitle={t("emptyLogs")}
            emptyDescription={t("emptyLogsDescription")}
          />
          {data && data.total > 0 && (
            <Pagination
              page={page}
              limit={limit}
              total={data.total}
              onPageChange={(p) => updateParams({ page: String(p) })}
              onLimitChange={(l) => updateParams({ limit: String(l), page: "1" })}
            />
          )}
        </>
      )}
    </div>
  );
}
