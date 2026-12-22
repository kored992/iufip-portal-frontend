"use client";

import * as React from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ApplicationRow {
  id: string;
  reference: string;
  applicantName: string;
  program: string;
  level: string;
  trainingMode: string;
  status:
    | "received"
    | "under_review"
    | "awaiting_information"
    | "interview"
    | "admitted"
    | "not_admitted";
  submittedAt: string;
}

const MOCK_APPLICATIONS: ApplicationRow[] = [
  {
    id: "app-01",
    reference: "APP-2026-0142",
    applicantName: "Amina Diallo",
    program: "ISS",
    level: "L1",
    trainingMode: "In-person",
    status: "interview",
    submittedAt: "2026-12-14",
  },
  {
    id: "app-02",
    reference: "APP-2026-0143",
    applicantName: "Koffi Mensah",
    program: "AHRM",
    level: "M1",
    trainingMode: "Evening",
    status: "received",
    submittedAt: "2026-12-15",
  },
  {
    id: "app-03",
    reference: "APP-2026-0144",
    applicantName: "Fatou Traoré",
    program: "EGP",
    level: "L2",
    trainingMode: "Distance",
    status: "awaiting_information",
    submittedAt: "2026-12-16",
  },
  {
    id: "app-04",
    reference: "APP-2026-0145",
    applicantName: "Jean-Luc Kouassi",
    program: "TLMP",
    level: "L1",
    trainingMode: "In-person",
    status: "admitted",
    submittedAt: "2026-12-17",
  },
];

const STATUS_VARIANTS: Record<ApplicationRow["status"], BadgeVariant> = {
  received: "neutral",
  under_review: "info",
  awaiting_information: "warning",
  interview: "info",
  admitted: "success",
  not_admitted: "error",
};

const STATUS_KEYS = [
  "received",
  "under_review",
  "awaiting_information",
  "interview",
  "admitted",
  "not_admitted",
] as const;

export default function AdmissionsApplicationsPage() {
  const locale = useLocale();
  const t = useTranslations("admissionsQueue");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [search, setSearch] = React.useState("");
  const [programFilter, setProgramFilter] = React.useState("ALL");
  const [statusFilter, setStatusFilter] = React.useState("ALL");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return MOCK_APPLICATIONS.filter((row) => {
      if (programFilter !== "ALL" && row.program !== programFilter) return false;
      if (statusFilter !== "ALL" && row.status !== statusFilter) return false;
      if (
        q &&
        !row.applicantName.toLowerCase().includes(q) &&
        !row.reference.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, programFilter, statusFilter]);

  const columns: ColumnDef<ApplicationRow>[] = [
    {
      key: "reference",
      header: t("colReference"),
      cell: (row) => <span className="font-medium">{row.reference}</span>,
    },
    {
      key: "applicantName",
      header: t("colApplicant"),
      cell: (row) => row.applicantName,
    },
    {
      key: "program",
      header: t("colProgram"),
      cell: (row) => `${row.program} · ${row.level}`,
    },
    {
      key: "trainingMode",
      header: t("colMode"),
      cell: (row) => row.trainingMode,
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (row) => (
        <Badge variant={STATUS_VARIANTS[row.status]}>
          {t(`status.${row.status}`)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (row) => (
        <Link href={`/${locale}/admissions/applications/${row.id}`}>
          <Button variant="secondary" size="sm">
            {t("review")}
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName={tCommon("admissionsOffice")}
      breadcrumbs={[{ label: tNav("applications") }]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={programFilter}
            onChange={(e) => setProgramFilter(e.target.value)}
            aria-label={t("colProgram")}
            className="h-11 rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]"
          >
            <option value="ALL">{t("allPrograms")}</option>
            <option value="ISS">ISS</option>
            <option value="AHRM">AHRM</option>
            <option value="EGP">EGP</option>
            <option value="TLMP">TLMP</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label={t("colStatus")}
            className="h-11 rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]"
          >
            <option value="ALL">{t("allStatuses")}</option>
            {STATUS_KEYS.map((key) => (
              <option key={key} value={key}>
                {t(`status.${key}`)}
              </option>
            ))}
          </select>
        </div>

        <DataTable
          rows={filtered}
          columns={columns}
          rowKey={(row) => row.id}
        />
      </div>
    </AppShell>
  );
}
