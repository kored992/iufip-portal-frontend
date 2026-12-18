"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const confirmSchema = z.object({
  code: z.string().regex(/^\d{6}$/),
});

type ConfirmValues = z.infer<typeof confirmSchema>;

export default function ConfirmApplicantEmailPage() {
  const t = useTranslations("apply");
  const locale = useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [resent, setResent] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConfirmValues>({
    resolver: zodResolver(confirmSchema),
  });

  const onSubmit = async () => {
    router.push(`/${locale}/dashboard`);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("confirmTitle")}
          </h1>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {t("confirmSubtitle")}
            {email ? ` (${email})` : ""}
          </p>
        </div>

        {resent && (
          <div className="rounded-lg bg-[var(--iufip-success-tint)] px-4 py-3 text-sm font-medium text-[var(--iufip-success-fg)]">
            {t("codeResent")}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Input
            label={t("codeLabel")}
            placeholder={t("codePlaceholder")}
            inputMode="numeric"
            maxLength={6}
            error={errors.code ? t("invalidCode") : undefined}
            {...register("code")}
          />

          <Button
            type="submit"
            variant="workflow"
            size="lg"
            className="w-full"
            loading={isSubmitting}
          >
            {t("verifyButton")}
          </Button>
        </form>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setResent(true)}
            className="text-sm font-medium text-[var(--iufip-blue)] hover:underline cursor-pointer"
          >
            {t("resendCode")}
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
