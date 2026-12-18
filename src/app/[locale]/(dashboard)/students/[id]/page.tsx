"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TabKey = "profile" | "enrolment" | "documents" | "history";

export default function StudentFilePage() {
  const params = useParams<{ id: string }>();
  const [tab, setTab] = React.useState<TabKey>("profile");

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName="Admissions Office"
      breadcrumbs={[
        { label: "Students", href: "/students" },
        { label: params.id ?? "Student File" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Amina Diallo — IUFIP-2026-0103
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              ISS · L1 · Cohort 2026-A · Group G2
            </p>
          </div>
          <Badge variant="success">Active</Badge>
        </div>

        {/* Filled Selected Tabs */}
        <div className="flex flex-wrap gap-2">
          {(["profile", "enrolment", "documents", "history"] as TabKey[]).map(
            (key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors cursor-pointer",
                  tab === key
                    ? "bg-[var(--iufip-selected)] text-[var(--iufip-navy)]"
                    : "bg-[var(--iufip-white)] text-[var(--iufip-text-secondary)] hover:bg-[var(--iufip-input-bg)]"
                )}
              >
                {key}
              </button>
            )
          )}
        </div>

        {tab === "profile" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>Personal Profile</CardTitle>
            </CardHeader>
            <p>
              <strong>Student ID:</strong> IUFIP-2026-0103
            </p>
            <p>
              <strong>Email:</strong> amina.diallo@example.com
            </p>
            <p>
              <strong>Phone:</strong> +225 07 00 00 00 00
            </p>
          </Card>
        )}

        {tab === "enrolment" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>Current Enrolment</CardTitle>
            </CardHeader>
            <p>
              <strong>Academic Year:</strong> 2026–2027
            </p>
            <p>
              <strong>Program:</strong> ISS (L1 — In-person)
            </p>
            <p>
              <strong>Cohort / Group:</strong> 2026-A / G2
            </p>
          </Card>
        )}

        {tab === "documents" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>Uploaded Documents</CardTitle>
            </CardHeader>
            <p className="text-[var(--iufip-text-secondary)]">
              Highest Diploma, Academic Transcripts, National ID Card (Verified)
            </p>
          </Card>
        )}

        {tab === "history" && (
          <Card className="space-y-2 text-sm">
            <CardHeader className="mb-2">
              <CardTitle>Enrolment & Status History</CardTitle>
            </CardHeader>
            <p>2026-12-18 — Registration validated · Student ID assigned</p>
            <p>2026-12-15 — Admitted to ISS L1</p>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
