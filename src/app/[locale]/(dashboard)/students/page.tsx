"use client";

import * as React from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface StudentRow {
  id: string;
  studentId: string;
  fullName: string;
  program: string;
  level: string;
  cohort: string;
  group: string;
  status: "active" | "suspended";
}

const MOCK_STUDENTS: StudentRow[] = [
  {
    id: "stu-01",
    studentId: "IUFIP-2026-0102",
    fullName: "Jean-Luc Kouassi",
    program: "TLMP",
    level: "L1",
    cohort: "2026-A",
    group: "G1",
    status: "active",
  },
  {
    id: "stu-02",
    studentId: "IUFIP-2026-0103",
    fullName: "Amina Diallo",
    program: "ISS",
    level: "L1",
    cohort: "2026-A",
    group: "G2",
    status: "active",
  },
];

export default function StudentsListPage() {
  const locale = useLocale();
  const t = useTranslations("students");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [search, setSearch] = React.useState("");
  const [programFilter, setProgramFilter] = React.useState("ALL");

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return MOCK_STUDENTS.filter((s) => {
      if (programFilter !== "ALL" && s.program !== programFilter) return false;
      if (
        q &&
        !s.fullName.toLowerCase().includes(q) &&
        !s.studentId.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, programFilter]);

  const columns: ColumnDef<StudentRow>[] = [
    {
      key: "studentId",
      header: t("colStudentId"),
      cell: (s) => <span className="font-medium">{s.studentId}</span>,
    },
    {
      key: "fullName",
      header: t("colFullName"),
      cell: (s) => s.fullName,
    },
    {
      key: "program",
      header: t("colProgramLevel"),
      cell: (s) => `${s.program} · ${s.level}`,
    },
    {
      key: "cohort",
      header: t("colCohortGroup"),
      cell: (s) => `${s.cohort} · ${s.group}`,
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (s) => (
        <Badge variant={s.status === "active" ? "success" : "error"}>
          {t(`status.${s.status}`)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (s) => (
        <Link href={`/${locale}/students/${s.id}`}>
          <Button size="sm" variant="secondary">
            {t("viewFile")}
          </Button>
        </Link>
      ),
    },
  ];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName={tCommon("admissionsOffice")}
      breadcrumbs={[{ label: tNav("students") }]}
    >
      <div className="space-y-6">
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("title")}
        </h1>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={programFilter}
            onChange={(e) => setProgramFilter(e.target.value)}
            aria-label={t("colProgramLevel")}
            className="h-11 rounded-lg bg-[var(--iufip-input-bg)] px-3.5 text-sm text-[var(--iufip-text)]"
          >
            <option value="ALL">{t("allPrograms")}</option>
            <option value="ISS">ISS</option>
            <option value="AHRM">AHRM</option>
            <option value="EGP">EGP</option>
            <option value="TLMP">TLMP</option>
          </select>
        </div>

        <DataTable rows={filtered} columns={columns} rowKey={(s) => s.id} />
      </div>
    </AppShell>
  );
}
