"use client";

import { useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const t = useTranslations("nav");
  const tHome = useTranslations("dashboardHome");
  const tCommon = useTranslations("common");

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName={tCommon("admissionsOffice")}
      breadcrumbs={[{ label: t("dashboard") }]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("dashboard")}
          </h1>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>{tHome("foundationTitle")}</CardTitle>
            </CardHeader>
            <Badge variant="success">{tHome("ready")}</Badge>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
