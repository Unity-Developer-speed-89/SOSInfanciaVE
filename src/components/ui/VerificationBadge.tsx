import { cn } from "@/lib/utils";
import type { UserVerificationStatus } from "@/types";

interface VerificationBadgeProps {
  verificado?: boolean;
  status?: UserVerificationStatus;
  className?: string;
}

export function VerificationBadge({
  verificado,
  status,
  className,
}: VerificationBadgeProps) {
  const resolved: UserVerificationStatus =
    status ?? (verificado ? "VERIFIED" : "UNVERIFIED");
  const isVerified = resolved === "VERIFIED";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        isVerified
          ? "bg-green-light text-green-hope"
          : "bg-amber-light text-amber-warn",
        className
      )}
    >
      {isVerified ? "✅ Verificado" : "⚠️ Sin verificar"}
    </span>
  );
}
