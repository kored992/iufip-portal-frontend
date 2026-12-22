"use client";

import { useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";

interface StudentCourseRow {
  id: string;
  ueCode: string;
  subjectName: string;
  teacher: string;
  coefficient: number;
  credits: number;
}

const MOCK_COURSES: StudentCourseRow[] = [
  {
    id: "c1",
    ueCode: "UE101",
    subjectName: "Foundations of Information Systems",
    teacher: "Dr. Mensah",
    coefficient: 3,
    credits: 4,
  },
  {
    id: "c2",
    ueCode: "UE101",
    subjectName: "Database Design & SQL",
    teacher: "Prof. Diop",
    coefficient: 2,
    credits: 3,
  },
  {
    id: "c3",
    ueCode: "UE102",
    subjectName: "Business Communication (EN/FR)",
    teacher: "Mme. Koné",
    coefficient: 2,
    credits: 2,
  },
];

export default function StudentCoursesPage() {
  const t = useTranslations("studentCourses");
  const tNav = useTranslations("nav");
  const columns: ColumnDef<StudentCourseRow>[] = [
    {
      key: "ueCode",
      header: t("colUe"),
      cell: (c) => <Badge variant="info">{c.ueCode}</Badge>,
    },
    {
      key: "subjectName",
      header: t("colSubject"),
      cell: (c) => <span className="font-medium">{c.subjectName}</span>,
    },
    {
      key: "teacher",
      header: t("colTeacher"),
      cell: (c) => c.teacher,
    },
    {
      key: "coefficient",
      header: t("colCoefficient"),
      cell: (c) => c.coefficient,
    },
    {
      key: "credits",
      header: t("colCredits"),
      cell: (c) => c.credits,
    },
  ];

  return (
    <AppShell
      userRole="STUDENT"
      userName="Amina Diallo"
      breadcrumbs={[{ label: tNav("myCourses") }]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              {t("title")}
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              {t("summary", {
                program: "ISS",
                level: "L1",
                cohort: "2026-A",
                group: "G2",
                semester: "1",
              })}
            </p>
          </div>
          <Badge variant="success">
            {t("registered", { studentId: "IUFIP-2026-0103" })}
          </Badge>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <Card>
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("programLabel")}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--iufip-text)]">
              ISS — L1
            </p>
          </Card>
          <Card>
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("cohortGroupLabel")}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--iufip-text)]">
              2026-A / G2
            </p>
          </Card>
          <Card>
            <p className="text-xs font-medium text-[var(--iufip-text-muted)]">
              {t("semesterCreditsLabel")}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--iufip-text)]">
              9
            </p>
          </Card>
        </div>

        <DataTable
          rows={MOCK_COURSES}
          columns={columns}
          rowKey={(c) => c.id}
        />
      </div>
    </AppShell>
  );
}
