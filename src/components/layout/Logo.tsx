import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="#DC2626"
        aria-hidden
      >
        <path d="M12 21s-7.5-4.6-10-9.2C.6 8.5 2.3 5 5.6 5c2 0 3.4 1.2 4.4 2.6C11 6.2 12.4 5 14.4 5 17.7 5 19.4 8.5 18 11.8 15.5 16.4 12 21 12 21z" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-base font-bold ${
            light ? "text-white" : "text-text-primary"
          }`}
        >
          SOS Infancia
        </span>
        <span className="text-[11px] font-semibold text-red-alert">
          Venezuela
        </span>
      </span>
    </Link>
  );
}
