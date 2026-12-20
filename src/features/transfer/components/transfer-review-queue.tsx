"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { useTransferRequests } from "../hooks/use-transfer";
import type {
  TransferDecision,
  TransferRequest,
  TransferRequestStatus,
  TransferRequestType,
} from "../types";
import { formatDateTime } from "../utils";
import { TransferDecisionDialog } from "./transfer-decision-dialog";

const STATUS_VARIANTS: Record<TransferRequestStatus, BadgeVariant> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "error",
};

const TYPE_VARIANTS: Record<TransferRequestType, BadgeVariant> = {
  TRANSFER: "info",
  PROGRAM_CHANGE: "neutral",
};

const STATUS_OPTIONS: TransferRequestStatus[] = [
  "PENDING",
  "APPROVED",
  "REJECTED",
];

export function TransferReviewQueue() {
  const t = useTranslations("transfer");
  const locale = useLocale();
  const toast = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const statusParam = searchParams.get("status");
  const status: TransferRequestStatus | "ALL" =
    statusParam === "PENDING" ||
    statusParam === "APPROVED" ||
    statusParam === "REJECTED"
      ? statusParam
      : "ALL";

  const { data, isLoading, hasError, refetch, decideRequest } =
    useTransferRequests(status);

  const [decisionTarget, setDecisionTarget] = React.useState<{
    request: TransferRequest;
    decision: TransferDecision;
  } | null>(null);

  const updateStatus = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "ALL") params.delete("status");
    else params.set("status", value);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const columns: ColumnDef<TransferRequest>[] = [
    {
      key: "student",
      header: t("studentName"),
      cell: (request) => (
        <div>
          <span className="font-medium">{request.studentName}</span>
          <span className="mt-0.5 block text-xs text-[var(--iufip-text-muted)]">
            {request.studentCode}
          </span>
        </div>
      ),
    },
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
      key: "reason",
      header: t("studentReason"),
      cell: (request) => (
        <p className="max-w-[240px] text-xs text-[var(--iufip-text-secondary)]">
          {request.reason}
        </p>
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
            <p className="mt-1 max-w-[260px] text-xs text-[var(--iufip-text-secondary)]">
              {request.decisionReason}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (request) =>
        request.status === "PENDING" ? (
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="workflow"
              onClick={() =>
                setDecisionTarget({ request, decision: "APPROVED" })
              }
            >
              {t("approve")}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              className="text-[var(--iufip-error)] hover:bg-[var(--iufip-error-tint)]"
              onClick={() =>
                setDecisionTarget({ request, decision: "REJECTED" })
              }
            >
              {t("reject")}
            </Button>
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
          {t("reviewTitle")}
        </h1>
        <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
          {t("reviewDescription")}
        </p>
      </div>

      <div className="w-full sm:w-[240px]">
        <Select
          label={t("filterStatus")}
          value={status}
          onValueChange={updateStatus}
          options={[
            { value: "ALL", label: t("allStatuses") },
            ...STATUS_OPTIONS.map((value) => ({
              value,
              label: t(`requestStatus.${value}`),
            })),
          ]}
        />
      </div>

      {hasError ? (
        <ErrorState title={t("reviewLoadError")} onRetry={refetch} />
      ) : (
        <DataTable<TransferRequest>
          columns={columns}
          rows={data}
          rowKey={(request) => request.id}
          loading={isLoading}
          emptyTitle={t("reviewEmpty")}
          emptyDescription={t("reviewEmptyDescription")}
        />
      )}

      {decisionTarget && (
        <TransferDecisionDialog
          request={decisionTarget.request}
          decision={decisionTarget.decision}
          onClose={() => setDecisionTarget(null)}
          onDecide={decideRequest}
          onDecided={(updated) => {
            toast({
              variant: "success",
              title:
                updated.status === "APPROVED"
                  ? t("decisionSavedApproved")
                  : t("decisionSavedRejected"),
            });
            setDecisionTarget(null);
            refetch();
          }}
        />
      )}
    </div>
  );
}
