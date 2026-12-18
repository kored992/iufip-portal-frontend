"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthLayout } from "@/components/layout/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const signUpSchema = z
  .object({
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
  });

type SignUpValues = z.infer<typeof signUpSchema>;

export default function ApplicantSignUpPage() {
  const t = useTranslations("apply");
  const tAuth = useTranslations("auth");
  const locale = useLocale();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (values: SignUpValues) => {
    const email = encodeURIComponent(values.email.trim());
    router.push(`/${locale}/apply/verify-email?email=${email}`);
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("signUpTitle")}
          </h1>
          <p className="text-sm leading-6 text-[var(--iufip-text-secondary)]">
            {t("signUpSubtitle")}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Input
            type="email"
            label={t("emailLabel")}
            placeholder={t("emailPlaceholder")}
            autoComplete="email"
            error={errors.email ? t("invalidEmail") : undefined}
            {...register("email")}
          />
          <Input
            type="password"
            label={tAuth("passwordLabel")}
            placeholder={tAuth("passwordPlaceholder")}
            autoComplete="new-password"
            error={errors.password ? tAuth("passwordMinLength") : undefined}
            {...register("password")}
          />
          <Input
            type="password"
            label={tAuth("confirmPasswordLabel")}
            autoComplete="new-password"
            error={errors.confirmPassword ? tAuth("passwordMismatch") : undefined}
            {...register("confirmPassword")}
          />
          <Button type="submit" variant="workflow" size="lg" className="w-full" loading={isSubmitting}>
            {t("createAccount")}
          </Button>
        </form>

        <p className="text-center text-sm text-[var(--iufip-text-secondary)]">
          {t("haveAccount")}{" "}
          <Link
            href={`/${locale}/sign-in`}
            className="font-medium text-[var(--iufip-blue)] hover:underline"
          >
            {t("signIn")}
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
