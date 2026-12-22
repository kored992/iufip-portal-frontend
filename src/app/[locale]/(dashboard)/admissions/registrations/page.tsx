"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type RegStatus = "pending" | "incomplete" | "validated";

interface RegistrationRow {
  id: string;
  reference: string;
  applicantName: string;
  program: string;
  level: string;
  cohort: string;
  status: RegStatus;
  studentId?: string;
}

const INITIAL_REGISTRATIONS: RegistrationRow[] = [
  {
    id: "reg-01",
    reference: "APP-2026-0142",
    applicantName: "Amina Diallo",
    program: "ISS",
    level: "L1",
    cohort: "2026-A",
    status: "pending",
  },
  {
    id: "reg-02",
    reference: "APP-2026-0145",
    applicantName: "Jean-Luc Kouassi",
    program: "TLMP",
    level: "L1",
    cohort: "2026-A",
    status: "validated",
    studentId: "IUFIP-2026-0102",
  },
];

const STATUS_VARIANTS: Record<RegStatus, BadgeVariant> = {
  pending: "warning",
  incomplete: "error",
  validated: "success",
};

export default function RegistrationValidationQueuePage() {
  const t = useTranslations("registrations");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [rows, setRows] = React.useState<RegistrationRow[]>(INITIAL_REGISTRATIONS);

  const validateRow = (id: string) => {
    setRows((prev) =>
      prev.map((r, idx) =>
        r.id === id
          ? {
              ...r,
              status: "validated",
              studentId: r.studentId ?? `IUFIP-2026-010${idx + 3}`,
            }
          : r
      )
    );
  };

  const markIncomplete = (id: string) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "incomplete" } : r))
    );
  };

  const columns: ColumnDef<RegistrationRow>[] = [
    {
      key: "reference",
      header: t("colReference"),
      cell: (r) => <span className="font-medium">{r.reference}</span>,
    },
    {
      key: "applicantName",
      header: t("colApplicant"),
      cell: (r) => r.applicantName,
    },
    {
      key: "program",
      header: t("colProgramCohort"),
      cell: (r) => `${r.program} · ${r.level} (${r.cohort})`,
    },
    {
      key: "studentId",
      header: t("colStudentId"),
      cell: (r) => r.studentId ?? "—",
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (r) => (
        <Badge variant={STATUS_VARIANTS[r.status]}>
          {t(`status.${r.status}`)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (r) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="workflow"
            disabled={r.status === "validated"}
            onClick={() => validateRow(r.id)}
          >
            {t("validate")}
          </Button>
          <Button
            size="sm"
            variant="neutral"
            disabled={r.status === "validated"}
            onClick={() => markIncomplete(r.id)}
          >
            {t("markIncomplete")}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName={tCommon("admissionsOffice")}
      breadcrumbs={[{ label: tNav("registrationValidation") }]}
    >
      <div className="space-y-6">
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("title")}
        </h1>
        <DataTable rows={rows} columns={columns} rowKey={(r) => r.id} />
      </div>
    </AppShell>
  );
}
