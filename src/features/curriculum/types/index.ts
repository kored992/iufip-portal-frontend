export interface Course {
  id: string;
  code: string; // e.g. CSC101
  title: string;
  credits: number;
  departmentId: string;
  level: "100" | "200" | "300" | "400" | "500";
  semester: "FIRST" | "SECOND";
}

export interface CurriculumResponse {
  data: Course[];
  total: number;
}
