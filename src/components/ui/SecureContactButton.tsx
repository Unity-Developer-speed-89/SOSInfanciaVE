"use client";

// SEGURIDAD: No exponer teléfono directamente en UI pública.
import { useState } from "react";
import { Phone, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

interface SecureContactButtonProps {
  caseId: string;
  className?: string;
}

export function SecureContactButton({
  caseId,
  className,
}: SecureContactButtonProps) {
  const { user } = useAuth();
  const [requested, setRequested] = useState(false);

  const handleContact = () => {
    // TODO: conectar a POST /api/cases/[id]/secure-contact
    setRequested(true);
  };

  const isCoordinator = user?.isCoordinator;

  return (
    <div className={cn("space-y-2", className)}>
      <button
        type="button"
        onClick={handleContact}
        disabled={requested && !isCoordinator}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-hope py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-70"
        aria-label="Solicitar contacto seguro con coordinadores"
      >
        <ShieldCheck className="h-4 w-4" aria-hidden />
        {requested
          ? "Solicitud enviada — un coordinador te contactará"
          : "Contacto seguro con coordinadores"}
      </button>
      {isCoordinator && (
        <p className="flex items-center gap-1 text-xs text-green-hope">
          <Phone className="h-3 w-3" aria-hidden />
          Acceso de coordinador activo (caso {caseId})
        </p>
      )}
      <p className="text-[11px] text-text-muted">
        No mostramos números de teléfono en público para proteger a las familias.
      </p>
    </div>
  );
}
