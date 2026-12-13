"use client";

import * as React from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { teachersService } from "../services/teachers-service";
import type { TeacherResponse } from "../types";

export function useTeachers() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") || "1");
  const limit = Number(searchParams.get("limit") || "25");
  const search = searchParams.get("search") || "";

  const [data, setData] = React.useState<TeacherResponse | null>(null);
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

  const fetchTeachers = React.useCallback(async () => {
    try {
      const res = await teachersService.list({ page, limit, search });
      setData(res);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, search]);

  React.useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchTeachers();
    });
    return () => { active = false; };
  }, [fetchTeachers]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchTeachers();
  }, [fetchTeachers]);

  return { data, isLoading, hasError, page, limit, search, updateParams, refetch };
}
