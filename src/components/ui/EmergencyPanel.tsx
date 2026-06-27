"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Phone, X } from "lucide-react";

const EMERGENCY_LINES = [
  { label: "Emergencias nacionales", number: "171", tel: "171" },
  { label: "Bomberos", number: "171", tel: "171" },
  { label: "Policía", number: "911", tel: "911" },
  { label: "Defensa Civil", number: "0800-DEFENSA", tel: "08003336272" },
];

export function EmergencyPanel() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-urgencia text-white shadow-lg hover:bg-urgencia/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-urgencia sm:bottom-8 sm:left-6"
        aria-label="Ver teléfonos de emergencia"
      >
        <Phone className="h-6 w-6" aria-hidden />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-tierra/50 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="emergency-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl accent-line-urgencia">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 id="emergency-title" className="font-display text-xl font-bold text-tierra">
                  Ayuda urgente
                </h2>
                <p className="mt-1 text-sm text-sombra">
                  Líneas de emergencia en Venezuela
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-sombra hover:bg-arena focus-visible:outline-2 focus-visible:outline-cielo"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="space-y-3" role="list">
              {EMERGENCY_LINES.map((line) => (
                <li key={line.label}>
                  <a
                    href={`tel:${line.tel}`}
                    className="btn-touch flex items-center justify-between rounded-xl border border-sombra/20 bg-arena px-4 font-semibold text-tierra hover:border-urgencia/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cielo"
                  >
                    <span className="text-sm">{line.label}</span>
                    <span className="text-lg text-urgencia">{line.number}</span>
                  </a>
                </li>
              ))}
            </ul>

            <Link
              href="/soy-un-nino"
              className="btn-touch mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-naranja-nino px-4 text-base font-bold text-white hover:bg-naranja-nino/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naranja-nino"
              onClick={() => setOpen(false)}
            >
              <Heart className="h-5 w-5" aria-hidden />
              Soy un niño y necesito ayuda
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
