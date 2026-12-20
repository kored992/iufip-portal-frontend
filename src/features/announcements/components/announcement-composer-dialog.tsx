"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ApiError } from "@/lib/api/clients";
import { AUDIENCE_ROLES } from "../constants";
import type {
  Announcement,
  AnnouncementAudience,
  AnnouncementInput,
} from "../types";

const announcementSchema = z.object({
  title: z.string().trim().min(1),
  body: z.string().trim().min(1),
  audiences: z
    .array(
      z.enum([
        "ALL",
        "APPLICANT",
        "STUDENT",
        "TEACHER",
        "ADMISSIONS",
        "ACADEMIC_AFFAIRS",
        "ACCOUNTING",
        "MANAGEMENT",
        "TECH_ADMIN",
      ])
    )
    .min(1),
});

type FormValues = z.infer<typeof announcementSchema>;

const EMPTY_VALUES: FormValues = {
  title: "",
  body: "",
  audiences: [],
};

const AUDIENCE_OPTIONS: AnnouncementAudience[] = ["ALL", ...AUDIENCE_ROLES];

interface AnnouncementComposerDialogProps {
  record: Announcement | null;
  onClose: () => void;
  onCreate: (input: AnnouncementInput) => Promise<Announcement>;
  onUpdate: (
    id: string,
    input: AnnouncementInput
  ) => Promise<Announcement>;
  onSaved: (
    announcement: Announcement,
    mode: "created" | "updated"
  ) => void;
}

export function AnnouncementComposerDialog({
  record,
  onClose,
  onCreate,
  onUpdate,
  onSaved,
}: AnnouncementComposerDialogProps) {
  const t = useTranslations("announcements");
  const tRoles = useTranslations("roles");
  const tCommon = useTranslations("common");
  const [apiError, setApiError] = React.useState<string | null>(null);
  const bodyId = React.useId();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(announcementSchema),
    defaultValues: record
      ? {
          title: record.title,
          body: record.body,
          audiences: record.audiences,
        }
      : EMPTY_VALUES,
  });

  const handleClose = () => {
    if (isSubmitting) return;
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
        setApiError(t("editConflict"));
      } else if (err instanceof ApiError && err.status === 422) {
        setApiError(t("saveValidationError"));
      } else {
        setApiError(t("saveError"));
      }
    }
  };

  return (
    <Dialog
      open
      onClose={handleClose}
      title={record ? t("composerEditTitle") : t("composerCreateTitle")}
      description={t("composerDescription")}
      size="lg"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <Input
          label={t("titleLabel")}
          placeholder={t("titlePlaceholder")}
          error={errors.title ? t("titleRequired") : undefined}
          {...register("title")}
        />

        <div className="flex flex-col gap-2">
          <label
            htmlFor={bodyId}
            className="text-sm font-medium text-[var(--iufip-text)]"
          >
            {t("bodyLabel")}
          </label>
          <textarea
            id={bodyId}
            rows={5}
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? `${bodyId}-error` : undefined}
            className="w-full rounded-lg bg-[var(--iufip-input-bg)] px-3.5 py-3 text-sm text-[var(--iufip-text)] placeholder:text-[var(--iufip-text-muted)] transition-colors duration-100 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
            placeholder={t("bodyPlaceholder")}
            {...register("body")}
          />
          {errors.body && (
            <p
              id={`${bodyId}-error`}
              className="text-xs font-medium text-[var(--iufip-error)]"
            >
              {t("bodyRequired")}
            </p>
          )}
        </div>

        <Controller
          control={control}
          name="audiences"
          render={({ field }) => {
            const value = field.value;
            const toggle = (audience: AnnouncementAudience) => {
              if (audience === "ALL") {
                field.onChange(value.includes("ALL") ? [] : ["ALL"]);
                return;
              }
              const withoutAll = value.filter((item) => item !== "ALL");
              field.onChange(
                withoutAll.includes(audience)
                  ? withoutAll.filter((item) => item !== audience)
                  : [...withoutAll, audience]
              );
            };

            return (
              <fieldset
                aria-describedby={
                  errors.audiences ? "announcement-audience-error" : undefined
                }
              >
                <legend className="text-sm font-medium text-[var(--iufip-text)]">
                  {t("audienceLabel")}
                </legend>
                <p className="mt-1 text-xs text-[var(--iufip-text-muted)]">
                  {t("audienceHint")}
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {AUDIENCE_OPTIONS.map((audience) => {
                    const inputId = `announcement-audience-${audience}`;
                    const checked = value.includes(audience);
                    return (
                      <label
                        key={audience}
                        htmlFor={inputId}
                        className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg bg-[var(--iufip-input-bg)] px-3.5 py-2 text-sm font-medium text-[var(--iufip-text)]"
                      >
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(audience)}
                          className="h-4 w-4 rounded border-[var(--iufip-text-muted)]"
                        />
                        <span>
                          {audience === "ALL"
                            ? t("audienceAll")
                            : tRoles(audience)}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.audiences && (
                  <p
                    id="announcement-audience-error"
                    className="mt-2 text-xs font-medium text-[var(--iufip-error)]"
                  >
                    {t("audienceRequired")}
                  </p>
                )}
              </fieldset>
            );
          }}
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
          <Button
            type="button"
            variant="ghost"
            disabled={isSubmitting}
            onClick={handleClose}
          >
            {tCommon("cancel")}
          </Button>
          <Button type="submit" variant="create" loading={isSubmitting}>
            {record ? t("saveChanges") : t("saveDraft")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
