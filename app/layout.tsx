import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Piramide K - Nutrición Inteligente",
  description: "Planificación nutricional personalizada con análisis científico",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="bg-gray-50">
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <h1 className="text-3xl font-bold">🥗 Piramide K</h1>
              <p className="text-blue-100">Nutrición Inteligente</p>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-gray-800 text-white mt-12">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-bold mb-2">Piramide K</h3>
                  <p className="text-gray-400">
                    Planificación nutricional basada en datos científicos
                  </p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Enlaces</h3>
                  <ul className="space-y-2 text-gray-400">
                    <li>
                      <a href="#" className="hover:text-white transition">
                        Inicio
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition">
                        Alimentos
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition">
                        Planes
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Contacto</h3>
                  <p className="text-gray-400">
                    <a
                      href="mailto:info@piramidek.com"
                      className="hover:text-white transition"
                    >
                      info@piramidek.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                <p>
                  &copy; 2024 Piramide K. Todos los derechos reservados.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
