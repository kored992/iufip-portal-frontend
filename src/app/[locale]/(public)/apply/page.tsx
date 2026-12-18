"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const applySchema = z
  .object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(6),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
  });

type ApplyValues = z.infer<typeof applySchema>;

export default function PublicApplyPage() {
  const t = useTranslations("apply");
  const tAuth = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplyValues>({
    resolver: zodResolver(applySchema),
  });

  const onSubmit = async (values: ApplyValues) => {
    const emailParam = encodeURIComponent(values.email);
    router.push(`/${locale}/apply/confirm?email=${emailParam}`);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {t("subtitle")}
          </p>
        </div>

        <div className="rounded-lg bg-[var(--iufip-info-tint)] px-4 py-3 text-xs font-medium text-[var(--iufip-info-fg)]">
          {t("feeNotice")}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label={t("fullNameLabel")}
            placeholder={t("fullNamePlaceholder")}
            error={errors.fullName ? t("fullNameLabel") : undefined}
            {...register("fullName")}
          />

          <Input
            type="email"
            label={t("emailLabel")}
            placeholder={t("emailPlaceholder")}
            autoComplete="email"
            error={errors.email ? tAuth("invalidCredentials") : undefined}
            {...register("email")}
          />

          <Input
            type="tel"
            label={t("phoneLabel")}
            placeholder={t("phonePlaceholder")}
            autoComplete="tel"
            error={errors.phone ? t("phoneLabel") : undefined}
            {...register("phone")}
          />

          <Input
            type="password"
            label={t("passwordLabel")}
            autoComplete="new-password"
            error={errors.password ? tAuth("passwordMinLength") : undefined}
            {...register("password")}
          />

          <Input
            type="password"
            label={t("confirmPasswordLabel")}
            autoComplete="new-password"
            error={
              errors.confirmPassword ? tAuth("passwordMismatch") : undefined
            }
            {...register("confirmPassword")}
          />

          <Button
            type="submit"
            variant="workflow"
            size="lg"
            className="w-full"
            loading={isSubmitting}
          >
            {t("submitButton")}
          </Button>
        </form>

        <div className="text-center">
          <Link
            href={`/${locale}/sign-in`}
            className="text-sm font-medium text-[var(--iufip-blue)] hover:underline"
          >
            {t("alreadyHaveAccount")}
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
