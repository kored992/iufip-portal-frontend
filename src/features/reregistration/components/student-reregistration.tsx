"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ErrorState } from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { ApiError } from "@/lib/api/clients";
import { CURRENT_STUDENT } from "../constants";
import { useMyReregistration } from "../hooks/use-reregistration";
import type {
  ReregistrationRequest,
  ReregistrationWindow,
  RequestStatus,
  WindowStatus,
} from "../types";
import { formatDateOnly, formatDateTime, getWindowStatus } from "../utils";

const WINDOW_STATUS_VARIANTS: Record<WindowStatus, BadgeVariant> = {
  UPCOMING: "warning",
  OPEN: "success",
  CLOSED: "neutral",
};

const REQUEST_STATUS_VARIANTS: Record<RequestStatus, BadgeVariant> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "error",
};

export function StudentReregistration() {
  const t = useTranslations("reregistration");
  const locale = useLocale();
  const toast = useToast();
  const {
    windows,
    isWindowsLoading,
    hasWindowsError,
    refetchWindows,
    requests,
    isRequestsLoading,
    hasRequestsError,
    refetchRequests,
    refetchAll,
    submitRequest,
  } = useMyReregistration();

  const [submittingWindowId, setSubmittingWindowId] = React.useState<
    string | null
  >(null);

  const requestByWindow = React.useMemo(
    () => new Map(requests.map((request) => [request.windowId, request])),
    [requests]
  );
  const windowById = React.useMemo(
    () => new Map(windows.map((window) => [window.id, window])),
    [windows]
  );

  const handleRequest = async (window: ReregistrationWindow) => {
    setSubmittingWindowId(window.id);
    try {
      await submitRequest(window.id);
      toast({ variant: "success", title: t("requestSuccess") });
      refetchAll();
    } catch (err) {
      toast({
        variant: "error",
        title:
          err instanceof ApiError && err.status === 409
            ? t("requestConflict")
            : t("requestError"),
      });
    } finally {
      setSubmittingWindowId(null);
    }
  };

  const windowColumns: ColumnDef<ReregistrationWindow>[] = [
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
      key: "action",
      header: t("colActions"),
      cell: (window) => {
        const existing = requestByWindow.get(window.id);
        if (existing) {
          return (
            <Badge variant={REQUEST_STATUS_VARIANTS[existing.status]}>
              {t(`requestStatus.${existing.status}`)}
            </Badge>
          );
        }
        if (getWindowStatus(window) !== "OPEN") {
          return (
            <span className="text-xs text-[var(--iufip-text-muted)]">
              {t("windowUnavailable")}
            </span>
          );
        }
        return (
          <Button
            size="sm"
            variant="workflow"
            loading={submittingWindowId === window.id}
            disabled={
              isRequestsLoading ||
              (submittingWindowId !== null && submittingWindowId !== window.id)
            }
            onClick={() => void handleRequest(window)}
          >
            {submittingWindowId === window.id
              ? t("requesting")
              : t("requestAction")}
          </Button>
        );
      },
    },
  ];

  const requestColumns: ColumnDef<ReregistrationRequest>[] = [
    {
      key: "academicYear",
      header: t("academicYear"),
      cell: (request) =>
        windowById.get(request.windowId)?.academicYear ?? request.windowId,
    },
    {
      key: "submittedAt",
      header: t("submittedAt"),
      cell: (request) => formatDateTime(request.submittedAt, locale),
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (request) => (
        <Badge variant={REQUEST_STATUS_VARIANTS[request.status]}>
          {t(`requestStatus.${request.status}`)}
        </Badge>
      ),
    },
    {
      key: "decisionReason",
      header: t("decisionReason"),
      cell: (request) =>
        request.decisionReason ? (
          <div>
            <p>{request.decisionReason}</p>
            {request.decidedAt && (
              <p className="mt-0.5 text-xs text-[var(--iufip-text-muted)]">
                {formatDateTime(request.decidedAt, locale)}
              </p>
            )}
          </div>
        ) : (
          <span className="text-[var(--iufip-text-muted)]">—</span>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("studentTitle")}
        </h1>
        <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
          {t("studentDescription")}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
            {t("studentId")}
          </p>
          <p className="mt-1 text-base font-semibold text-[var(--iufip-text)]">
            {CURRENT_STUDENT.studentCode}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
            {t("program")}
          </p>
          <p className="mt-1 text-base font-semibold text-[var(--iufip-text)]">
            {CURRENT_STUDENT.program}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
            {t("level")}
          </p>
          <p className="mt-1 text-base font-semibold text-[var(--iufip-text)]">
            {CURRENT_STUDENT.level}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
            {t("cohort")}
          </p>
          <p className="mt-1 text-base font-semibold text-[var(--iufip-text)]">
            {CURRENT_STUDENT.cohort}
          </p>
        </Card>
      </div>

      <section aria-labelledby="reregistration-windows-heading" className="space-y-3">
        <h2
          id="reregistration-windows-heading"
          className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
        >
          {t("windowsTitle")}
        </h2>
        {hasWindowsError ? (
          <ErrorState title={t("windowsLoadError")} onRetry={refetchWindows} />
        ) : (
          <DataTable<ReregistrationWindow>
            columns={windowColumns}
            rows={windows}
            rowKey={(window) => window.id}
            loading={isWindowsLoading}
            emptyTitle={t("windowsEmpty")}
            emptyDescription={t("windowsEmptyDescription")}
          />
        )}
      </section>

      <section aria-labelledby="reregistration-requests-heading" className="space-y-3">
        <h2
          id="reregistration-requests-heading"
          className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
        >
          {t("myRequestsTitle")}
        </h2>
        {hasRequestsError ? (
          <ErrorState
            title={t("requestsLoadError")}
            onRetry={refetchRequests}
          />
        ) : (
          <DataTable<ReregistrationRequest>
            columns={requestColumns}
            rows={requests}
            rowKey={(request) => request.id}
            loading={isRequestsLoading}
            emptyTitle={t("requestsEmpty")}
            emptyDescription={t("requestsEmptyDescription")}
          />
        )}
      </section>
    </div>
  );
}
