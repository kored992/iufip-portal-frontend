"use client";

import * as React from "react";
import { requirementsService } from "../services/requirements-service";
import type { RequirementsResponse } from "../types";

export function useRequirements() {
  const [data, setData] = React.useState<RequirementsResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const fetchRequirements = React.useCallback(async () => {
    try {
      const res = await requirementsService.list();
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
      if (active) fetchRequirements();
    });
    return () => { active = false; };
  }, [fetchRequirements]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchRequirements();
  }, [fetchRequirements]);

  return { data, isLoading, hasError, refetch };
}
