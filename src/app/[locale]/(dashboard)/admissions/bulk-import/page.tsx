"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/forms/file-upload";
import { DataTable, type ColumnDef } from "@/components/ui/data-table";

interface ImportRowResult {
  id: string;
  rowNumber: number;
  studentId: string;
  fullName: string;
  program: string;
  status: "valid" | "error";
  error?: string;
}

const MOCK_PREVIEW: ImportRowResult[] = [
  {
    id: "r1",
    rowNumber: 2,
    studentId: "IUFIP-2025-0041",
    fullName: "Mariam Koné",
    program: "ISS · L2",
    status: "valid",
  },
  {
    id: "r2",
    rowNumber: 3,
    studentId: "IUFIP-2025-0042",
    fullName: "Paul Yao",
    program: "AHRM · L2",
    status: "error",
    error: "Duplicate email address",
  },
];

export default function BulkImportPage() {
  const [file, setFile] = React.useState<File | null>(null);
  const [imported, setImported] = React.useState(false);

  const downloadTemplate = () => {
    const csv =
      "student_id,full_name,email,program,level,cohort,group\nIUFIP-2025-0001,Amina Diallo,amina@example.com,ISS,L1,2026-A,G1\n";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "iufip-students-import-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const columns: ColumnDef<ImportRowResult>[] = [
    {
      key: "rowNumber",
      header: "Row",
      cell: (r) => <span className="font-medium">#{r.rowNumber}</span>,
    },
    {
      key: "studentId",
      header: "Student ID",
      cell: (r) => r.studentId,
    },
    {
      key: "fullName",
      header: "Full Name",
      cell: (r) => r.fullName,
    },
    {
      key: "program",
      header: "Program",
      cell: (r) => r.program,
    },
    {
      key: "status",
      header: "Validation",
      cell: (r) =>
        r.status === "valid" ? (
          <Badge variant="success">Valid</Badge>
        ) : (
          <Badge variant="error">{r.error ?? "Invalid row"}</Badge>
        ),
    },
  ];

  return (
    <AppShell
      userRole="ADMISSIONS"
      userName="Admissions Office"
      breadcrumbs={[{ label: "Bulk Import" }]}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-[36px] text-[var(--iufip-text)]">
              Bulk Import Current Students
            </h1>
            <p className="text-sm text-[var(--iufip-text-secondary)]">
              Download the template, upload your student list, and review
              row-by-row validation before committing.
            </p>
          </div>
          <Button variant="secondary" onClick={downloadTemplate}>
            Download template
          </Button>
        </div>

        <Card className="space-y-4">
          <CardHeader className="mb-0">
            <CardTitle>Upload Student Spreadsheet</CardTitle>
          </CardHeader>
          <FileUpload
            accept=".xlsx,.xls,.csv"
            maxSizeMB={10}
            hint="Accepted formats: .xlsx, .xls, .csv (max 10 MB)"
            onFileSelect={(f) => {
              setFile(f);
              setImported(false);
            }}
          />
        </Card>

        {file && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[var(--iufip-text)]">
                Validation Preview ({file.name})
              </h2>
              <Button
                variant="workflow"
                disabled={imported}
                onClick={() => setImported(true)}
              >
                {imported ? "Import completed" : "Confirm import"}
              </Button>
            </div>
            <DataTable
              rows={MOCK_PREVIEW}
              columns={columns}
              rowKey={(r) => r.id}
            />
          </div>
        )}
      </div>
    </AppShell>
  );
}
