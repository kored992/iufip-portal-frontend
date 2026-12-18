// PROVISIONAL TYPES - Payload contracts pending review per docs/contracts/openapi.yaml.
export type WindowStatus = "UPCOMING" | "OPEN" | "CLOSED";
export type RequestStatus = "PENDING" | "APPROVED" | "REJECTED";
export type Decision = "APPROVED" | "REJECTED";

export interface ReregistrationWindow {
  id: string;
  academicYear: string;
  opensOn: string;
  closesOn: string;
}

export interface ReregistrationWindowInput {
  academicYear: string;
  opensOn: string;
  closesOn: string;
}

export interface ReregistrationRequest {
  id: string;
  windowId: string;
  studentCode: string;
  studentName: string;
  program: string;
  level: string;
  cohort: string;
  submittedAt: string;
  status: RequestStatus;
  decisionReason?: string;
  decidedAt?: string;
}

export interface ReregistrationListResponse<T> {
  data: T[];
  total: number;
}
