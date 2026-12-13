"use client";

import * as React from "react";
import { academicStructureService } from "../services/academic-structure-service";
import type { AcademicStructureResponse } from "../types";

export function useAcademicStructure() {
  const [data, setData] = React.useState<AcademicStructureResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const fetchStructure = React.useCallback(async () => {
    try {
      const res = await academicStructureService.getStructure();
      setData(res);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchStructure();
    });
    return () => { active = false; };
  }, [fetchStructure]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchStructure();
  }, [fetchStructure]);

  return { data, isLoading, hasError, refetch };
}
