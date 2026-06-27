"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ModeSwitch } from "@/components/layout/ModeSwitch";
import { ChildModeBanner } from "@/components/layout/ChildModeBanner";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/buscar", label: "Buscar" },
  { href: "/reportar-desaparecido", label: "Reportar" },
  { href: "/mapa", label: "Mapa" },
  { href: "/dashboard", label: "Coordinación" },
  { href: "/privacidad-menores", label: "Privacidad" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="border-b border-border-default bg-surface-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Logo />

          <div className="hidden items-center gap-6 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-text-secondary transition-colors hover:text-text-primary"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ModeSwitch />
            <Link href="/reportar-desaparecido" className="btn-primary text-sm">
              📋 Reportar ahora
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="rounded-lg p-2 text-text-primary lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-border-default bg-surface-card px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-text-secondary hover:text-text-primary"
                >
                  {l.label}
                </Link>
              ))}
              <ModeSwitch className="mt-2 flex-wrap" />
              <Link
                href="/reportar-desaparecido"
                onClick={() => setOpen(false)}
                className="btn-primary mt-2 text-sm"
              >
                📋 Reportar ahora
              </Link>
            </div>
          </div>
        )}
      </nav>
      <ChildModeBanner />
    </>
  );
}
