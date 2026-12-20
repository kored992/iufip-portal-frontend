import type { UserRole } from "@/lib/auth/roles";
import type { AnnouncementAudience } from "./types";

export const AUDIENCE_ROLES: Exclude<AnnouncementAudience, "ALL">[] = [
  "APPLICANT",
  "STUDENT",
  "TEACHER",
  "ADMISSIONS",
  "ACADEMIC_AFFAIRS",
  "ACCOUNTING",
  "MANAGEMENT",
  "TECH_ADMIN",
] satisfies UserRole[];
