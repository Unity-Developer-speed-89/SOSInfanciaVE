import type { Metadata } from "next";
import Link from "next/link";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";

export const metadata: Metadata = {
  title: "Protección de la privacidad de los menores",
  description:
    "Cómo protegemos la información de los niños y niñas en esta plataforma.",
};

const SECTIONS = [
  {
    title: "¿Por qué no publicamos fotos?",
    body: "Para proteger la dignidad e identidad de cada niño o niña, no mostramos fotos en listados públicos. Usamos avatares y descripciones físicas que permiten identificar sin exponer al menor.",
  },
  {
    title: "¿Cómo funciona el sistema de descripción?",
    body: "Recopilamos características físicas (edad, estatura, complexión, color de cabello, ropa, señas particulares) que ayudan a reconocer al niño sin necesidad de una fotografía pública.",
  },
  {
    title: "¿Quién puede ver la información?",
    body: "La descripción es de acceso público. Las fotos faciales, cuando existen, solo son visibles para coordinadores verificados y nunca aparecen en búsquedas abiertas.",
  },
  {
    title: "¿Cómo protegemos los datos?",
    body: "Aplicamos controles de acceso y restricciones estrictas sobre las fotos. La foto facial nunca se expone en la API pública. // TODO: completar con política legal real",
  },
  {
    title: "¿Puedo solicitar la eliminación?",
    body: "Sí. Puedes solicitar la eliminación de la información o de una foto en cualquier momento.",
  },
];

export default function PrivacidadMenoresPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="font-display text-3xl font-bold text-text-primary">
        Protección de la privacidad de los menores
      </h1>
      <p className="mt-2 text-text-secondary">
        Cómo protegemos la información de los niños y niñas en esta plataforma.
      </p>

      <div className="mt-6">
        <PrivacyNotice />
      </div>

      <div className="mt-8 space-y-4">
        {SECTIONS.map((s) => (
          <section
            key={s.title}
            className="rounded-xl border border-border-default bg-surface-card p-5"
          >
            <h2 className="text-lg font-semibold text-text-primary">
              {s.title}
            </h2>
            <p className="mt-2 text-sm text-text-secondary">{s.body}</p>
          </section>
        ))}
      </div>

      <p className="mt-8 text-sm text-text-secondary">
        ¿Tienes dudas?{" "}
        <Link href="/#emergencia" className="font-semibold text-blue-mid hover:underline">
          Contactar al equipo →
        </Link>
      </p>
    </div>
  );
}
