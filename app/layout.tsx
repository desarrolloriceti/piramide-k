import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LogoHoja from "@/components/LogoHoja";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Piramide K — Nutrición inteligente",
  description:
    "Calcula tu IMC y recibe un menú semanal personalizado según tu plan calórico.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className={`${inter.className} bg-surface text-ink antialiased`}>
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-line bg-white">
            <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
              <LogoHoja className="h-9 w-9" />
              <div>
                <p className="text-lg font-semibold tracking-tight text-brand">
                  Piramide K
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                  Nutrición
                </p>
              </div>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-line bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 text-sm text-muted">
              <span className="font-medium text-brand">Piramide K</span>
              <span>© 2026</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
