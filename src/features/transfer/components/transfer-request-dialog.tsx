"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { ApiError } from "@/lib/api/clients";
import {
  CURRENT_STUDENT,
  LEVEL_OPTIONS,
  PROGRAM_OPTIONS,
} from "../constants";
import type { TransferRequest, TransferRequestInput } from "../types";

const requestSchema = z.object({
  type: z.enum(["TRANSFER", "PROGRAM_CHANGE"]),
  targetProgram: z.string().trim().min(1),
  targetLevel: z.string().trim().min(1),
  reason: z.string().trim().min(1),
});

type FormValues = z.infer<typeof requestSchema>;

interface TransferRequestDialogProps {
  onClose: () => void;
  onSubmit: (input: TransferRequestInput) => Promise<TransferRequest>;
  onSubmitted: (request: TransferRequest) => void;
}

export function TransferRequestDialog({
  onClose,
  onSubmit,
  onSubmitted,
}: TransferRequestDialogProps) {
  const t = useTranslations("transfer");
  const tCommon = useTranslations("common");
  const [apiError, setApiError] = React.useState<string | null>(null);
  const reasonId = React.useId();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      type: "PROGRAM_CHANGE",
      targetProgram: "",
      targetLevel: "",
      reason: "",
    },
  });

  const programOptions = PROGRAM_OPTIONS.map((program) => ({
    value: program,
    label: program,
  }));
  const levelOptions = LEVEL_OPTIONS.map((level) => ({
    value: level,
    label: level,
  }));

  const handleFormSubmit = async (values: FormValues) => {
    setApiError(null);
    try {
      const created = await onSubmit({
        type: values.type,
        targetProgram: values.targetProgram,
        targetLevel: values.targetLevel,
        reason: values.reason,
      });
      onSubmitted(created);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setApiError(t("requestConflict"));
      } else if (err instanceof ApiError && err.status === 422) {
        setApiError(t("requestInvalid"));
      } else {
        setApiError(t("requestError"));
      }
    }
  };

  return (
    <Dialog
      open
      onClose={onClose}
      title={t("requestDialogTitle")}
      description={t("requestDialogDescription")}
      size="lg"
    >
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-[var(--iufip-input-bg)] px-3.5 py-2.5">
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("currentProgram")}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--iufip-text)]">
              {CURRENT_STUDENT.program} · {CURRENT_STUDENT.level}
            </p>
          </div>
          <Select
            label={t("typeLabel")}
            options={[
              { value: "TRANSFER", label: t("requestType.TRANSFER") },
              {
                value: "PROGRAM_CHANGE",
                label: t("requestType.PROGRAM_CHANGE"),
              },
            ]}
            {...register("type")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label={t("targetProgram")}
            placeholder={t("selectProgram")}
            options={programOptions}
            error={errors.targetProgram ? t("targetProgramRequired") : undefined}
            {...register("targetProgram")}
          />
          <Select
            label={t("targetLevel")}
            placeholder={t("selectLevel")}
            options={levelOptions}
            error={errors.targetLevel ? t("targetLevelRequired") : undefined}
            {...register("targetLevel")}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor={reasonId}
            className="text-sm font-medium text-[var(--iufip-text)]"
          >
            {t("reasonLabel")}
          </label>
          <textarea
            id={reasonId}
            rows={4}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? `${reasonId}-error` : undefined}
            className="w-full rounded-lg bg-[var(--iufip-input-bg)] px-3.5 py-3 text-sm text-[var(--iufip-text)] placeholder:text-[var(--iufip-text-muted)] transition-colors duration-100 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
            placeholder={t("reasonPlaceholder")}
            {...register("reason")}
          />
          {errors.reason && (
            <p
              id={`${reasonId}-error`}
              className="text-xs font-medium text-[var(--iufip-error)]"
            >
              {t("requestReasonRequired")}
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
          <Button type="submit" variant="workflow" loading={isSubmitting}>
            {t("submitRequest")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
