"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/feedback/state-views";
import { useAssignments } from "../hooks/use-assignments";
import { assignmentsService } from "../services/assignments-service";
import type { Assignment } from "../types";
import { AddAssignmentDialog } from "./add-assignment-dialog";

// Mock lists for the dropdowns (normally fetched from their respective services)
const MOCK_TEACHERS = [
  { value: "t1", label: "Alice Johnson" },
  { value: "t2", label: "Robert Chen" },
];
const MOCK_COURSES = [
  { value: "c1", label: "CSC101 - Intro to Programming" },
  { value: "c2", label: "CSC102 - Discrete Mathematics" },
  { value: "c3", label: "MTH101 - Calculus I" },
];
const MOCK_YEARS = [
  { value: "1", label: "2025-2026" },
  { value: "2", label: "2024-2025" },
];

export function AssignmentsManager() {
  const t = useTranslations("assignments");
  const { data, isLoading, hasError, refetch } = useAssignments();
  const [addOpen, setAddOpen] = React.useState(false);

  const getTeacherName = (id: string) => MOCK_TEACHERS.find(t => t.value === id)?.label || id;
  const getCourseName = (id: string) => MOCK_COURSES.find(c => c.value === id)?.label || id;
  const getYearName = (id: string) => MOCK_YEARS.find(y => y.value === id)?.label || id;

  const handleRemove = async (id: string) => {
    if (!confirm(t("confirmRemove"))) return;
    await assignmentsService.remove(id);
    refetch();
  };

  const columns: ColumnDef<Assignment>[] = [
    {
      key: "teacher",
      header: t("colTeacher"),
      cell: (a) => <span className="font-medium">{getTeacherName(a.teacherId)}</span>,
    },
    {
      key: "course",
      header: t("colCourse"),
      cell: (a) => getCourseName(a.courseId),
    },
    {
      key: "year",
      header: t("colYear"),
      cell: (a) => getYearName(a.academicYearId),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (a) => (
        <Button
          size="sm"
          variant="ghost"
          className="text-[var(--iufip-error)] hover:bg-[var(--iufip-error-tint)]"
          onClick={() => handleRemove(a.id)}
        >
          {t("remove")}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("description")}
          </p>
        </div>
        <Button variant="create" size="md" onClick={() => setAddOpen(true)}>
          {t("add")}
        </Button>
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : (
        <DataTable<Assignment>
          columns={columns}
          rows={data?.data ?? []}
          rowKey={(a) => a.id}
          loading={isLoading}
          emptyTitle={t("empty")}
          emptyDescription={t("emptyDescription")}
        />
      )}

      <AddAssignmentDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={refetch}
        teachers={MOCK_TEACHERS}
        courses={MOCK_COURSES}
        academicYears={MOCK_YEARS}
      />
    </div>
  );
}
