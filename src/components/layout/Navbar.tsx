"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ChildModeButton } from "@/components/ui/ChildModeButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Buscar", href: "/buscar" },
  { label: "Reportar", href: "/reportar-desaparecido" },
  { label: "Recursos", href: "/#recursos" },
  { label: "Centros de ayuda", href: "/#recursos" },
  { label: "Acerca de", href: "/#ayuda" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isChildMode = pathname === "/soy-un-nino";

  useEffect(() => setOpen(false), [pathname]);

  if (isChildMode) {
    return (
      <nav className="h-16 border-b border-border bg-surface">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-sm font-semibold text-text-secondary hover:text-text-primary">
            ← Volver al inicio
          </Link>
          <span className="text-sm font-medium text-naranja-nino">Modo niño</span>
        </div>
      </nav>
    );
  }

  return (
    <nav className="h-16 border-b border-border bg-surface shadow-card">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="SOS Infancia Venezuela - Inicio">
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary",
                pathname === link.href && "text-text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ChildModeButton compact className="hidden sm:inline-flex" />
          <button
            type="button"
            className="hidden items-center gap-1 rounded-md px-2 py-1.5 text-sm text-text-secondary sm:inline-flex"
            aria-label="Idioma español"
          >
            ES <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          </button>
          <Link
            href="/reportar-desaparecido"
            className="hidden rounded-full bg-urgencia px-4 py-2 text-sm font-semibold text-white hover:bg-urgencia-dark sm:inline-flex"
          >
            📋 Reportar ahora
          </Link>
          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-text-primary lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-surface px-4 py-4 lg:hidden">
          <div className="space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-surface-alt"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/reportar-desaparecido"
            className="btn-touch mt-4 flex w-full items-center justify-center rounded-full bg-urgencia font-semibold text-white"
          >
            📋 Reportar ahora
          </Link>
          <div className="mt-3 flex justify-center">
            <ChildModeButton />
          </div>
        </div>
      )}
    </nav>
  );
}
