import { USE_API_MOCKS } from "@/config/api";
import { ApiError, apiClient } from "@/lib/api/clients";
import type { AppNotification, NotificationListResponse } from "../types";

// PROVISIONAL MOCKS - Endpoints are inventory-only; payload contracts pending review.
let mockNotifications: AppNotification[] = [
  {
    id: "nt-1",
    category: "REGISTRATION",
    title: "Re-registration window is open",
    body: "Submit your re-registration request for 2026-2027 before 15 January 2027.",
    createdAt: "2026-12-18T08:30:00Z",
  },
  {
    id: "nt-2",
    category: "TRANSFER",
    title: "Transfer request received",
    body: "Your program-change request for AHRM L1 is awaiting review by Academic Affairs.",
    createdAt: "2026-12-18T09:16:00Z",
  },
  {
    id: "nt-3",
    category: "ANNOUNCEMENT",
    title: "Portal maintenance on Sunday",
    body: "The portal will be unavailable from 22:00 to 23:30 on Sunday for scheduled maintenance.",
    createdAt: "2026-12-17T16:05:00Z",
  },
  {
    id: "nt-4",
    category: "APPLICATION",
    title: "Application documents verified",
    body: "All required documents for your application have been verified by Admissions.",
    createdAt: "2026-12-14T11:20:00Z",
    readAt: "2026-12-14T12:00:00Z",
  },
  {
    id: "nt-5",
    category: "SYSTEM",
    title: "Welcome to the IUFIP portal",
    body: "Keep your profile details up to date and check notifications regularly.",
    createdAt: "2026-12-10T09:00:00Z",
    readAt: "2026-12-10T09:30:00Z",
  },
];

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

function findNotificationOr404(id: string): AppNotification {
  const notification = mockNotifications.find((item) => item.id === id);
  if (!notification) throw new ApiError(404, "Notification not found");
  return notification;
}

async function mockListNotifications(
  search?: string
): Promise<NotificationListResponse<AppNotification>> {
  await delay();
  const normalized = search?.trim().toLowerCase();
  const filtered = normalized
    ? mockNotifications.filter(
        (item) =>
          item.title.toLowerCase().includes(normalized) ||
          item.body.toLowerCase().includes(normalized)
      )
    : mockNotifications;
  return { data: filtered, total: filtered.length };
}

async function mockMarkNotificationRead(id: string): Promise<AppNotification> {
  await delay();
  const existing = findNotificationOr404(id);
  if (existing.readAt) return existing;
  const updated: AppNotification = {
    ...existing,
    readAt: new Date().toISOString(),
  };
  mockNotifications = mockNotifications.map((item) =>
    item.id === id ? updated : item
  );
  return updated;
}

async function mockMarkAllNotificationsRead(): Promise<void> {
  await delay();
  const now = new Date().toISOString();
  mockNotifications = mockNotifications.map((item) =>
    item.readAt ? item : { ...item, readAt: now }
  );
}

export const notificationService = {
  listNotifications: (search?: string) =>
    USE_API_MOCKS
      ? mockListNotifications(search)
      : apiClient<NotificationListResponse<AppNotification>>(
          search?.trim()
            ? `/notifications?search=${encodeURIComponent(search.trim())}`
            : "/notifications"
        ),

  markNotificationRead: (id: string) =>
    USE_API_MOCKS
      ? mockMarkNotificationRead(id)
      : apiClient<AppNotification>(
          `/notifications/${encodeURIComponent(id)}/read`,
          { method: "PATCH" }
        ),

  markAllNotificationsRead: () =>
    USE_API_MOCKS
      ? mockMarkAllNotificationsRead()
      : apiClient<void>("/notifications/read-all", { method: "POST" }),
};
