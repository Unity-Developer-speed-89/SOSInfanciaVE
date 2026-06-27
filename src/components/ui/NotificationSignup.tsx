"use client";

// TODO: POST /api/notifications/subscribe
import { useState } from "react";
import { Bell, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface NotificationSignupProps {
  variant?: "full" | "compact";
  className?: string;
}

export function NotificationSignup({
  variant = "full",
  className,
}: NotificationSignupProps) {
  const [byEmail, setByEmail] = useState(false);
  const [byWhatsapp, setByWhatsapp] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const canSubmit =
    (byEmail && email.trim()) || (byWhatsapp && phone.trim());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    // TODO: POST /api/notifications/subscribe
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setDone(true);
  };

  if (done) {
    return (
      <p
        className={cn(
          "rounded-lg bg-green-light px-4 py-3 text-sm font-medium text-green-hope",
          className
        )}
      >
        ✅ Recibirás alertas cuando haya novedades.
      </p>
    );
  }

  const compact = variant === "compact";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        compact
          ? "space-y-3"
          : "rounded-2xl border border-border-default bg-surface-card p-6 shadow-card",
        className
      )}
    >
      {!compact && (
        <div className="mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-blue-trust" aria-hidden />
          <h3 className="text-lg font-semibold text-text-primary">
            Recibe alertas de nuevos casos
          </h3>
        </div>
      )}

      <div
        className={cn(
          "flex flex-wrap gap-3",
          compact ? "text-white/90" : "text-text-secondary"
        )}
      >
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={byEmail}
            onChange={(e) => setByEmail(e.target.checked)}
          />
          Por Email
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={byWhatsapp}
            onChange={(e) => setByWhatsapp(e.target.checked)}
          />
          Por WhatsApp
        </label>
      </div>

      <div className="mt-3 space-y-2">
        {byEmail && (
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm text-text-primary"
          />
        )}
        {byWhatsapp && (
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="04XX-XXX-XXXX"
            className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm text-text-primary"
          />
        )}
      </div>

      <button
        type="submit"
        disabled={!canSubmit || loading}
        className="btn-primary mt-3 w-full disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Activando...
          </>
        ) : (
          "Activar alertas"
        )}
      </button>
    </form>
  );
}
