import type { Course, CurriculumResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
let MOCK_COURSES: Course[] = [
  { id: "c1", code: "CSC101", title: "Intro to Programming", credits: 3, departmentId: "d1", level: "100", semester: "FIRST" },
  { id: "c2", code: "CSC102", title: "Discrete Mathematics", credits: 3, departmentId: "d1", level: "100", semester: "SECOND" },
  { id: "c3", code: "MTH101", title: "Calculus I", credits: 4, departmentId: "d2", level: "100", semester: "FIRST" },
];

export const curriculumService = {
  async list(params: { departmentId?: string; level?: string }): Promise<CurriculumResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    let filtered = MOCK_COURSES;
    if (params.departmentId) filtered = filtered.filter(c => c.departmentId === params.departmentId);
    if (params.level) filtered = filtered.filter(c => c.level === params.level);
    return { data: filtered, total: filtered.length };
  },

  async create(data: Omit<Course, "id">): Promise<Course> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newCourse: Course = { ...data, id: Math.random().toString(36).substring(7) };
    MOCK_COURSES = [...MOCK_COURSES, newCourse];
    return newCourse;
  }
};
