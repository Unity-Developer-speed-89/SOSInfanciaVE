"use client";

import { useState } from "react";
import { Flag } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlagReportButtonProps {
  caseId: string;
  initialCount?: number;
  className?: string;
}

// TODO: conectar a POST /api/cases/[id]/flag
export function FlagReportButton({
  caseId,
  initialCount = 0,
  className,
}: FlagReportButtonProps) {
  const [count, setCount] = useState(initialCount);
  const [reported, setReported] = useState(false);

  const handleFlag = () => {
    if (reported) return;
    setReported(true);
    setCount((c) => c + 1);
    // Persistencia local hasta tener API
    try {
      const key = `sos-flag-${caseId}`;
      localStorage.setItem(key, "1");
    } catch {
      /* sin storage */
    }
  };

  return (
    <button
      type="button"
      onClick={handleFlag}
      disabled={reported}
      aria-label="Reportar información falsa"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-border-default px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-red-alert hover:text-red-alert disabled:opacity-60",
        className
      )}
    >
      <Flag className="h-3.5 w-3.5" aria-hidden />
      {reported ? "Reporte enviado" : "Reportar información falsa"}
      {count > 0 && (
        <span className="rounded-full bg-red-light px-1.5 text-[10px] text-red-alert">
          {count}
        </span>
      )}
    </button>
  );
}
