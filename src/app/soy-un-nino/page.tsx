"use client";

import { useEffect } from "react";
import { useMode } from "@/context/ModeContext";
import { ChildForm } from "@/components/forms/ChildForm";

export default function SoyUnNinoPage() {
  const { setMode } = useMode();

  useEffect(() => {
    setMode("child");
  }, [setMode]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-child-bg px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 text-center">
          <p className="mb-4 text-5xl" aria-hidden>
            🤝
          </p>
          <h1 className="font-display text-3xl font-bold text-child-text sm:text-4xl">
            Estás a salvo aquí
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-child-text/80">
            No tengas miedo. Alguien te va a ayudar muy pronto. ❤️
          </p>
        </div>
        <ChildForm />
      </div>
    </div>
  );
}
