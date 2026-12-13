"use client";

import * as React from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { curriculumService } from "../services/curriculum-service";
import type { CurriculumResponse } from "../types";

export function useCurriculum() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const departmentId = searchParams.get("departmentId") || "";
  const level = searchParams.get("level") || "";

  const [data, setData] = React.useState<CurriculumResponse | null>(null);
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

  const fetchCourses = React.useCallback(async () => {
    try {
      const res = await curriculumService.list({ departmentId, level });
      setData(res);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, [departmentId, level]);

  React.useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchCourses();
    });
    return () => { active = false; };
  }, [fetchCourses]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchCourses();
  }, [fetchCourses]);

  return { data, isLoading, hasError, departmentId, level, updateParams, refetch };
}
