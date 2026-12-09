"use client";

import * as React from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const forgotSchema = z.object({
  email: z.string().email(),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const t = useTranslations("auth");
  const locale = useLocale();
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async () => {
    setSubmitted(true);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("forgotTitle")}
          </h2>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {t("forgotSubtitle")}
          </p>
        </div>

        {submitted ? (
          <div className="rounded-lg bg-[var(--iufip-info-tint)] px-4 py-3 text-sm font-medium text-[var(--iufip-info-fg)]">
            {t("resetLinkSent")}
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Input
              type="email"
              label={t("identifierLabel")}
              placeholder="name@iufip.edu"
              error={errors.email ? t("invalidCredentials") : undefined}
              {...register("email")}
            />
            <Button
              type="submit"
              variant="workflow"
              size="lg"
              className="w-full"
              loading={isSubmitting}
            >
              {t("sendResetLink")}
            </Button>
          </form>
        )}

        <div className="text-center">
          <Link
            href={`/${locale}/sign-in`}
            className="text-sm font-medium text-[var(--iufip-blue)] hover:underline"
          >
            {t("backToSignIn")}
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
