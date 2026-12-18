"use client";

import * as React from "react";
import { teacherWorkspaceService } from "../services/teacher-workspace-service";
import type { ClassStudent, TeachingAssignment } from "../types";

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

export function useMyTeachingAssignments() {
  const load = React.useCallback(
    () => teacherWorkspaceService.listMyAssignments(),
    []
  );
  return useList<TeachingAssignment>(load);
}

export function useClassList(assignmentId: string | null) {
  const load = React.useCallback(() => {
    if (!assignmentId) return Promise.resolve({ data: [] });
    return teacherWorkspaceService.listClassStudents(assignmentId);
  }, [assignmentId]);

  return useList<ClassStudent>(load, Boolean(assignmentId));
}
