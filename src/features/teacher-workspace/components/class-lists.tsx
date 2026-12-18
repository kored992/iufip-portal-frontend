"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/feedback/state-views";
import {
  useClassList,
  useMyTeachingAssignments,
} from "../hooks/use-teacher-workspace";
import type { ClassStudent } from "../types";

export function ClassLists() {
  const t = useTranslations("teacherWorkspace");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const requestedId = searchParams.get("assignment");

  const {
    data: assignments,
    isLoading: isLoadingAssignments,
    hasError: hasAssignmentError,
    refetch: refetchAssignments,
  } = useMyTeachingAssignments();

  const selectedId =
    assignments.find((assignment) => assignment.id === requestedId)?.id ??
    assignments[0]?.id ??
    null;

  React.useEffect(() => {
    if (
      !isLoadingAssignments &&
      assignments.length > 0 &&
      requestedId !== selectedId
    ) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("assignment", selectedId ?? "");
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }
  }, [
    assignments,
    isLoadingAssignments,
    pathname,
    requestedId,
    router,
    searchParams,
    selectedId,
  ]);

  const {
    data: students,
    isLoading: isLoadingStudents,
    hasError: hasStudentError,
    refetch: refetchStudents,
  } = useClassList(selectedId);

  const selectedAssignment = assignments.find(
    (assignment) => assignment.id === selectedId
  );

  const columns: ColumnDef<ClassStudent>[] = [
    {
      key: "studentId",
      header: t("studentId"),
      cell: (student) => (
        <span className="font-medium">{student.studentId}</span>
      ),
    },
    {
      key: "name",
      header: t("studentName"),
      cell: (student) => `${student.lastName} ${student.firstName}`,
    },
    {
      key: "email",
      header: t("email"),
      cell: (student) => student.email,
    },
    {
      key: "group",
      header: t("group"),
      cell: (student) => student.group,
    },
  ];

  const handleAssignmentChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("assignment", value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("classListsTitle")}
        </h1>
        <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
          {t("classListsDescription")}
        </p>
      </div>

      {hasAssignmentError ? (
        <ErrorState
          title={t("assignmentsLoadError")}
          onRetry={refetchAssignments}
        />
      ) : (
        <>
          <Card className="space-y-4">
            <Select
              label={t("selectAssignment")}
              placeholder={t("selectAssignmentPlaceholder")}
              value={selectedId ?? ""}
              onValueChange={handleAssignmentChange}
              disabled={isLoadingAssignments || assignments.length === 0}
              options={assignments.map((assignment) => ({
                value: assignment.id,
                label: `${assignment.subjectCode} — ${assignment.subjectName} (${assignment.group})`,
              }))}
            />
            {selectedAssignment && (
              <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--iufip-text-secondary)]">
                <Badge variant="info">{selectedAssignment.ueCode}</Badge>
                <span>
                  {selectedAssignment.program} · {selectedAssignment.level} ·{" "}
                  {selectedAssignment.cohort} · {selectedAssignment.group}
                </span>
              </div>
            )}
          </Card>

          <section
            aria-labelledby="class-students-heading"
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="class-students-heading"
                className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
              >
                {t("classStudentsTitle")}
              </h2>
              {!isLoadingStudents && !hasStudentError && selectedId && (
                <Badge variant="neutral">
                  {t("studentCount", { count: students.length })}
                </Badge>
              )}
            </div>

            {hasStudentError ? (
              <ErrorState
                title={t("studentsLoadError")}
                onRetry={refetchStudents}
              />
            ) : (
              <Card className="p-0">
                <DataTable
                  rows={students}
                  columns={columns}
                  rowKey={(student) => `${student.studentId}-${student.id}`}
                  loading={isLoadingStudents}
                  emptyTitle={t("studentsEmpty")}
                  emptyDescription={t("studentsEmptyDescription")}
                />
              </Card>
            )}
          </section>
        </>
      )}
    </div>
  );
}
