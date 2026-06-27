"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useMode } from "@/context/ModeContext";

export function ChildModeBanner() {
  const { mode } = useMode();
  const [closed, setClosed] = useState(false);

  if (mode !== "child" || closed) return null;

  return (
    <div className="flex items-center justify-center gap-2 bg-amber-light px-4 py-2 text-center text-sm text-child-text">
      <span>Modo niño activo — La interfaz se ha simplificado para ti 👶</span>
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Cerrar aviso"
        className="rounded-full p-0.5 hover:bg-amber-warn/20"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
