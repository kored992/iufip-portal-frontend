"use client";

import * as React from "react";
import { reportingService } from "../services/reporting-service";
import type { AdmissionsOverview, EnrolmentOverview } from "../types";

interface OverviewState<T> {
  data: T | null;
  isLoading: boolean;
  hasError: boolean;
  isForbidden: boolean;
}

function isForbiddenError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    (error as { status?: unknown }).status === 403
  );
}

function useOverview<T>(load: () => Promise<T>) {
  const [state, setState] = React.useState<OverviewState<T>>({
    data: null,
    isLoading: true,
    hasError: false,
    isForbidden: false,
  });
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    const run = async () => {
      await Promise.resolve();
      setState((prev) => ({
        ...prev,
        isLoading: true,
        hasError: false,
        isForbidden: false,
      }));

      try {
        const data = await load();
        if (active) {
          setState({
            data,
            isLoading: false,
            hasError: false,
            isForbidden: false,
          });
        }
      } catch (error) {
        if (active) {
          setState({
            data: null,
            isLoading: false,
            hasError: true,
            isForbidden: isForbiddenError(error),
          });
        }
      }
    };

    void run();
    return () => {
      active = false;
    };
  }, [load, reloadKey]);

  const refetch = React.useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  return { ...state, refetch };
}

export function useAdmissionsOverview() {
  const load = React.useCallback(
    () => reportingService.getAdmissionsOverview(),
    []
  );
  return useOverview<AdmissionsOverview>(load);
}

export function useEnrolmentsOverview() {
  const load = React.useCallback(
    () => reportingService.getEnrolmentOverview(),
    []
  );
  return useOverview<EnrolmentOverview>(load);
}
