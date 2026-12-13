export interface Teacher {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departmentId: string;
  status: "ACTIVE" | "ON_LEAVE" | "TERMINATED";
  createdAt: string;
}

export interface TeacherResponse {
  data: Teacher[];
  total: number;
  page: number;
  limit: number;
}
