import Link from "next/link";

export function Topbar() {
  return (
    <div
      className="flex h-9 items-center justify-center gap-3 bg-urgencia px-4 text-[13px] text-white sm:justify-between"
      role="region"
      aria-label="Aviso de emergencia"
    >
      <p className="line-clamp-2 text-center sm:line-clamp-1 sm:text-left">
        <span aria-hidden>🔔 </span>
        Emergencia activa en Venezuela por Terremoto. Si tienes información sobre un
        menor, repórtalo.
      </p>
      <Link
        href="/#recursos"
        className="hidden shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-urgencia hover:bg-white/90 sm:inline-flex"
      >
        Ver centros de ayuda →
      </Link>
    </div>
  );
}
