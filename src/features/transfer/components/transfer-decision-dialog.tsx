"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api/clients";
import type { TransferDecision, TransferRequest } from "../types";

const decisionSchema = z.object({
  reason: z.string().trim().min(1),
});

type FormValues = z.infer<typeof decisionSchema>;

interface TransferDecisionDialogProps {
  request: TransferRequest;
  decision: TransferDecision;
  onClose: () => void;
  onDecide: (
    id: string,
    decision: TransferDecision,
    reason: string
  ) => Promise<TransferRequest>;
  onDecided: (request: TransferRequest) => void;
}

export function TransferDecisionDialog({
  request,
  decision,
  onClose,
  onDecide,
  onDecided,
}: TransferDecisionDialogProps) {
  const t = useTranslations("transfer");
  const tCommon = useTranslations("common");
  const [apiError, setApiError] = React.useState<string | null>(null);
  const reasonId = React.useId();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(decisionSchema),
    defaultValues: { reason: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setApiError(null);
    try {
      const updated = await onDecide(request.id, decision, values.reason);
      onDecided(updated);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setApiError(t("alreadyDecided"));
      } else if (err instanceof ApiError && err.status === 422) {
        setApiError(t("decisionReasonRequired"));
      } else {
        setApiError(t("decisionError"));
      }
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title={decision === "APPROVED" ? t("approveTitle") : t("rejectTitle")}
      description={t("decisionDescription", { name: request.studentName })}
      size="md"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <section
          aria-label={t("requestSummary")}
          className="rounded-lg bg-[var(--iufip-input-bg)] px-3.5 py-3 text-sm text-[var(--iufip-text)]"
        >
          <p className="font-medium">
            {t(`requestType.${request.type}`)}: {request.currentProgram} ·{" "}
            {request.currentLevel} → {request.targetProgram} ·{" "}
            {request.targetLevel}
          </p>
          <p className="mt-1 text-xs text-[var(--iufip-text-secondary)]">
            {t("studentReason")}: {request.reason}
          </p>
        </section>

        <div className="flex flex-col gap-2">
          <label
            htmlFor={reasonId}
            className="text-sm font-medium text-[var(--iufip-text)]"
          >
            {t("decisionReasonLabel")}
          </label>
          <textarea
            id={reasonId}
            rows={4}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? `${reasonId}-error` : undefined}
            className="w-full rounded-lg bg-[var(--iufip-input-bg)] px-3.5 py-3 text-sm text-[var(--iufip-text)] placeholder:text-[var(--iufip-text-muted)] transition-colors duration-100 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
            placeholder={t("decisionReasonPlaceholder")}
            {...register("reason")}
          />
          {errors.reason && (
            <p
              id={`${reasonId}-error`}
              className="text-xs font-medium text-[var(--iufip-error)]"
            >
              {t("decisionReasonRequired")}
            </p>
          )}
        </div>
        {apiError && (
          <p
            role="alert"
            className="text-xs font-medium text-[var(--iufip-error)]"
          >
            {apiError}
          </p>
        )}
        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            disabled={isSubmitting}
            onClick={onClose}
          >
            {tCommon("cancel")}
          </Button>
          <Button
            type="submit"
            variant={decision === "APPROVED" ? "workflow" : "destructive"}
            loading={isSubmitting}
          >
            {decision === "APPROVED"
              ? t("confirmApprove")
              : t("confirmReject")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
