"use client";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { usersService } from "@/features/users/services/users-services";
import { ApiError } from "@/lib/api/clients";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import * as React from "react";
import { useForm } from "react-hook-form";
import { editRoleSchema, type EditRoleFormValues } from "../schemas";
import type { User } from "../types";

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

export function EditRoleDialog({
  user,
  onClose,
  onSaved,
}: {
  user: User | null;
  onClose: () => void;
  onSaved: (user: User) => void;
}) {
  const t = useTranslations("users");
  const tRoles = useTranslations("roles");
  const tCommon = useTranslations("common");
  const [apiError, setApiError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EditRoleFormValues>({
    resolver: zodResolver(editRoleSchema),
    values: user ? { role: user.role } : undefined,
  });

  const onSubmit = async (values: EditRoleFormValues) => {
    if (!user) return;
    setApiError(null);
    try {
      const updated = await usersService.updateRole(user.id, values.role);
      onSaved(updated);
      onClose();
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : tCommon("errorDescription")
      );
    }
  };

  return (
    <Dialog
      open={Boolean(user)}
      onClose={onClose}
      title={t("editRoleTitle")}
      description={
        user ? t("editRoleDescription", { name: user.email }) : undefined
      }
      footer={
        <>
          <Button variant="neutral" onClick={onClose}>
            {tCommon("cancel")}
          </Button>
          <Button
            variant="workflow"
            loading={isSubmitting}
            onClick={handleSubmit(onSubmit)}
          >
            {tCommon("save")}
          </Button>
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
        noValidate
      >
        <Select
          label={t("roleLabel")}
          options={ROLE_OPTIONS.map((r) => ({ value: r, label: tRoles(r) }))}
          error={errors.role ? tCommon("errorDescription") : undefined}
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
