export type AuditAction =
  | "USER_INVITED"
  | "USER_ROLE_CHANGED"
  | "USER_DEACTIVATED"
  | "USER_REACTIVATED"
  | "LOGIN_SUCCESS"
  | "LOGIN_FAILED"
  | "PASSWORD_RESET";

export interface AuditLogEntry {
  id: string;
  action: AuditAction;
  actorName: string;
  actorEmail: string;
  targetName?: string;
  targetEmail?: string;
  timestamp: string;
  ipAddress?: string;
}

export interface AuditLogResponse {
  data: AuditLogEntry[];
  total: number;
  page: number;
  limit: number;
}
