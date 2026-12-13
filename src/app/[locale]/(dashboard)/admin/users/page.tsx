"use client";

import { ToastProvider } from "@/components/feedback/toast";
import { AppShell } from "@/components/layout/app-shell";
import { UsersManager } from "@/features/users/components/user-manager";
import { useTranslations } from "next-intl";

export default function AdminUsersPage() {
  const t = useTranslations("nav");
  return (
    <AppShell
      userRole="TECH_ADMIN"
      userName="Technical Administrator"
      breadcrumbs={[{ label: t("users") }]}
    >
      <ToastProvider>
        <UsersManager />
      </ToastProvider>
    </AppShell>
  );
}
