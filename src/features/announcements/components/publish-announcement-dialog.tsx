"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { ApiError } from "@/lib/api/clients";
import type { Announcement } from "../types";

interface PublishAnnouncementDialogProps {
  announcement: Announcement;
  onClose: () => void;
  onPublish: (id: string) => Promise<Announcement>;
  onPublished: (announcement: Announcement) => void;
}

export function PublishAnnouncementDialog({
  announcement,
  onClose,
  onPublish,
  onPublished,
}: PublishAnnouncementDialogProps) {
  const t = useTranslations("announcements");
  const tCommon = useTranslations("common");
  const [isPublishing, setIsPublishing] = React.useState(false);
  const [apiError, setApiError] = React.useState<string | null>(null);

  const handleClose = () => {
    if (isPublishing) return;
    onClose();
  };

  const handlePublish = async () => {
    setApiError(null);
    setIsPublishing(true);
    try {
      const updated = await onPublish(announcement.id);
      onPublished(updated);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setApiError(t("publishConflict"));
      } else {
        setApiError(t("publishError"));
      }
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <Dialog
      open
      onClose={handleClose}
      title={t("publishTitle")}
      description={t("publishDescription", { title: announcement.title })}
      size="sm"
    >
      {apiError ? (
        <p
          role="alert"
          className="text-xs font-medium text-[var(--iufip-error)]"
        >
          {apiError}
        </p>
      ) : (
        <p className="text-sm text-[var(--iufip-text-secondary)]">
          {t("publishHint")}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-3">
        <Button
          type="button"
          variant="ghost"
          disabled={isPublishing}
          onClick={handleClose}
        >
          {tCommon("cancel")}
        </Button>
        <Button
          type="button"
          variant="workflow"
          loading={isPublishing}
          onClick={() => void handlePublish()}
        >
          {t("publishConfirm")}
        </Button>
      </div>
    </Dialog>
  );
}
