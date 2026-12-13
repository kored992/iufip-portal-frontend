"use client";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { usersService } from "@/features/users/services/users-services";
import { ApiError } from "@/lib/api/clients";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import * as React from "react";
import { useForm } from "react-hook-form";
import { inviteUserSchema, type InviteUserFormValues } from "../schemas";

const ROLE_OPTIONS = [
  "APPLICANT",
  "STUDENT",
  "TEACHER",
  "ADMISSIONS",
  "ACADEMIC_AFFAIRS",
  "ACCOUNTING",
  "MANAGEMENT",
  "TECH_ADMIN",
] as const;

export function InviteUserDialog({
  open,
  onClose,
  onInvited,
}: {
  open: boolean;
  onClose: () => void;
  onInvited: (email: string) => void;
}) {
  const t = useTranslations("users");
  const tRoles = useTranslations("roles");
  const tCommon = useTranslations("common");
  const [apiError, setApiError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InviteUserFormValues>({
    resolver: zodResolver(inviteUserSchema),
  });

  const onSubmit = async (values: InviteUserFormValues) => {
    setApiError(null);
    try {
      await usersService.invite(values);
      reset();
      onInvited(values.email);
      onClose();
    } catch (err) {
      setApiError(
        err instanceof ApiError && err.status === 409
          ? t("inviteDuplicate")
          : tCommon("errorDescription")
      );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t("inviteTitle")}
      description={t("inviteDescription")}
      footer={
        <>
          <Button variant="neutral" onClick={onClose}>
            {tCommon("cancel")}
          </Button>
          <Button
            variant="create"
            loading={isSubmitting}
            onClick={handleSubmit(onSubmit)}
          >
            {isSubmitting ? t("inviting") : t("sendInvitation")}
          </Button>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <Input
          label={t("emailLabel")}
          placeholder={t("emailPlaceholder")}
          type="email"
          autoComplete="email"
          error={errors.email ? t("invalidEmail") : undefined}
          {...register("email")}
        />
        <Select
          label={t("roleLabel")}
          placeholder={t("rolePlaceholder")}
          error={errors.role ? tCommon("errorDescription") : undefined}
          options={ROLE_OPTIONS.map((r) => ({ value: r, label: tRoles(r) }))}
          {...register("role")}
        />
        {apiError && (
          <p className="text-xs font-medium text-[var(--iufip-error)]">
            {apiError}
          </p>
        )}
      </form>
    </Dialog>
  );
}
