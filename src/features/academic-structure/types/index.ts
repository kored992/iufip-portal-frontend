export interface Faculty {
  id: string;
  name: string;
  code: string; // e.g. "FSCI"
}

export interface Department {
  id: string;
  facultyId: string;
  name: string;
  code: string; // e.g. "CSC"
}

export interface AcademicStructureResponse {
  faculties: Faculty[];
  departments: Department[];
}
