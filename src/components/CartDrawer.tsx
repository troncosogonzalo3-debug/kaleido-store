"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Trash2, ArrowRight, ShoppingBag, Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  formatCLP,
  OUTFIT_DISCOUNT_THRESHOLD,
} from "@/lib/format";

export function CartDrawer() {
  const {
    products,
    cartItems,
    cartOpen,
    setCartOpen,
    addToCart,
    removeFromCart,
    subtotal,
    discount,
    hasOutfitDiscount,
  } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const remainingForDiscount = Math.max(0, OUTFIT_DISCOUNT_THRESHOLD - subtotal);
  const cartIdSet = new Set(cartItems.map((i) => i.id));

  const crossSellItems = products
    .filter((p) => !p.oculta && p.estado === "disponible" && !cartIdSet.has(p.id))
    .slice(0, 2);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/12 bg-[#09080a]/90 backdrop-blur-2xl overscroll-contain animate-drawer-in">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-serif text-2xl font-normal tracking-wide text-[#f5f2ed]">
            Tu bolsa <span className="text-base text-[#a8a29e]">({cartItems.length})</span>
          </h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Cerrar bolsa"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#b5afa8] hover:border-white/30 hover:text-white cursor-pointer"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        {/* Discount notice */}
        <div className="border-b border-white/10 bg-red-950/25 px-5 py-2.5 text-xs text-[#e5e2dc]">
          {hasOutfitDiscount ? (
            <p className="text-emerald-400">
              10% de descuento aplicado por outfit completo (ahorras{" "}
              <span className="tabular-nums font-medium">{formatCLP(discount)}</span>).
            </p>
          ) : (
            <p>
              Lleva 2 o más prendas (o suma{" "}
              <span className="tabular-nums text-white font-semibold">
                {formatCLP(remainingForDiscount)}
              </span>
              ) para obtener 10% OFF automático.
            </p>
          )}
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 space-y-6">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full glass-pill text-[#a8a29e]">
                <ShoppingBag aria-hidden="true" className="h-6 w-6" />
              </div>
              <p className="font-serif text-3xl text-[#f5f2ed]">
                Tu bolsa está vacía
              </p>
              <p className="mt-1.5 max-w-xs text-xs text-[#a8a29e] leading-relaxed">
                Cada prenda tiene stock único de una unidad. Explora el catálogo
                para encontrar tus favoritas.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-6 min-h-[42px] rounded-full border border-white/25 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f5f2ed] hover:border-white transition-colors cursor-pointer"
              >
                Ver catálogo
              </button>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5"
                  >
                    <Link
                      href={`/producto/${item.id}`}
                      onClick={() => setCartOpen(false)}
                      className="aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-xl bg-black border border-white/10"
                    >
                      <img
                        src={item.fotos[0]}
                        alt={item.titulo}
                        width={64}
                        height={85}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/producto/${item.id}`}
                            onClick={() => setCartOpen(false)}
                            className="truncate text-sm font-medium text-[#f5f2ed] hover:text-white"
                          >
                            {item.titulo}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Quitar prenda"
                            className="flex h-10 w-10 -mr-2 -mt-1.5 shrink-0 items-center justify-center rounded-full text-[#a8a29e] hover:bg-white/[0.06] hover:text-[#f87171] transition-colors cursor-pointer"
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#a8a29e]">
                          Talla {item.talla} · Pieza única
                        </p>
                      </div>
                      <p className="tabular-nums text-sm font-semibold text-[#f5f2ed]">
                        {formatCLP(item.precioWeb)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {!hasOutfitDiscount && crossSellItems.length > 0 && (
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a8a29e]">
                    Completa el outfit (10% OFF)
                  </p>
                  <div className="space-y-2.5">
                    {crossSellItems.map((sug) => (
                      <div
                        key={sug.id}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5"
                      >
                        <img
                          src={sug.fotos[0]}
                          alt={sug.titulo}
                          width={44}
                          height={58}
                          className="aspect-[3/4] w-11 shrink-0 rounded-lg object-cover bg-black border border-white/10"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-xs font-medium text-[#f5f2ed]">
                            {sug.titulo}
                          </p>
                          <p className="tabular-nums text-[11px] text-[#a8a29e]">
                            Talla {sug.talla} · {formatCLP(sug.precioWeb)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(sug.id)}
                          className="shrink-0 inline-flex min-h-[40px] items-center gap-1 rounded-full border border-white/20 px-3.5 text-[10px] font-semibold uppercase tracking-wider text-[#f5f2ed] hover:border-[#b91c1c] hover:bg-[#b91c1c] transition-colors cursor-pointer"
                        >
                          <Plus aria-hidden="true" className="h-3 w-3" /> Sumar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Totals */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 bg-black/50 p-5 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#a8a29e]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#f5f2ed]">
                  {formatCLP(subtotal)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Descuento 10%</span>
                  <span className="tabular-nums">-{formatCLP(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#a8a29e]">
                <span>Envío</span>
                <span>Se calcula al finalizar</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-sm font-semibold text-[#f5f2ed]">
                <span>Total estimado</span>
                <span className="tabular-nums">
                  {formatCLP(subtotal - discount)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#b91c1c] py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_-6px_rgba(220,38,38,0.6)] hover:bg-[#dc2626] transition-colors"
            >
              Continuar al envío y pago
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
