"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Logout01Icon,
  Menu01Icon,
  Notification01Icon,
  SidebarLeft01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { ROLE_NAV_ITEMS, type UserRole } from "@/lib/auth/roles";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";

interface AppShellProps {
  children: React.ReactNode;
  userRole: UserRole;
  userName: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function AppShell({
  children,
  userRole,
  userName,
  breadcrumbs = [],
}: AppShellProps) {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [logoutOpen, setLogoutOpen] = React.useState(false);

  const navItems = React.useMemo(
    () => ROLE_NAV_ITEMS.filter((item) => item.roles.includes(userRole)),
    [userRole]
  );

  const switchLocale = (nextLocale: "en" | "fr") => {
    const segments = pathname.split("/");
    if (segments[1] === "en" || segments[1] === "fr") {
      segments[1] = nextLocale;
      router.push(segments.join("/"));
    } else {
      router.push(`/${nextLocale}${pathname}`);
    }
  };

  const handleLogout = () => {
    setLogoutOpen(false);
    router.push(`/${locale}/sign-in`);
  };

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-[var(--iufip-navy)] text-white">
      <div className="flex h-16 items-center justify-between px-4">
        {(!collapsed || isMobile) && (
          <span className="text-sm font-semibold tracking-tight text-white">
            {tCommon("institution")}
          </span>
        )}
        {!isMobile && (
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? t("expandSidebar") : t("collapseSidebar")}
            className="rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <HugeiconsIcon icon={SidebarLeft01Icon} size={20} strokeWidth={1.75} />
          </button>
        )}
      </div>

      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 py-2"
        aria-label={t("mainNavigation")}
      >
        {navItems.map((item) => {
          const fullHref = `/${locale}${item.href}`;
          const active = pathname === fullHref || pathname.startsWith(`${fullHref}/`);
          return (
            <Link
              key={item.key}
              href={fullHref}
              onClick={() => isMobile && setMobileOpen(false)}
              className={cn(
                "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors duration-100",
                active
                  ? "bg-[var(--iufip-blue)] text-white"
                  : "text-[#D4E1F5] hover:bg-white/10 hover:text-white"
              )}
            >
              <span className="truncate">
                {collapsed && !isMobile ? t(item.key).slice(0, 2) : t(item.key)}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        <button
          type="button"
          onClick={() => setLogoutOpen(true)}
          title={collapsed && !isMobile ? t("logout") : undefined}
          aria-label={t("logout")}
          className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-[#D4E1F5] transition-colors duration-100 hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <HugeiconsIcon icon={Logout01Icon} size={20} strokeWidth={1.75} />
          {(!collapsed || isMobile) && <span>{t("logout")}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[var(--iufip-page)]">
      <aside
        className={cn(
          "hidden lg:block shrink-0 transition-all duration-200",
          collapsed ? "w-[72px]" : "w-[256px]"
        )}
      >
        <div className="sticky top-0 h-screen">{sidebarContent(false)}</div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[256px] max-w-[80vw]">
            {sidebarContent(true)}
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 bg-[var(--iufip-white)] px-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t("openNavigationMenu")}
              className="shrink-0 rounded-lg p-2 text-[var(--iufip-text)] hover:bg-[var(--iufip-input-bg)] lg:hidden cursor-pointer"
            >
              <HugeiconsIcon icon={Menu01Icon} size={20} strokeWidth={1.75} />
            </button>
            <nav
              aria-label={t("breadcrumb")}
              className="flex min-w-0 items-center gap-2 text-sm"
            >
              <span className="hidden shrink-0 font-medium text-[var(--iufip-text-muted)] sm:inline">
                IUFIP
              </span>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <span
                    className={cn(
                      "shrink-0 text-[var(--iufip-text-muted)]",
                      idx === 0 && "hidden sm:inline"
                    )}
                  >
                    /
                  </span>
                  {crumb.href ? (
                    <Link
                      href={`/${locale}${crumb.href}`}
                      className="min-w-0 truncate font-medium text-[var(--iufip-text-secondary)] hover:text-[var(--iufip-text)]"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="min-w-0 truncate font-semibold text-[var(--iufip-text)]">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="flex items-center rounded-full bg-[var(--iufip-input-bg)] p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={cn(
                  "rounded-full px-2.5 py-1 transition-colors cursor-pointer",
                  locale === "en"
                    ? "bg-[var(--iufip-navy)] text-white"
                    : "text-[var(--iufip-text-secondary)]"
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLocale("fr")}
                className={cn(
                  "rounded-full px-2.5 py-1 transition-colors cursor-pointer",
                  locale === "fr"
                    ? "bg-[var(--iufip-navy)] text-white"
                    : "text-[var(--iufip-text-secondary)]"
                )}
              >
                FR
              </button>
            </div>

            <Link
              href={`/${locale}/notifications`}
              aria-label={t("notifications")}
              title={t("notifications")}
              className="rounded-full p-2 text-[var(--iufip-text-secondary)] hover:bg-[var(--iufip-input-bg)] cursor-pointer"
            >
              <HugeiconsIcon icon={Notification01Icon} size={20} strokeWidth={1.75} />
            </Link>

            <div
              title={userName}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--iufip-selected)] text-xs font-semibold text-[var(--iufip-navy)] sm:w-auto sm:px-3"
            >
              <span className="sr-only">{userName}</span>
              <span aria-hidden="true" className="sm:hidden">
                {userName.trim().charAt(0).toUpperCase() || "?"}
              </span>
              <span aria-hidden="true" className="hidden truncate sm:inline">
                {userName}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>

      <Dialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        title={t("logoutConfirmTitle")}
        description={t("logoutConfirmDescription")}
        size="sm"
        footer={
          <>
            <Button variant="neutral" onClick={() => setLogoutOpen(false)}>
              {tCommon("cancel")}
            </Button>
            <Button variant="destructive" onClick={handleLogout}>
              {t("logout")}
            </Button>
          </>
        }
      />
    </div>
  );
}
