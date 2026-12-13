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
    try {
      const res = await auditLogService.list({ page, limit, search, action });
      setData(res);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, search, action]);

  React.useEffect(() => {
    // Wrap in Promise.resolve to satisfy React 19 linter
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchLogs();
    });
    return () => { active = false; };
  }, [fetchLogs]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchLogs();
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
    refetch,
  };
}
