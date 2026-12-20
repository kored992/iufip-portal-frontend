import { USE_API_MOCKS } from "@/config/api";
import { ApiError, apiClient } from "@/lib/api/clients";
import { CURRENT_STUDENT } from "../constants";
import type {
  TransferDecision,
  TransferListResponse,
  TransferRequest,
  TransferRequestInput,
  TransferRequestStatus,
} from "../types";

// PROVISIONAL MOCKS - Endpoints are inventory-only; payload contracts pending review.
let mockRequests: TransferRequest[] = [
  {
    id: "tr-1",
    type: "PROGRAM_CHANGE",
    studentCode: CURRENT_STUDENT.studentCode,
    studentName: CURRENT_STUDENT.studentName,
    currentProgram: CURRENT_STUDENT.program,
    currentLevel: CURRENT_STUDENT.level,
    targetProgram: "AHRM",
    targetLevel: "L1",
    reason: "My professional project now focuses on hospitality management.",
    submittedAt: "2026-12-18T09:15:00Z",
    status: "PENDING",
  },
  {
    id: "tr-2",
    type: "TRANSFER",
    studentCode: CURRENT_STUDENT.studentCode,
    studentName: CURRENT_STUDENT.studentName,
    currentProgram: CURRENT_STUDENT.program,
    currentLevel: CURRENT_STUDENT.level,
    targetProgram: "EGP",
    targetLevel: "L1",
    reason: "I would like to move to the engineering preparation track.",
    submittedAt: "2026-11-20T13:40:00Z",
    status: "REJECTED",
    decisionReason:
      "Target track requires additional mathematics prerequisites.",
    decidedAt: "2026-11-24T10:25:00Z",
  },
  {
    id: "tr-3",
    type: "TRANSFER",
    studentCode: "IUFIP-2026-0102",
    studentName: "Jean-Luc Kouassi",
    currentProgram: "TLMP",
    currentLevel: "L1",
    targetProgram: "ISS",
    targetLevel: "L1",
    reason: "I want to specialise in information systems and networks.",
    submittedAt: "2026-12-18T11:30:00Z",
    status: "PENDING",
  },
  {
    id: "tr-4",
    type: "PROGRAM_CHANGE",
    studentCode: "IUFIP-2026-0107",
    studentName: "Estelle Mbarga",
    currentProgram: "AHRM",
    currentLevel: "L1",
    targetProgram: "TLMP",
    targetLevel: "L1",
    reason: "My career plan is moving toward transport and logistics.",
    submittedAt: "2026-12-16T08:05:00Z",
    status: "APPROVED",
    decisionReason: "Prerequisites verified and a place is available in TLMP L1.",
    decidedAt: "2026-12-17T15:20:00Z",
  },
  {
    id: "tr-5",
    type: "PROGRAM_CHANGE",
    studentCode: "IUFIP-2026-0110",
    studentName: "Clara Ngo Bell",
    currentProgram: "ISS",
    currentLevel: "L1",
    targetProgram: "TLMP",
    targetLevel: "L1",
    reason: "I would like to study transport and logistics.",
    submittedAt: "2026-12-15T10:45:00Z",
    status: "REJECTED",
    decisionReason: "No available place in TLMP L1 for the current cohort.",
    decidedAt: "2026-12-16T09:10:00Z",
  },
];

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

function toListResponse<T>(data: T[]): TransferListResponse<T> {
  return { data, total: data.length };
}

function findRequestOr404(id: string): TransferRequest {
  const request = mockRequests.find((item) => item.id === id);
  if (!request) throw new ApiError(404, "Transfer request not found");
  return request;
}

async function mockListRequests(
  status?: TransferRequestStatus | "ALL"
): Promise<TransferListResponse<TransferRequest>> {
  await delay();
  const filtered =
    !status || status === "ALL"
      ? mockRequests
      : mockRequests.filter((item) => item.status === status);
  return toListResponse(filtered);
}

async function mockListMyRequests(): Promise<
  TransferListResponse<TransferRequest>
> {
  await delay();
  return toListResponse(
    mockRequests.filter(
      (item) => item.studentCode === CURRENT_STUDENT.studentCode
    )
  );
}

async function mockGetRequest(id: string): Promise<TransferRequest> {
  await delay();
  return findRequestOr404(id);
}

async function mockCreateRequest(
  input: TransferRequestInput
): Promise<TransferRequest> {
  await delay();
  if (!input.targetProgram.trim() || !input.targetLevel.trim()) {
    throw new ApiError(422, "A target program and level are required");
  }
  if (!input.reason.trim()) {
    throw new ApiError(422, "A reason for the request is required");
  }
  if (
    input.targetProgram === CURRENT_STUDENT.program &&
    input.targetLevel === CURRENT_STUDENT.level
  ) {
    throw new ApiError(
      422,
      "Target program or level must differ from the current enrolment"
    );
  }
  if (
    mockRequests.some(
      (item) =>
        item.studentCode === CURRENT_STUDENT.studentCode &&
        item.type === input.type &&
        item.status === "PENDING"
    )
  ) {
    throw new ApiError(
      409,
      "A pending request of this type already exists for the student"
    );
  }
  const request: TransferRequest = {
    id: crypto.randomUUID(),
    type: input.type,
    studentCode: CURRENT_STUDENT.studentCode,
    studentName: CURRENT_STUDENT.studentName,
    currentProgram: CURRENT_STUDENT.program,
    currentLevel: CURRENT_STUDENT.level,
    targetProgram: input.targetProgram,
    targetLevel: input.targetLevel,
    reason: input.reason.trim(),
    submittedAt: new Date().toISOString(),
    status: "PENDING",
  };
  mockRequests = [request, ...mockRequests];
  return request;
}

async function mockDecideRequest(
  id: string,
  decision: TransferDecision,
  reason: string
): Promise<TransferRequest> {
  await delay();
  const existing = findRequestOr404(id);
  if (existing.status !== "PENDING") {
    throw new ApiError(409, "Request has already been decided");
  }
  if (!reason.trim()) {
    throw new ApiError(422, "A decision reason is required");
  }
  const updated: TransferRequest = {
    ...existing,
    status: decision,
    decisionReason: reason.trim(),
    decidedAt: new Date().toISOString(),
  };
  mockRequests = mockRequests.map((item) =>
    item.id === id ? updated : item
  );
  return updated;
}

export const transferService = {
  listRequests: (status?: TransferRequestStatus | "ALL") =>
    USE_API_MOCKS
      ? mockListRequests(status)
      : apiClient<TransferListResponse<TransferRequest>>(
          status && status !== "ALL"
            ? `/transfer-requests?status=${encodeURIComponent(status)}`
            : "/transfer-requests"
        ),

  listMyRequests: () =>
    USE_API_MOCKS
      ? mockListMyRequests()
      : apiClient<TransferListResponse<TransferRequest>>("/transfer-requests"),

  getRequest: (id: string) =>
    USE_API_MOCKS
      ? mockGetRequest(id)
      : apiClient<TransferRequest>(
          `/transfer-requests/${encodeURIComponent(id)}`
        ),

  createRequest: (input: TransferRequestInput) =>
    USE_API_MOCKS
      ? mockCreateRequest(input)
      : apiClient<TransferRequest>("/transfer-requests", {
          method: "POST",
          body: JSON.stringify(input),
        }),

  decideRequest: (id: string, decision: TransferDecision, reason: string) =>
    USE_API_MOCKS
      ? mockDecideRequest(id, decision, reason)
      : apiClient<TransferRequest>(
          `/transfer-requests/${encodeURIComponent(id)}/decisions`,
          {
            method: "POST",
            body: JSON.stringify({ decision, reason }),
          }
        ),
};
