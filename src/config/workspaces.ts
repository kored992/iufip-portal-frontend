import type { UserRole } from "@/lib/auth/roles";

export const WORKSPACE_USER_NAMES: Partial<Record<UserRole, string>> = {
  TEACHER: "Dr. Mensah",
  STUDENT: "Amina Diallo",
  APPLICANT: "Applicant",
};
