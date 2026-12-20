// PROVISIONAL TYPES - Announcement payload contracts are inventory-only in
// docs/contracts/openapi.yaml and must be confirmed with the backend.
import type { UserRole } from "@/lib/auth/roles";

export type AnnouncementAudience = "ALL" | UserRole;
export type AnnouncementStatus = "DRAFT" | "PUBLISHED";

export interface Announcement {
  id: string;
  title: string;
  body: string;
  audiences: AnnouncementAudience[];
  status: AnnouncementStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface AnnouncementInput {
  title: string;
  body: string;
  audiences: AnnouncementAudience[];
}

export interface AnnouncementListResponse<T> {
  data: T[];
  total: number;
}
