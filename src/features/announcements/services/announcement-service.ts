import { USE_API_MOCKS } from "@/config/api";
import { ApiError, apiClient } from "@/lib/api/clients";
import type {
  Announcement,
  AnnouncementInput,
  AnnouncementListResponse,
} from "../types";

// PROVISIONAL MOCKS - Endpoints are inventory-only; payload contracts pending review.
let mockAnnouncements: Announcement[] = [
  {
    id: "ann-1",
    title: "Re-registration window now open",
    body: "The re-registration window for 2026-2027 is open until 15 January 2027. Sign in to your student workspace to submit your request.",
    audiences: ["STUDENT"],
    status: "PUBLISHED",
    createdAt: "2026-12-15T08:00:00Z",
    updatedAt: "2026-12-15T08:00:00Z",
    publishedAt: "2026-12-15T08:00:00Z",
  },
  {
    id: "ann-2",
    title: "Portal maintenance on Sunday",
    body: "The IUFIP portal will be unavailable on Sunday from 22:00 to 23:30 for scheduled maintenance.",
    audiences: ["ALL"],
    status: "PUBLISHED",
    createdAt: "2026-12-17T14:20:00Z",
    updatedAt: "2026-12-17T16:05:00Z",
    publishedAt: "2026-12-17T16:05:00Z",
  },
  {
    id: "ann-3",
    title: "Semester 2 course registration reminder",
    body: "Students are reminded to confirm their course choices before the start of Semester 2.",
    audiences: ["STUDENT"],
    status: "DRAFT",
    createdAt: "2026-12-18T10:10:00Z",
    updatedAt: "2026-12-18T10:10:00Z",
  },
  {
    id: "ann-4",
    title: "Grade submission deadline",
    body: "Teaching staff should submit Semester 1 grades in the teacher workspace by 20 December 2026.",
    audiences: ["TEACHER"],
    status: "DRAFT",
    createdAt: "2026-12-18T13:45:00Z",
    updatedAt: "2026-12-18T15:30:00Z",
  },
];

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

function findAnnouncementOr404(id: string): Announcement {
  const announcement = mockAnnouncements.find((item) => item.id === id);
  if (!announcement) throw new ApiError(404, "Announcement not found");
  return announcement;
}

function normalizeInput(input: AnnouncementInput): AnnouncementInput {
  const title = input.title.trim();
  const body = input.body.trim();
  const audiences = Array.from(new Set(input.audiences));
  if (!title) throw new ApiError(422, "An announcement title is required");
  if (!body) throw new ApiError(422, "An announcement message is required");
  if (audiences.length === 0) {
    throw new ApiError(422, "At least one audience is required");
  }
  if (audiences.includes("ALL") && audiences.length > 1) {
    throw new ApiError(422, "All users cannot be combined with specific roles");
  }
  return { title, body, audiences };
}

async function mockListAnnouncements(): Promise<
  AnnouncementListResponse<Announcement>
> {
  await delay();
  return { data: mockAnnouncements, total: mockAnnouncements.length };
}

async function mockCreateAnnouncement(
  input: AnnouncementInput
): Promise<Announcement> {
  await delay();
  const normalized = normalizeInput(input);
  const now = new Date().toISOString();
  const announcement: Announcement = {
    id: crypto.randomUUID(),
    ...normalized,
    status: "DRAFT",
    createdAt: now,
    updatedAt: now,
  };
  mockAnnouncements = [announcement, ...mockAnnouncements];
  return announcement;
}

async function mockUpdateAnnouncement(
  id: string,
  input: AnnouncementInput
): Promise<Announcement> {
  await delay();
  const existing = findAnnouncementOr404(id);
  if (existing.status !== "DRAFT") {
    throw new ApiError(409, "Only draft announcements can be edited");
  }
  const normalized = normalizeInput(input);
  const updated: Announcement = {
    ...existing,
    ...normalized,
    updatedAt: new Date().toISOString(),
  };
  mockAnnouncements = mockAnnouncements.map((item) =>
    item.id === id ? updated : item
  );
  return updated;
}

async function mockPublishAnnouncement(id: string): Promise<Announcement> {
  await delay();
  const existing = findAnnouncementOr404(id);
  if (existing.status !== "DRAFT") {
    throw new ApiError(409, "Announcement has already been published");
  }
  const now = new Date().toISOString();
  const updated: Announcement = {
    ...existing,
    status: "PUBLISHED",
    updatedAt: now,
    publishedAt: now,
  };
  mockAnnouncements = mockAnnouncements.map((item) =>
    item.id === id ? updated : item
  );
  return updated;
}

export const announcementService = {
  listAnnouncements: () =>
    USE_API_MOCKS
      ? mockListAnnouncements()
      : apiClient<AnnouncementListResponse<Announcement>>("/announcements"),

  getAnnouncement: (id: string) =>
    USE_API_MOCKS
      ? Promise.resolve().then(() => findAnnouncementOr404(id))
      : apiClient<Announcement>(
          `/announcements/${encodeURIComponent(id)}`
        ),

  createAnnouncement: (input: AnnouncementInput) =>
    USE_API_MOCKS
      ? mockCreateAnnouncement(input)
      : apiClient<Announcement>("/announcements", {
          method: "POST",
          body: JSON.stringify(input),
        }),

  updateAnnouncement: (id: string, input: AnnouncementInput) =>
    USE_API_MOCKS
      ? mockUpdateAnnouncement(id, input)
      : apiClient<Announcement>(
          `/announcements/${encodeURIComponent(id)}`,
          {
            method: "PATCH",
            body: JSON.stringify(input),
          }
        ),

  publishAnnouncement: (id: string) =>
    USE_API_MOCKS
      ? mockPublishAnnouncement(id)
      : apiClient<Announcement>(
          `/announcements/${encodeURIComponent(id)}/publish`,
          { method: "POST" }
        ),
};
