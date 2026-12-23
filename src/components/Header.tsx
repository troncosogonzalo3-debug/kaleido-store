"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/#disponibles", label: "Disponibles" },
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#categorias", label: "Categorías" },
  { href: "/#envios", label: "Envíos" },
];

export function Header() {
  const { cartItems, setCartOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cartItems.length;

  return (
    <header className="sticky top-2.5 sm:top-3 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="relative mx-auto max-w-6xl pointer-events-auto">
        <div className="glass-nav rounded-full px-3 sm:px-5 h-14 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-4">
          {/* Left: Mobile/Tablet menu toggle / Desktop Nav */}
          <div className="flex items-center min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-[#d6d3ce] hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626] cursor-pointer"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>

            <nav
              aria-label="Navegación principal"
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[10.5px] xl:text-[11px] font-medium uppercase tracking-[0.12em] xl:tracking-[0.16em] text-[#b8b3ac]"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap py-1 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Sculpted Cinzel Brand */}
          <div className="flex justify-center shrink-0">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex min-h-[40px] items-center gap-2.5 px-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
            >
              <img
                src="/logo-kaleido.jpg"
                alt="KALEIDO"
                width={28}
                height={28}
                className="h-7 w-7 rounded-full border border-red-800/70 object-cover shadow-[0_0_14px_rgba(185,28,28,0.5)]"
              />
              <span
                translate="no"
                className="font-display text-lg sm:text-xl font-semibold tracking-[0.26em] text-[#f5f2ed] group-hover:text-white transition-colors"
              >
                KALEIDO
              </span>
            </Link>
          </div>

          {/* Right: Frosted Bag Pill */}
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Abrir bolsa de compras (${count} prendas)`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 sm:px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-[#f5f2ed] hover:border-red-600/70 hover:bg-red-950/40 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626] cursor-pointer"
            >
              <ShoppingBag
                aria-hidden="true"
                className={`h-3.5 w-3.5 ${
                  count > 0 ? "text-[#ef4444]" : "text-[#d6d3ce]"
                }`}
              />
              <span className="hidden sm:inline">Bolsa</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 tabular-nums text-[10px] font-semibold ${
                  count > 0
                    ? "bg-[#b91c1c] text-white"
                    : "bg-white/10 text-[#d6d3ce]"
                }`}
              >
                {count}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Frosted Dropdown Menu (overlays content cleanly) */}
        {menuOpen && (
          <nav
            aria-label="Menú móvil"
            className="lg:hidden absolute inset-x-0 top-full mt-2 rounded-3xl border border-white/15 bg-[#0c0a0d]/95 backdrop-blur-2xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-2xl px-4 text-xs font-medium uppercase tracking-[0.18em] text-[#e5e2dc] hover:bg-white/[0.07] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="border-t border-white/10 pt-2 mt-2">
                <a
                  href="https://www.instagram.com/k_leidoo/"
                  target="_blank"
                  rel="noreferrer"
                  translate="no"
                  className="flex min-h-[44px] items-center rounded-2xl px-4 text-xs text-[#f87171] hover:bg-white/[0.05]"
                >
                  Instagram @k_leidoo ↗
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
