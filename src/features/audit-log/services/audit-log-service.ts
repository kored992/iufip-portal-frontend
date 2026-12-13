import type { AuditLogEntry, AuditLogResponse } from "../types";

// PROVISIONAL TYPES - Pending contract review per handoff doc
const MOCK_LOGS: AuditLogEntry[] = [
  {
    id: "1",
    action: "USER_INVITED",
    actorName: "Admin User",
    actorEmail: "admin@iufip.edu",
    targetName: "Jane Doe",
    targetEmail: "jane.doe@iufip.edu",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    ipAddress: "192.168.1.1",
  },
  {
    id: "2",
    action: "USER_ROLE_CHANGED",
    actorName: "Super Admin",
    actorEmail: "super@iufip.edu",
    targetName: "John Smith",
    targetEmail: "john.smith@iufip.edu",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    ipAddress: "192.168.1.2",
  },
  {
    id: "3",
    action: "LOGIN_SUCCESS",
    actorName: "Jane Doe",
    actorEmail: "jane.doe@iufip.edu",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    ipAddress: "10.0.0.45",
  },
];

export const auditLogService = {
  async list(params: { page: number; limit: number; search?: string; action?: string }): Promise<AuditLogResponse> {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 500));

    let filtered = MOCK_LOGS;
    
    if (params.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.actorName.toLowerCase().includes(q) ||
          l.actorEmail.toLowerCase().includes(q) ||
          l.targetName?.toLowerCase().includes(q) ||
          l.targetEmail?.toLowerCase().includes(q)
      );
    }

    if (params.action) {
      filtered = filtered.filter((l) => l.action === params.action);
    }

    // Pagination
    const start = (params.page - 1) * params.limit;
    const paginated = filtered.slice(start, start + params.limit);

    return {
      data: paginated,
      total: filtered.length,
      page: params.page,
      limit: params.limit,
    };
  },
};
