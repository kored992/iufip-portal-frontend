// Provisional current-student fixture until authentication provides the session subject.
export const CURRENT_STUDENT = {
  studentCode: "IUFIP-2026-0103",
  studentName: "Amina Diallo",
  program: "ISS",
  level: "L1",
  cohort: "2026-A",
} as const;

export const PROGRAM_OPTIONS = ["ISS", "AHRM", "TLMP", "EGP"] as const;
export const LEVEL_OPTIONS = ["L1", "L2", "L3", "M1", "M2"] as const;
