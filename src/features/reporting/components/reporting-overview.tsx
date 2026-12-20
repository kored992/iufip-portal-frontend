"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import { Download01Icon } from "@hugeicons/core-free-icons";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Button } from "@/components/ui/button";
import {
  EmptyState,
  ErrorState,
  ForbiddenState,
  LoadingSkeleton,
} from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import {
  useAdmissionsOverview,
  useEnrolmentsOverview,
} from "../hooks/use-reporting";
import { reportingService } from "../services/reporting-service";
import type {
  LevelEnrolmentSummary,
  OverviewExportOptions,
  OverviewReportKind,
  ProgramAdmissionsSummary,
  ProgramEnrolmentSummary,
} from "../types";
import {
  formatDateTime,
  formatNumber,
  formatPercent,
  shareOf,
  triggerDownload,
} from "../utils";
import { OverviewStatGrid, type OverviewStat } from "./overview-stat-grid";

function ShareCell({
  count,
  total,
  locale,
}: {
  count: number;
  total: number;
  locale: string;
}) {
  const share = shareOf(count, total);
  return (
    <div className="flex min-w-[150px] items-center justify-end gap-3">
      <div
        className="h-2 w-24 overflow-hidden rounded-full bg-[var(--iufip-input-bg)]"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-[var(--iufip-blue)]"
          style={{ width: `${share * 100}%` }}
        />
      </div>
      <span className="w-14 text-right tabular-nums">
        {formatPercent(share, locale)}
      </span>
    </div>
  );
}

function ExportButton({
  kind,
  exporting,
  disabled,
  onExport,
}: {
  kind: OverviewReportKind;
  exporting: OverviewReportKind | null;
  disabled: boolean;
  onExport: (kind: OverviewReportKind) => void;
}) {
  const t = useTranslations("reporting");
  const isExporting = exporting === kind;

  return (
    <Button
      variant="neutral"
      onClick={() => onExport(kind)}
      loading={isExporting}
      disabled={disabled || exporting !== null}
    >
      <HugeiconsIcon
        icon={Download01Icon}
        size={18}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      {isExporting ? t("exporting") : t("exportExcel")}
    </Button>
  );
}

export function ReportingOverview() {
  const t = useTranslations("reporting");
  const locale = useLocale();
  const toast = useToast();
  const admissions = useAdmissionsOverview();
  const enrolments = useEnrolmentsOverview();
  const [exporting, setExporting] =
    React.useState<OverviewReportKind | null>(null);

  const exportOptions = React.useMemo<OverviewExportOptions>(
    () => ({
      locale,
      labels: {
        generatedAt: t("exportGeneratedAt"),
        admissionsTitle: t("admissionsTitle"),
        enrolmentsTitle: t("enrolmentsTitle"),
        program: t("colProgram"),
        applications: t("colApplications"),
        inReview: t("colInReview"),
        admitted: t("colAdmitted"),
        notAdmitted: t("colNotAdmitted"),
        students: t("colStudents"),
        share: t("colShare"),
        level: t("colLevel"),
      },
    }),
    [locale, t]
  );

  const handleExport = async (kind: OverviewReportKind) => {
    if (exporting) return;
    setExporting(kind);
    try {
      const file = await reportingService.exportOverview(kind, exportOptions);
      triggerDownload(file);
      toast({
        variant: "success",
        title:
          kind === "admissions"
            ? t("exportAdmissionsSuccess")
            : t("exportEnrolmentsSuccess"),
      });
    } catch {
      toast({ variant: "error", title: t("exportError") });
    } finally {
      setExporting(null);
    }
  };

  const admissionsStats: OverviewStat[] = admissions.data
    ? [
        {
          key: "totalApplications",
          label: t("totalApplications"),
          value: admissions.data.totalApplications,
        },
        {
          key: "inReview",
          label: t("inReview"),
          value: admissions.data.inReview,
        },
        {
          key: "admitted",
          label: t("admitted"),
          value: admissions.data.admitted,
        },
        {
          key: "notAdmitted",
          label: t("notAdmitted"),
          value: admissions.data.notAdmitted,
        },
      ]
    : [];

  const enrolmentStats: OverviewStat[] = enrolments.data
    ? [
        {
          key: "totalStudents",
          label: t("totalStudents"),
          value: enrolments.data.totalStudents,
        },
        {
          key: "activeStudents",
          label: t("activeStudents"),
          value: enrolments.data.activeStudents,
        },
        {
          key: "validatedRegistrations",
          label: t("validatedRegistrations"),
          value: enrolments.data.validatedRegistrations,
        },
        {
          key: "pendingRegistrations",
          label: t("pendingRegistrations"),
          value: enrolments.data.pendingRegistrations,
        },
      ]
    : [];

  const admissionsColumns: ColumnDef<ProgramAdmissionsSummary>[] = [
    {
      key: "program",
      header: t("colProgram"),
      className: "min-w-[120px] font-medium",
      cell: (row) => row.program,
    },
    {
      key: "applications",
      header: t("colApplications"),
      headerClassName: "text-right",
      className: "whitespace-nowrap text-right tabular-nums",
      cell: (row) => formatNumber(row.applications, locale),
    },
    {
      key: "inReview",
      header: t("colInReview"),
      headerClassName: "text-right",
      className: "whitespace-nowrap text-right tabular-nums",
      cell: (row) => formatNumber(row.inReview, locale),
    },
    {
      key: "admitted",
      header: t("colAdmitted"),
      headerClassName: "text-right",
      className: "whitespace-nowrap text-right tabular-nums",
      cell: (row) => formatNumber(row.admitted, locale),
    },
    {
      key: "notAdmitted",
      header: t("colNotAdmitted"),
      headerClassName: "text-right",
      className: "whitespace-nowrap text-right tabular-nums",
      cell: (row) => formatNumber(row.notAdmitted, locale),
    },
  ];

  const programmeEnrolmentColumns: ColumnDef<ProgramEnrolmentSummary>[] = [
    {
      key: "program",
      header: t("colProgram"),
      className: "min-w-[100px] font-medium",
      cell: (row) => row.program,
    },
    {
      key: "students",
      header: t("colStudents"),
      headerClassName: "text-right",
      className: "whitespace-nowrap text-right tabular-nums",
      cell: (row) => formatNumber(row.students, locale),
    },
    {
      key: "share",
      header: t("colShare"),
      headerClassName: "text-right",
      cell: (row) => (
        <ShareCell
          count={row.students}
          total={enrolments.data?.totalStudents ?? 0}
          locale={locale}
        />
      ),
    },
  ];

  const levelEnrolmentColumns: ColumnDef<LevelEnrolmentSummary>[] = [
    {
      key: "level",
      header: t("colLevel"),
      className: "min-w-[80px] font-medium",
      cell: (row) => row.level,
    },
    {
      key: "students",
      header: t("colStudents"),
      headerClassName: "text-right",
      className: "whitespace-nowrap text-right tabular-nums",
      cell: (row) => formatNumber(row.students, locale),
    },
    {
      key: "share",
      header: t("colShare"),
      headerClassName: "text-right",
      cell: (row) => (
        <ShareCell
          count={row.students}
          total={enrolments.data?.totalStudents ?? 0}
          locale={locale}
        />
      ),
    },
  ];

  const admissionsExportDisabled =
    admissions.isLoading || admissions.hasError || admissions.isForbidden;
  const enrolmentsExportDisabled =
    enrolments.isLoading || enrolments.hasError || enrolments.isForbidden;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
          {t("title")}
        </h1>
        <p className="mt-1 max-w-3xl text-sm leading-[22px] text-[var(--iufip-text-secondary)]">
          {t("description")}
        </p>
      </div>

      <section
        aria-labelledby="admissions-overview-heading"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2
              id="admissions-overview-heading"
              className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
            >
              {t("admissionsTitle")}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-[22px] text-[var(--iufip-text-secondary)]">
              {t("admissionsDescription")}
            </p>
            {admissions.data && !admissions.isLoading && (
              <p className="mt-1 text-xs leading-[18px] text-[var(--iufip-text-muted)]">
                {t("lastUpdated", {
                  date: formatDateTime(admissions.data.generatedAt, locale),
                })}
              </p>
            )}
          </div>
          <ExportButton
            kind="admissions"
            exporting={exporting}
            disabled={admissionsExportDisabled}
            onExport={(kind) => void handleExport(kind)}
          />
        </div>

        {admissions.isForbidden ? (
          <ForbiddenState />
        ) : admissions.hasError ? (
          <ErrorState
            title={t("admissionsLoadError")}
            onRetry={admissions.refetch}
          />
        ) : admissions.isLoading || !admissions.data ? (
          <LoadingSkeleton rows={5} />
        ) : admissions.data.totalApplications === 0 ? (
          <EmptyState
            title={t("admissionsEmpty")}
            description={t("admissionsEmptyDescription")}
          />
        ) : (
          <div className="space-y-6">
            <OverviewStatGrid items={admissionsStats} />
            <div>
              <h3 className="mb-3 text-base font-semibold leading-6 text-[var(--iufip-text)]">
                {t("byProgram")}
              </h3>
              <DataTable<ProgramAdmissionsSummary>
                columns={admissionsColumns}
                rows={admissions.data.byProgram}
                rowKey={(row) => row.program}
                emptyTitle={t("breakdownEmpty")}
                emptyDescription={t("breakdownEmptyDescription")}
              />
            </div>
          </div>
        )}
      </section>

      <section
        aria-labelledby="enrolments-overview-heading"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2
              id="enrolments-overview-heading"
              className="text-[22px] font-semibold leading-[30px] text-[var(--iufip-text)]"
            >
              {t("enrolmentsTitle")}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-[22px] text-[var(--iufip-text-secondary)]">
              {t("enrolmentsDescription")}
            </p>
            {enrolments.data && !enrolments.isLoading && (
              <p className="mt-1 text-xs leading-[18px] text-[var(--iufip-text-muted)]">
                {t("lastUpdated", {
                  date: formatDateTime(enrolments.data.generatedAt, locale),
                })}
              </p>
            )}
          </div>
          <ExportButton
            kind="enrolments"
            exporting={exporting}
            disabled={enrolmentsExportDisabled}
            onExport={(kind) => void handleExport(kind)}
          />
        </div>

        {enrolments.isForbidden ? (
          <ForbiddenState />
        ) : enrolments.hasError ? (
          <ErrorState
            title={t("enrolmentsLoadError")}
            onRetry={enrolments.refetch}
          />
        ) : enrolments.isLoading || !enrolments.data ? (
          <LoadingSkeleton rows={5} />
        ) : enrolments.data.totalStudents === 0 ? (
          <EmptyState
            title={t("enrolmentsEmpty")}
            description={t("enrolmentsEmptyDescription")}
          />
        ) : (
          <div className="space-y-6">
            <OverviewStatGrid items={enrolmentStats} />
            <div className="grid gap-6 xl:grid-cols-2">
              <div className="min-w-0">
                <h3 className="mb-3 text-base font-semibold leading-6 text-[var(--iufip-text)]">
                  {t("byProgram")}
                </h3>
                <DataTable<ProgramEnrolmentSummary>
                  columns={programmeEnrolmentColumns}
                  rows={enrolments.data.byProgram}
                  rowKey={(row) => row.program}
                  emptyTitle={t("breakdownEmpty")}
                  emptyDescription={t("breakdownEmptyDescription")}
                />
              </div>
              <div className="min-w-0">
                <h3 className="mb-3 text-base font-semibold leading-6 text-[var(--iufip-text)]">
                  {t("byLevel")}
                </h3>
                <DataTable<LevelEnrolmentSummary>
                  columns={levelEnrolmentColumns}
                  rows={enrolments.data.byLevel}
                  rowKey={(row) => row.level}
                  emptyTitle={t("breakdownEmpty")}
                  emptyDescription={t("breakdownEmptyDescription")}
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
