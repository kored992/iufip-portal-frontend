"use client";

import * as React from "react";
import { academicYearsService } from "../services/academic-years-service";
import type { AcademicYear } from "../types";

export function useAcademicYears() {
  const [data, setData] = React.useState<AcademicYear[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const fetchYears = React.useCallback(async () => {
    try {
      const res = await academicYearsService.list();
      setData(res.data);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    // Wrap in Promise.resolve to satisfy React 19 linter
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchYears();
    });
    return () => { active = false; };
  }, [fetchYears]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchYears();
  }, [fetchYears]);

  return { data, isLoading, hasError, refetch };
}
