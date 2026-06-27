import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { Logo } from "@/components/layout/Logo";

const QUICK_LINKS = [
  { label: "Buscar niños", href: "/buscar" },
  { label: "Reportar caso", href: "/reportar-desaparecido" },
  { label: "Centros de ayuda", href: "/#recursos" },
  { label: "Recursos", href: "/#recursos" },
  { label: "Acerca de nosotros", href: "/#ayuda" },
];

const INFO_LINKS = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Preguntas frecuentes", href: "/#ayuda" },
  { label: "Términos de uso", href: "/#ayuda" },
  { label: "Política de privacidad", href: "/#ayuda" },
  { label: "Contacto", href: "/#ayuda" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="ayuda" className="bg-tierra text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" className="mb-4" />
            <p className="text-sm leading-relaxed text-white/70">
              Plataforma dedicada a reunir niños con sus familias después de
              emergencias y desastres.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "X (Twitter)" },
                { icon: Instagram, label: "Instagram" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold">Enlaces rápidos</p>
            <ul className="space-y-2 text-sm text-white/70" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold">Información</p>
            <ul className="space-y-2 text-sm text-white/70" role="list">
              {INFO_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold">¿Necesitas ayuda inmediata?</p>
            <p className="text-sm leading-relaxed text-white/70">
              Usa el botón de emergencia en la esquina inferior izquierda para ver
              líneas oficiales de Venezuela.
            </p>
            <p className="mt-4 text-sm text-white/50">
              Los canales de contacto de esta plataforma se publicarán aquí cuando
              estén disponibles.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>© {year} SOS Infancia VE. Todos los derechos reservados.</p>
          <p>Hecho con ♥ para ayudar a las familias venezolanas</p>
        </div>
      </div>
    </footer>
  );
}
