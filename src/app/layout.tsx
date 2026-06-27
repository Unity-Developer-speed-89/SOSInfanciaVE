import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { ModeProvider } from "@/context/ModeContext";
import { AuthProvider } from "@/context/AuthContext";
import { A11yProvider } from "@/context/A11yContext";
import { Topbar } from "@/components/layout/Topbar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AccessibilityToolbar } from "@/components/ui/AccessibilityToolbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    default: "SOS Infancia Venezuela — Reunificación Familiar",
    template: "%s | SOS Infancia VE",
  },
  description:
    "Plataforma humanitaria para reunir niños con sus familias tras el terremoto en Venezuela. Reporta desaparecidos, busca encontrados, pide ayuda.",
  keywords: [
    "Venezuela",
    "terremoto",
    "niños desaparecidos",
    "reunificación familiar",
    "protección infantil",
  ],
  authors: [{ name: "SOS Infancia VE" }],
  creator: "SOS Infancia VE",
  openGraph: {
    title: "SOS Infancia Venezuela",
    description: "Reunimos familias separadas por el terremoto",
    url: "https://sosinfancia.ve",
    siteName: "SOS Infancia Venezuela",
    locale: "es_VE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOS Infancia Venezuela",
    description: "Reunimos familias separadas por el terremoto",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-surface-page text-text-primary antialiased">
        <ModeProvider>
          <AuthProvider>
            <A11yProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-red-alert focus:px-4 focus:py-2 focus:font-semibold focus:text-white focus:shadow-lg"
              >
                Saltar al contenido principal
              </a>

              <header className="sticky top-0 z-50">
                <Topbar />
                <Navbar />
              </header>

              <main id="main-content">{children}</main>

              <Footer />
              <AccessibilityToolbar />
            </A11yProvider>
          </AuthProvider>
        </ModeProvider>
      </body>
    </html>
  );
}
