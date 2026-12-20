// PROVISIONAL TYPES - Reporting payload contracts are inventory-only in
// docs/contracts/openapi.yaml and must be confirmed with the backend.
export interface ProgramAdmissionsSummary {
  program: string;
  applications: number;
  inReview: number;
  admitted: number;
  notAdmitted: number;
}

export interface AdmissionsOverview {
  totalApplications: number;
  inReview: number;
  admitted: number;
  notAdmitted: number;
  byProgram: ProgramAdmissionsSummary[];
  generatedAt: string;
}

export interface ProgramEnrolmentSummary {
  program: string;
  students: number;
}

export interface LevelEnrolmentSummary {
  level: string;
  students: number;
}

export interface EnrolmentOverview {
  totalStudents: number;
  activeStudents: number;
  validatedRegistrations: number;
  pendingRegistrations: number;
  byProgram: ProgramEnrolmentSummary[];
  byLevel: LevelEnrolmentSummary[];
  generatedAt: string;
}

export type OverviewReportKind = "admissions" | "enrolments";

export interface OverviewExportOptions {
  locale: string;
  labels: {
    generatedAt: string;
    admissionsTitle: string;
    enrolmentsTitle: string;
    program: string;
    applications: string;
    inReview: string;
    admitted: string;
    notAdmitted: string;
    students: string;
    share: string;
    level: string;
  };
}

export interface OverviewExportFile {
  blob: Blob;
  filename: string;
}
