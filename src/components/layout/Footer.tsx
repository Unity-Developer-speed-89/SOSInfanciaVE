import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
import { NotificationSignup } from "@/components/ui/NotificationSignup";

const QUICK = [
  { href: "/buscar", label: "Buscar niños" },
  { href: "/reportar-desaparecido", label: "Reportar caso" },
  { href: "#emergencia", label: "Centros de ayuda" },
  { href: "/privacidad-menores", label: "Privacidad" },
];

const INFO = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/privacidad-menores", label: "Política de privacidad" },
  { href: "/#emergencia", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm text-white/70">
            Plataforma humanitaria para reunir niños con sus familias tras el
            terremoto en Venezuela.
          </p>
          <div className="mt-4 flex gap-2">
            {[Facebook, Twitter, Instagram].map((Icon, i) => (
              <span
                key={i}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Enlaces rápidos</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {QUICK.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-white/70 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">Información</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {INFO.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-white/70 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold">¿Necesitas ayuda inmediata?</h4>
          <p className="mt-3 text-xs text-white/60">Líneas de emergencia 24/7</p>
          {/* TODO: confirmar número real oficial */}
          <p className="mt-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm">
            📞 0800-REUNION (738-6466)
          </p>
          {/* TODO: confirmar número real oficial */}
          <p className="mt-2 text-sm text-white/70">WhatsApp: +58 412-123-4567</p>
          <p className="text-sm text-white/70 select-none">
            ayuda@sosinfancia.ve
          </p>
          <div className="mt-4">
            <NotificationSignup variant="compact" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <PrivacyNotice variant="mini" className="text-white/60" />
          <p className="text-xs text-white/60">
            © 2026 SOS Infancia VE. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
