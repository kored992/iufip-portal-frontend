"use client";

import { ErrorState } from "@/components/feedback/state-views";
import { useToast } from "@/components/feedback/toast";
import { DataTable, type ColumnDef } from "@/components/tables/data-table";
import { Pagination } from "@/components/tables/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useUsers } from "@/features/users/hooks/use-users";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";
import { usersService } from "../services/users-services";
import type { User } from "../types";
import { ConfirmStatusDialog } from "./confirm-status-dialog";
import { EditRoleDialog } from "./edit-role-dialog";
import { InviteUserDialog } from "./invite-user-dialog";

const STATUS_VARIANTS = {
  ACTIVE: "success",
  INVITED: "warning",
  DEACTIVATED: "neutral",
} as const;
const ROLE_OPTIONS = [
  "APPLICANT",
  "STUDENT",
  "TEACHER",
  "ADMISSIONS",
  "ACADEMIC_AFFAIRS",
  "ACCOUNTING",
  "MANAGEMENT",
  "TECH_ADMIN",
] as const;
const STATUS_OPTIONS = ["ACTIVE", "INVITED", "DEACTIVATED"] as const;

export function UsersManager() {
  const t = useTranslations("users");
  const tRoles = useTranslations("roles");
  const tStatus = useTranslations("status");
  const tCommon = useTranslations("common");

  const locale = useLocale();
  const pushToast = useToast();
  const toast = Object.assign(pushToast, { push: pushToast });
  const {
    data,
    isLoading,
    hasError,
    page,
    limit,
    search,
    status,
    role,
    updateParams,
    refetch,
  } = useUsers();

  const [searchInput, setSearchInput] = React.useState(search);
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<User | null>(null);
  const [confirm, setConfirm] = React.useState<{
    user: User;
    action: "deactivate" | "reactivate";
  } | null>(null);

  // 300ms debounce on search, reset to page 1 (design system spec)
  React.useEffect(() => {
    // If the user just cleared the search, update immediately
    if (searchInput === "") {
      if (search !== "") updateParams({ search: "", page: "1" });
      return;
    }
    // Otherwise, debounce
    const id = setTimeout(() => {
      if (searchInput !== search) {
        updateParams({ search: searchInput, page: "1" });
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchInput, search, updateParams]);

  const displayName = (u: User) =>
    `${u.firstName} ${u.lastName}`.trim() || u.email;
  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));

  const handleResend = async (u: User) => {
    try {
      await usersService.resendInvitation(u.id);
      toast.push({
        variant: "success",
        title: t("resendSuccess", { email: u.email }),
      });
    } catch {
      toast.push({ variant: "error", title: tCommon("error") });
    }
  };

  const columns: ColumnDef<User>[] = [
    {
      key: "name",
      header: t("colName"),
      cell: (u) => <span className="font-medium">{displayName(u)}</span>,
    },
    { key: "email", header: t("colEmail"), cell: (u) => u.email },
    {
      key: "role",
      header: t("colRole"),
      cell: (u) => <Badge variant="info">{tRoles(u.role)}</Badge>,
    },
    {
      key: "status",
      header: t("colStatus"),
      cell: (u) => (
        <Badge variant={STATUS_VARIANTS[u.status]}>{tStatus(u.status)}</Badge>
      ),
    },
    {
      key: "lastLogin",
      header: t("colLastLogin"),
      cell: (u) =>
        u.lastLoginAt ? formatDate(u.lastLoginAt) : t("neverLoggedIn"),
    },
    {
      key: "actions",
      header: t("colActions"),
      cell: (u) => (
        <div className="flex items-center gap-1">
          <Button size="sm" variant="ghost" onClick={() => setEditing(u)}>
            {t("editRole")}
          </Button>
          {u.status === "DEACTIVATED" ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setConfirm({ user: u, action: "reactivate" })}
            >
              {t("reactivate")}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              className="text-[var(--iufip-error)] hover:bg-[var(--iufip-error-tint)]"
              onClick={() => setConfirm({ user: u, action: "deactivate" })}
            >
              {t("deactivate")}
            </Button>
          )}
          {u.status === "INVITED" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => void handleResend(u)}
            >
              {t("resendInvitation")}
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            {t("title")}
          </h1>
          <p className="mt-1 text-sm text-[var(--iufip-text-secondary)]">
            {t("description")}
          </p>
        </div>
        <Button variant="create" size="md" onClick={() => setInviteOpen(true)}>
          {t("invite")}
        </Button>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="w-full sm:w-[320px]">
          <Input
            type="search"
            placeholder={t("searchPlaceholder")}
            className="rounded-full"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label={t("searchPlaceholder")}
          />
        </div>
        <Select
          className="w-full sm:w-[180px]"
          aria-label={t("statusLabel")}
          value={status}
          onValueChange={(v) => updateParams({ status: v, page: "1" })}
          options={STATUS_OPTIONS.map((s) => ({ value: s, label: tStatus(s) }))}
          placeholder={t("allStatuses")}
        />
        <Select
          className="w-full sm:w-[220px]"
          aria-label={t("roleLabel")}
          value={role}
          onValueChange={(v) => updateParams({ role: v, page: "1" })}
          options={ROLE_OPTIONS.map((r) => ({ value: r, label: tRoles(r) }))}
          placeholder={t("allRoles")}
        />
      </div>

      {hasError ? (
        <ErrorState title={t("loadError")} onRetry={refetch} />
      ) : (
        <>
          <DataTable<User>
            columns={columns}
            rows={data?.data ?? []}
            rowKey={(u) => u.id}
            loading={isLoading}
            emptyTitle={t("emptyUsers")}
            emptyDescription={t("emptyUsersDescription")}
          />
          {data && data.total > 0 && (
            <Pagination
              page={page}
              limit={limit}
              total={data.total}
              onPageChange={(p) => updateParams({ page: String(p) })}
              onLimitChange={(l) =>
                updateParams({ limit: String(l), page: "1" })
              }
            />
          )}
        </>
      )}

      <InviteUserDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onInvited={(email) => {
          toast.push({
            variant: "success",
            title: t("inviteSuccess", { email }),
          });
          refetch();
        }}
      />
      <EditRoleDialog
        user={editing}
        onClose={() => setEditing(null)}
        onSaved={(u) => {
          toast.push({
            variant: "success",
            title: t("roleUpdated", { name: displayName(u) }),
          });
          refetch();
        }}
      />
      <ConfirmStatusDialog
        user={confirm?.user ?? null}
        action={confirm?.action ?? null}
        onClose={() => setConfirm(null)}
        onDone={(u) => {
          toast.push({
            variant: "success",
            title:
              u.status === "DEACTIVATED"
                ? t("userDeactivated", { name: displayName(u) })
                : t("userReactivated", { name: displayName(u) }),
          });
          refetch();
        }}
      />
    </div>
  );
}
