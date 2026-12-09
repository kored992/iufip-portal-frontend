"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (nextLocale: "en" | "fr") => {
    const segments = pathname.split("/");
    if (segments[1] === "en" || segments[1] === "fr") {
      segments[1] = nextLocale;
      router.push(segments.join("/"));
    } else {
      router.push(`/${nextLocale}${pathname}`);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Institutional Panel (Desktop) */}
      <div className="hidden flex-col justify-between bg-[var(--iufip-navy)] p-12 text-white lg:flex">
        <div>
          <span className="text-lg font-semibold tracking-tight">
            {tCommon("institution")}
          </span>
        </div>
        <div className="max-w-md space-y-4">
          <h1 className="text-3xl font-bold leading-tight">
            {tCommon("appName")}
          </h1>
          <p className="text-sm leading-relaxed text-[#D4E1F5]">
            University Institute for Professional Training and Immersion —
            Admissions, Academic Records, and Student Services.
          </p>
        </div>
        <div className="text-xs text-[#9DB3D4]">
          © {new Date().getFullYear()} {tCommon("institution")}
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col justify-between bg-[var(--iufip-white)] p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[var(--iufip-navy)] lg:hidden">
            {tCommon("institution")}
          </span>
          <div className="ml-auto flex items-center rounded-full bg-[var(--iufip-input-bg)] p-0.5 text-xs font-medium">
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
        </div>

        <div className="mx-auto w-full max-w-[440px] py-8">{children}</div>

        <div className="text-center text-xs text-[var(--iufip-text-muted)] lg:hidden">
          © {new Date().getFullYear()} {tCommon("institution")}
        </div>
      </div>
    </div>
  );
}
