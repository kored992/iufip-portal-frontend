import { API_BASE_URL, USE_API_MOCKS } from "@/config/api";
import { ApiError, apiClient } from "@/lib/api/clients";
import type {
  AdmissionsOverview,
  EnrolmentOverview,
  LevelEnrolmentSummary,
  OverviewExportFile,
  OverviewExportOptions,
  OverviewReportKind,
  ProgramAdmissionsSummary,
  ProgramEnrolmentSummary,
} from "../types";

// PROVISIONAL MOCKS - Reporting endpoints are inventory-only; payload contracts
// pending review. These fixtures contain aggregate figures only, never personal
// applicant or student records.
const MOCK_ADMISSIONS_BY_PROGRAM: ProgramAdmissionsSummary[] = [
  {
    program: "ISS",
    applications: 48,
    inReview: 18,
    admitted: 24,
    notAdmitted: 6,
  },
  {
    program: "AHRM",
    applications: 34,
    inReview: 12,
    admitted: 19,
    notAdmitted: 3,
  },
  {
    program: "EGP",
    applications: 22,
    inReview: 7,
    admitted: 13,
    notAdmitted: 2,
  },
  {
    program: "TLMP",
    applications: 41,
    inReview: 14,
    admitted: 24,
    notAdmitted: 3,
  },
];

const MOCK_ADMISSIONS_OVERVIEW: AdmissionsOverview = {
  totalApplications: MOCK_ADMISSIONS_BY_PROGRAM.reduce(
    (sum, row) => sum + row.applications,
    0
  ),
  inReview: MOCK_ADMISSIONS_BY_PROGRAM.reduce(
    (sum, row) => sum + row.inReview,
    0
  ),
  admitted: MOCK_ADMISSIONS_BY_PROGRAM.reduce(
    (sum, row) => sum + row.admitted,
    0
  ),
  notAdmitted: MOCK_ADMISSIONS_BY_PROGRAM.reduce(
    (sum, row) => sum + row.notAdmitted,
    0
  ),
  byProgram: MOCK_ADMISSIONS_BY_PROGRAM,
  generatedAt: "2026-12-20T08:00:00Z",
};

const MOCK_ENROLMENTS_BY_PROGRAM: ProgramEnrolmentSummary[] = [
  { program: "ISS", students: 104 },
  { program: "AHRM", students: 82 },
  { program: "EGP", students: 57 },
  { program: "TLMP", students: 69 },
];

const MOCK_ENROLMENTS_BY_LEVEL: LevelEnrolmentSummary[] = [
  { level: "L1", students: 148 },
  { level: "L2", students: 96 },
  { level: "M1", students: 44 },
  { level: "M2", students: 24 },
];

const MOCK_TOTAL_STUDENTS = MOCK_ENROLMENTS_BY_PROGRAM.reduce(
  (sum, row) => sum + row.students,
  0
);

const MOCK_ENROLMENTS_OVERVIEW: EnrolmentOverview = {
  totalStudents: MOCK_TOTAL_STUDENTS,
  activeStudents: 298,
  validatedRegistrations: 284,
  pendingRegistrations: 28,
  byProgram: MOCK_ENROLMENTS_BY_PROGRAM,
  byLevel: MOCK_ENROLMENTS_BY_LEVEL,
  generatedAt: "2026-12-20T08:00:00Z",
};

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

async function mockGetAdmissionsOverview(): Promise<AdmissionsOverview> {
  await delay();
  return MOCK_ADMISSIONS_OVERVIEW;
}

async function mockGetEnrolmentOverview(): Promise<EnrolmentOverview> {
  await delay();
  return MOCK_ENROLMENTS_OVERVIEW;
}

function escapeCsvCell(value: string | number) {
  let text = String(value);
  // Prevent spreadsheet formula execution when a cell starts with an operator.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function toCsvLine(cells: (string | number)[]) {
  return cells.map(escapeCsvCell).join(",");
}

function mockCsvForAdmissions(options: OverviewExportOptions) {
  const { labels, locale } = options;
  const generatedAt = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(MOCK_ADMISSIONS_OVERVIEW.generatedAt));

  const lines = [
    toCsvLine([labels.admissionsTitle]),
    toCsvLine([labels.generatedAt, generatedAt]),
    "",
    toCsvLine([
      labels.program,
      labels.applications,
      labels.inReview,
      labels.admitted,
      labels.notAdmitted,
    ]),
    ...MOCK_ADMISSIONS_OVERVIEW.byProgram.map((row) =>
      toCsvLine([
        row.program,
        row.applications,
        row.inReview,
        row.admitted,
        row.notAdmitted,
      ])
    ),
  ];
  return lines.join("\r\n");
}

function mockCsvForEnrolments(options: OverviewExportOptions) {
  const { labels, locale } = options;
  const generatedAt = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(MOCK_ENROLMENTS_OVERVIEW.generatedAt));
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 1,
  });

  const lines = [
    toCsvLine([labels.enrolmentsTitle]),
    toCsvLine([labels.generatedAt, generatedAt]),
    "",
    toCsvLine([labels.program, labels.students, labels.share]),
    ...MOCK_ENROLMENTS_OVERVIEW.byProgram.map((row) =>
      toCsvLine([
        row.program,
        row.students,
        percent.format(
          MOCK_TOTAL_STUDENTS > 0 ? row.students / MOCK_TOTAL_STUDENTS : 0
        ),
      ])
    ),
    "",
    toCsvLine([labels.level, labels.students, labels.share]),
    ...MOCK_ENROLMENTS_OVERVIEW.byLevel.map((row) =>
      toCsvLine([
        row.level,
        row.students,
        percent.format(
          MOCK_TOTAL_STUDENTS > 0 ? row.students / MOCK_TOTAL_STUDENTS : 0
        ),
      ])
    ),
  ];
  return lines.join("\r\n");
}

async function mockExportOverview(
  kind: OverviewReportKind,
  options: OverviewExportOptions
): Promise<OverviewExportFile> {
  await delay(250);
  const csv =
    kind === "admissions"
      ? mockCsvForAdmissions(options)
      : mockCsvForEnrolments(options);
  const stamp = new Date().toISOString().slice(0, 10);
  return {
    blob: new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8;",
    }),
    filename: `iufip-${kind}-overview-${stamp}.csv`,
  };
}

async function fetchOverviewExport(
  kind: OverviewReportKind
): Promise<OverviewExportFile> {
  const path =
    kind === "admissions"
      ? "/reports/admissions/export"
      : "/reports/enrolments/export";

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method: "GET",
      credentials: "include",
    });
  } catch {
    throw new ApiError(
      0,
      "Unable to reach the server. Check your connection and try again."
    );
  }

  if (!res.ok) {
    throw new ApiError(
      res.status,
      res.status >= 500
        ? "Something went wrong. Please try again."
        : `Export failed (${res.status})`
    );
  }

  const blob = await res.blob();
  return {
    blob,
    filename:
      parseContentDispositionFilename(res.headers.get("Content-Disposition")) ??
      `iufip-${kind}-overview-${new Date().toISOString().slice(0, 10)}.${
        blob.type.includes("csv") ? "csv" : "xlsx"
      }`,
  };
}

function parseContentDispositionFilename(header: string | null) {
  if (!header) return null;
  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header);
  if (!match?.[1]) return null;
  let decoded = match[1];
  try {
    decoded = decodeURIComponent(match[1]);
  } catch {
    // Keep the raw filename when the header is not valid percent-encoding.
  }
  const trimmed = decoded.replace(/[\\/\r\n"]/g, "").trim();
  return trimmed || null;
}

export const reportingService = {
  getAdmissionsOverview: () =>
    USE_API_MOCKS
      ? mockGetAdmissionsOverview()
      : apiClient<AdmissionsOverview>("/reports/admissions/overview"),

  getEnrolmentOverview: () =>
    USE_API_MOCKS
      ? mockGetEnrolmentOverview()
      : apiClient<EnrolmentOverview>("/reports/enrolments/overview"),

  exportOverview: (
    kind: OverviewReportKind,
    options: OverviewExportOptions
  ) =>
    USE_API_MOCKS
      ? mockExportOverview(kind, options)
      : fetchOverviewExport(kind),
};
