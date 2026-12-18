"use client";

import * as React from "react";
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

const STATUS_META: Record<RegStatus, { label: string; variant: BadgeVariant }> = {
  pending: { label: "Pending", variant: "warning" },
  incomplete: { label: "Incomplete", variant: "error" },
  validated: { label: "Validated", variant: "success" },
};

export default function RegistrationValidationQueuePage() {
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
      header: "Reference",
      cell: (r) => <span className="font-medium">{r.reference}</span>,
    },
    {
      key: "applicantName",
      header: "Applicant",
      cell: (r) => r.applicantName,
    },
    {
      key: "program",
      header: "Program / Cohort",
      cell: (r) => `${r.program} · ${r.level} (${r.cohort})`,
    },
    {
      key: "studentId",
      header: "Student ID",
      cell: (r) => r.studentId ?? "—",
    },
    {
      key: "status",
      header: "Status",
      cell: (r) => {
        const meta = STATUS_META[r.status];
        return <Badge variant={meta.variant}>{meta.label}</Badge>;
      },
    },
    {
      key: "actions",
      header: "Actions",
      cell: (r) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="workflow"
            disabled={r.status === "validated"}
            onClick={() => validateRow(r.id)}
          >
            Validate
          </Button>
          <Button
            size="sm"
            variant="neutral"
            disabled={r.status === "validated"}
            onClick={() => markIncomplete(r.id)}
          >
            Incomplete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName="Admissions Office"
      breadcrumbs={[{ label: "Registration Validation" }]}
    >
      <div className="space-y-6">
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          Registration Validation Queue
        </h1>
        <DataTable rows={rows} columns={columns} rowKey={(r) => r.id} />
      </div>
    </AppShell>
  );
}
