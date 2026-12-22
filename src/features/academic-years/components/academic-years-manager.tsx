"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/feedback/state-views";
import { useAcademicYears } from "../hooks/use-academic-years";
import { academicYearsService } from "../services/academic-years-service";
import type { AcademicYear } from "../types";
import { CreateYearDialog } from "./create-year-dialog";

export function AcademicYearsManager() {
  const t = useTranslations("academicYears");
  const locale = useLocale();
  const { data, isLoading, hasError, refetch } = useAcademicYears();
  const [createOpen, setCreateOpen] = React.useState(false);

  const handleSetActive = async (id: string) => {
    if (!confirm(t("confirmSetActive"))) return;
    await academicYearsService.setActive(id);
    refetch();
  };

  const columns: ColumnDef<AcademicYear>[] = [
    {
      key: "name",
      header: t("colName"),
      cell: (y) => <span className="font-medium">{y.name}</span>,
    },
    {
      key: "startDate",
      header: t("colStart"),
      cell: (y) => new Date(y.startDate).toLocaleDateString(locale),
    },
    {
      key: "endDate",
      header: t("colEnd"),
      cell: (y) => new Date(y.endDate).toLocaleDateString(locale),
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (y) => (
        <Badge variant={y.isActive ? "success" : y.status === "UPCOMING" ? "warning" : "neutral"}>
          {t(`status.${y.status}`)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (y) => (
        <Button
          size="sm"
          variant={y.isActive ? "ghost" : "secondary"}
          disabled={y.isActive}
          onClick={() => handleSetActive(y.id)}
        >
          {y.isActive ? t("active") : t("setActive")}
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
        <Button variant="create" size="md" onClick={() => setCreateOpen(true)}>
          {t("create")}
        </Button>
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : (
        <DataTable<AcademicYear>
          columns={columns}
          rows={data}
          rowKey={(y) => y.id}
          loading={isLoading}
          emptyTitle={t("empty")}
          emptyDescription={t("emptyDescription")}
        />
      )}

      <CreateYearDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={refetch}
      />
    </div>
  );
}
