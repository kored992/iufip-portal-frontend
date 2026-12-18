"use client";

import * as React from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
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

const STATUS_BADGE: Record<
  ApplicationRow["status"],
  { label: string; variant: BadgeVariant }
> = {
  received: { label: "Received", variant: "neutral" },
  under_review: { label: "Under review", variant: "info" },
  awaiting_information: { label: "Awaiting info", variant: "warning" },
  interview: { label: "Interview", variant: "info" },
  admitted: { label: "Admitted", variant: "success" },
  not_admitted: { label: "Not admitted", variant: "error" },
};

export default function AdmissionsApplicationsPage() {
  const locale = useLocale();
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
      header: "Reference",
      cell: (row) => <span className="font-medium">{row.reference}</span>,
    },
    {
      key: "applicantName",
      header: "Applicant",
      cell: (row) => row.applicantName,
    },
    {
      key: "program",
      header: "Program",
      cell: (row) => `${row.program} · ${row.level}`,
    },
    {
      key: "trainingMode",
      header: "Mode",
      cell: (row) => row.trainingMode,
    },
    {
      key: "status",
      header: "Status",
      cell: (row) => {
        const meta = STATUS_BADGE[row.status];
        return <Badge variant={meta.variant}>{meta.label}</Badge>;
      },
    },
    {
      key: "actions",
      header: "Actions",
      cell: (row) => (
        <Link href={`/${locale}/admissions/applications/${row.id}`}>
          <Button variant="secondary" size="sm">
            Review
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName="Admissions Office"
      breadcrumbs={[{ label: "Applications" }]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            Admissions Queue
          </h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            placeholder="Search by name or reference..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={programFilter}
            onChange={(e) => setProgramFilter(e.target.value)}
            className="h-11 rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]"
          >
            <option value="ALL">All programs</option>
            <option value="ISS">ISS</option>
            <option value="AHRM">AHRM</option>
            <option value="EGP">EGP</option>
            <option value="TLMP">TLMP</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-11 rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]"
          >
            <option value="ALL">All statuses</option>
            <option value="received">Received</option>
            <option value="under_review">Under review</option>
            <option value="awaiting_information">Awaiting info</option>
            <option value="interview">Interview</option>
            <option value="admitted">Admitted</option>
            <option value="not_admitted">Not admitted</option>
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
