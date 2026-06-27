"use client";

import { useState } from "react";
import { QuickReportModal } from "@/components/forms/QuickReportModal";
import type { QuickReportType } from "@/types";

interface ReportPageClientProps {
  type: QuickReportType;
  label: string;
}

export function ReportPageClient({ type, label }: ReportPageClientProps) {
  const [open, setOpen] = useState(true);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn-primary"
      >
        {label}
      </button>
      {open && (
        <QuickReportModal type={type} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
