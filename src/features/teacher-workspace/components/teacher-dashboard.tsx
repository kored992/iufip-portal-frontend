"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { ErrorState } from "@/components/feedback/state-views";
import { useMyTeachingAssignments } from "../hooks/use-teacher-workspace";
import type { TeachingAssignment } from "../types";

export function TeacherDashboard() {
  const t = useTranslations("teacherWorkspace");
  const locale = useLocale();
  const { data, isLoading, hasError, refetch } = useMyTeachingAssignments();

  const columns: ColumnDef<TeachingAssignment>[] = [
    {
      key: "subject",
      header: t("subjectName"),
      cell: (assignment) => (
        <div>
          <span className="font-medium">{assignment.subjectName}</span>
          <span className="mt-0.5 block text-xs text-[var(--iufip-text-muted)]">
            {assignment.subjectCode}
          </span>
        </div>
      ),
    },
    {
      key: "group",
      header: t("group"),
      cell: (assignment) => (
        <span>
          {assignment.program} · {assignment.level} · {assignment.group}
        </span>
      ),
    },
    {
      key: "ue",
      header: t("ue"),
      cell: (assignment) => <Badge variant="info">{assignment.ueCode}</Badge>,
    },
    {
      key: "students",
      header: t("students"),
      cell: (assignment) => (
        <Link
          href={`/${locale}/teacher/classes?assignment=${encodeURIComponent(assignment.id)}`}
          className="font-medium text-[var(--iufip-blue)] hover:underline"
        >
          {t("viewClassList")}
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("dashboardTitle")}
        </h1>
        <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
          {t("dashboardSubtitle")}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href={`/${locale}/teacher/subjects`}
          className="rounded-lg bg-[var(--iufip-white)] p-6 transition-colors hover:bg-[var(--iufip-selected)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
        >
          <h2 className="text-lg font-semibold text-[var(--iufip-text)]">
            {t("mySubjectsTitle")}
          </h2>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("mySubjectsDescription")}
          </p>
          <span className="mt-4 inline-block text-sm font-medium text-[var(--iufip-blue)]">
            {t("open")}
          </span>
        </Link>

        <Link
          href={`/${locale}/teacher/classes`}
          className="rounded-lg bg-[var(--iufip-white)] p-6 transition-colors hover:bg-[var(--iufip-selected)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
        >
          <h2 className="text-lg font-semibold text-[var(--iufip-text)]">
            {t("classListsTitle")}
          </h2>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("classListsDescription")}
          </p>
          <span className="mt-4 inline-block text-sm font-medium text-[var(--iufip-blue)]">
            {t("open")}
          </span>
        </Link>
      </div>

      <section aria-labelledby="teacher-assignments-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="teacher-assignments-heading"
            className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
          >
            {t("currentAssignments")}
          </h2>
          {!isLoading && !hasError && (
            <Badge variant="neutral">
              {t("assignmentCount", { count: data.length })}
            </Badge>
          )}
        </div>

        {hasError ? (
          <ErrorState title={t("assignmentsLoadError")} onRetry={refetch} />
        ) : (
          <DataTable
            rows={data}
            columns={columns}
            rowKey={(assignment) => assignment.id}
            loading={isLoading}
            emptyTitle={t("assignmentsEmpty")}
            emptyDescription={t("assignmentsEmptyDescription")}
          />
        )}
      </section>
    </div>
  );
}
