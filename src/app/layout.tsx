import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KALEIDO — Vestuario Alternativo & Segunda Mano",
  description:
    "Archivo independiente de vestuario alternativo nuevo y de segunda mano en Santiago, Chile. Prendas únicas (1/1) con envíos a todo el país.",
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050505] text-[#f5f2ed] font-sans antialiased selection:bg-[#b91c1c] selection:text-white">
        <StoreProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <AnnouncementBar />
            <Header />
            <main className="flex-1">{children}</main>

            <footer className="mt-8 border-t border-white/10 bg-[#060506]/90 backdrop-blur-md text-[#a8a29e]">
              <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-3 lg:col-span-2">
                    <div className="flex items-center gap-3">
                      <img
                        src="/logo-kaleido.jpg"
                        alt="KALEIDO"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full border border-red-800/60 object-cover shadow-[0_0_16px_rgba(185,28,28,0.45)]"
                      />
                      <span
                        translate="no"
                        className="font-display text-xl font-semibold tracking-[0.28em] text-[#f5f2ed]"
                      >
                        KALEIDO
                      </span>
                    </div>
                    <p className="max-w-sm text-xs leading-relaxed text-[#a8a29e]">
                      Vestuario alternativo nuevo y de segunda mano seleccionado
                      en Santiago, Chile. Stock único de una unidad por prenda.
                    </p>
                    <p className="text-xs text-[#e5e2dc]">
                      Instagram{" "}
                      <a
                        href="https://www.instagram.com/k_leidoo/"
                        target="_blank"
                        rel="noreferrer"
                        translate="no"
                        className="underline underline-offset-4 decoration-[#b91c1c] hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
                      >
                        @k_leidoo
                      </a>
                    </p>
                  </div>

                  <div className="space-y-3 text-xs">
                    <p className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5f2ed]">
                      Tienda
                    </p>
                    <ul className="space-y-2">
                      <li>
                        <Link
                          href="/#disponibles"
                          className="hover:text-[#f5f2ed] transition-colors"
                        >
                          Disponibles ahora
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/#catalogo"
                          className="hover:text-[#f5f2ed] transition-colors"
                        >
                          Catálogo completo
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/#envios"
                          className="hover:text-[#f5f2ed] transition-colors"
                        >
                          Envíos a todo Chile
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3 text-xs">
                    <p className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5f2ed]">
                      Condiciones
                    </p>
                    <ul className="space-y-2 text-[#a8a29e]">
                      <li>Piezas únicas (stock 1/1)</li>
                      <li>No se realizan cambios ni devoluciones</li>
                      <li>No se permuta</li>
                      <li>Reservas solo con pago confirmado</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-[#8a8580] sm:flex-row">
                  <p>
                    <Link
                      href="/admin"
                      className="hover:text-[#d6d3ce] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
                    >
                      © 2026 KALEIDO
                    </Link>{" "}
                    — Santiago, Chile.
                  </p>
                  <p
                    translate="no"
                    className="tracking-widest uppercase text-[10px] text-[#8a8580]"
                  >
                    @k_leidoo
                  </p>
                </div>
              </div>
            </footer>
          </div>
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
