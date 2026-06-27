import Link from "next/link";

const PARTNERS = [
  "UNICEF",
  "Cruz Roja Venezolana",
  "Save the Children",
  "Protección Civil",
  "ACNUR",
];

export function PartnersSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 text-center">
      <h2 className="font-display text-3xl font-bold text-text-primary">
        Trabajamos con organizaciones de confianza
      </h2>
      <p className="mt-2 text-text-secondary">
        Alianzas que amplían nuestro alcance
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {PARTNERS.map((p) => (
          <span
            key={p}
            className="rounded-lg border border-border-default bg-surface-alt px-6 py-3 font-semibold text-text-secondary transition-colors hover:border-blue-trust/30 hover:bg-blue-soft hover:text-blue-trust"
          >
            {p}
          </span>
        ))}
      </div>
      <p className="mt-6 text-sm text-text-secondary">
        ¿Tu organización quiere unirse?{" "}
        <Link href="#emergencia" className="font-semibold text-blue-mid hover:underline">
          Contáctanos →
        </Link>
      </p>
    </section>
  );
}
