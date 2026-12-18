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

const signInSchema = z.object({
  identifier: z.string().min(3),
  password: z.string().min(8),
});

type SignInValues = z.infer<typeof signInSchema>;

export default function SignInPage() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async () => {
    setServerError(null);
    // M1 starter navigation to dashboard; live API wiring follows M1-SH-03
    router.push(`/${locale}/dashboard`);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("signInTitle")}
          </h2>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {t("signInSubtitle")}
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-lg bg-[var(--iufip-error-tint)] px-4 py-3 text-sm font-medium text-[var(--iufip-error-fg)]"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Input
            label={t("identifierLabel")}
            placeholder={t("identifierPlaceholder")}
            autoComplete="username"
            error={errors.identifier ? t("invalidCredentials") : undefined}
            {...register("identifier")}
          />

          <Input
            type="password"
            label={t("passwordLabel")}
            placeholder={t("passwordPlaceholder")}
            autoComplete="current-password"
            error={errors.password ? t("passwordMinLength") : undefined}
            {...register("password")}
          />

          <div className="flex items-center justify-end">
            <Link
              href={`/${locale}/forgot-password`}
              className="text-sm font-medium text-[var(--iufip-blue)] hover:underline"
            >
              {t("forgotPasswordLink")}
            </Link>
          </div>

          <Button
            type="submit"
            variant="workflow"
            size="lg"
            className="w-full"
            loading={isSubmitting}
          >
            {isSubmitting ? t("signingIn") : t("signInButton")}
          </Button>
        </form>

        <div className="text-center">
          <Link
            href={`/${locale}/apply`}
            className="text-sm font-medium text-[var(--iufip-blue)] hover:underline"
          >
            {t("applyLink")}
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
