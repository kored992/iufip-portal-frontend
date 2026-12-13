"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/feedback/state-views";
import { useRequirements } from "../hooks/use-requirements";
import { requirementsService } from "../services/requirements-service";
import type { Requirement } from "../types";
import { AddRequirementDialog } from "./add-requirement-dialog";

export function RequirementsManager() {
  const t = useTranslations("requirements");
  const { data, isLoading, hasError, refetch } = useRequirements();
  const [addOpen, setAddOpen] = React.useState(false);

  const handleRemove = async (id: string) => {
    if (!confirm(t("confirmRemove"))) return;
    await requirementsService.remove(id);
    refetch();
  };

  const columns: ColumnDef<Requirement>[] = [
    {
      key: "name",
      header: t("colName"),
      cell: (r) => <span className="font-medium">{r.name}</span>,
    },
    {
      key: "isMandatory",
      header: t("colStatus"),
      cell: (r) => (
        <Badge variant={r.isMandatory ? "error" : "neutral"}>
          {r.isMandatory ? t("mandatory") : t("optional")}
        </Badge>
      ),
    },
    {
      key: "types",
      header: t("colTypes"),
      cell: (r) => r.allowedFileTypes.join(", ").toUpperCase(),
    },
    {
      key: "maxSize",
      header: t("colMaxSize"),
      cell: (r) => `${r.maxSizeMB} MB`,
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (r) => (
        <Button
          size="sm"
          variant="ghost"
          className="text-[var(--iufip-error)] hover:bg-[var(--iufip-error-tint)]"
          onClick={() => handleRemove(r.id)}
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
        <DataTable<Requirement>
          columns={columns}
          rows={data?.data ?? []}
          rowKey={(r) => r.id}
          loading={isLoading}
          emptyTitle={t("empty")}
          emptyDescription={t("emptyDescription")}
        />
      )}

      <AddRequirementDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={refetch}
      />
    </div>
  );
}
