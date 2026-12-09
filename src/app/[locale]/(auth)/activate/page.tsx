"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const activateSchema = z
  .object({
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
  });

type ActivateValues = z.infer<typeof activateSchema>;

export default function ActivateAccountPage() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ActivateValues>({
    resolver: zodResolver(activateSchema),
  });

  const onSubmit = async () => {
    router.push(`/${locale}/sign-in`);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("activateTitle")}
          </h2>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {t("activateSubtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Input
            type="password"
            label={t("newPasswordLabel")}
            error={errors.password ? t("passwordMinLength") : undefined}
            {...register("password")}
          />
          <Input
            type="password"
            label={t("confirmPasswordLabel")}
            error={errors.confirmPassword ? t("passwordMismatch") : undefined}
            {...register("confirmPassword")}
          />
          <Button
            type="submit"
            variant="workflow"
            size="lg"
            className="w-full"
            loading={isSubmitting}
          >
            {t("activateButton")}
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
}
