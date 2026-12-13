import type { AcademicYear, AcademicYearResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
let MOCK_YEARS: AcademicYear[] = [
  {
    id: "1",
    name: "2025-2026",
    startDate: "2025-09-01T00:00:00Z",
    endDate: "2026-06-30T23:59:59Z",
    isActive: true,
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "2024-2025",
    startDate: "2024-09-01T00:00:00Z",
    endDate: "2025-06-30T23:59:59Z",
    isActive: false,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 100000000).toISOString(),
  }
];

export const academicYearsService = {
  async list(): Promise<AcademicYearResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      data: MOCK_YEARS,
      total: MOCK_YEARS.length,
      page: 1,
      limit: 10,
    };
  },

  async create(data: { name: string; startDate: string; endDate: string }): Promise<AcademicYear> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newYear: AcademicYear = {
      id: Math.random().toString(36).substring(7),
      name: data.name,
      startDate: new Date(data.startDate).toISOString(),
      endDate: new Date(data.endDate).toISOString(),
      isActive: false,
      status: "UPCOMING",
      createdAt: new Date().toISOString(),
    };
    MOCK_YEARS = [newYear, ...MOCK_YEARS];
    return newYear;
  },

  async setActive(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    MOCK_YEARS = MOCK_YEARS.map((y) => ({
      ...y,
      isActive: y.id === id,
      status: y.id === id ? "ACTIVE" : y.status === "ACTIVE" ? "COMPLETED" : y.status,
    }));
  }
};
