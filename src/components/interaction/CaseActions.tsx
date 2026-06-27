"use client";

import { useState } from "react";
import { Eye, Heart } from "lucide-react";
import { QuickReportModal } from "@/components/forms/QuickReportModal";
import type { Case } from "@/types";
import { maskZone } from "@/lib/zone-utils";

interface SimilarSightButtonProps {
  caso: Case;
  triggerClassName?: string;
}

export function SimilarSightButton({
  caso,
  triggerClassName,
}: SimilarSightButtonProps) {
  const [openReport, setOpenReport] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenReport(true)}
        className={
          triggerClassName ??
          "flex w-full items-center justify-center gap-2 rounded-xl border border-blue-trust bg-blue-soft py-3 text-sm font-semibold text-blue-trust transition-colors hover:bg-blue-light"
        }
        aria-haspopup="dialog"
      >
        <Eye className="h-4 w-4" aria-hidden />
        He visto a alguien similar
      </button>

      {openReport && (
        <QuickReportModal
          type="info"
          onClose={() => setOpenReport(false)}
          prefillZona={maskZone(caso.zona)}
          relatedCaseName={caso.nombre}
        />
      )}
    </>
  );
}

export function HelpCaseButton({ caso }: { caso: Case }) {
  const [helped, setHelped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setHelped(true)}
      disabled={helped}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-hope py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-70"
      aria-label={`Ayudar en el caso de ${caso.nombre}`}
    >
      <Heart className="h-4 w-4" aria-hidden />
      {helped ? "¡Gracias por ayudar!" : "Ayudar en este caso"}
    </button>
  );
}
