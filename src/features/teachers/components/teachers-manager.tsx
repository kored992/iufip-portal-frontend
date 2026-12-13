"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Pagination } from "@/components/tables/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ErrorState } from "@/components/feedback/state-views";
import { useTeachers } from "../hooks/use-teachers";
import type { Teacher } from "../types";
import { AddTeacherDialog } from "./add-teacher-dialog";

const STATUS_VARIANTS: Record<Teacher["status"], "success" | "warning" | "error"> = {
  ACTIVE: "success",
  ON_LEAVE: "warning",
  TERMINATED: "error",
};

// Mock departments for the dropdown until the academic structure is fully wired
const MOCK_DEPARTMENTS = [
  { value: "d1", label: "Computer Science" },
  { value: "d2", label: "Mathematics" },
  { value: "d3", label: "English Literature" },
];

export function TeachersManager() {
  const t = useTranslations("teachers");
  const tStatus = useTranslations("teacherStatus");
  
  const { data, isLoading, hasError, page, limit, search, updateParams, refetch } = useTeachers();
  
  const [searchInput, setSearchInput] = React.useState(search);
  const [addOpen, setAddOpen] = React.useState(false);

  // Debounce search
  React.useEffect(() => {
    if (searchInput === "") {
      if (search !== "") updateParams({ search: "", page: "1" });
      return;
    }
    const id = setTimeout(() => {
      if (searchInput !== search) updateParams({ search: searchInput, page: "1" });
    }, 300);
    return () => clearTimeout(id);
  }, [searchInput, search, updateParams]);

  const columns: ColumnDef<Teacher>[] = [
    {
      key: "name",
      header: t("colName"),
      cell: (teacher) => (
        <span className="font-medium">{teacher.firstName} {teacher.lastName}</span>
      ),
    },
    {
      key: "email",
      header: t("colEmail"),
      cell: (teacher) => teacher.email,
    },
    {
      key: "phone",
      header: t("colPhone"),
      cell: (teacher) => teacher.phone,
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (teacher) => (
        <Badge variant={STATUS_VARIANTS[teacher.status]}>
          {tStatus(teacher.status)}
        </Badge>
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

      <div className="flex flex-wrap items-end gap-3">
        <div className="w-full sm:w-[320px]">
          <Input
            type="search"
            placeholder={t("searchPlaceholder")}
            className="rounded-full"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label={t("searchPlaceholder")}
          />
        </div>
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : (
        <>
          <DataTable<Teacher>
            columns={columns}
            rows={data?.data ?? []}
            rowKey={(t) => t.id}
            loading={isLoading}
            emptyTitle={t("empty")}
            emptyDescription={t("emptyDescription")}
          />
          {data && data.total > 0 && (
            <Pagination
              page={page}
              limit={limit}
              total={data.total}
              onPageChange={(p) => updateParams({ page: String(p) })}
              onLimitChange={(l) => updateParams({ limit: String(l), page: "1" })}
            />
          )}
        </>
      )}

      <AddTeacherDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={refetch}
        departments={MOCK_DEPARTMENTS}
      />
    </div>
  );
}
