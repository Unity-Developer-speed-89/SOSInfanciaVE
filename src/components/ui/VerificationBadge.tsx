import { cn } from "@/lib/utils";

interface VerificationBadgeProps {
  verificado: boolean;
  className?: string;
}

export function VerificationBadge({
  verificado,
  className,
}: VerificationBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        verificado
          ? "bg-green-light text-green-hope"
          : "bg-amber-light text-amber-warn",
        className
      )}
    >
      {verificado ? "✅ Verificado" : "⚠️ Sin verificar"}
    </span>
  );
}
