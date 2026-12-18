import { USE_API_MOCKS } from "@/config/api";
import { ApiError, apiClient } from "@/lib/api/clients";
import { CURRENT_STUDENT } from "../constants";
import type {
  Decision,
  ReregistrationListResponse,
  ReregistrationRequest,
  ReregistrationWindow,
  ReregistrationWindowInput,
  RequestStatus,
} from "../types";
import { getWindowStatus } from "../utils";

// PROVISIONAL MOCKS - Endpoints are inventory-only; payload contracts pending review.
let mockWindows: ReregistrationWindow[] = [
  {
    id: "rw-2026",
    academicYear: "2026-2027",
    opensOn: "2026-12-15",
    closesOn: "2027-01-15",
  },
  {
    id: "rw-2027",
    academicYear: "2027-2028",
    opensOn: "2027-06-01",
    closesOn: "2027-07-15",
  },
];

let mockRequests: ReregistrationRequest[] = [
  {
    id: "rr-1",
    windowId: "rw-2026",
    studentCode: "IUFIP-2026-0102",
    studentName: "Jean-Luc Kouassi",
    program: "TLMP",
    level: "L1",
    cohort: "2026-A",
    submittedAt: "2026-12-17T09:20:00Z",
    status: "PENDING",
  },
  {
    id: "rr-2",
    windowId: "rw-2026",
    studentCode: "IUFIP-2026-0107",
    studentName: "Estelle Mbarga",
    program: "ISS",
    level: "L1",
    cohort: "2026-A",
    submittedAt: "2026-12-17T11:05:00Z",
    status: "PENDING",
  },
  {
    id: "rr-3",
    windowId: "rw-2026",
    studentCode: "IUFIP-2026-0110",
    studentName: "Clara Ngo Bell",
    program: "AHRM",
    level: "L1",
    cohort: "2026-A",
    submittedAt: "2026-12-16T14:45:00Z",
    status: "APPROVED",
    decisionReason: "Eligibility verified against 2025-2026 enrolment.",
    decidedAt: "2026-12-17T08:10:00Z",
  },
];

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

function toListResponse<T>(data: T[]): ReregistrationListResponse<T> {
  return { data, total: data.length };
}

function findWindowOr404(id: string): ReregistrationWindow {
  const window = mockWindows.find((item) => item.id === id);
  if (!window) throw new ApiError(404, "Re-registration window not found");
  return window;
}

function findRequestOr404(id: string): ReregistrationRequest {
  const request = mockRequests.find((item) => item.id === id);
  if (!request) throw new ApiError(404, "Re-registration request not found");
  return request;
}

async function mockListWindows(): Promise<
  ReregistrationListResponse<ReregistrationWindow>
> {
  await delay();
  return toListResponse(mockWindows);
}

async function mockCreateWindow(
  input: ReregistrationWindowInput
): Promise<ReregistrationWindow> {
  await delay();
  if (mockWindows.some((item) => item.academicYear === input.academicYear)) {
    throw new ApiError(409, "A window already exists for this academic year");
  }
  const window: ReregistrationWindow = {
    ...input,
    id: crypto.randomUUID(),
  };
  mockWindows = [...mockWindows, window];
  return window;
}

async function mockUpdateWindow(
  id: string,
  input: ReregistrationWindowInput
): Promise<ReregistrationWindow> {
  await delay();
  const existing = findWindowOr404(id);
  if (
    mockWindows.some(
      (item) => item.id !== id && item.academicYear === input.academicYear
    )
  ) {
    throw new ApiError(409, "A window already exists for this academic year");
  }
  const updated: ReregistrationWindow = { ...existing, ...input };
  mockWindows = mockWindows.map((item) => (item.id === id ? updated : item));
  return updated;
}

async function mockRunEligibility(id: string): Promise<void> {
  await delay();
  findWindowOr404(id);
}

async function mockListRequests(
  status?: RequestStatus | "ALL"
): Promise<ReregistrationListResponse<ReregistrationRequest>> {
  await delay();
  const filtered =
    !status || status === "ALL"
      ? mockRequests
      : mockRequests.filter((item) => item.status === status);
  return toListResponse(filtered);
}

async function mockListMyRequests(): Promise<
  ReregistrationListResponse<ReregistrationRequest>
> {
  await delay();
  return toListResponse(
    mockRequests.filter(
      (item) => item.studentCode === CURRENT_STUDENT.studentCode
    )
  );
}

async function mockCreateRequest(input: {
  windowId: string;
}): Promise<ReregistrationRequest> {
  await delay();
  const window = findWindowOr404(input.windowId);
  if (getWindowStatus(window) !== "OPEN") {
    throw new ApiError(409, "Re-registration window is not open");
  }
  if (
    mockRequests.some(
      (item) =>
        item.windowId === input.windowId &&
        item.studentCode === CURRENT_STUDENT.studentCode
    )
  ) {
    throw new ApiError(409, "A request already exists for this window");
  }
  const request: ReregistrationRequest = {
    id: crypto.randomUUID(),
    windowId: input.windowId,
    ...CURRENT_STUDENT,
    submittedAt: new Date().toISOString(),
    status: "PENDING",
  };
  mockRequests = [request, ...mockRequests];
  return request;
}

async function mockDecideRequest(
  id: string,
  decision: Decision,
  reason: string
): Promise<ReregistrationRequest> {
  await delay();
  const existing = findRequestOr404(id);
  if (existing.status !== "PENDING") {
    throw new ApiError(409, "Request has already been decided");
  }
  if (!reason.trim()) {
    throw new ApiError(422, "A decision reason is required");
  }
  const updated: ReregistrationRequest = {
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

export const reregistrationService = {
  listWindows: () =>
    USE_API_MOCKS
      ? mockListWindows()
      : apiClient<ReregistrationListResponse<ReregistrationWindow>>(
          "/reregistration-windows"
        ),

  createWindow: (input: ReregistrationWindowInput) =>
    USE_API_MOCKS
      ? mockCreateWindow(input)
      : apiClient<ReregistrationWindow>("/reregistration-windows", {
          method: "POST",
          body: JSON.stringify(input),
        }),

  updateWindow: (id: string, input: ReregistrationWindowInput) =>
    USE_API_MOCKS
      ? mockUpdateWindow(id, input)
      : apiClient<ReregistrationWindow>(
          `/reregistration-windows/${encodeURIComponent(id)}`,
          {
            method: "PATCH",
            body: JSON.stringify(input),
          }
        ),

  runEligibility: (id: string) =>
    USE_API_MOCKS
      ? mockRunEligibility(id)
      : apiClient<void>(
          `/reregistration-windows/${encodeURIComponent(id)}/eligibility`,
          { method: "POST" }
        ),

  listRequests: (status?: RequestStatus | "ALL") =>
    USE_API_MOCKS
      ? mockListRequests(status)
      : apiClient<ReregistrationListResponse<ReregistrationRequest>>(
          status && status !== "ALL"
            ? `/reregistration-requests?status=${encodeURIComponent(status)}`
            : "/reregistration-requests"
        ),

  listMyRequests: () =>
    USE_API_MOCKS
      ? mockListMyRequests()
      : apiClient<ReregistrationListResponse<ReregistrationRequest>>(
          "/reregistration-requests"
        ),

  createRequest: (input: { windowId: string }) =>
    USE_API_MOCKS
      ? mockCreateRequest(input)
      : apiClient<ReregistrationRequest>("/reregistration-requests", {
          method: "POST",
          body: JSON.stringify(input),
        }),

  decideRequest: (id: string, decision: Decision, reason: string) =>
    USE_API_MOCKS
      ? mockDecideRequest(id, decision, reason)
      : apiClient<ReregistrationRequest>(
          `/reregistration-requests/${encodeURIComponent(id)}/decisions`,
          {
            method: "POST",
            body: JSON.stringify({ decision, reason }),
          }
        ),
};
