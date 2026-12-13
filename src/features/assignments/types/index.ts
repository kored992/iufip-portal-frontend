export interface Assignment {
  id: string;
  teacherId: string;
  courseId: string;
  academicYearId: string;
  createdAt: string;
}

export interface AssignmentResponse {
  data: Assignment[];
  total: number;
}
