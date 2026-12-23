"use client";

import { use, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  X,
  ZoomIn,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCLP } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { MotionPhotoStack } from "@/components/MotionPhotoStack";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { products, addToCart, isInCart, setCartOpen } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  const product = products.find((p) => p.id === id);

  const outfitSuggestions = useMemo(() => {
    if (!product) return [];
    const visible = products.filter((p) => p.id !== product.id && !p.oculta);
    const available = visible.filter((p) => p.estado === "disponible");
    const rest = visible.filter((p) => p.estado !== "disponible");
    return [...available, ...rest].slice(0, 4);
  }, [products, product]);

  if (!product || product.oculta) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <p className="font-serif text-4xl text-[#f5f2ed]">
          Prenda no disponible
        </p>
        <p className="mt-2 text-xs text-[#a8a29e]">
          Esta publicación no se encuentra visible en el catálogo actual.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f5f2ed] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#050505]"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Volver al catálogo
        </Link>
      </div>
    );
  }

  const isSold = product.estado !== "disponible";
  const inCart = isInCart(product.id);
  const totalPhotos = product.fotos.length;

  const prevPhoto = () =>
    setActiveIndex((prev) => (prev === 0 ? totalPhotos - 1 : prev - 1));
  const nextPhoto = () =>
    setActiveIndex((prev) => (prev === totalPhotos - 1 ? 0 : prev + 1));

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || totalPhotos <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextPhoto();
      else prevPhoto();
    }
    touchStartX.current = null;
  };

  return (
    <div className="pb-32 lg:pb-20 pt-2 lg:pt-4">
      <div className="mx-auto max-w-6xl px-4 py-1.5 lg:py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#a8a29e] hover:text-[#f5f2ed] transition-colors"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          Volver al catálogo
        </Link>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Left: Soft-Rounded Touch Carousel (height-controlled on mobile, full 3:4 on desktop) */}
        <div className="lg:col-span-6">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative h-[45svh] max-h-[380px] sm:max-h-[420px] lg:h-auto lg:max-h-none lg:aspect-[3/4] w-full overflow-hidden rounded-3xl border border-white/12 bg-black shadow-[0_24px_60px_-24px_rgba(185,28,28,0.45)] select-none"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={`Ampliar foto de ${product.titulo}`}
              className="block h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
            >
              <MotionPhotoStack
                fotos={product.fotos}
                alt={product.titulo}
                width={720}
                height={960}
                activeIndex={activeIndex}
                durationMs={1350}
                priority
                grayscale={isSold}
                imgClassName={isSold ? "opacity-80" : ""}
              />
            </button>

            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Abrir zoom de imagen"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full glass-pill text-[#f5f2ed] hover:bg-black/80 transition-colors cursor-pointer"
            >
              <ZoomIn aria-hidden="true" className="h-4 w-4" />
            </button>

            {isSold && (
              <span className="absolute left-3.5 top-3.5 z-20 rounded-full glass-pill px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5f2ed]">
                {product.estado === "reservado" ? "Reservada" : "Vendida"}
              </span>
            )}

            {totalPhotos > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full glass-pill text-[#f5f2ed] hover:bg-black/80 cursor-pointer"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label="Foto siguiente"
                  className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full glass-pill text-[#f5f2ed] hover:bg-black/80 cursor-pointer"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>

                <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full glass-pill px-2.5 py-1">
                  {product.fotos.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver foto ${idx + 1}`}
                      className="flex h-6 items-center px-1 cursor-pointer"
                    >
                      <span
                        className={`block h-1 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-6 bg-[#ef4444]"
                            : "w-2 bg-white/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {totalPhotos > 1 && (
            <div className="mt-3.5 hidden lg:flex gap-2.5 overflow-x-auto no-scrollbar">
              {product.fotos.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Seleccionar miniatura ${idx + 1}`}
                  className={`aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-xl bg-black border transition-opacity cursor-pointer ${
                    idx === activeIndex
                      ? "border-[#dc2626]"
                      : "border-white/12 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`Miniatura ${idx + 1}`}
                    width={64}
                    height={85}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Editorial Details */}
        <div className="mt-4 lg:col-span-6 lg:mt-0 space-y-5 lg:space-y-6">
          <div className="space-y-1.5 border-b border-white/10 pb-4 lg:pb-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a8a29e]">
              {product.categoria} · Talla {product.talla} · {product.condicion}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.06] text-[#f5f2ed] text-balance">
              {product.titulo}
            </h1>
            <p className="tabular-nums text-xl sm:text-2xl font-semibold text-[#f5f2ed] pt-0.5">
              {formatCLP(product.precioWeb)}
            </p>
          </div>

          <p className="border-l-2 border-[#b91c1c] pl-3.5 text-xs leading-relaxed text-[#e5e2dc]">
            {isSold
              ? `Esta prenda única ya fue ${product.estado}. Más abajo puedes explorar otras piezas del catálogo.`
              : "Prenda única: solo 1 disponible. Sin reposición."}
          </p>

          <p className="text-sm leading-relaxed text-[#b5afa8]">
            {product.descripcion}
          </p>

          {/* Desktop CTA */}
          <div className="hidden lg:block pt-1">
            {isSold ? (
              <button
                type="button"
                disabled
                className="w-full rounded-full border border-white/10 bg-white/[0.03] py-4 text-[11px] uppercase tracking-[0.18em] text-[#8a8580] cursor-not-allowed"
              >
                Prenda vendida
              </button>
            ) : inCart ? (
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#b91c1c] bg-red-950/50 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5f2ed] hover:bg-red-950/70 transition-colors cursor-pointer"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-[#ef4444]" />
                En tu bolsa — Ver resumen
              </button>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#b91c1c] py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_12px_32px_-8px_rgba(220,38,38,0.65)] hover:bg-[#dc2626] transition-colors cursor-pointer"
              >
                <ShoppingBag aria-hidden="true" className="h-4 w-4" />
                Agregar a la bolsa · {formatCLP(product.precioWeb)}
              </button>
            )}
          </div>

          {/* Minimalist 1px Hairline Measurements Table */}
          <div className="pt-2">
            <div className="flex items-baseline justify-between pb-3">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f5f2ed]">
                Medidas exactas (cm)
              </h2>
              <span className="text-[11px] text-[#a8a29e]">
                {product.notaTalla || `Talla ${product.talla}`}
              </span>
            </div>

            <table className="w-full border-t border-b border-white/10 text-xs">
              <tbody className="divide-y divide-white/10">
                <tr>
                  <th className="py-3 text-left font-normal text-[#a8a29e]">
                    Largo
                  </th>
                  <td className="py-3 text-right tabular-nums text-[#f5f2ed]">
                    {product.medidas.largo}
                  </td>
                </tr>
                <tr>
                  <th className="py-3 text-left font-normal text-[#a8a29e]">
                    Pecho
                  </th>
                  <td className="py-3 text-right tabular-nums text-[#f5f2ed]">
                    {product.medidas.pecho}
                  </td>
                </tr>
                <tr>
                  <th className="py-3 text-left font-normal text-[#a8a29e]">
                    Cintura
                  </th>
                  <td className="py-3 text-right tabular-nums text-[#f5f2ed]">
                    {product.medidas.cintura}
                  </td>
                </tr>
                <tr>
                  <th className="py-3 text-left font-normal text-[#a8a29e]">
                    Elasticidad
                  </th>
                  <td className="py-3 text-right text-[#f5f2ed]">
                    {product.medidas.estira}
                  </td>
                </tr>
                <tr>
                  <th className="py-3 text-left font-normal text-[#a8a29e]">
                    Referencia
                  </th>
                  <td className="py-3 text-right text-[#d6d3ce]">
                    {product.referenciaModelo}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Concise Policies */}
          <div className="space-y-2 text-xs text-[#a8a29e] leading-relaxed">
            <p>
              <strong className="font-medium text-[#e5e2dc]">
                Sin cambios ni devoluciones:
              </strong>{" "}
              al ser prenda única y de segunda mano seleccionada, compara las
              medidas en cm con una prenda tuya antes de comprar.
            </p>
            <p>
              <strong className="font-medium text-[#e5e2dc]">
                Envíos a todo Chile:
              </strong>{" "}
              tarifa plana por zona, Starken por pagar o entrega presencial en
              estación de Metro a coordinar ($0).
            </p>
          </div>
        </div>
      </div>

      {/* Combina el outfit */}
      {outfitSuggestions.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl border-t border-white/10 px-4 pt-12 sm:px-6">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#f5f2ed]">
              Combina el <span className="italic">outfit</span>
            </h2>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#a8a29e]">
              10% OFF desde 2 prendas
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {outfitSuggestions.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Docked Frosted Sticky Bottom Bar on Mobile (zero bottom peek) */}
      <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden">
        <div className="glass-nav rounded-t-2xl border-x-0 border-b-0 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center gap-3">
          <div className="shrink-0 pl-0.5">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#a8a29e]">
              Talla {product.talla}
            </p>
            <p className="tabular-nums text-sm font-semibold text-[#f5f2ed]">
              {formatCLP(product.precioWeb)}
            </p>
          </div>
          {isSold ? (
            <button
              type="button"
              disabled
              className="flex-1 min-h-[44px] rounded-full border border-white/10 bg-white/[0.04] py-3 text-[10px] uppercase tracking-[0.16em] text-[#a8a29e]"
            >
              Vendida
            </button>
          ) : inCart ? (
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex flex-1 min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#b91c1c] bg-red-950/60 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5f2ed] cursor-pointer"
            >
              <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#f87171]" />
              En tu bolsa
            </button>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product.id)}
              className="flex flex-1 min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#b91c1c] py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white active:bg-[#dc2626] cursor-pointer"
            >
              <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
              Agregar a la bolsa
            </button>
          )}
        </div>
      </div>

      {/* Full-screen Zoom Lightbox Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${product.titulo}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Cerrar zoom"
            className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#f5f2ed] hover:border-white/40 hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>

          {totalPhotos > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevPhoto();
                }}
                aria-label="Foto anterior en zoom"
                className="fixed left-3 sm:left-6 top-1/2 z-50 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#f5f2ed] hover:bg-black/80 cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextPhoto();
                }}
                aria-label="Foto siguiente en zoom"
                className="fixed right-3 sm:right-6 top-1/2 z-50 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full glass-pill text-[#f5f2ed] hover:bg-black/80 cursor-pointer"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="relative flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={product.fotos[activeIndex]}
              alt={`${product.titulo} — vista ampliada ${activeIndex + 1}`}
              className="max-h-[82svh] max-w-[92vw] rounded-2xl border border-white/12 object-contain shadow-2xl"
            />
            {totalPhotos > 1 && (
              <p className="rounded-full glass-pill px-3.5 py-1 tabular-nums text-[11px] text-[#e5e2dc]">
                {activeIndex + 1} / {totalPhotos}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
