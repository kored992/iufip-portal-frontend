import type { Teacher, TeacherResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
let MOCK_TEACHERS: Teacher[] = [
  {
    id: "t1",
    firstName: "Alice",
    lastName: "Johnson",
    email: "alice.johnson@iufip.edu",
    phone: "+1 555-0101",
    departmentId: "d1",
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t2",
    firstName: "Robert",
    lastName: "Chen",
    email: "robert.chen@iufip.edu",
    phone: "+1 555-0102",
    departmentId: "d2",
    status: "ON_LEAVE",
    createdAt: new Date(Date.now() - 1000000).toISOString(),
  },
];

export const teachersService = {
  async list(params: { page: number; limit: number; search?: string }): Promise<TeacherResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    let filtered = MOCK_TEACHERS;
    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.firstName.toLowerCase().includes(q) ||
          t.lastName.toLowerCase().includes(q) ||
          t.email.toLowerCase().includes(q)
      );
    }

    const start = (params.page - 1) * params.limit;
    const paginated = filtered.slice(start, start + params.limit);

    return {
      data: paginated,
      total: filtered.length,
      page: params.page,
      limit: params.limit,
    };
  },

  async create(data: Omit<Teacher, "id" | "createdAt" | "status">): Promise<Teacher> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newTeacher: Teacher = {
      ...data,
      id: Math.random().toString(36).substring(7),
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    };
    MOCK_TEACHERS = [newTeacher, ...MOCK_TEACHERS];
    return newTeacher;
  },
};
