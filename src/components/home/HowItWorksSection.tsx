import {
  ClipboardList,
  HeartHandshake,
  Megaphone,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Reporta o busca",
    desc: "Llena un formulario simple con la información que tengas.",
    icon: ClipboardList,
    circle: "bg-urgencia-light text-urgencia",
  },
  {
    number: "2",
    title: "Verificamos",
    desc: "Nuestro equipo verifica la información recibida.",
    icon: ShieldCheck,
    circle: "bg-esperanza-light text-esperanza",
  },
  {
    number: "3",
    title: "Compartimos",
    desc: "Publicamos el caso en nuestra red de ayuda y aliados.",
    icon: Megaphone,
    circle: "bg-cielo-light text-cielo",
  },
  {
    number: "4",
    title: "Reencontramos",
    desc: "Trabajamos para reunir al niño con su familia.",
    icon: HeartHandshake,
    circle: "bg-alerta-light text-alerta",
  },
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="scroll-mt-header bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-center text-[32px] font-bold text-text-primary">
          ¿Cómo funciona?
        </h2>

        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute left-[12.5%] right-[12.5%] top-9 hidden border-t-2 border-dashed border-border lg:block"
            aria-hidden
          />

          {steps.map((step) => (
            <div key={step.number} className="relative text-center">
              <div
                className={`relative z-10 mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full ${step.circle}`}
              >
                <step.icon className="h-7 w-7" aria-hidden />
              </div>
              <span className="mt-3 block text-sm font-bold text-text-muted">
                Paso {step.number}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
