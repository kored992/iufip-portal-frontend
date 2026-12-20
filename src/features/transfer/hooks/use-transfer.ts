"use client";

import * as React from "react";
import { transferService } from "../services/transfer-service";
import type {
  TransferDecision,
  TransferRequest,
  TransferRequestInput,
  TransferRequestStatus,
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

export function useTransferRequests(
  status: TransferRequestStatus | "ALL"
) {
  const load = React.useCallback(
    () => transferService.listRequests(status),
    [status]
  );
  const requests = useList<TransferRequest>(load);

  const decideRequest = React.useCallback(
    (id: string, decision: TransferDecision, reason: string) =>
      transferService.decideRequest(id, decision, reason),
    []
  );

  return { ...requests, decideRequest };
}

export function useMyTransferRequests() {
  const load = React.useCallback(
    () => transferService.listMyRequests(),
    []
  );
  const requests = useList<TransferRequest>(load);

  const submitRequest = React.useCallback(
    (input: TransferRequestInput) => transferService.createRequest(input),
    []
  );

  return { ...requests, submitRequest };
}
