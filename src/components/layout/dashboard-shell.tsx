"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { WORKSPACE_USER_NAMES } from "@/config/workspaces";
import type { UserRole } from "@/lib/auth/roles";
import { AppShell } from "./app-shell";

interface WorkspaceContext {
  role: UserRole;
  area:
    | "teacher"
    | "student"
    | "admissions"
    | "applicant"
    | "admin"
    | "dashboard"
    | "announcements"
    | "notifications"
    | "reports";
  section?: string;
  subsection?: string;
}

// Presentational role context for the shell only. Never treat path-derived roles
// as authorization; the backend and a server-side session guard must enforce access.
function resolveContext(pathname: string): WorkspaceContext {
  const segments = pathname.split("/");
  const areaSegment = segments[2];
  const section = segments[3];

  if (areaSegment === "teacher") {
    return { role: "TEACHER", area: "teacher", section };
  }
  if (areaSegment === "student") {
    return { role: "STUDENT", area: "student", section };
  }
  if (areaSegment === "admissions") {
    return { role: "ADMISSIONS", area: "admissions", section };
  }
  if (areaSegment === "applicant") {
    return { role: "APPLICANT", area: "applicant", section };
  }
  if (areaSegment === "announcements") {
    return { role: "ADMISSIONS", area: "announcements" };
  }
  if (areaSegment === "notifications") {
    return { role: "ADMISSIONS", area: "notifications" };
  }
  if (areaSegment === "reports") {
    return { role: "ADMISSIONS", area: "reports" };
  }
  if (areaSegment === "dashboard" && section === "admin") {
    return {
      role: "TECH_ADMIN",
      area: "admin",
      section,
      subsection: segments[4],
    };
  }
  return { role: "TECH_ADMIN", area: "dashboard", section: undefined };
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const context = React.useMemo(() => resolveContext(pathname), [pathname]);

  const breadcrumbs = React.useMemo(() => {
    if (context.role === "TEACHER") {
      return [
        { label: tNav("teacherDashboard"), href: "/teacher" },
        ...(context.section === "subjects"
          ? [{ label: tNav("mySubjects") }]
          : context.section === "classes"
            ? [{ label: tNav("classLists") }]
            : []),
      ];
    }

    if (context.role === "STUDENT" && context.section === "re-registration") {
      return [{ label: tNav("myReRegistration") }];
    }

    if (context.role === "STUDENT" && context.section === "transfer") {
      return [{ label: tNav("myTransfer") }];
    }

    if (context.role === "ADMISSIONS" && context.section === "re-registration") {
      return [{ label: tNav("reRegistration") }];
    }

    if (context.role === "ADMISSIONS" && context.section === "transfer") {
      return [{ label: tNav("transfers") }];
    }

    if (context.area === "announcements") {
      return [{ label: tNav("announcements") }];
    }

    if (context.area === "notifications") {
      return [{ label: tNav("notifications") }];
    }

    if (context.area === "reports") {
      return [{ label: tNav("reports") }];
    }

    if (context.area === "admin" && context.subsection === "re-registration") {
      return [
        { label: tNav("dashboard"), href: "/dashboard" },
        { label: tNav("reRegistrationWindows") },
      ];
    }

    return [{ label: tNav("dashboard"), href: "/dashboard" }];
  }, [context, tNav]);

  const roleUserName =
    context.role === "APPLICANT"
      ? tCommon("applicant")
      : context.role === "ADMISSIONS"
        ? tCommon("admissionsOffice")
        : context.role === "TECH_ADMIN"
          ? tCommon("adminUser")
          : WORKSPACE_USER_NAMES[context.role] ?? tCommon("adminUser");

  return (
    <AppShell
      userRole={context.role}
      userName={roleUserName}
      breadcrumbs={breadcrumbs}
    >
      {children}
    </AppShell>
  );
}
