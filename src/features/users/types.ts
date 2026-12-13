import type { UserRole } from "@/lib/auth/roles";

/**
 * PROVISIONAL MOCK CONTRACT — the /users operations in docs/contracts/openapi.yaml
 * are inventory-only ("payload contract pending; do not generate production
 * clients"). Replace this file with generated types after the M2 contract
 * is peer-reviewed (see docs/contracts/ENDPOINT_INVENTORY.md, M2 block).
 */
export type UserStatus = "ACTIVE" | "INVITED" | "DEACTIVATED";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLoginAt: string | null;
  createdAt: string;
}

export interface UserListParams {
  page: number;
  limit: number;
  search?: string;
  status?: UserStatus | "";
  role?: UserRole | "";
}

export interface PagedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}

export interface InviteUserInput {
  email: string;
  role: UserRole;
}
