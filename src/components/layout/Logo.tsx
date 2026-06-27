export function Logo({ className = "", variant = "default" }: { className?: string; variant?: "default" | "light" }) {
  const textPrimary = variant === "light" ? "text-white" : "text-text-primary";
  const textAccent = variant === "light" ? "text-urgencia-light" : "text-urgencia";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <path
          d="M16 27s-9.5-6.2-9.5-12.4C6.5 10.1 10.6 7 16 7s9.5 3.1 9.5 7.6C25.5 20.8 16 27 16 27z"
          fill="#C0392B"
        />
      </svg>
      <span className="leading-tight">
        <span className={`block text-base font-bold ${textPrimary}`}>SOS Infancia</span>
        <span className={`block text-xs font-semibold ${textAccent}`}>Venezuela</span>
      </span>
    </span>
  );
}
