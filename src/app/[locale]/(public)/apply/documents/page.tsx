"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/forms/file-upload";

interface ProgramRequirement {
  id: string;
  name: string;
  description: string;
  mandatory: boolean;
  accept: string;
  maxSizeMB: number;
}

const DEFAULT_REQUIREMENTS: ProgramRequirement[] = [
  {
    id: "diploma",
    name: "Highest Diploma / Certificate",
    description: "Scanned copy of your latest academic diploma.",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 5,
  },
  {
    id: "transcripts",
    name: "Academic Transcripts",
    description: "Official grade transcripts from your previous institution.",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 10,
  },
  {
    id: "identity",
    name: "National ID Card or Passport",
    description: "Valid government-issued identification document.",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 5,
  },
  {
    id: "photo",
    name: "Passport Photo",
    description: "Recent colour passport-size photograph.",
    mandatory: true,
    accept: ".jpg,.jpeg,.png",
    maxSizeMB: 2,
  },
  {
    id: "fee-proof",
    name: "Application Fee Payment Proof",
    description: "Bank receipt or transfer confirmation for the processing fee.",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 5,
  },
];

export default function ApplicationDocumentsPage() {
  const locale = useLocale();
  const router = useRouter();
  const [files, setFiles] = React.useState<Record<string, File | null>>({});

  const allMandatoryUploaded = DEFAULT_REQUIREMENTS.filter(
    (r) => r.mandatory
  ).every((r) => Boolean(files[r.id]));

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allMandatoryUploaded) return;
    router.push(`/${locale}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-[var(--iufip-page)] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
            Required Documents
          </h1>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            Upload the documents required for your selected program. Accepted
            formats: PDF, JPG, PNG.
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-4">
          {DEFAULT_REQUIREMENTS.map((req) => (
            <Card key={req.id} className="space-y-4">
              <CardHeader className="mb-0 flex-row items-center justify-between gap-2">
                <div>
                  <CardTitle>{req.name}</CardTitle>
                  <p className="mt-1 text-xs text-[var(--iufip-text-secondary)]">
                    {req.description}
                  </p>
                </div>
                <Badge variant={req.mandatory ? "info" : "neutral"}>
                  {req.mandatory ? "Mandatory" : "Optional"}
                </Badge>
              </CardHeader>

              <FileUpload
                accept={req.accept}
                maxSizeMB={req.maxSizeMB}
                hint={`Max ${req.maxSizeMB} MB (${req.accept})`}
                onFileSelect={(file) =>
                  setFiles((prev) => ({ ...prev, [req.id]: file }))
                }
              />
            </Card>
          ))}

          <div className="flex items-center justify-between pt-2">
            <Button
              type="button"
              variant="neutral"
              onClick={() => router.push(`/${locale}/apply/form`)}
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="workflow"
              disabled={!allMandatoryUploaded}
            >
              Submit documents
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
