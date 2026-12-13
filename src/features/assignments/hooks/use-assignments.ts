"use client";

import * as React from "react";
import { assignmentsService } from "../services/assignments-service";
import type { AssignmentResponse } from "../types";

export function useAssignments() {
  const [data, setData] = React.useState<AssignmentResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const fetchAssignments = React.useCallback(async () => {
    try {
      const res = await assignmentsService.list();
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
      if (active) fetchAssignments();
    });
    return () => { active = false; };
  }, [fetchAssignments]);

  const refetch = React.useCallback(async () => {
    setIsLoading(true);
    await fetchAssignments();
  }, [fetchAssignments]);

  return { data, isLoading, hasError, refetch };
}
