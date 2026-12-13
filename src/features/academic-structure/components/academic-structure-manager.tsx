"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/feedback/state-views";
import { useAcademicStructure } from "../hooks/use-academic-structure";
import { AddStructureDialog } from "./add-structure-dialog";

export function AcademicStructureManager() {
  const t = useTranslations("academicStructure");
  const { data, isLoading, hasError, refetch } = useAcademicStructure();
  
  const [dialogType, setDialogType] = React.useState<"faculty" | "department" | null>(null);

  if (hasError) return <ErrorState title={t("loadError")} onRetry={refetch} />;
  if (isLoading) return <LoadingSkeleton />;
  if (!data) return null;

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
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setDialogType("faculty")}>
            {t("addFaculty")}
          </Button>
          <Button variant="create" onClick={() => setDialogType("department")}>
            {t("addDepartment")}
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {data.faculties.length === 0 ? (
          <EmptyState title={t("empty")} description={t("emptyDescription")} />
        ) : (
          data.faculties.map((faculty) => {
            const depts = data.departments.filter((d) => d.facultyId === faculty.id);
            return (
              <div key={faculty.id} className="rounded-lg border border-[var(--iufip-row-alt)] bg-[var(--iufip-white)] p-5">
                <div className="flex items-center justify-between border-b border-[var(--iufip-row-alt)] pb-3">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg font-semibold text-[var(--iufip-text)]">{faculty.name}</h2>
                    <Badge variant="neutral">{faculty.code}</Badge>
                  </div>
                  <span className="text-sm text-[var(--iufip-text-secondary)]">
                    {depts.length} {t("departments")}
                  </span>
                </div>
                
                {depts.length === 0 ? (
                  <p className="pt-3 text-sm text-[var(--iufip-text-secondary)]">{t("noDepartments")}</p>
                ) : (
                  <ul className="mt-3 divide-y divide-[var(--iufip-row-alt)]">
                    {depts.map((dept) => (
                      <li key={dept.id} className="flex items-center justify-between py-3 pl-4">
                        <div className="flex items-center gap-3">
                          <span className="h-2 w-2 rounded-full bg-[var(--iufip-blue)]" />
                          <span className="text-sm font-medium text-[var(--iufip-text)]">{dept.name}</span>
                        </div>
                        <Badge variant="info">{dept.code}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </div>

      <AddStructureDialog
        type={dialogType}
        faculties={data.faculties}
        onClose={() => setDialogType(null)}
        onCreated={refetch}
      />
    </div>
  );
}
