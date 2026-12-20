"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { useNotifications } from "../hooks/use-notifications";
import type { AppNotification, NotificationCategory } from "../types";
import { formatDateTime } from "../utils";

const CATEGORY_VARIANTS: Record<NotificationCategory, BadgeVariant> = {
  ANNOUNCEMENT: "info",
  APPLICATION: "neutral",
  REGISTRATION: "success",
  TRANSFER: "warning",
  SYSTEM: "neutral",
};

type NotificationFilter = "all" | "unread";

export function NotificationCentre() {
  const t = useTranslations("notifications");
  const locale = useLocale();
  const toast = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filter: NotificationFilter =
    searchParams.get("filter") === "unread" ? "unread" : "all";

  const { data, isLoading, hasError, refetch, markRead, markAllRead } =
    useNotifications();
  const [readingId, setReadingId] = React.useState<string | null>(null);
  const [markingAll, setMarkingAll] = React.useState(false);

  const unreadCount = React.useMemo(
    () => data.filter((item) => !item.readAt).length,
    [data]
  );
  const visible = React.useMemo(
    () =>
      filter === "unread" ? data.filter((item) => !item.readAt) : data,
    [data, filter]
  );

  const updateFilter = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "unread") params.set("filter", "unread");
    else params.delete("filter");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const handleMarkRead = async (notification: AppNotification) => {
    setReadingId(notification.id);
    try {
      await markRead(notification.id);
      toast({ variant: "success", title: t("readSuccess") });
      refetch();
    } catch {
      toast({ variant: "error", title: t("readError") });
    } finally {
      setReadingId(null);
    }
  };

  const handleMarkAllRead = async () => {
    setMarkingAll(true);
    try {
      await markAllRead();
      toast({ variant: "success", title: t("readAllSuccess") });
      refetch();
    } catch {
      toast({ variant: "error", title: t("readAllError") });
    } finally {
      setMarkingAll(false);
    }
  };

  const mutationInProgress = markingAll || readingId !== null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("description")}
          </p>
        </div>
        <Button
          variant="secondary"
          loading={markingAll}
          disabled={isLoading || unreadCount === 0 || mutationInProgress}
          onClick={() => void handleMarkAllRead()}
        >
          {t("markAllRead")}
        </Button>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="w-full sm:w-[240px]">
          <Select
            label={t("filterLabel")}
            value={filter}
            onValueChange={updateFilter}
            options={[
              { value: "all", label: t("filterAll") },
              { value: "unread", label: t("filterUnread") },
            ]}
          />
        </div>
        <p
          aria-live="polite"
          className="text-sm text-[var(--iufip-text-secondary)]"
        >
          {t("unreadCount", { count: unreadCount })}
        </p>
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : isLoading && data.length === 0 ? (
        <LoadingSkeleton rows={4} />
      ) : visible.length === 0 ? (
        <EmptyState
          title={
            filter === "unread" && data.length > 0
              ? t("emptyUnreadTitle")
              : t("emptyTitle")
          }
          description={
            filter === "unread" && data.length > 0
              ? t("emptyUnreadDescription")
              : t("emptyDescription")
          }
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((notification) => {
            const isUnread = !notification.readAt;
            return (
              <li key={notification.id}>
                <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
                  <div className="flex min-w-0 gap-3">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full",
                        isUnread
                          ? "bg-[var(--iufip-blue)]"
                          : "bg-transparent"
                      )}
                    />
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={CATEGORY_VARIANTS[notification.category]}>
                          {t(`category.${notification.category}`)}
                        </Badge>
                        {isUnread && (
                          <span className="text-xs font-medium text-[var(--iufip-blue)]">
                            {t("unreadLabel")}
                          </span>
                        )}
                        <h2
                          className={cn(
                            "text-sm",
                            isUnread
                              ? "font-semibold text-[var(--iufip-text)]"
                              : "font-medium text-[var(--iufip-text-secondary)]"
                          )}
                        >
                          {notification.title}
                        </h2>
                      </div>
                      <p className="text-sm text-[var(--iufip-text-secondary)]">
                        {notification.body}
                      </p>
                      <p className="text-xs text-[var(--iufip-text-muted)]">
                        {formatDateTime(notification.createdAt, locale)}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 sm:pl-4">
                    {isUnread ? (
                      <Button
                        size="sm"
                        variant="secondary"
                        loading={readingId === notification.id}
                        disabled={
                          markingAll ||
                          (readingId !== null && readingId !== notification.id)
                        }
                        onClick={() => void handleMarkRead(notification)}
                      >
                        {t("markRead")}
                      </Button>
                    ) : (
                      <span className="text-xs font-medium text-[var(--iufip-text-muted)]">
                        {t("readLabel")}
                      </span>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
