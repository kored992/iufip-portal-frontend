export interface AcademicYear {
  id: string;
  name: string; // e.g., "2026-2027"
  startDate: string; // ISO string
  endDate: string; // ISO string
  isActive: boolean;
  status: "UPCOMING" | "ACTIVE" | "COMPLETED";
  createdAt: string;
}

export interface AcademicYearResponse {
  data: AcademicYear[];
  total: number;
  page: number;
  limit: number;
}
