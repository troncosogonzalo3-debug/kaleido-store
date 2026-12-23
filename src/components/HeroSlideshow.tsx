"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatCLP } from "@/lib/format";
import { MotionPhotoStack } from "@/components/MotionPhotoStack";

interface EditorialSlide {
  productId: string;
  image: string;
  secondaryImage: string;
  meta: string;
  titleTop: string;
  titleItalic: string;
  description: string;
}

const SLIDES: EditorialSlide[] = [
  {
    productId: "vestido-pinstripe-portaligas",
    image: "/products/vestido-pinstripe-portaligas-1.webp",
    secondaryImage: "/products/jumper-mezclilla-1.webp",
    meta: "Santiago, Chile · Prendas únicas 1/1 · Envíos a todo el país",
    titleTop: "DARK ROMANTIC",
    titleItalic: "& Goth Archive",
    description:
      "Vestuario alternativo nuevo y de segunda mano seleccionado en Santiago. Solo una unidad por prenda, sin reposición.",
  },
  {
    productId: "jumper-mezclilla-botones",
    image: "/products/jumper-mezclilla-1.webp",
    secondaryImage: "/products/velvet-dress-carmesi-1.webp",
    meta: "Recién llegada · Disponible ahora · Medidas exactas en cm",
    titleTop: "PIEZAS ÚNICAS",
    titleItalic: "con carácter propio",
    description:
      "Cada prenda incluye fotos reales y medidas tomadas a mano para que elijas segura desde cualquier región.",
  },
  {
    productId: "velvet-dress-carmesi",
    image: "/products/velvet-dress-carmesi-1.webp",
    secondaryImage: "/products/vestido-encaje-largo-1.webp",
    meta: "Outfit completo · 10% OFF desde 2 prendas",
    titleTop: "ARMA TU",
    titleItalic: "Outfit Completo",
    description:
      "Suma dos o más prendas a tu bolsa y activa 10% de descuento automático al instante.",
  },
];

export function HeroSlideshow() {
  const { products } = useStore();
  const [index, setIndex] = useState(0);

  const availableCount = products.filter(
    (p) => !p.oculta && p.estado === "disponible"
  ).length;

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const current = SLIDES[index];
  const featuredProduct = products.find((p) => p.id === current.productId);

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] pt-3 pb-8 sm:pt-8 sm:pb-16">
      {/* Ambient Crimson Aura matching @k_leidoo photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 -z-10 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] -translate-y-1/2 rounded-full bg-[#991b1b]/28 blur-[110px] animate-aura"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Sculpted Cinzel + Instrument Serif Copy */}
          <div className="space-y-3 sm:space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#d6d3ce] animate-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
              <span>{availableCount} disponibles ahora · Stock 1/1</span>
            </div>

            <h1 className="animate-fade-up-delay-1 text-[#f5f2ed] text-balance">
              <span className="block font-display text-[26px] sm:text-5xl lg:text-[54px] font-semibold tracking-[0.12em] leading-[1.06]">
                {current.titleTop}
              </span>
              <span className="block font-serif italic text-[40px] sm:text-6xl lg:text-[74px] font-normal leading-[0.94] text-[#f5f2ed] -mt-1">
                {current.titleItalic}
              </span>
            </h1>

            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#b5afa8] animate-fade-up-delay-2">
              {current.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5 sm:pt-1 animate-fade-up-delay-2">
              <a
                href="#disponibles"
                className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full bg-[#b91c1c] px-5 py-2.5 sm:px-6 sm:py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_30px_-8px_rgba(220,38,38,0.65)] hover:bg-[#dc2626] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ver disponibles
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>

              <a
                href="#catalogo"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full glass-pill px-5 py-2.5 sm:py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#e5e2dc] hover:border-white/35 hover:text-white transition-colors"
              >
                Catálogo completo
              </a>
            </div>

            {/* Minimal Slide Navigation */}
            <div className="hidden lg:flex items-center justify-between border-t border-white/10 pt-5 max-w-md">
              <div className="flex items-center gap-2">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.image}
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-label={`Ver slide ${idx + 1}`}
                    className={`h-1 rounded-full transition-all cursor-pointer ${
                      idx === index
                        ? "w-10 bg-[#dc2626]"
                        : "w-3 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setIndex((prev) =>
                      prev === 0 ? SLIDES.length - 1 : prev - 1
                    )
                  }
                  aria-label="Slide anterior"
                  className="flex h-9 w-9 items-center justify-center rounded-full glass-pill text-[#d6d3ce] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
                  aria-label="Slide siguiente"
                  className="flex h-9 w-9 items-center justify-center rounded-full glass-pill text-[#d6d3ce] hover:border-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Signature Gothic Arch Photo Frame + Floating Frosted Product Card */}
          <div className="relative lg:col-span-6 animate-fade-up-delay-1">
            <div className="relative mx-auto max-w-[340px] sm:max-w-[420px]">
              {/* Secondary peek card behind (desktop) */}
              <div className="hidden sm:block absolute -right-10 top-12 w-36 aspect-[3/4] overflow-hidden rounded-3xl border border-white/15 bg-black/80 shadow-2xl rotate-3 opacity-80">
                <img
                  src={current.secondaryImage}
                  alt="Vista secundaria KALEIDO"
                  width={180}
                  height={240}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Gothic-Arched Primary Showcase with Slow Motion-Blur Transition */}
              <div className="relative aspect-[3/4] max-h-[420px] sm:max-h-[540px] w-full overflow-hidden rounded-t-[150px] sm:rounded-t-[200px] rounded-b-[28px] border border-white/15 bg-black shadow-[0_24px_70px_-20px_rgba(185,28,28,0.5)]">
                <MotionPhotoStack
                  fotos={SLIDES.map((s) => s.image)}
                  alt={current.titleTop}
                  width={600}
                  height={800}
                  activeIndex={index}
                  durationMs={1450}
                  priority
                  imgClassName="object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              </div>

              {/* Floating Frosted Glass Product Preview Card */}
              {featuredProduct && (
                <Link
                  href={`/producto/${featuredProduct.id}`}
                  className="group absolute -bottom-4 left-3 right-3 sm:-left-8 sm:right-auto sm:w-72 z-30 glass-panel rounded-2xl p-3.5 flex items-center justify-between gap-3 hover:border-red-600/60 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#f87171]">
                      {featuredProduct.estado === "disponible"
                        ? "Disponible ahora"
                        : "Archivo KALEIDO"}
                    </p>
                    <p className="mt-0.5 truncate text-xs sm:text-sm font-medium text-[#f5f2ed]">
                      {featuredProduct.titulo}
                    </p>
                    <p className="mt-0.5 tabular-nums text-xs text-[#c7c2bc]">
                      {formatCLP(featuredProduct.precioWeb)} · Talla{" "}
                      {featuredProduct.talla}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white group-hover:bg-[#b91c1c] transition-colors">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              )}
            </div>

            {/* Mobile Slide Controls */}
            <div className="mt-7 flex items-center justify-center gap-3 lg:hidden">
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1))
                }
                aria-label="Slide anterior"
                className="flex h-10 w-10 items-center justify-center rounded-full glass-pill text-[#d6d3ce] cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.image}
                    type="button"
                    onClick={() => setIndex(idx)}
                    aria-label={`Ver slide ${idx + 1}`}
                    className="flex min-h-[40px] items-center justify-center px-1.5 cursor-pointer"
                  >
                    <span
                      className={`block h-1 rounded-full transition-all ${
                        idx === index ? "w-8 bg-[#ef4444]" : "w-2.5 bg-white/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
                aria-label="Slide siguiente"
                className="flex h-10 w-10 items-center justify-center rounded-full glass-pill text-[#d6d3ce] cursor-pointer"
              >
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
