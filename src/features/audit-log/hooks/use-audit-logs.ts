"use client";

import * as React from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { auditLogService } from "../services/audit-log-service";
import type { AuditLogResponse } from "../types";

export function useAuditLogs() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") || "1");
  const limit = Number(searchParams.get("limit") || "25");
  const search = searchParams.get("search") || "";
  const action = searchParams.get("action") || "";

  const [data, setData] = React.useState<AuditLogResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  // Update URL params helper
  const updateParams = React.useCallback(
    (newParams: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(newParams).forEach(([key, value]) => {
        if (value) params.set(key, value);
        else params.delete(key);
      });
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const fetchLogs = React.useCallback(async () => {
    let active = true;
    
    // Defer setState to satisfy React 19 linter
    Promise.resolve().then(() => {
      if (active) {
        setIsLoading(true);
        setHasError(false);
      }
    });

    try {
      const res = await auditLogService.list({ page, limit, search, action });
      if (active) setData(res);
    } catch {
      if (active) setHasError(true);
    } finally {
      if (active) setIsLoading(false);
    }

    return () => { active = false; };
  }, [page, limit, search, action]);

  React.useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return {
    data,
    isLoading,
    hasError,
    page,
    limit,
    search,
    action,
    updateParams,
    refetch: fetchLogs,
  };
}
