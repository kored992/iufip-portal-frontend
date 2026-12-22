"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/forms/file-upload";

interface ProgramRequirement {
  id: string;
  nameKey: string;
  descriptionKey: string;
  mandatory: boolean;
  accept: string;
  maxSizeMB: number;
}

const DEFAULT_REQUIREMENTS: ProgramRequirement[] = [
  {
    id: "diploma",
    nameKey: "diplomaName",
    descriptionKey: "diplomaDescription",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 5,
  },
  {
    id: "transcripts",
    nameKey: "transcriptsName",
    descriptionKey: "transcriptsDescription",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 10,
  },
  {
    id: "identity",
    nameKey: "identityName",
    descriptionKey: "identityDescription",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 5,
  },
  {
    id: "photo",
    nameKey: "photoName",
    descriptionKey: "photoDescription",
    mandatory: true,
    accept: ".jpg,.jpeg,.png",
    maxSizeMB: 2,
  },
  {
    id: "fee-proof",
    nameKey: "feeProofName",
    descriptionKey: "feeProofDescription",
    mandatory: true,
    accept: ".pdf,.jpg,.jpeg,.png",
    maxSizeMB: 5,
  },
];

export default function ApplicationDocumentsPage() {
  const locale = useLocale();
  const t = useTranslations("applyDocuments");
  const tCommon = useTranslations("common");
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
            {t("title")}
          </h1>
          <p className="text-sm text-[var(--iufip-text-secondary)]">
            {t("description")}
          </p>
        </div>

        <form onSubmit={handleContinue} className="space-y-4">
          {DEFAULT_REQUIREMENTS.map((req) => (
            <Card key={req.id} className="space-y-4">
              <CardHeader className="mb-0 flex-row items-center justify-between gap-2">
                <div>
                  <CardTitle>{t(req.nameKey)}</CardTitle>
                  <p className="mt-1 text-xs text-[var(--iufip-text-secondary)]">
                    {t(req.descriptionKey)}
                  </p>
                </div>
                <Badge variant={req.mandatory ? "info" : "neutral"}>
                  {req.mandatory ? t("mandatory") : t("optional")}
                </Badge>
              </CardHeader>

              <FileUpload
                accept={req.accept}
                maxSizeMB={req.maxSizeMB}
                hint={t("uploadHint", {
                  size: req.maxSizeMB,
                  formats: req.accept,
                })}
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
              {tCommon("back")}
            </Button>
            <Button
              type="submit"
              variant="workflow"
              disabled={!allMandatoryUploaded}
            >
              {t("submit")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
