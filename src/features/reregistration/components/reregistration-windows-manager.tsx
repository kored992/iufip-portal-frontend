"use client";

import * as React from "react";
import { useTranslations, useLocale } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { useReregistrationWindows } from "../hooks/use-reregistration";
import type {
  ReregistrationWindow,
  WindowStatus,
} from "../types";
import { formatDateOnly, getWindowStatus } from "../utils";
import { WindowFormDialog } from "./window-form-dialog";

const WINDOW_STATUS_VARIANTS: Record<WindowStatus, BadgeVariant> = {
  UPCOMING: "warning",
  OPEN: "success",
  CLOSED: "neutral",
};

export function ReregistrationWindowsManager() {
  const t = useTranslations("reregistration");
  const locale = useLocale();
  const toast = useToast();
  const {
    data,
    isLoading,
    hasError,
    refetch,
    createWindow,
    updateWindow,
    runEligibility,
  } = useReregistrationWindows();

  const [createOpen, setCreateOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<ReregistrationWindow | null>(
    null
  );
  const [runningId, setRunningId] = React.useState<string | null>(null);

  const handleCheckEligibility = async (window: ReregistrationWindow) => {
    setRunningId(window.id);
    try {
      await runEligibility(window.id);
      toast({
        variant: "success",
        title: t("eligibilityTriggered", { year: window.academicYear }),
      });
    } catch {
      toast({ variant: "error", title: t("eligibilityError") });
    } finally {
      setRunningId(null);
    }
  };

  const columns: ColumnDef<ReregistrationWindow>[] = [
    {
      key: "academicYear",
      header: t("academicYear"),
      cell: (window) => (
        <span className="font-medium">{window.academicYear}</span>
      ),
    },
    {
      key: "opensOn",
      header: t("opensOn"),
      cell: (window) => formatDateOnly(window.opensOn, locale),
    },
    {
      key: "closesOn",
      header: t("closesOn"),
      cell: (window) => formatDateOnly(window.closesOn, locale),
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (window) => {
        const status = getWindowStatus(window);
        return (
          <Badge variant={WINDOW_STATUS_VARIANTS[status]}>
            {t(`windowStatus.${status}`)}
          </Badge>
        );
      },
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (window) => (
        <div className="flex items-center gap-1">
          <Button
            size="sm"
            variant="ghost"
            disabled={runningId !== null}
            onClick={() => setEditing(window)}
          >
            {t("edit")}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            loading={runningId === window.id}
            disabled={runningId !== null && runningId !== window.id}
            onClick={() => void handleCheckEligibility(window)}
          >
            {runningId === window.id
              ? t("checkingEligibility")
              : t("checkEligibility")}
          </Button>
        </div>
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
        <Button variant="create" size="md" onClick={() => setCreateOpen(true)}>
          {t("create")}
        </Button>
      </div>

      {hasError ? (
        <ErrorState title={t("windowsLoadError")} onRetry={refetch} />
      ) : (
        <DataTable<ReregistrationWindow>
          columns={columns}
          rows={data}
          rowKey={(window) => window.id}
          loading={isLoading}
          emptyTitle={t("windowsEmpty")}
          emptyDescription={t("windowsEmptyDescription")}
        />
      )}

      <WindowFormDialog
        open={createOpen}
        record={null}
        onClose={() => setCreateOpen(false)}
        onCreate={createWindow}
        onUpdate={updateWindow}
        onSaved={() => {
          toast({ variant: "success", title: t("windowCreated") });
          refetch();
        }}
      />

      <WindowFormDialog
        open={editing !== null}
        record={editing}
        onClose={() => setEditing(null)}
        onCreate={createWindow}
        onUpdate={updateWindow}
        onSaved={() => {
          toast({ variant: "success", title: t("windowUpdated") });
          refetch();
        }}
      />
    </div>
  );
}
