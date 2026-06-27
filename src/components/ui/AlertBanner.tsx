import { AlertTriangle } from "lucide-react";

interface AlertBannerProps {
  message?: string;
}

export function AlertBanner({
  message = "Emergencia activa: terremoto en Venezuela. Si tienes información sobre un menor, avisa de inmediato.",
}: AlertBannerProps) {
  return (
    <div
      role="alert"
      className="bg-urgencia px-4 py-2.5 text-center text-sm font-medium text-white sm:text-base"
    >
      <span className="inline-flex items-center justify-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />
        {message}
      </span>
    </div>
  );
}
