"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { ChildModeButton } from "@/components/ui/ChildModeButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Buscar", href: "/buscar" },
  { label: "Encontrados", href: "/buscar?estado=encontrado" },
  { label: "Ayuda", href: "/#ayuda" },
];

const REPORT_LINKS = [
  { label: "Perdí a un niño", href: "/reportar-desaparecido" },
  { label: "Encontré a un niño", href: "/reportar-encontrado" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const pathname = usePathname();
  const isChildMode = pathname === "/soy-un-nino";

  useEffect(() => {
    setMobileOpen(false);
    setReportOpen(false);
  }, [pathname]);

  if (isChildMode) {
    return (
      <header className="sticky top-0 z-50 border-b border-sombra/15 bg-arena/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <Link href="/" className="text-lg font-bold text-tierra">
            ← Volver
          </Link>
          <span className="text-sm font-medium text-naranja-nino">Modo niño</span>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 shadow-md">
      <nav className="border-b border-sombra/20 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2"
            aria-label="SOS Infancia Venezuela - Inicio"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-urgencia text-sm font-black text-white">
              SOS
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block font-display text-sm font-bold leading-tight text-tierra">
                Infancia
              </span>
              <span className="block text-xs font-semibold text-esperanza">
                Venezuela
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-semibold text-tierra hover:bg-arena",
                  pathname === link.href && "bg-arena text-urgencia"
                )}
              >
                {link.label}
              </Link>
            ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => setReportOpen((o) => !o)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-tierra hover:bg-arena"
                aria-expanded={reportOpen}
              >
                Reportar
                <ChevronDown className={cn("h-4 w-4", reportOpen && "rotate-180")} />
              </button>
              {reportOpen && (
                <div className="absolute right-0 top-full mt-1 w-52 rounded-xl border border-sombra/20 bg-white py-1 shadow-lg">
                  {REPORT_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm font-medium text-tierra hover:bg-arena"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ChildModeButton compact className="hidden sm:inline-flex" />
            <Link
              href="/reportar-desaparecido"
              className="btn-touch hidden rounded-full bg-urgencia px-4 text-sm font-bold text-white hover:bg-urgencia/90 sm:inline-flex sm:items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-urgencia"
            >
              Reportar ahora
            </Link>
            <ChildModeButton compact className="sm:hidden" />
            <button
              type="button"
              className="btn-touch rounded-lg p-2 text-tierra lg:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-sombra/15 bg-white px-4 py-4 lg:hidden">
            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="btn-touch block rounded-lg px-3 font-semibold text-tierra hover:bg-arena"
                >
                  {link.label}
                </Link>
              ))}
              <p className="px-3 pt-2 text-xs font-bold uppercase tracking-wide text-sombra">
                Reportar
              </p>
              {REPORT_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="btn-touch block rounded-lg px-3 text-tierra hover:bg-arena"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/reportar-desaparecido"
                className="btn-touch mt-3 flex w-full items-center justify-center rounded-xl bg-urgencia font-bold text-white"
              >
                Reportar ahora
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
