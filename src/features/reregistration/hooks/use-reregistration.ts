"use client";

import * as React from "react";
import { reregistrationService } from "../services/reregistration-service";
import type {
  Decision,
  ReregistrationRequest,
  ReregistrationWindow,
  ReregistrationWindowInput,
  RequestStatus,
} from "../types";

interface ListState<T> {
  data: T[];
  isLoading: boolean;
  hasError: boolean;
}

const EMPTY_STATE: ListState<never> = {
  data: [],
  isLoading: false,
  hasError: false,
};

function useList<T>(
  load: () => Promise<{ data: T[] }>,
  enabled = true
) {
  const [state, setState] = React.useState<ListState<T>>({
    data: [],
    isLoading: enabled,
    hasError: false,
  });
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    if (!enabled) return;

    let active = true;
    const run = async () => {
      await Promise.resolve();
      setState((prev) => ({ ...prev, isLoading: true, hasError: false }));

      try {
        const response = await load();
        if (active) {
          setState({ data: response.data, isLoading: false, hasError: false });
        }
      } catch {
        if (active) {
          setState({ data: [], isLoading: false, hasError: true });
        }
      }
    };

    void run();
    return () => {
      active = false;
    };
  }, [enabled, load, reloadKey]);

  const refetch = React.useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  return { ...(enabled ? state : EMPTY_STATE), refetch };
}

export function useReregistrationWindows() {
  const load = React.useCallback(
    () => reregistrationService.listWindows(),
    []
  );
  const windows = useList<ReregistrationWindow>(load);

  const createWindow = React.useCallback(
    (input: ReregistrationWindowInput) =>
      reregistrationService.createWindow(input),
    []
  );
  const updateWindow = React.useCallback(
    (id: string, input: ReregistrationWindowInput) =>
      reregistrationService.updateWindow(id, input),
    []
  );
  const runEligibility = React.useCallback(
    (id: string) => reregistrationService.runEligibility(id),
    []
  );

  return { ...windows, createWindow, updateWindow, runEligibility };
}

export function useReregistrationRequests(status: RequestStatus | "ALL") {
  const load = React.useCallback(
    () => reregistrationService.listRequests(status),
    [status]
  );
  const requests = useList<ReregistrationRequest>(load);

  const decideRequest = React.useCallback(
    (id: string, decision: Decision, reason: string) =>
      reregistrationService.decideRequest(id, decision, reason),
    []
  );

  return { ...requests, decideRequest };
}

export function useMyReregistration() {
  const loadWindows = React.useCallback(
    () => reregistrationService.listWindows(),
    []
  );
  const loadRequests = React.useCallback(
    () => reregistrationService.listMyRequests(),
    []
  );

  const windows = useList<ReregistrationWindow>(loadWindows);
  const requests = useList<ReregistrationRequest>(loadRequests);

  const submitRequest = React.useCallback(
    (windowId: string) => reregistrationService.createRequest({ windowId }),
    []
  );

  const refetchWindows = windows.refetch;
  const refetchRequests = requests.refetch;
  const refetchAll = React.useCallback(() => {
    refetchWindows();
    refetchRequests();
  }, [refetchRequests, refetchWindows]);

  return {
    windows: windows.data,
    isWindowsLoading: windows.isLoading,
    hasWindowsError: windows.hasError,
    refetchWindows,
    requests: requests.data,
    isRequestsLoading: requests.isLoading,
    hasRequestsError: requests.hasError,
    refetchRequests,
    refetchAll,
    submitRequest,
  };
}
