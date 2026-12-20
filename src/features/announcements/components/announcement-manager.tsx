"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { useAnnouncements } from "../hooks/use-announcements";
import type { Announcement, AnnouncementStatus } from "../types";
import { formatDateTime } from "../utils";
import { AnnouncementComposerDialog } from "./announcement-composer-dialog";
import { PublishAnnouncementDialog } from "./publish-announcement-dialog";

const STATUS_VARIANTS: Record<AnnouncementStatus, BadgeVariant> = {
  DRAFT: "neutral",
  PUBLISHED: "success",
};

export function AnnouncementManager() {
  const t = useTranslations("announcements");
  const tRoles = useTranslations("roles");
  const locale = useLocale();
  const toast = useToast();
  const {
    data,
    isLoading,
    hasError,
    refetch,
    createAnnouncement,
    updateAnnouncement,
    publishAnnouncement,
  } = useAnnouncements();

  const [createOpen, setCreateOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Announcement | null>(null);
  const [publishTarget, setPublishTarget] =
    React.useState<Announcement | null>(null);

  const formatAudiences = (audiences: Announcement["audiences"]) =>
    audiences
      .map((audience) =>
        audience === "ALL" ? t("audienceAll") : tRoles(audience)
      )
      .join(", ");

  const columns: ColumnDef<Announcement>[] = [
    {
      key: "title",
      header: t("colTitle"),
      className: "min-w-[280px] py-3",
      cell: (announcement) => (
        <div>
          <p className="font-medium leading-5">{announcement.title}</p>
          <p className="mt-1 line-clamp-2 max-w-[520px] text-xs leading-[18px] text-[var(--iufip-text-secondary)]">
            {announcement.body}
          </p>
        </div>
      ),
    },
    {
      key: "audience",
      header: t("colAudience"),
      className: "py-3",
      cell: (announcement) => (
        <span className="text-xs leading-[18px] text-[var(--iufip-text-secondary)]">
          {formatAudiences(announcement.audiences)}
        </span>
      ),
    },
    {
      key: "status",
      header: t("colStatus"),
      className: "whitespace-nowrap py-3",
      cell: (announcement) => (
        <Badge variant={STATUS_VARIANTS[announcement.status]}>
          {t(`status.${announcement.status}`)}
        </Badge>
      ),
    },
    {
      key: "updatedAt",
      header: t("colUpdated"),
      className: "whitespace-nowrap py-3",
      cell: (announcement) =>
        formatDateTime(
          announcement.publishedAt ?? announcement.updatedAt,
          locale
        ),
    },
    {
      key: "actions",
      header: t("colActions"),
      className: "whitespace-nowrap py-3",
      cell: (announcement) =>
        announcement.status === "DRAFT" ? (
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEditing(announcement)}
            >
              {t("edit")}
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setPublishTarget(announcement)}
            >
              {t("publish")}
            </Button>
          </div>
        ) : (
          <span className="text-[var(--iufip-text-muted)]">—</span>
        ),
    },
  ];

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
        <Button variant="create" onClick={() => setCreateOpen(true)}>
          {t("create")}
        </Button>
      </div>

      {hasError ? (
        <ErrorState title={t("listLoadError")} onRetry={refetch} />
      ) : (
        <DataTable<Announcement>
          columns={columns}
          rows={data}
          rowKey={(announcement) => announcement.id}
          loading={isLoading}
          emptyTitle={t("listEmpty")}
          emptyDescription={t("listEmptyDescription")}
        />
      )}

      {(createOpen || editing !== null) && (
        <AnnouncementComposerDialog
          record={editing}
          onClose={() => {
            setCreateOpen(false);
            setEditing(null);
          }}
          onCreate={createAnnouncement}
          onUpdate={updateAnnouncement}
          onSaved={(_announcement, mode) => {
            toast({
              variant: "success",
              title: mode === "created" ? t("created") : t("updated"),
            });
            refetch();
          }}
        />
      )}

      {publishTarget && (
        <PublishAnnouncementDialog
          announcement={publishTarget}
          onClose={() => setPublishTarget(null)}
          onPublish={publishAnnouncement}
          onPublished={() => {
            toast({ variant: "success", title: t("publishSuccess") });
            setPublishTarget(null);
            refetch();
          }}
        />
      )}
    </div>
  );
}
