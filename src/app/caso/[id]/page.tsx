// TODO: fetch desde /api/cases/[id]
// SEGURIDAD: La foto facial solo se expone a coordinadores verificados.
// Nunca en listados públicos.
import { notFound } from "next/navigation";
import { getCaseById } from "@/lib/cases";
import { CasoPageClient } from "./caso-client";

export default async function CasoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const caso = getCaseById(id);

  if (!caso) {
    notFound();
  }

  return <CasoPageClient caso={caso} />;
}
