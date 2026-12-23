"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import {
  CATEGORIES,
  ProductCategory,
  ProductSize,
  SIZES,
} from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatCLP } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { MotionPhotoStack } from "@/components/MotionPhotoStack";

const CATEGORY_VISUALS: Record<ProductCategory, string> = {
  Vestidos: "/products/vestido-pinstripe-portaligas-1.webp",
  Blusas: "/products/blusa-victoriana-1.webp",
  Faldas: "/products/falda-goth-1.webp",
  Tops: "/products/top-hilo-1.webp",
  Abrigos: "/products/poleron-terciopelo-1.webp",
};

type SortMode = "featured" | "price_asc" | "price_desc";
type CatalogTab = "disponibles" | "archivo";

export default function CatalogPage() {
  const { products, addToCart, isInCart, setCartOpen } = useStore();
  const [selectedSize, setSelectedSize] = useState<ProductSize | "Todas">("Todas");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "Todas">("Todas");
  const [sortMode, setSortMode] = useState<SortMode>("featured");
  const [catalogTab, setCatalogTab] = useState<CatalogTab>("disponibles");

  const visibleProducts = useMemo(
    () => products.filter((p) => !p.oculta),
    [products]
  );

  const availableProducts = useMemo(
    () => visibleProducts.filter((p) => p.estado === "disponible"),
    [visibleProducts]
  );

  const availableCount = availableProducts.length;
  const soldCount = visibleProducts.length - availableCount;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of CATEGORIES) {
      counts[c] = visibleProducts.filter((p) => p.categoria === c).length;
    }
    return counts;
  }, [visibleProducts]);

  const filteredProducts = useMemo(() => {
    const list = visibleProducts.filter((p) => {
      if (catalogTab === "disponibles" && p.estado !== "disponible") return false;
      if (catalogTab === "archivo" && p.estado === "disponible") return false;
      if (selectedSize !== "Todas" && p.talla !== selectedSize) return false;
      if (selectedCategory !== "Todas" && p.categoria !== selectedCategory) return false;
      return true;
    });

    if (sortMode === "price_asc") {
      return [...list].sort((a, b) => a.precioWeb - b.precioWeb);
    }
    if (sortMode === "price_desc") {
      return [...list].sort((a, b) => b.precioWeb - a.precioWeb);
    }
    return [...list].sort((a, b) => {
      const aAvail = a.estado === "disponible" ? 0 : 1;
      const bAvail = b.estado === "disponible" ? 0 : 1;
      return aAvail - bAvail;
    });
  }, [visibleProducts, selectedSize, selectedCategory, sortMode, catalogTab]);

  const jumpToCategory = (cat: ProductCategory) => {
    setSelectedCategory(cat);
    const hasAvailInCat = availableProducts.some((p) => p.categoria === cat);
    setCatalogTab(hasAvailInCat ? "disponibles" : "archivo");
    const el = document.getElementById("catalogo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* 1. Signature Gothic-Arch Hero */}
      <HeroSlideshow />

      {/* 2. Dedicated Spotlight: Recién Llegadas / Disponibles Ahora */}
      {availableProducts.length > 0 && (
        <section
          id="disponibles"
          className="border-b border-white/[0.06] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f87171]">
                  Recién llegadas · Stock 1/1
                </p>
                <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-normal tracking-[-0.01em] text-[#f5f2ed]">
                  Disponibles <span className="italic">ahora</span>
                </h2>
              </div>
              <p className="text-xs tracking-wide text-[#a8a29e]">
                Lleva ambas y obtén 10% OFF automático en tu bolsa.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {availableProducts.slice(0, 4).map((item) => {
                const inCart = isInCart(item.id);
                return (
                  <div
                    key={item.id}
                    className="group glass-panel rounded-3xl p-4 sm:p-5 grid grid-cols-12 gap-4 sm:gap-5 items-center card-crimson-hover"
                  >
                    <Link
                      href={`/producto/${item.id}`}
                      className="col-span-5 aspect-[3/4] overflow-hidden rounded-2xl border border-white/[0.06] bg-black block shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)]"
                    >
                      <MotionPhotoStack
                        fotos={item.fotos}
                        alt={item.titulo}
                        width={360}
                        height={480}
                        autoCycle
                        intervalMs={3600}
                        durationMs={1450}
                      />
                    </Link>

                    <div className="col-span-7 flex flex-col justify-between space-y-3 min-w-0">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-950/60 border border-red-700/40 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-red-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
                          Talla {item.talla} · Única
                        </span>

                        <Link href={`/producto/${item.id}`} className="block">
                          <h3 className="font-serif text-xl sm:text-2xl leading-tight text-[#f5f2ed] group-hover:text-white">
                            {item.titulo}
                          </h3>
                        </Link>

                        <p className="line-clamp-2 text-xs leading-relaxed text-[#a8a29e]">
                          {item.descripcion}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-1">
                        <div className="flex items-baseline justify-between">
                          <span className="tabular-nums text-lg sm:text-xl font-semibold text-[#f5f2ed]">
                            {formatCLP(item.precioWeb)}
                          </span>
                          <span className="text-[10px] text-[#a8a29e]">
                            Largo {item.medidas.largo}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              inCart ? setCartOpen(true) : addToCart(item.id)
                            }
                            className={`flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full py-2.5 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                              inCart
                                ? "border border-[#b91c1c] bg-red-950/50 text-white"
                                : "bg-[#b91c1c] text-white hover:bg-[#dc2626]"
                            }`}
                          >
                            {inCart ? (
                              <>
                                <Check aria-hidden="true" className="h-3.5 w-3.5" />
                                En tu bolsa
                              </>
                            ) : (
                              <>
                                <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
                                Agregar
                              </>
                            )}
                          </button>

                          <Link
                            href={`/producto/${item.id}`}
                            aria-label={`Ver detalles de ${item.titulo}`}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#d6d3ce] hover:border-white/40 hover:text-white transition-colors"
                          >
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Soft-Rounded Visual Category Strip */}
      <section
        id="categorias"
        className="border-b border-white/[0.06] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 flex items-baseline justify-between">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-[#f5f2ed]">
              Explorar por <span className="italic">categoría</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Todas");
                setSelectedSize("Todas");
                setCatalogTab("archivo");
                const el = document.getElementById("catalogo");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#a8a29e] hover:text-white transition-colors cursor-pointer"
            >
              Ver archivo completo
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1 sm:grid sm:grid-cols-5 sm:gap-5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => jumpToCategory(cat)}
                  className={`group relative aspect-[3/4] w-32 shrink-0 sm:w-auto overflow-hidden rounded-2xl bg-black text-left transition-colors cursor-pointer border ${
                    active
                      ? "border-[#dc2626]"
                      : "border-white/[0.06] hover:border-white/25"
                  }`}
                >
                  <img
                    src={CATEGORY_VISUALS[cat]}
                    alt={cat}
                    width={320}
                    height={426}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-[transform,opacity] duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-x-2 bottom-2 rounded-xl glass-pill px-3 py-2">
                    <span className="block font-serif text-lg leading-none text-[#f5f2ed]">
                      {cat}
                    </span>
                    <span className="mt-0.5 block tabular-nums text-[10px] text-[#c7c2bc]">
                      {categoryCounts[cat] || 0}{" "}
                      {categoryCounts[cat] === 1 ? "pieza" : "piezas"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 & 5. Scoped Catalog Section (Sticky filter unsticks cleanly before #envios) */}
      <section id="catalogo" className="relative pt-6 pb-14 sm:pt-10 sm:pb-18">
        <div className="sticky top-[68px] sm:top-[76px] z-30 px-3 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-2xl border border-white/12 bg-[#0a090b]/88 backdrop-blur-2xl shadow-[0_14px_40px_-14px_rgba(0,0,0,0.88)] px-3 py-2 sm:px-4 sm:py-3.5 space-y-2 sm:space-y-3">
            {/* Row 1: Translucent Stock Tabs (Disponibles | Archivo vendido) + Sort */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-2 sm:pb-2.5">
              <div
                role="tablist"
                aria-label="Estado de catálogo"
                className="inline-flex items-center rounded-full glass-pill p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogTab === "disponibles"}
                  onClick={() => setCatalogTab("disponibles")}
                  className={`inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                    catalogTab === "disponibles"
                      ? "bg-[#b91c1c] text-white shadow-[0_4px_16px_-4px_rgba(220,38,38,0.65)]"
                      : "text-[#c7c2bc] hover:text-white"
                  }`}
                >
                  Disponibles ({availableCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={catalogTab === "archivo"}
                  onClick={() => setCatalogTab("archivo")}
                  className={`inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                    catalogTab === "archivo"
                      ? "bg-white text-[#050505]"
                      : "text-[#c7c2bc] hover:text-white"
                  }`}
                >
                  Archivo vendido ({soldCount})
                </button>
              </div>

              <div className="hidden sm:flex items-center shrink-0">
                <select
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  aria-label="Ordenar prendas"
                  className="min-h-[38px] rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#e5e2dc] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626] cursor-pointer"
                >
                  <option value="featured">Orden: Destacados</option>
                  <option value="price_asc">Precio: menor a mayor</option>
                  <option value="price_desc">Precio: mayor a menor</option>
                </select>
              </div>
            </div>

            {/* Row 2: Categories (with subtle mobile right scroll fade) + Sizes */}
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2.5">
              <div className="relative min-w-0 sm:flex-1">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pr-8 sm:pr-0">
                  {(["Todas", ...CATEGORIES] as const).map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`inline-flex min-h-[38px] shrink-0 items-center rounded-full px-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          active
                            ? "bg-white text-[#050505]"
                            : "text-[#c7c2bc] hover:bg-white/[0.08] hover:text-white"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 bottom-0 w-9 bg-gradient-to-l from-[#0a090b] via-[#0a090b]/80 to-transparent sm:hidden"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#a8a29e]">
                  Talla
                </span>
                {(["Todas", ...SIZES] as const).map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full border px-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        active
                          ? "border-[#b91c1c] bg-[#b91c1c] text-white"
                          : "border-white/12 bg-white/[0.04] text-[#d6d3ce] hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <div className="mb-7 flex items-baseline justify-between text-[11px] text-[#a8a29e]">
          <span className="tabular-nums uppercase tracking-[0.18em] text-[10px]">
            {catalogTab === "disponibles" ? "Disponibles ahora" : "Archivo vendido"} ·{" "}
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "prenda" : "prendas"}
            {selectedSize !== "Todas" && ` · Talla ${selectedSize}`}
            {selectedCategory !== "Todas" && ` · ${selectedCategory}`}
          </span>
          <button
            type="button"
            onClick={() =>
              setCatalogTab(catalogTab === "disponibles" ? "archivo" : "disponibles")
            }
            className="tabular-nums uppercase tracking-[0.18em] text-[10px] text-[#e5e2dc] hover:text-white transition-colors cursor-pointer"
          >
            {catalogTab === "disponibles"
              ? `Ver archivo (${soldCount})`
              : `Volver a disponibles (${availableCount})`}
          </button>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center">
            <p className="font-serif text-3xl text-[#f5f2ed]">
              No hay prendas con ese filtro
            </p>
            <p className="mt-1.5 text-xs text-[#a8a29e]">
              {catalogTab === "disponibles"
                ? "Esta categoría o talla está agotada por ahora. Puedes explorar las piezas ya vendidas en el archivo."
                : "Prueba otra talla o categoría para ver más piezas del archivo."}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {catalogTab === "disponibles" && (
                <button
                  type="button"
                  onClick={() => setCatalogTab("archivo")}
                  className="rounded-full bg-[#b91c1c] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#dc2626] transition-colors cursor-pointer"
                >
                  Ver en Archivo vendido
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSelectedSize("Todas");
                  setSelectedCategory("Todas");
                  setCatalogTab("disponibles");
                }}
                className="rounded-full glass-pill px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f5f2ed] hover:border-white/40 transition-colors cursor-pointer"
              >
                Ver disponibles
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        </div>
      </section>

      {/* 6. Two-Column Editorial Fashion Block with Gothic-Arched Portrait */}
      <section
        id="envios"
        className="border-t border-white/[0.08] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f87171]">
                  Santiago, Chile · <span translate="no">@k_leidoo</span>
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.04] text-[#f5f2ed] text-balance">
                  Envíos a todo Chile &amp;{" "}
                  <span className="italic">entrega en Santiago</span>
                </h2>
                <p className="max-w-lg text-xs sm:text-sm leading-relaxed text-[#a8a29e]">
                  Cada prenda de KALEIDO es única, revisada y medida a mano en
                  centímetros antes de publicarse. Despachamos a todas las
                  regiones del país y coordinamos entregas presenciales en
                  Santiago.
                </p>
              </div>

              <dl className="divide-y divide-white/10 border-t border-b border-white/10 text-xs sm:text-sm">
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a8a29e] sm:col-span-4 sm:pt-0.5">
                    Despachos Chile
                  </dt>
                  <dd className="text-[#f5f2ed] sm:col-span-8 tabular-nums">
                    Tarifa plana RM ($3.500), Regiones Centro ($4.500) y Norte /
                    Sur Extremo ($6.500).
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a8a29e] sm:col-span-4 sm:pt-0.5">
                    Starken por pagar
                  </dt>
                  <dd className="text-[#f5f2ed] sm:col-span-8">
                    $0 al finalizar en web — pagas el envío al retirar en
                    sucursal o recibir en domicilio.
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a8a29e] sm:col-span-4 sm:pt-0.5">
                    Entrega Santiago
                  </dt>
                  <dd className="text-[#f5f2ed] sm:col-span-8">
                    Sin costo en estación de Metro a coordinar por mensaje
                    directo tras confirmar tu compra.
                  </dd>
                </div>

                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a8a29e] sm:col-span-4 sm:pt-0.5">
                    Prenda única
                  </dt>
                  <dd className="text-[#c7c2bc] sm:col-span-8">
                    Stock 1/1 sin reposición. No realizamos cambios ni
                    devoluciones — revisa siempre las medidas en cm.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-sm space-y-3">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[160px] rounded-b-3xl border border-white/15 bg-black shadow-[0_24px_60px_-20px_rgba(185,28,28,0.4)]">
                  <img
                    src="/products/vestido-goth-hombros-1.webp"
                    alt="Archivo editorial KALEIDO — Santiago, Chile"
                    width={600}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="text-center text-[11px] tracking-wide text-[#a8a29e]">
                  KALEIDO · Santiago, Chile — Vestuario alternativo y segunda mano
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
