"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ErrorState } from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { CURRENT_STUDENT } from "../constants";
import { useMyTransferRequests } from "../hooks/use-transfer";
import type {
  TransferRequest,
  TransferRequestStatus,
  TransferRequestType,
} from "../types";
import { formatDateTime } from "../utils";
import { TransferRequestDialog } from "./transfer-request-dialog";

const STATUS_VARIANTS: Record<TransferRequestStatus, BadgeVariant> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "error",
};

const TYPE_VARIANTS: Record<TransferRequestType, BadgeVariant> = {
  TRANSFER: "info",
  PROGRAM_CHANGE: "neutral",
};

export function StudentTransferRequests() {
  const t = useTranslations("transfer");
  const locale = useLocale();
  const toast = useToast();
  const { data, isLoading, hasError, refetch, submitRequest } =
    useMyTransferRequests();
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const columns: ColumnDef<TransferRequest>[] = [
    {
      key: "type",
      header: t("requestTypeCol"),
      cell: (request) => (
        <Badge variant={TYPE_VARIANTS[request.type]}>
          {t(`requestType.${request.type}`)}
        </Badge>
      ),
    },
    {
      key: "program",
      header: t("programChangeCol"),
      cell: (request) => (
        <div>
          <span className="font-medium">
            {request.currentProgram} · {request.currentLevel}
          </span>
          <span className="mt-0.5 block text-xs text-[var(--iufip-text-muted)]">
            → {request.targetProgram} · {request.targetLevel}
          </span>
        </div>
      ),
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
        <div>
          <Badge variant={STATUS_VARIANTS[request.status]}>
            {t(`requestStatus.${request.status}`)}
          </Badge>
          {request.decisionReason && (
            <div className="mt-1 max-w-[260px]">
              <p className="text-xs text-[var(--iufip-text-secondary)]">
                {request.decisionReason}
              </p>
              {request.decidedAt && (
                <p className="mt-0.5 text-xs text-[var(--iufip-text-muted)]">
                  {formatDateTime(request.decidedAt, locale)}
                </p>
              )}
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("studentTitle")}
          </h1>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("studentDescription")}
          </p>
        </div>
        <Button variant="workflow" onClick={() => setDialogOpen(true)}>
          {t("newRequest")}
        </Button>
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

      <section
        aria-labelledby="transfer-requests-heading"
        className="space-y-3"
      >
        <h2
          id="transfer-requests-heading"
          className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
        >
          {t("myRequestsTitle")}
        </h2>
        {hasError ? (
          <ErrorState title={t("requestsLoadError")} onRetry={refetch} />
        ) : (
          <DataTable<TransferRequest>
            columns={columns}
            rows={data}
            rowKey={(request) => request.id}
            loading={isLoading}
            emptyTitle={t("requestsEmpty")}
            emptyDescription={t("requestsEmptyDescription")}
          />
        )}
      </section>

      {dialogOpen && (
        <TransferRequestDialog
          onClose={() => setDialogOpen(false)}
          onSubmit={submitRequest}
          onSubmitted={() => {
            toast({ variant: "success", title: t("requestSuccess") });
            setDialogOpen(false);
            refetch();
          }}
        />
      )}
    </div>
  );
}
