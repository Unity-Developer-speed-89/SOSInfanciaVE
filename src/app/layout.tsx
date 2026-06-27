import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { EmergencyPanel } from "@/components/ui/EmergencyPanel";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SOS Infancia Venezuela — Reunificación familiar",
    template: "%s | SOS Infancia VE",
  },
  description:
    "Plataforma humanitaria de emergencia para reunificar familias separadas por el terremoto en Venezuela. Reporta, busca y ayuda.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    siteName: "SOS Infancia Venezuela",
    locale: "es_VE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-body bg-arena text-tierra antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-urgencia focus:px-4 focus:py-2 focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Saltar al contenido principal
        </a>

        <AlertBanner />
        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
        <EmergencyPanel />
      </body>
    </html>
  );
}
