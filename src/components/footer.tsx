import Link from "next/link";
import { Heart, Mail, Phone } from "lucide-react";

const EMERGENCY = [
  { label: "Emergencias", tel: "171", display: "171" },
  { label: "Policía", tel: "911", display: "911" },
  { label: "Bomberos", tel: "171", display: "171" },
];

const SOCIAL = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X (Twitter)", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="ayuda" className="bg-tierra text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="accent-line-urgencia pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">
              SOS Infancia Venezuela
            </p>
            <p className="mt-2 font-display text-xl font-bold">
              Reunificando familias
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Plataforma humanitaria de emergencia para ayudar a niños, niñas y
              familias separadas por el terremoto en Venezuela.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/60">
              Emergencias Venezuela
            </p>
            <ul className="space-y-3" role="list">
              {EMERGENCY.map((line) => (
                <li key={line.label}>
                  <a
                    href={`tel:${line.tel}`}
                    className="btn-touch flex items-center gap-3 rounded-xl bg-white/10 px-4 font-semibold hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-urgencia" aria-hidden />
                    <span className="text-sm">{line.label}</span>
                    <span className="ml-auto text-lg text-white">{line.display}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/60">
              Enlaces rápidos
            </p>
            <ul className="space-y-2 text-sm text-white/75" role="list">
              <li>
                <Link href="/reportar-desaparecido" className="hover:text-white">
                  Reportar desaparecido
                </Link>
              </li>
              <li>
                <Link href="/reportar-encontrado" className="hover:text-white">
                  Reportar encontrado
                </Link>
              </li>
              <li>
                <Link href="/buscar" className="hover:text-white">
                  Buscar casos
                </Link>
              </li>
              <li>
                <Link href="/soy-un-nino" className="inline-flex items-center gap-1 hover:text-naranja-nino">
                  <Heart className="h-4 w-4" aria-hidden />
                  Soy un niño
                </Link>
              </li>
            </ul>

            <p className="mt-6 mb-2 text-xs font-bold uppercase tracking-widest text-white/60">
              Redes
            </p>
            <div className="flex flex-wrap gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/75 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <p
              className="mt-4 flex items-center gap-2 text-sm text-white/50 select-none pointer-events-none"
              aria-label="Correo de contacto de ejemplo, próximamente disponible"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <span>
                <span className="text-white/40">Correo (ejemplo):</span>{" "}
                ayuda@ejemplo.com
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:px-6">
          <p>&copy; {year} SOS Infancia Venezuela. Todos los derechos reservados.</p>
          <p>Hecho con esperanza para las familias venezolanas</p>
        </div>
      </div>
    </footer>
  );
}
