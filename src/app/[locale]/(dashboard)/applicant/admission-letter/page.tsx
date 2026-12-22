"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdmissionLetterPage() {
  const locale = useLocale();
  const t = useTranslations("admissionLetter");
  const tApplicant = useTranslations("applicantDashboard");
  const tCommon = useTranslations("common");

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
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3">
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              {t("title")}
            </h1>
            <Badge variant="success">{t("admitted")}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Link href={`/${locale}/applicant`}>
              <Button variant="neutral">{tCommon("back")}</Button>
            </Link>
            <Button variant="workflow" onClick={() => window.print()}>
              {t("downloadPrint")}
            </Button>
          </div>
        </div>

        <Card className="space-y-6 p-8 md:p-12">
          <div className="flex items-start justify-between border-b border-[var(--border)] pb-6">
            <div>
              <p className="text-lg font-bold text-[var(--iufip-navy)]">
                IUFIP International
              </p>
              <p className="text-xs text-[var(--iufip-text-muted)]">
                {tCommon("institutionLongName")}
              </p>
            </div>
            <div className="text-right text-xs text-[var(--iufip-text-secondary)]">
              <p>{t("reference", { reference: "APP-2026-0142" })}</p>
              <p>{t("academicYear", { year: "2026–2027" })}</p>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[var(--iufip-text)]">
            <p className="font-semibold">{t("salutation", { name: "Amina Diallo" })}</p>
            <p>
              {t("bodyIntroBefore")}{" "}
              <strong>IUFIP International</strong> {t("bodyIntroAfter")}
            </p>
            <div className="rounded-lg bg-[var(--iufip-row-alt)] p-4">
              <p>
                <strong>{t("programLabel")}</strong> {t("programValue")}
              </p>
              <p>
                <strong>{t("trainingModeLabel")}</strong> {t("trainingModeValue")}
              </p>
              <p>
                <strong>{t("academicYearLabel")}</strong> 2026–2027
              </p>
            </div>
            <p>{t("registrationInstruction")}</p>
            <p className="pt-4 font-medium">
              {t("signOffOffice")}
              <br />
              IUFIP International
            </p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
