"use client";

import * as React from "react";
import { useParams } from "next/navigation";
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

const STATUS_META: Record<
  DecisionStatus,
  { label: string; variant: BadgeVariant }
> = {
  under_review: { label: "Under review", variant: "info" },
  awaiting_information: { label: "Awaiting information", variant: "warning" },
  interview: { label: "Invited to interview", variant: "info" },
  admitted: { label: "Admitted", variant: "success" },
  not_admitted: { label: "Not admitted", variant: "error" },
  awaiting_decision: { label: "Awaiting decision", variant: "neutral" },
};

export default function ApplicationReviewPage() {
  const params = useParams<{ id: string }>();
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

  const statusMeta = STATUS_META[status];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName="Admissions Office"
      breadcrumbs={[
        { label: "Applications", href: "/admissions/applications" },
        { label: params.id ?? "Review" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Amina Diallo — APP-2026-0142
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              ISS · L1 · In-person · 2026-2027
            </p>
          </div>
          <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
        </div>

        {/* Document Verification */}
        <Card>
          <CardHeader>
            <CardTitle>Document Verification</CardTitle>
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
                    {doc.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => updateDoc(doc.id, "verified")}
                  >
                    Verify
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => updateDoc(doc.id, "rejected")}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions & Decision */}
        <Card className="space-y-4">
          <CardHeader className="mb-0">
            <CardTitle>Review Actions & Decision</CardTitle>
          </CardHeader>
          <div className="flex flex-wrap gap-3">
            <Button variant="neutral" onClick={() => setInfoOpen(true)}>
              Request information
            </Button>
            <Button variant="secondary" onClick={() => setInterviewOpen(true)}>
              Invite to interview
            </Button>
            <Button variant="workflow" onClick={() => setStatus("admitted")}>
              Admit applicant
            </Button>
            <Button
              variant="destructive"
              onClick={() => setStatus("not_admitted")}
            >
              Not admitted
            </Button>
          </div>
        </Card>
      </div>

      {/* Request Information Dialog */}
      <Dialog
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        title="Request more information"
        description="The applicant will be notified to upload the missing or corrected document."
        footer={
          <>
            <Button variant="neutral" onClick={() => setInfoOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="workflow"
              onClick={() => {
                setStatus("awaiting_information");
                setInfoOpen(false);
              }}
            >
              Send request
            </Button>
          </>
        }
      >
        <Input
          label="Message to applicant"
          placeholder="Please re-upload a clearer copy of your transcripts."
          value={infoMessage}
          onChange={(e) => setInfoMessage(e.target.value)}
        />
      </Dialog>

      {/* Interview Invitation Dialog */}
      <Dialog
        open={interviewOpen}
        onClose={() => setInterviewOpen(false)}
        title="Invite to interview or test"
        footer={
          <>
            <Button variant="neutral" onClick={() => setInterviewOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="workflow"
              onClick={() => {
                setStatus("interview");
                setInterviewOpen(false);
              }}
            >
              Send invitation
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            type="datetime-local"
            label="Date & time"
            value={interviewDate}
            onChange={(e) => setInterviewDate(e.target.value)}
          />
          <Input
            label="Location or video link"
            placeholder="Room B2 or https://meet.iufip.edu/..."
            value={interviewPlace}
            onChange={(e) => setInterviewPlace(e.target.value)}
          />
        </div>
      </Dialog>
    </AppShell>
  );
}
