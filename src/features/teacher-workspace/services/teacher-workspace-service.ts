import { USE_API_MOCKS } from "@/config/api";
import { apiClient } from "@/lib/api/clients";
import type {
  ClassStudent,
  TeacherWorkspaceListResponse,
  TeachingAssignment,
} from "../types";

// PROVISIONAL MOCKS - Endpoints are inventory-only; payload contract pending review.
const MOCK_ASSIGNMENTS: TeachingAssignment[] = [
  {
    id: "ta-1",
    subjectCode: "SIS101",
    subjectName: "Foundations of Information Systems",
    ueCode: "UE101",
    program: "ISS",
    level: "L1",
    academicYear: "2025-2026",
    semester: "1",
    cohort: "2026-A",
    group: "G2",
  },
  {
    id: "ta-2",
    subjectCode: "DB201",
    subjectName: "Database Design & SQL",
    ueCode: "UE101",
    program: "ISS",
    level: "L1",
    academicYear: "2025-2026",
    semester: "1",
    cohort: "2026-A",
    group: "G1",
  },
  {
    id: "ta-3",
    subjectCode: "COM105",
    subjectName: "Business Communication (EN/FR)",
    ueCode: "UE102",
    program: "ISS",
    level: "L1",
    academicYear: "2025-2026",
    semester: "1",
    cohort: "2026-A",
    group: "G2",
  },
];

const MOCK_CLASS_STUDENTS: Record<string, ClassStudent[]> = {
  "ta-1": [
    { id: "cs-1", studentId: "IUFIP-2026-0103", firstName: "Amina", lastName: "Diallo", email: "amina.diallo@example.edu", group: "G2" },
    { id: "cs-2", studentId: "IUFIP-2026-0104", firstName: "Boris", lastName: "Biya", email: "boris.biya@example.edu", group: "G2" },
    { id: "cs-3", studentId: "IUFIP-2026-0105", firstName: "Clarisse", lastName: "Ngo", email: "clarisse.ngo@example.edu", group: "G2" },
    { id: "cs-4", studentId: "IUFIP-2026-0106", firstName: "David", lastName: "Fotso", email: "david.fotso@example.edu", group: "G2" },
  ],
  "ta-2": [
    { id: "cs-5", studentId: "IUFIP-2026-0107", firstName: "Estelle", lastName: "Mbarga", email: "estelle.mbarga@example.edu", group: "G1" },
    { id: "cs-6", studentId: "IUFIP-2026-0108", firstName: "Frank", lastName: "Ewusi", email: "frank.ewusi@example.edu", group: "G1" },
    { id: "cs-7", studentId: "IUFIP-2026-0109", firstName: "Grace", lastName: "Essomba", email: "grace.essomba@example.edu", group: "G1" },
  ],
  "ta-3": [
    { id: "cs-8", studentId: "IUFIP-2026-0103", firstName: "Amina", lastName: "Diallo", email: "amina.diallo@example.edu", group: "G2" },
    { id: "cs-9", studentId: "IUFIP-2026-0104", firstName: "Boris", lastName: "Biya", email: "boris.biya@example.edu", group: "G2" },
    { id: "cs-10", studentId: "IUFIP-2026-0105", firstName: "Clarisse", lastName: "Ngo", email: "clarisse.ngo@example.edu", group: "G2" },
    { id: "cs-11", studentId: "IUFIP-2026-0106", firstName: "David", lastName: "Fotso", email: "david.fotso@example.edu", group: "G2" },
  ],
};

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

function toListResponse<T>(data: T[]): TeacherWorkspaceListResponse<T> {
  return { data, total: data.length };
}

async function mockListMyAssignments(): Promise<
  TeacherWorkspaceListResponse<TeachingAssignment>
> {
  await delay();
  return toListResponse(MOCK_ASSIGNMENTS);
}

async function mockListClassStudents(
  assignmentId: string
): Promise<TeacherWorkspaceListResponse<ClassStudent>> {
  await delay();
  return toListResponse(MOCK_CLASS_STUDENTS[assignmentId] ?? []);
}

export const teacherWorkspaceService = {
  listMyAssignments: () =>
    USE_API_MOCKS
      ? mockListMyAssignments()
      : apiClient<TeacherWorkspaceListResponse<TeachingAssignment>>(
          "/me/teaching-assignments"
        ),

  listClassStudents: (assignmentId: string) =>
    USE_API_MOCKS
      ? mockListClassStudents(assignmentId)
      : apiClient<TeacherWorkspaceListResponse<ClassStudent>>(
          `/teaching-assignments/${encodeURIComponent(assignmentId)}/students`
        ),
};
