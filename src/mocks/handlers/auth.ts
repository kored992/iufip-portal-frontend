import { USE_API_MOCKS } from "@/config/api";
import type { UserRole } from "@/lib/auth/roles";

export interface MockAuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
}

export const MOCK_USERS: MockAuthUser[] = [
  {
    id: "usr-admissions-01",
    email: "admissions@iufip.edu",
    fullName: "Admissions Office",
    role: "ADMISSIONS",
  },
  {
    id: "usr-academic-01",
    email: "academic@iufip.edu",
    fullName: "Academic Affairs",
    role: "ACADEMIC_AFFAIRS",
  },
  {
    id: "usr-admin-01",
    email: "admin@iufip.edu",
    fullName: "Technical Admin",
    role: "TECH_ADMIN",
  },
  {
    id: "usr-teacher-01",
    email: "teacher@iufip.edu",
    fullName: "Dr. Mensah",
    role: "TEACHER",
  },
  {
    id: "usr-student-01",
    email: "IUFIP-2026-001",
    fullName: "Amina Diallo",
    role: "STUDENT",
  },
];

export function mockSignIn(identifier: string): MockAuthUser | null {
  // Never allow mock authentication outside explicitly enabled development mocks.
  if (!USE_API_MOCKS) return null;

  const normalized = identifier.trim().toLowerCase();
  if (!normalized) return null;

  return (
    MOCK_USERS.find(
      (u) => u.email.toLowerCase() === normalized || u.id.toLowerCase() === normalized
    ) ?? null
  );
}
