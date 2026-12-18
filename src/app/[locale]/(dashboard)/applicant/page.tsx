"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TIMELINE_KEYS = [
  "draft",
  "received",
  "underReview",
  "awaitingInfo",
  "interview",
  "admitted",
] as const;

export default function ApplicantDashboardPage() {
  const t = useTranslations("applicantDashboard");
  const locale = useLocale();
  const activeIndex = 4; // Interview or test (mocked state)

  return (
    <AppShell
      userRole="APPLICANT"
      userName="Amina Diallo"
      breadcrumbs={[{ label: t("title") }]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
          <Badge variant="info">{t("statuses.interview")}</Badge>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          <Card>
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("reference")}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--iufip-text)]">
              APP-2026-0142
            </p>
          </Card>
          <Card>
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("program")}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--iufip-text)]">
              ISS — L1 (In-person)
            </p>
          </Card>
          <Card>
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("status")}
            </p>
            <div className="mt-1">
              <Badge variant="info">{t("statuses.interview")}</Badge>
            </div>
          </Card>
        </div>

        {/* Status Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>{t("timelineTitle")}</CardTitle>
          </CardHeader>
          <div className="flex flex-wrap gap-2">
            {TIMELINE_KEYS.map((key, idx) => (
              <Badge
                key={key}
                variant={
                  idx < activeIndex
                    ? "success"
                    : idx === activeIndex
                    ? "info"
                    : "neutral"
                }
              >
                {idx + 1}. {t(`statuses.${key}`)}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Interview & Messages */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="space-y-3">
            <CardHeader className="mb-0">
              <CardTitle>{t("interviewTitle")}</CardTitle>
            </CardHeader>
            <p className="text-sm text-[var(--iufip-text)]">
              <strong>{t("interviewDate")}:</strong> 20 Dec 2026, 10:00
            </p>
            <p className="text-sm text-[var(--iufip-text)]">
              <strong>{t("interviewLocation")}:</strong> Room B2 / Online Link
            </p>
          </Card>

          <Card className="space-y-4">
            <CardHeader className="mb-0">
              <CardTitle>{t("messagesTitle")}</CardTitle>
            </CardHeader>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              {t("noMessages")}
            </p>
            <Link href={`/${locale}/apply/documents`}>
              <Button variant="secondary" size="sm">
                {t("reuploadAction")}
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
