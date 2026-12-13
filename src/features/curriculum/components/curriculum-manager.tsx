"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { ErrorState } from "@/components/feedback/state-views";
import { useCurriculum } from "../hooks/use-curriculum";
import type { Course } from "../types";
import { AddCourseDialog } from "./add-course-dialog";

const MOCK_DEPARTMENTS = [
  { value: "d1", label: "Computer Science" },
  { value: "d2", label: "Mathematics" },
  { value: "d3", label: "English Literature" },
];

export function CurriculumManager() {
  const t = useTranslations("curriculum");
  const { data, isLoading, hasError, departmentId, level, updateParams, refetch } = useCurriculum();
  const [addOpen, setAddOpen] = React.useState(false);

  const columns: ColumnDef<Course>[] = [
    { key: "code", header: t("colCode"), cell: (c) => <span className="font-medium">{c.code}</span> },
    { key: "title", header: t("colTitle"), cell: (c) => c.title },
    { key: "credits", header: t("colCredits"), cell: (c) => c.credits },
    { key: "level", header: t("colLevel"), cell: (c) => <Badge variant="neutral">{c.level}</Badge> },
    { key: "semester", header: t("colSemester"), cell: (c) => <Badge variant="info">{t(c.semester === "FIRST" ? "firstSemester" : "secondSemester")}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">{t("title")}</h1>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">{t("description")}</p>
        </div>
        <Button variant="create" size="md" onClick={() => setAddOpen(true)}>{t("add")}</Button>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <Select
          className="w-full sm:w-[220px]"
          aria-label={t("department")}
          value={departmentId}
          onValueChange={(v) => updateParams({ departmentId: v })}
          options={MOCK_DEPARTMENTS}
          placeholder={t("allDepartments")}
        />
        <Select
          className="w-full sm:w-[150px]"
          aria-label={t("level")}
          value={level}
          onValueChange={(v) => updateParams({ level: v })}
          options={["100","200","300","400","500"].map(l => ({ value: l, label: l }))}
          placeholder={t("allLevels")}
        />
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : (
        <DataTable<Course>
          columns={columns}
          rows={data?.data ?? []}
          rowKey={(c) => c.id}
          loading={isLoading}
          emptyTitle={t("empty")}
          emptyDescription={t("emptyDescription")}
        />
      )}

      <AddCourseDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={refetch}
        departments={MOCK_DEPARTMENTS}
      />
    </div>
  );
}
