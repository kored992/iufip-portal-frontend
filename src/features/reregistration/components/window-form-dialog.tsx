"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api/clients";
import type {
  ReregistrationWindow,
  ReregistrationWindowInput,
} from "../types";

const windowSchema = z
  .object({
    academicYear: z.string().trim().regex(/^\d{4}-\d{4}$/),
    opensOn: z.string().min(1),
    closesOn: z.string().min(1),
  })
  .refine((values) => values.opensOn <= values.closesOn, {
    path: ["closesOn"],
    message: "dateOrder",
  });

type FormValues = z.infer<typeof windowSchema>;

const EMPTY_VALUES: FormValues = {
  academicYear: "",
  opensOn: "",
  closesOn: "",
};

interface WindowFormDialogProps {
  open: boolean;
  record: ReregistrationWindow | null;
  onClose: () => void;
  onCreate: (input: ReregistrationWindowInput) => Promise<ReregistrationWindow>;
  onUpdate: (
    id: string,
    input: ReregistrationWindowInput
  ) => Promise<ReregistrationWindow>;
  onSaved: (
    window: ReregistrationWindow,
    mode: "created" | "updated"
  ) => void;
}

export function WindowFormDialog({
  open,
  record,
  onClose,
  onCreate,
  onUpdate,
  onSaved,
}: WindowFormDialogProps) {
  const t = useTranslations("reregistration");
  const tCommon = useTranslations("common");
  const [apiError, setApiError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(windowSchema),
  });

  React.useEffect(() => {
    if (!open) return;
    reset(
      record
        ? {
            academicYear: record.academicYear,
            opensOn: record.opensOn,
            closesOn: record.closesOn,
          }
        : EMPTY_VALUES
    );
  }, [open, record, reset]);

  const handleClose = () => {
    setApiError(null);
    reset(EMPTY_VALUES);
    onClose();
  };

  const onSubmit = async (values: FormValues) => {
    setApiError(null);
    try {
      const saved = record
        ? await onUpdate(record.id, values)
        : await onCreate(values);
      reset(EMPTY_VALUES);
      onSaved(saved, record ? "updated" : "created");
      onClose();
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setApiError(t("duplicateWindow"));
      } else {
        setApiError(t("saveError"));
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={record ? t("editTitle") : t("createTitle")}
      size="md"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <Input
          label={t("academicYear")}
          placeholder={t("academicYearPlaceholder")}
          error={
            errors.academicYear ? t("validationAcademicYear") : undefined
          }
          {...register("academicYear")}
        />
        <Input
          label={t("opensOn")}
          type="date"
          error={errors.opensOn ? t("validationDate") : undefined}
          {...register("opensOn")}
        />
        <Input
          label={t("closesOn")}
          type="date"
          error={
            errors.closesOn
              ? t(
                  errors.closesOn.message === "dateOrder"
                    ? "validationDateOrder"
                    : "validationDate"
                )
              : undefined
          }
          {...register("closesOn")}
        />
        {apiError && (
          <p
            role="alert"
            className="text-xs font-medium text-[var(--iufip-error)]"
          >
            {apiError}
          </p>
        )}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={handleClose}>
            {tCommon("cancel")}
          </Button>
          <Button type="submit" variant="create" loading={isSubmitting}>
            {tCommon("save")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
