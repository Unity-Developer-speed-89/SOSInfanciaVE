// TODO: confirmar todos los números con fuentes oficiales
const CONTACTS = [
  { icon: "🚔", label: "Policía", number: "171", tel: "171" },
  { icon: "🚑", label: "Ambulancia", number: "171", tel: "171" },
  { icon: "🔴", label: "Cruz Roja", number: "0800-278-9762", tel: "08002789762" },
  {
    icon: "🏛️",
    label: "Protección Civil",
    number: "0800-244-8255",
    tel: "08002448255",
  },
];

export function EmergencyContactsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-2xl border-l-4 border-red-alert bg-red-light p-8">
        <h2 className="font-display text-2xl font-bold text-text-primary">
          ☎️ Líneas de emergencia
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CONTACTS.map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between rounded-xl bg-surface-card p-4 shadow-sm"
            >
              <div>
                <p className="font-semibold text-text-primary">
                  {c.icon} {c.label}
                </p>
                <p className="text-sm text-text-secondary">{c.number}</p>
              </div>
              <a
                href={`tel:${c.tel}`}
                className="rounded-lg bg-red-alert px-3 py-2 text-sm font-semibold text-white"
              >
                Llamar ahora →
              </a>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-red-alert">
          ⚠️ Verifica estos números con fuentes oficiales antes de la
          publicación final.
        </p>
      </div>
    </section>
  );
}
