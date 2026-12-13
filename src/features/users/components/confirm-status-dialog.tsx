"use client";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { usersService } from "@/features/users/services/users-services";
import { useTranslations } from "next-intl";
import * as React from "react";
import type { User } from "../types";

export function ConfirmStatusDialog({
  user,
  action,
  onClose,
  onDone,
}: {
  user: User | null;
  action: "deactivate" | "reactivate" | null;
  onClose: () => void;
  onDone: (user: User) => void;
}) {
  const t = useTranslations("users");
  const tCommon = useTranslations("common");
  const [isPending, setIsPending] = React.useState(false);
  const open = Boolean(user && action);

  const handleConfirm = async () => {
    if (!user || !action) return;
    setIsPending(true);
    try {
      const updated =
        action === "deactivate"
          ? await usersService.deactivate(user.id)
          : await usersService.reactivate(user.id);
      onDone(updated);
    } finally {
      setIsPending(false);
      onClose();
    }
  };

  const name = user
    ? `${user.firstName} ${user.lastName}`.trim() || user.email
    : "";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={
        action === "deactivate" ? t("deactivateTitle") : t("reactivateTitle")
      }
      description={
        action === "deactivate"
          ? t("deactivateDescription", { name })
          : t("reactivateDescription", { name })
      }
      size="sm"
      footer={
        <>
          <Button variant="neutral" onClick={onClose}>
            {tCommon("cancel")}
          </Button>
          <Button
            variant={action === "deactivate" ? "destructive" : "workflow"}
            loading={isPending}
            onClick={handleConfirm}
          >
            {action === "deactivate" ? t("deactivate") : t("reactivate")}
          </Button>
        </>
      }
    />
  );
}
