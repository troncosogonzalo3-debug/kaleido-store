"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { formatCLP } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { MotionPhotoStack } from "@/components/MotionPhotoStack";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isInCart, setCartOpen } = useStore();
  const [hovered, setHovered] = useState(false);
  const inCart = isInCart(product.id);
  const isSold = product.estado !== "disponible";

  const handleQuickAction = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isSold) return;
    if (inCart) {
      setCartOpen(true);
    } else {
      addToCart(product.id);
    }
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group flex flex-col ${
        isSold ? "opacity-65" : "card-crimson-hover rounded-2xl"
      }`}
    >
      {/* Soft-Rounded 3:4 Editorial Photo Frame with Slow Motion-Blur Glide */}
      <Link
        href={`/producto/${product.id}`}
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-black block border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626] ${
          isSold
            ? "border-white/[0.05]"
            : "border-white/[0.07] group-hover:border-red-700/55"
        }`}
      >
        <MotionPhotoStack
          fotos={product.fotos}
          alt={product.titulo}
          width={480}
          height={640}
          cycleOnHover
          hovered={hovered}
          intervalMs={2800}
          durationMs={1400}
          grayscale={isSold}
        />

        {/* Sold frosted pill only when sold/reserved */}
        {isSold && (
          <span className="absolute left-2.5 top-2.5 z-20 rounded-full glass-pill px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#e5e2dc]">
            {product.estado === "reservado" ? "Reservada" : "Vendida"}
          </span>
        )}

        {/* Desktop floating frosted-glass Quick-Add pill on hover */}
        {!isSold && (
          <div className="hidden sm:flex absolute inset-x-3 bottom-3 z-20 translate-y-4 opacity-0 transition-[transform,opacity] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <button
              type="button"
              onClick={handleQuickAction}
              className={`flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                inCart
                  ? "glass-pill border-red-600/70 text-[#f5f2ed]"
                  : "glass-pill text-white hover:bg-[#b91c1c] hover:border-[#b91c1c]"
              }`}
            >
              {inCart ? (
                <>
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#ef4444]" />
                  En tu bolsa
                </>
              ) : (
                <>
                  <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
                  Agregar
                </>
              )}
            </button>
          </div>
        )}
      </Link>

      {/* Clean Bottom Hierarchy */}
      <div className="pt-3.5 px-0.5 space-y-1.5 min-w-0">
        <Link
          href={`/producto/${product.id}`}
          className="block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
        >
          <h3 className="truncate text-[13px] sm:text-sm font-medium text-[#f5f2ed] group-hover:text-white transition-colors">
            {product.titulo}
          </h3>
        </Link>

        <div className="flex items-baseline justify-between gap-2">
          <span
            className={`tabular-nums text-xs sm:text-[13px] font-semibold ${
              isSold ? "text-[#a8a29e] line-through" : "text-[#e5e2dc]"
            }`}
          >
            {formatCLP(product.precioWeb)}
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#a8a29e]">
            Talla {product.talla}
          </span>
        </div>

        {/* Mobile sleek rounded pill Quick-Add button */}
        {!isSold ? (
          <button
            type="button"
            onClick={handleQuickAction}
            className={`sm:hidden mt-1.5 min-h-[40px] w-full rounded-full py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626] cursor-pointer ${
              inCart
                ? "border border-[#b91c1c] bg-red-950/50 text-white"
                : "border border-white/15 bg-white/[0.04] text-[#e5e2dc] active:bg-[#b91c1c] active:border-[#b91c1c]"
            }`}
          >
            {inCart ? "En tu bolsa" : "Agregar"}
          </button>
        ) : (
          <p className="sm:hidden pt-1 text-[10px] uppercase tracking-[0.14em] text-[#a8a29e]">
            Agotada
          </p>
        )}
      </div>
    </article>
  );
}
