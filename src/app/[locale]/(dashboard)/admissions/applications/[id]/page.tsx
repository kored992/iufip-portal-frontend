"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog } from "@/components/ui/dialog";

type DocStatus = "pending" | "verified" | "rejected";
type DecisionStatus =
  | "under_review"
  | "awaiting_information"
  | "interview"
  | "admitted"
  | "not_admitted"
  | "awaiting_decision";

interface ReviewDoc {
  id: string;
  name: string;
  status: DocStatus;
  reason?: string;
}

const INITIAL_DOCS: ReviewDoc[] = [
  { id: "d1", name: "Highest Diploma / Certificate.pdf", status: "pending" },
  { id: "d2", name: "Academic Transcripts.pdf", status: "pending" },
  { id: "d3", name: "National ID Card.jpg", status: "verified" },
  { id: "d4", name: "Application Fee Proof.pdf", status: "pending" },
];

const STATUS_VARIANTS: Record<DecisionStatus, BadgeVariant> = {
  under_review: "info",
  awaiting_information: "warning",
  interview: "info",
  admitted: "success",
  not_admitted: "error",
  awaiting_decision: "neutral",
};

export default function ApplicationReviewPage() {
  const params = useParams<{ id: string }>();
  const t = useTranslations("applicationReview");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [status, setStatus] = React.useState<DecisionStatus>("under_review");
  const [docs, setDocs] = React.useState<ReviewDoc[]>(INITIAL_DOCS);
  const [infoOpen, setInfoOpen] = React.useState(false);
  const [infoMessage, setInfoMessage] = React.useState("");
  const [interviewOpen, setInterviewOpen] = React.useState(false);
  const [interviewDate, setInterviewDate] = React.useState("");
  const [interviewPlace, setInterviewPlace] = React.useState("");

  const updateDoc = (id: string, nextStatus: DocStatus) => {
    setDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: nextStatus } : d))
    );
  };

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName={tCommon("admissionsOffice")}
      breadcrumbs={[
        { label: tNav("applications"), href: "/admissions/applications" },
        { label: params.id ?? t("breadcrumbFallback") },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Amina Diallo — APP-2026-0142
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              {t("summary", { mode: t("trainingModeValue") })}
            </p>
          </div>
          <Badge variant={STATUS_VARIANTS[status]}>
            {t(`status.${status}`)}
          </Badge>
        </div>

        {/* Document Verification */}
        <Card>
          <CardHeader>
            <CardTitle>{t("documentVerification")}</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {docs.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[var(--iufip-row-alt)] px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-[var(--iufip-text)]">
                    {doc.name}
                  </span>
                  <Badge
                    variant={
                      doc.status === "verified"
                        ? "success"
                        : doc.status === "rejected"
                        ? "error"
                        : "neutral"
                    }
                  >
                    {t(`docStatus.${doc.status}`)}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => updateDoc(doc.id, "verified")}
                  >
                    {t("verify")}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => updateDoc(doc.id, "rejected")}
                  >
                    {t("reject")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions & Decision */}
        <Card className="space-y-4">
          <CardHeader className="mb-0">
            <CardTitle>{t("actionsTitle")}</CardTitle>
          </CardHeader>
          <div className="flex flex-wrap gap-3">
            <Button variant="neutral" onClick={() => setInfoOpen(true)}>
              {t("requestInformation")}
            </Button>
            <Button variant="secondary" onClick={() => setInterviewOpen(true)}>
              {t("inviteInterview")}
            </Button>
            <Button variant="workflow" onClick={() => setStatus("admitted")}>
              {t("admitApplicant")}
            </Button>
            <Button
              variant="destructive"
              onClick={() => setStatus("not_admitted")}
            >
              {t("notAdmitted")}
            </Button>
          </div>
        </Card>
      </div>

      {/* Request Information Dialog */}
      <Dialog
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        title={t("infoDialogTitle")}
        description={t("infoDialogDescription")}
        footer={
          <>
            <Button variant="neutral" onClick={() => setInfoOpen(false)}>
              {tCommon("cancel")}
            </Button>
            <Button
              variant="workflow"
              onClick={() => {
                setStatus("awaiting_information");
                setInfoOpen(false);
              }}
            >
              {t("sendRequest")}
            </Button>
          </>
        }
      >
        <Input
          label={t("messageLabel")}
          placeholder={t("messagePlaceholder")}
          value={infoMessage}
          onChange={(e) => setInfoMessage(e.target.value)}
        />
      </Dialog>

      {/* Interview Invitation Dialog */}
      <Dialog
        open={interviewOpen}
        onClose={() => setInterviewOpen(false)}
        title={t("interviewDialogTitle")}
        footer={
          <>
            <Button variant="neutral" onClick={() => setInterviewOpen(false)}>
              {tCommon("cancel")}
            </Button>
            <Button
              variant="workflow"
              onClick={() => {
                setStatus("interview");
                setInterviewOpen(false);
              }}
            >
              {t("sendInvitation")}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            type="datetime-local"
            label={t("dateTimeLabel")}
            value={interviewDate}
            onChange={(e) => setInterviewDate(e.target.value)}
          />
          <Input
            label={t("locationLabel")}
            placeholder={t("locationPlaceholder")}
            value={interviewPlace}
            onChange={(e) => setInterviewPlace(e.target.value)}
          />
        </div>
      </Dialog>
    </AppShell>
  );
}
