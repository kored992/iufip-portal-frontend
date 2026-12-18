"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const verifySchema = z.object({
  code: z.string().trim().min(1),
});

type VerifyValues = z.infer<typeof verifySchema>;

export default function VerifyEmailPage() {
  const t = useTranslations("apply");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const email = searchParams.get("email")?.trim() ?? "";
  const [confirmed, setConfirmed] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VerifyValues>({
    resolver: zodResolver(verifySchema),
  });

  const onSubmit = () => {
    setConfirmed(true);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {confirmed ? t("confirmedTitle") : t("verifyTitle")}
          </h1>
          <p className="text-sm leading-6 text-[var(--iufip-text-secondary)]">
            {confirmed
              ? t("confirmedDescription")
              : email
                ? t("verifySubtitle", { email })
                : t("verifySubtitleNoEmail")}
          </p>
        </div>

        {confirmed ? (
          <Link
            href={`/${locale}/sign-in`}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[var(--iufip-blue)] px-6 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)] focus-visible:ring-offset-2"
          >
            {t("goToSignIn")}
          </Link>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <Input
              label={t("codeLabel")}
              autoComplete="one-time-code"
              error={errors.code ? t("codeRequired") : undefined}
              {...register("code")}
            />
            <Button type="submit" variant="workflow" size="lg" className="w-full" loading={isSubmitting}>
              {t("verifyButton")}
            </Button>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}
