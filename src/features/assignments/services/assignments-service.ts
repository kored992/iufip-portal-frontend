import type { Assignment, AssignmentResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
let MOCK_ASSIGNMENTS: Assignment[] = [
  { id: "a1", teacherId: "t1", courseId: "c1", academicYearId: "1", createdAt: new Date().toISOString() },
  { id: "a2", teacherId: "t2", courseId: "c3", academicYearId: "1", createdAt: new Date().toISOString() },
];

export const assignmentsService = {
  async list(): Promise<AssignmentResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { data: MOCK_ASSIGNMENTS, total: MOCK_ASSIGNMENTS.length };
  },

  async create(data: Omit<Assignment, "id" | "createdAt">): Promise<Assignment> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newAssignment: Assignment = {
      ...data,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date().toISOString(),
    };
    MOCK_ASSIGNMENTS = [...MOCK_ASSIGNMENTS, newAssignment];
    return newAssignment;
  },

  async remove(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    MOCK_ASSIGNMENTS = MOCK_ASSIGNMENTS.filter((a) => a.id !== id);
  }
};
