"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { WORKSPACE_USER_NAMES } from "@/config/workspaces";
import type { UserRole } from "@/lib/auth/roles";
import { AppShell } from "./app-shell";

function resolveContext(pathname: string) {
  if (pathname.includes("/teacher")) {
    return { role: "TEACHER" as UserRole, section: pathname.split("/")[3] };
  }
  return { role: "TECH_ADMIN" as UserRole, section: undefined };
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const { role, section } = React.useMemo(
    () => resolveContext(pathname),
    [pathname]
  );

  const breadcrumbs =
    role === "TEACHER"
      ? [
          { label: tNav("teacherDashboard"), href: "/teacher" },
          ...(section === "subjects"
            ? [{ label: tNav("mySubjects") }]
            : section === "classes"
              ? [{ label: tNav("classLists") }]
              : []),
        ]
      : [{ label: tNav("dashboard"), href: "/dashboard" }];

  return (
    <AppShell
      userRole={role}
      userName={WORKSPACE_USER_NAMES[role] ?? "Admin User"}
      breadcrumbs={breadcrumbs}
    >
      {children}
    </AppShell>
  );
}
