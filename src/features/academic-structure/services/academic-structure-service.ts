import type { Faculty, Department, AcademicStructureResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
let MOCK_FACULTIES: Faculty[] = [
  { id: "f1", name: "Faculty of Science", code: "FSCI" },
  { id: "f2", name: "Faculty of Arts", code: "FART" },
];

let MOCK_DEPARTMENTS: Department[] = [
  { id: "d1", facultyId: "f1", name: "Computer Science", code: "CSC" },
  { id: "d2", facultyId: "f1", name: "Mathematics", code: "MTH" },
  { id: "d3", facultyId: "f2", name: "English Literature", code: "ENG" },
];

export const academicStructureService = {
  async getStructure(): Promise<AcademicStructureResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      faculties: MOCK_FACULTIES,
      departments: MOCK_DEPARTMENTS,
    };
  },

  async createFaculty(data: { name: string; code: string }): Promise<Faculty> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newFaculty: Faculty = {
      id: Math.random().toString(36).substring(7),
      ...data,
    };
    MOCK_FACULTIES = [...MOCK_FACULTIES, newFaculty];
    return newFaculty;
  },

  async createDepartment(data: { facultyId: string; name: string; code: string }): Promise<Department> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newDept: Department = {
      id: Math.random().toString(36).substring(7),
      ...data,
    };
    MOCK_DEPARTMENTS = [...MOCK_DEPARTMENTS, newDept];
    return newDept;
  }
};
