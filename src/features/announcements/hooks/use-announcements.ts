"use client";

import * as React from "react";
import { announcementService } from "../services/announcement-service";
import type { Announcement, AnnouncementInput } from "../types";

interface ListState<T> {
  data: T[];
  isLoading: boolean;
  hasError: boolean;
}

export function useAnnouncements() {
  const load = React.useCallback(
    () => announcementService.listAnnouncements(),
    []
  );
  const [state, setState] = React.useState<ListState<Announcement>>({
    data: [],
    isLoading: true,
    hasError: false,
  });
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    const run = async () => {
      await Promise.resolve();
      setState((prev) => ({ ...prev, isLoading: true, hasError: false }));

      try {
        const response = await load();
        if (active) {
          setState({
            data: response.data,
            isLoading: false,
            hasError: false,
          });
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
  }, [load, reloadKey]);

  const refetch = React.useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const createAnnouncement = React.useCallback(
    (input: AnnouncementInput) =>
      announcementService.createAnnouncement(input),
    []
  );

  const updateAnnouncement = React.useCallback(
    (id: string, input: AnnouncementInput) =>
      announcementService.updateAnnouncement(id, input),
    []
  );

  const publishAnnouncement = React.useCallback(
    (id: string) => announcementService.publishAnnouncement(id),
    []
  );

  return {
    ...state,
    refetch,
    createAnnouncement,
    updateAnnouncement,
    publishAnnouncement,
  };
}
