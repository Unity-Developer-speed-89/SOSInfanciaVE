// PROTECCIÓN INFANTIL
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrivacyNoticeProps {
  variant?: "full" | "mini";
  className?: string;
}

export function PrivacyNotice({
  variant = "full",
  className,
}: PrivacyNoticeProps) {
  if (variant === "mini") {
    return (
      <p
        className={cn(
          "flex items-start gap-2 text-xs text-text-secondary",
          className
        )}
      >
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-trust" aria-hidden />
        <span>Esta plataforma NO publica fotos de menores.</span>
      </p>
    );
  }

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-r-lg border-l-4 border-blue-trust bg-blue-soft p-3 text-[13px] text-text-secondary",
        className
      )}
    >
      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-trust" aria-hidden />
      <div>
        <p>
          Esta plataforma <strong>NO publica fotos de menores</strong>. Usamos
          descripciones para proteger la privacidad y dignidad de los niños y
          niñas.
        </p>
        <Link
          href="/privacidad-menores"
          className="mt-1 inline-block font-semibold text-blue-trust hover:underline"
        >
          Saber más →
        </Link>
      </div>
    </div>
  );
}
