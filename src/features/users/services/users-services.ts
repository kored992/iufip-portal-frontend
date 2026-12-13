import { USE_API_MOCKS } from "@/config/api";
import { ApiError, apiClient } from "@/lib/api/clients";
import type {
  InviteUserInput,
  PagedResponse,
  User,
  UserListParams,
} from "../types";

/* ------------------------------ Mock fixtures ------------------------------ */

let mockUsers: User[] = [
  {
    id: "u-001",
    firstName: "Amina",
    lastName: "Fotso",
    email: "a.fotso@iufip.edu",
    role: "TECH_ADMIN",
    status: "ACTIVE",
    lastLoginAt: "2026-12-12T18:42:00Z",
    createdAt: "2026-11-28T09:00:00Z",
  },
  {
    id: "u-002",
    firstName: "Jean",
    lastName: "Mbarga",
    email: "j.mbarga@iufip.edu",
    role: "ADMISSIONS",
    status: "ACTIVE",
    lastLoginAt: "2026-12-13T07:15:00Z",
    createdAt: "2026-11-28T09:05:00Z",
  },
  {
    id: "u-003",
    firstName: "Chantal",
    lastName: "Ngo Bell",
    email: "c.ngobell@iufip.edu",
    role: "ACADEMIC_AFFAIRS",
    status: "ACTIVE",
    lastLoginAt: "2026-12-11T16:03:00Z",
    createdAt: "2026-11-29T10:20:00Z",
  },
  {
    id: "u-004",
    firstName: "Eric",
    lastName: "Tchoupo",
    email: "e.tchoupo@iufip.edu",
    role: "TEACHER",
    status: "ACTIVE",
    lastLoginAt: "2026-12-10T12:30:00Z",
    createdAt: "2026-11-30T08:45:00Z",
  },
  {
    id: "u-005",
    firstName: "Marlyse",
    lastName: "Essomba",
    email: "m.essomba@iufip.edu",
    role: "MANAGEMENT",
    status: "ACTIVE",
    lastLoginAt: null,
    createdAt: "2026-12-01T11:00:00Z",
  },
  {
    id: "u-006",
    firstName: "",
    lastName: "",
    email: "k.ndoumbe@iufip.edu",
    role: "ACCOUNTING",
    status: "INVITED",
    lastLoginAt: null,
    createdAt: "2026-12-09T14:22:00Z",
  },
  {
    id: "u-007",
    firstName: "",
    lastName: "",
    email: "s.abena@iufip.edu",
    role: "ADMISSIONS",
    status: "INVITED",
    lastLoginAt: null,
    createdAt: "2026-12-10T09:10:00Z",
  },
  {
    id: "u-008",
    firstName: "Paul",
    lastName: "Ewusi",
    email: "p.ewusi@iufip.edu",
    role: "TEACHER",
    status: "DEACTIVATED",
    lastLoginAt: "2026-10-14T09:51:00Z",
    createdAt: "2026-09-02T13:40:00Z",
  },
  {
    id: "u-009",
    firstName: "Larissa",
    lastName: "Kamga",
    email: "l.kamga@iufip.edu",
    role: "STUDENT",
    status: "ACTIVE",
    lastLoginAt: "2026-12-12T20:05:00Z",
    createdAt: "2026-10-05T09:00:00Z",
  },
  {
    id: "u-010",
    firstName: "",
    lastName: "",
    email: "b.tabi@example.com",
    role: "APPLICANT",
    status: "ACTIVE",
    lastLoginAt: "2026-12-13T06:58:00Z",
    createdAt: "2026-12-12T15:30:00Z",
  },
];

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

function findOr404(id: string): User {
  const user = mockUsers.find((u) => u.id === id);
  if (!user) throw new ApiError(404, "User not found");
  return user;
}

async function mockList(params: UserListParams): Promise<PagedResponse<User>> {
  await delay();
  const q = params.search?.trim().toLowerCase();
  const filtered = mockUsers.filter((u) => {
    if (params.status && u.status !== params.status) return false;
    if (params.role && u.role !== params.role) return false;
    if (
      q &&
      !`${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(q)
    )
      return false;
    return true;
  });
  const start = (params.page - 1) * params.limit;
  return {
    data: filtered.slice(start, start + params.limit),
    page: params.page,
    limit: params.limit,
    total: filtered.length,
  };
}

async function mockInvite(input: InviteUserInput): Promise<User> {
  await delay();
  if (
    mockUsers.some((u) => u.email.toLowerCase() === input.email.toLowerCase())
  ) {
    throw new ApiError(409, "A user with this email already exists");
  }
  const user: User = {
    id: crypto.randomUUID(),
    firstName: "",
    lastName: "",
    email: input.email,
    role: input.role,
    status: "INVITED",
    lastLoginAt: null,
    createdAt: new Date().toISOString(),
  };
  mockUsers = [user, ...mockUsers];
  return user;
}

async function mockUpdateRole(id: string, role: User["role"]): Promise<User> {
  await delay();
  const user = findOr404(id);
  user.role = role;
  return user;
}

async function mockSetStatus(
  id: string,
  status: User["status"]
): Promise<User> {
  await delay();
  const user = findOr404(id);
  if (user.status === status)
    throw new ApiError(409, `User is already ${status.toLowerCase()}`);
  user.status = status;
  return user;
}

async function mockResendInvitation(id: string): Promise<void> {
  await delay();
  const user = findOr404(id);
  if (user.status !== "INVITED")
    throw new ApiError(409, "Invitation is not pending for this user");
}

/* --------------------------------- Service --------------------------------- */

function qs(params: UserListParams): string {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  sp.set("limit", String(params.limit));
  if (params.search) sp.set("search", params.search);
  if (params.status) sp.set("status", params.status);
  if (params.role) sp.set("role", params.role);
  return sp.toString();
}

export const usersService = {
  list: (params: UserListParams) =>
    USE_API_MOCKS
      ? mockList(params)
      : apiClient<PagedResponse<User>>(`/users?${qs(params)}`),

  invite: (input: InviteUserInput) =>
    USE_API_MOCKS
      ? mockInvite(input)
      : apiClient<User>("/users/invite", {
          method: "POST",
          body: JSON.stringify(input),
        }),

  updateRole: (id: string, role: User["role"]) =>
    USE_API_MOCKS
      ? mockUpdateRole(id, role)
      : apiClient<User>(`/users/${id}`, {
          method: "PATCH",
          body: JSON.stringify({ role }),
        }),

  deactivate: (id: string) =>
    USE_API_MOCKS
      ? mockSetStatus(id, "DEACTIVATED")
      : apiClient<User>(`/users/${id}/deactivate`, { method: "POST" }),

  reactivate: (id: string) =>
    USE_API_MOCKS
      ? mockSetStatus(id, "ACTIVE")
      : apiClient<User>(`/users/${id}/reactivate`, { method: "POST" }),

  resendInvitation: (id: string) =>
    USE_API_MOCKS
      ? mockResendInvitation(id)
      : apiClient<void>(`/users/${id}/resend-invitation`, { method: "POST" }),
};
