// PROVISIONAL TYPES - Notification payload contracts are inventory-only in
// docs/contracts/openapi.yaml and must be confirmed with the backend.
export type NotificationCategory =
  | "ANNOUNCEMENT"
  | "APPLICATION"
  | "REGISTRATION"
  | "TRANSFER"
  | "SYSTEM";

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  createdAt: string;
  readAt?: string;
}

export interface NotificationListResponse<T> {
  data: T[];
  total: number;
}
