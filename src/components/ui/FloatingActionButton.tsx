"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, X } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { QuickReportModal } from "@/components/forms/QuickReportModal";
import type { QuickReportType } from "@/types";

export function FloatingActionButton() {
  const { mode } = useMode();
  const [expanded, setExpanded] = useState(false);
  const [modalType, setModalType] = useState<QuickReportType | null>(null);

  if (mode === "child") {
    return (
      <Link
        href="/soy-un-nino"
        role="button"
        className="fixed bottom-4 right-4 z-50 flex h-16 w-52 items-center justify-center rounded-2xl bg-amber-warn text-lg font-bold text-text-primary shadow-[var(--shadow-lg)] transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      >
        🆘 ¡Pedir Ayuda!
      </Link>
    );
  }

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {expanded && (
          <>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Cerrar menú"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-card text-text-secondary shadow-md"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => {
                setModalType("desaparecido");
                setExpanded(false);
              }}
              className="flex h-12 w-48 items-center justify-center gap-2 rounded-xl bg-red-alert font-semibold text-white shadow-md transition-transform hover:scale-105 animate-fade-in-up"
            >
              🔴 Reportar niño
            </button>
            <button
              type="button"
              onClick={() => {
                setModalType("encontrado");
                setExpanded(false);
              }}
              className="flex h-12 w-48 items-center justify-center gap-2 rounded-xl bg-green-hope font-semibold text-white shadow-md transition-transform hover:scale-105 animate-fade-in-up"
            >
              🟢 Encontré un niño
            </button>
          </>
        )}

        {!expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Reportar ahora"
            title="Reportar ahora"
            className="pulse-ring flex h-14 w-14 items-center justify-center rounded-full bg-red-alert text-white shadow-[var(--shadow-lg)] transition-transform hover:scale-105"
          >
            <AlertCircle className="h-6 w-6" aria-hidden />
          </button>
        )}
      </div>

      {modalType && (
        <QuickReportModal
          type={modalType}
          onClose={() => setModalType(null)}
        />
      )}
    </>
  );
}
