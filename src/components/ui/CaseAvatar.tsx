// PROTECCIÓN INFANTIL: Reemplaza fotos reales en listados públicos.
import type { CaseGender } from "@/types";
import { cn } from "@/lib/utils";

const PALETTE = [
  "#DBEAFE",
  "#DCFCE7",
  "#FEF3C7",
  "#FCE7F3",
  "#EDE9FE",
  "#FFEDD5",
  "#CFFAFE",
  "#F0FDF4",
];

export function hashColor(nombre: string): string {
  const sum = nombre
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
}

function initials(nombre: string): string {
  const parts = nombre.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

interface CaseAvatarProps {
  nombre: string;
  edad: number;
  genero: CaseGender;
  size?: number;
  className?: string;
}

export function CaseAvatar({
  nombre,
  edad,
  genero,
  size = 80,
  className,
}: CaseAvatarProps) {
  const bg = hashColor(nombre);

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg",
        className
      )}
      style={{ width: size, height: size, background: bg }}
      role="img"
      aria-label={`Avatar de ${nombre}, ${edad} años`}
    >
      <Silhouette genero={genero} size={size} />
      <span
        className="relative z-10 font-bold text-text-primary/80"
        style={{ fontSize: size * 0.3 }}
      >
        {initials(nombre)}
      </span>
      <span
        className="absolute bottom-1 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/80 px-2 py-0.5 font-semibold text-text-primary"
        style={{ fontSize: Math.max(9, size * 0.13) }}
      >
        {edad} años
      </span>
    </div>
  );
}

function Silhouette({ genero, size }: { genero: CaseGender; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className="absolute inset-0 opacity-25"
      aria-hidden
    >
      <circle cx="40" cy="28" r="14" fill="currentColor" />
      {genero === "niña" ? (
        <path
          d="M16 80c0-16 10-28 24-28s24 12 24 28z"
          fill="currentColor"
        />
      ) : (
        <path d="M20 80c0-14 9-26 20-26s20 12 20 26z" fill="currentColor" />
      )}
    </svg>
  );
}
