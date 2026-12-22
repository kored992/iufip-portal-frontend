"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TabKey = "profile" | "enrolment" | "documents" | "history";

export default function StudentFilePage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("studentFile");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [tab, setTab] = React.useState<TabKey>("profile");

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName={tCommon("admissionsOffice")}
      breadcrumbs={[
        { label: tNav("students"), href: "/students" },
        { label: params.id ?? t("breadcrumbFallback") },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Amina Diallo — IUFIP-2026-0103
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              {t("summary", {
                program: "ISS",
                level: "L1",
                cohort: "2026-A",
                group: "G2",
              })}
            </p>
          </div>
          <Badge variant="success">{t("active")}</Badge>
        </div>

        {/* Filled Selected Tabs */}
        <div className="flex flex-wrap gap-2">
          {(["profile", "enrolment", "documents", "history"] as TabKey[]).map(
            (key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors cursor-pointer",
                  tab === key
                    ? "bg-[var(--iufip-selected)] text-[var(--iufip-navy)]"
                    : "bg-[var(--iufip-white)] text-[var(--iufip-text-secondary)] hover:bg-[var(--iufip-input-bg)]"
                )}
              >
                {t(`tabs.${key}`)}
              </button>
            )
          )}
        </div>

        {tab === "profile" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>{t("personalProfile")}</CardTitle>
            </CardHeader>
            <p>
              <strong>{t("studentIdLabel")}</strong> IUFIP-2026-0103
            </p>
            <p>
              <strong>{t("emailLabel")}</strong> amina.diallo@example.com
            </p>
            <p>
              <strong>{t("phoneLabel")}</strong> +225 07 00 00 00 00
            </p>
          </Card>
        )}

        {tab === "enrolment" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>{t("currentEnrolment")}</CardTitle>
            </CardHeader>
            <p>
              <strong>{t("academicYearLabel")}</strong> 2026–2027
            </p>
            <p>
              <strong>{t("programLabel")}</strong> {t("programValue")}
            </p>
            <p>
              <strong>{t("cohortGroupLabel")}</strong> 2026-A / G2
            </p>
          </Card>
        )}

        {tab === "documents" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>{t("uploadedDocuments")}</CardTitle>
            </CardHeader>
            <p className="text-[var(--iufip-text-secondary)]">
              {t("documentsSummary")}
            </p>
          </Card>
        )}

        {tab === "history" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>{t("historyTitle")}</CardTitle>
            </CardHeader>
            <p>{t("historyValidated")}</p>
            <p>{t("historyAdmitted")}</p>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
