"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { ErrorState } from "@/components/feedback/state-views";
import { useMyTeachingAssignments } from "../hooks/use-teacher-workspace";
import type { TeachingAssignment } from "../types";

export function MySubjects() {
  const t = useTranslations("teacherWorkspace");
  const { data, isLoading, hasError, refetch } = useMyTeachingAssignments();

  const columns: ColumnDef<TeachingAssignment>[] = [
    {
      key: "subjectCode",
      header: t("subjectCode"),
      cell: (assignment) => (
        <span className="font-medium">{assignment.subjectCode}</span>
      ),
    },
    {
      key: "subjectName",
      header: t("subjectName"),
      cell: (assignment) => assignment.subjectName,
    },
    {
      key: "ue",
      header: t("ue"),
      cell: (assignment) => <Badge variant="info">{assignment.ueCode}</Badge>,
    },
    {
      key: "program",
      header: t("program"),
      cell: (assignment) => `${assignment.program} · ${assignment.level}`,
    },
    {
      key: "year",
      header: t("academicYear"),
      cell: (assignment) => assignment.academicYear,
    },
    {
      key: "semester",
      header: t("semester"),
      cell: (assignment) => assignment.semester,
    },
    {
      key: "cohort",
      header: t("cohort"),
      cell: (assignment) => `${assignment.cohort} · ${assignment.group}`,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("mySubjectsTitle")}
        </h1>
        <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
          {t("mySubjectsDescription")}
        </p>
      </div>

      {hasError ? (
        <ErrorState title={t("assignmentsLoadError")} onRetry={refetch} />
      ) : (
        <Card className="p-0">
          <DataTable
            rows={data}
            columns={columns}
            rowKey={(assignment) => assignment.id}
            loading={isLoading}
            emptyTitle={t("assignmentsEmpty")}
            emptyDescription={t("assignmentsEmptyDescription")}
          />
        </Card>
      )}
    </div>
  );
}
