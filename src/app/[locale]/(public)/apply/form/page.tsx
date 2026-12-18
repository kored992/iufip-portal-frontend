"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const DRAFT_KEY = "iufip-application-draft";

interface ApplicationDraft {
  program: string;
  level: string;
  trainingMode: string;
  academicYear: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  idNumber: string;
  email: string;
  phone: string;
  address: string;
  emergencyName: string;
  emergencyPhone: string;
  previousSchool: string;
  highestDiploma: string;
  graduationYear: string;
}

const initialDraft: ApplicationDraft = {
  program: "ISS",
  level: "L1",
  trainingMode: "In-person",
  academicYear: "2026-2027",
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  nationality: "",
  idNumber: "",
  email: "",
  phone: "",
  address: "",
  emergencyName: "",
  emergencyPhone: "",
  previousSchool: "",
  highestDiploma: "",
  graduationYear: "",
};

const STEPS = [
  "Program",
  "Personal",
  "Contacts",
  "Education",
  "Review",
] as const;

export default function ApplicationFormPage() {
  const locale = useLocale();
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [draft, setDraft] = React.useState<ApplicationDraft>(() => {
    if (typeof window === "undefined") return initialDraft;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? { ...initialDraft, ...JSON.parse(raw) } : initialDraft;
    } catch {
      return initialDraft;
    }
  });
  const [savedNotice, setSavedNotice] = React.useState(false);

  const updateField = (field: keyof ApplicationDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setSavedNotice(false);
  };

  const saveDraft = () => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    setSavedNotice(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.removeItem(DRAFT_KEY);
    router.push(`/${locale}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-[var(--iufip-page)] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Online Application
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              Step {step + 1} of {STEPS.length}: {STEPS[step]}
            </p>
          </div>
          <Button type="button" variant="neutral" size="md" onClick={saveDraft}>
            Save draft
          </Button>
        </div>

        {savedNotice && (
          <div className="rounded-lg bg-[var(--iufip-success-tint)] px-4 py-2.5 text-xs font-medium text-[var(--iufip-success-fg)]">
            Draft saved locally. You can resume anytime.
          </div>
        )}

        {/* Stepper */}
        <div className="flex flex-wrap gap-2">
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className="cursor-pointer"
            >
              <Badge variant={idx === step ? "info" : idx < step ? "success" : "neutral"}>
                {idx + 1}. {label}
              </Badge>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="space-y-6">
            <CardHeader className="mb-0">
              <CardTitle>{STEPS[step]}</CardTitle>
            </CardHeader>

            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Program"
                  value={draft.program}
                  onChange={(e) => updateField("program", e.target.value)}
                />
                <Input
                  label="Level"
                  value={draft.level}
                  onChange={(e) => updateField("level", e.target.value)}
                />
                <Input
                  label="Training mode"
                  value={draft.trainingMode}
                  onChange={(e) => updateField("trainingMode", e.target.value)}
                />
                <Input
                  label="Academic year"
                  value={draft.academicYear}
                  onChange={(e) => updateField("academicYear", e.target.value)}
                />
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="First name"
                  value={draft.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                />
                <Input
                  label="Last name"
                  value={draft.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                />
                <Input
                  type="date"
                  label="Date of birth"
                  value={draft.dateOfBirth}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                />
                <Input
                  label="Nationality"
                  value={draft.nationality}
                  onChange={(e) => updateField("nationality", e.target.value)}
                />
                <Input
                  label="National ID / Passport number"
                  value={draft.idNumber}
                  onChange={(e) => updateField("idNumber", e.target.value)}
                />
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  type="email"
                  label="Email address"
                  value={draft.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
                <Input
                  type="tel"
                  label="Phone number"
                  value={draft.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
                <Input
                  label="Residential address"
                  value={draft.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />
                <Input
                  label="Emergency contact name"
                  value={draft.emergencyName}
                  onChange={(e) => updateField("emergencyName", e.target.value)}
                />
                <Input
                  type="tel"
                  label="Emergency contact phone"
                  value={draft.emergencyPhone}
                  onChange={(e) => updateField("emergencyPhone", e.target.value)}
                />
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Previous school / institution"
                  value={draft.previousSchool}
                  onChange={(e) => updateField("previousSchool", e.target.value)}
                />
                <Input
                  label="Highest diploma obtained"
                  value={draft.highestDiploma}
                  onChange={(e) => updateField("highestDiploma", e.target.value)}
                />
                <Input
                  label="Graduation year"
                  value={draft.graduationYear}
                  onChange={(e) => updateField("graduationYear", e.target.value)}
                />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3 text-sm text-[var(--iufip-text)]">
                <p>
                  <strong>Program:</strong> {draft.program} ({draft.level} —{" "}
                  {draft.trainingMode}, {draft.academicYear})
                </p>
                <p>
                  <strong>Applicant:</strong> {draft.firstName} {draft.lastName}
                </p>
                <p>
                  <strong>Contact:</strong> {draft.email} / {draft.phone}
                </p>
                <p>
                  <strong>Education:</strong> {draft.highestDiploma} (
                  {draft.previousSchool}, {draft.graduationYear})
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <Button
                type="button"
                variant="neutral"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Back
              </Button>
              {step < STEPS.length - 1 ? (
                <Button
                  type="button"
                  variant="workflow"
                  onClick={() =>
                    setStep((s) => Math.min(STEPS.length - 1, s + 1))
                  }
                >
                  Continue
                </Button>
              ) : (
                <Button type="submit" variant="workflow">
                  Submit application
                </Button>
              )}
            </div>
          </Card>
        </form>
      </div>
    </div>
  );
}
