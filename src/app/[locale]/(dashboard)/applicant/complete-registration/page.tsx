"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUpload } from "@/components/forms/file-upload";

export default function CompleteRegistrationPage() {
  const locale = useLocale();
  const router = useRouter();
  const [acceptedRules, setAcceptedRules] = React.useState(false);
  const [phone, setPhone] = React.useState("+225 07 00 00 00 00");
  const [emergencyContact, setEmergencyContact] = React.useState(
    "Moussa Diallo (+225 05 00 00 00 00)"
  );
  const [medicalFile, setMedicalFile] = React.useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedRules) return;
    router.push(`/${locale}/applicant`);
  };

  return (
    <AppShell
      userRole="APPLICANT"
      userName="Amina Diallo"
      breadcrumbs={[
        { label: "My Application", href: "/applicant" },
        { label: "Complete Registration" },
      ]}
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Complete Registration
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              Confirm your details, accept the Institute&apos;s rules, and submit
              for administrative validation.
            </p>
          </div>
          <Badge variant="success">Admitted · ISS L1</Badge>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="space-y-4">
            <CardHeader className="mb-0">
              <CardTitle>Confirm Personal & Contact Details</CardTitle>
            </CardHeader>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                label="Emergency contact"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
              />
            </div>
          </Card>

          <Card className="space-y-4">
            <CardHeader className="mb-0">
              <CardTitle>Remaining Registration Document</CardTitle>
            </CardHeader>
            <FileUpload
              label="Medical / Insurance Certificate (Optional)"
              accept=".pdf,.jpg,.jpeg,.png"
              maxSizeMB={5}
              onFileSelect={setMedicalFile}
            />
            {medicalFile && (
              <p className="text-xs text-[var(--iufip-success-fg)]">
                Selected: {medicalFile.name}
              </p>
            )}
          </Card>

          <Card className="space-y-4">
            <label className="flex items-start gap-3 text-sm text-[var(--iufip-text)] cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedRules}
                onChange={(e) => setAcceptedRules(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[var(--border)]"
              />
              <span>
                I confirm that all provided information is accurate and I accept
                the academic and administrative rules of IUFIP International.
              </span>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="neutral"
                onClick={() => router.push(`/${locale}/applicant`)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="workflow"
                disabled={!acceptedRules}
              >
                Submit registration
              </Button>
            </div>
          </Card>
        </form>
      </div>
    </AppShell>
  );
}
