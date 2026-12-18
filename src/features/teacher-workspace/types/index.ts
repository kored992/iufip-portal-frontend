// PROVISIONAL TYPES - Payload contract pending review per docs/contracts/openapi.yaml.
export interface TeachingAssignment {
  id: string;
  subjectCode: string;
  subjectName: string;
  ueCode: string;
  program: string;
  level: string;
  academicYear: string;
  semester: string;
  cohort: string;
  group: string;
}

export interface ClassStudent {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  group: string;
}

export interface TeacherWorkspaceListResponse<T> {
  data: T[];
  total: number;
}
