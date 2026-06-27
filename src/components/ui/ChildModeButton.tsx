import Link from "next/link";
import { cn } from "@/lib/utils";

interface ChildModeButtonProps {
  className?: string;
  compact?: boolean;
}

export function ChildModeButton({ className, compact }: ChildModeButtonProps) {
  return (
    <Link
      href="/soy-un-nino"
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full bg-naranja-nino font-bold text-white shadow-md transition-colors hover:bg-naranja-nino/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naranja-nino",
        compact ? "btn-touch px-3 text-sm" : "btn-touch px-4 text-base",
        className
      )}
    >
      <span aria-hidden>👦</span>
      {compact ? "Soy un niño" : "Soy un niño"}
    </Link>
  );
}
