"use client";

import { useLocale } from "next-intl";
import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdmissionLetterPage() {
  const locale = useLocale();

  return (
    <AppShell
      userRole="APPLICANT"
      userName="Amina Diallo"
      breadcrumbs={[
        { label: "My Application", href: "/applicant" },
        { label: "Admission Letter" },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3">
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Admission Letter
            </h1>
            <Badge variant="success">Admitted</Badge>
          </div>
          <div className="flex items-center gap-3">
            <Link href={`/${locale}/applicant`}>
              <Button variant="neutral">Back</Button>
            </Link>
            <Button variant="workflow" onClick={() => window.print()}>
              Download / Print PDF
            </Button>
          </div>
        </div>

        <Card className="space-y-6 p-8 md:p-12">
          <div className="flex items-start justify-between border-b border-[var(--border)] pb-6">
            <div>
              <p className="text-lg font-bold text-[var(--iufip-navy)]">
                IUFIP International
              </p>
              <p className="text-xs text-[var(--iufip-text-muted)]">
                University Institute for Professional Training and Immersion
              </p>
            </div>
            <div className="text-right text-xs text-[var(--iufip-text-secondary)]">
              <p>Reference: APP-2026-0142</p>
              <p>Academic Year: 2026–2027</p>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-[var(--iufip-text)]">
            <p className="font-semibold">Dear Amina Diallo,</p>
            <p>
              We are pleased to inform you that your application to{" "}
              <strong>IUFIP International</strong> has been approved. You are
              hereby admitted to the following program:
            </p>
            <div className="rounded-lg bg-[var(--iufip-row-alt)] p-4">
              <p>
                <strong>Program:</strong> ISS (Bachelor — Level L1)
              </p>
              <p>
                <strong>Training Mode:</strong> In-person
              </p>
              <p>
                <strong>Academic Year:</strong> 2026–2027
              </p>
            </div>
            <p>
              Please complete your administrative registration in your applicant
              portal to receive your official Student ID and class schedule.
            </p>
            <p className="pt-4 font-medium">
              Admissions and Registration Office
              <br />
              IUFIP International
            </p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
