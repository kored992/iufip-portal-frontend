"use client";

import * as React from "react";
import { notificationService } from "../services/notification-service";
import type { AppNotification } from "../types";

export function useNotifications() {
  const load = React.useCallback(() => notificationService.listNotifications(), []);
  const [data, setData] = React.useState<AppNotification[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);
  const [reloadKey, setReloadKey] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    const run = async () => {
      await Promise.resolve();
      setIsLoading(true);
      setHasError(false);

      try {
        const response = await load();
        if (active) {
          setData(response.data);
          setIsLoading(false);
        }
      } catch {
        if (active) {
          setData([]);
          setIsLoading(false);
          setHasError(true);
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

  const markRead = React.useCallback(
    (id: string) => notificationService.markNotificationRead(id),
    []
  );

  const markAllRead = React.useCallback(
    () => notificationService.markAllNotificationsRead(),
    []
  );

  return { data, isLoading, hasError, refetch, markRead, markAllRead };
}
