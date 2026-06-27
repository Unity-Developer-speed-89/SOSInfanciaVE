import Link from "next/link";

export function Topbar() {
  return (
    <div className="flex min-h-9 items-center justify-center gap-3 bg-red-alert px-4 py-1.5 text-center text-[13px] text-white">
      <span>
        🔔 Emergencia activa en Venezuela por Terremoto. Si tienes información
        sobre un menor, repórtalo.
      </span>
      <Link
        href="#emergencia"
        className="hidden shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-red-alert sm:inline-block"
      >
        Ver centros de ayuda →
      </Link>
    </div>
  );
}
