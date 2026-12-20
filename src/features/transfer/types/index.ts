// PROVISIONAL TYPES - Transfer request payload contracts are inventory-only in
// docs/contracts/openapi.yaml and must be confirmed with the backend.
export type TransferRequestType = "TRANSFER" | "PROGRAM_CHANGE";
export type TransferRequestStatus = "PENDING" | "APPROVED" | "REJECTED";
export type TransferDecision = "APPROVED" | "REJECTED";

export interface TransferRequest {
  id: string;
  type: TransferRequestType;
  studentCode: string;
  studentName: string;
  currentProgram: string;
  currentLevel: string;
  targetProgram: string;
  targetLevel: string;
  reason: string;
  submittedAt: string;
  status: TransferRequestStatus;
  decisionReason?: string;
  decidedAt?: string;
}

export interface TransferRequestInput {
  type: TransferRequestType;
  targetProgram: string;
  targetLevel: string;
  reason: string;
}

export interface TransferListResponse<T> {
  data: T[];
  total: number;
}
