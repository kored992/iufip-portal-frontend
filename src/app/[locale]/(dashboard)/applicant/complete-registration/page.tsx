"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUpload } from "@/components/forms/file-upload";

export default function CompleteRegistrationPage() {
  const locale = useLocale();
  const t = useTranslations("completeRegistration");
  const tApplicant = useTranslations("applicantDashboard");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const [acceptedRules, setAcceptedRules] = React.useState(false);
  const [phone, setPhone] = React.useState("+225 07 00 00 00 00");
  const [emergencyContact, setEmergencyContact] = React.useState(
    "Moussa Diallo (+225 05 00 00 00 00)"
  );
  const [medicalFile, setMedicalFile] = React.useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedRules) return;
    router.push(`/${locale}/applicant`);
  };

  return (
    <AppShell
      userRole="APPLICANT"
      userName="Amina Diallo"
      breadcrumbs={[
        { label: tApplicant("title"), href: "/applicant" },
        { label: t("title") },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              {t("title")}
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              {t("subtitle")}
            </p>
          </div>
          <Badge variant="success">{t("badge")}</Badge>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="space-y-4">
            <CardHeader className="mb-0">
              <CardTitle>{t("detailsTitle")}</CardTitle>
            </CardHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label={t("phoneLabel")}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                label={t("emergencyContactLabel")}
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
              />
            </div>
          </Card>

          <Card className="space-y-4">
            <CardHeader className="mb-0">
              <CardTitle>{t("documentTitle")}</CardTitle>
            </CardHeader>
            <FileUpload
              label={t("medicalLabel")}
              accept=".pdf,.jpg,.jpeg,.png"
              maxSizeMB={5}
              onFileSelect={setMedicalFile}
            />
            {medicalFile && (
              <p className="text-xs text-[var(--iufip-success-fg)]">
                {t("selectedFile", { filename: medicalFile.name })}
              </p>
            )}
          </Card>

          <Card className="space-y-4">
            <label className="flex items-start gap-3 text-sm text-[var(--iufip-text)] cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedRules}
                onChange={(e) => setAcceptedRules(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[var(--border)]"
              />
              <span>{t("confirmLabel")}</span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="neutral"
                onClick={() => router.push(`/${locale}/applicant`)}
              >
                {tCommon("cancel")}
              </Button>
              <Button
                type="submit"
                variant="workflow"
                disabled={!acceptedRules}
              >
                {t("submit")}
              </Button>
            </div>
          </Card>
        </form>
      </div>
    </AppShell>
  );
}
