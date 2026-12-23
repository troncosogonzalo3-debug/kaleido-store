"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  PlusCircle,
  RotateCcw,
  Upload,
} from "lucide-react";
import {
  CATEGORIES,
  ProductCategory,
  ProductSize,
  SIZES,
} from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { formatCLP } from "@/lib/format";

const AUTH_SESSION_KEY = "kaleido_admin_auth_v1";
const ADMIN_USER = "kaleido";
const ADMIN_PASS = "kaleido";

type AdminFilter = "todas" | "disponible" | "vendido" | "ocultas";

export default function AdminPage() {
  const {
    products,
    markSold,
    setProductStatus,
    toggleProductHidden,
    restoreAllStock,
    addProduct,
  } = useStore();

  const [authenticated, setAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [filter, setFilter] = useState<AdminFilter>("todas");
  const [showAddForm, setShowAddForm] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState<ProductCategory>("Vestidos");
  const [talla, setTalla] = useState<ProductSize>("S");
  const [precioWeb, setPrecioWeb] = useState("11990");
  const [precioPresencial, setPrecioPresencial] = useState("10000");
  const [largo, setLargo] = useState("78 cm");
  const [pecho, setPecho] = useState("82–90 cm");
  const [cintura, setCintura] = useState("66–74 cm");
  const [estira, setEstira] = useState("Semi elasticado");
  const [descripcion, setDescripcion] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string>(
    "/products/vestido-pinstripe-portaligas-1.webp"
  );

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTH_SESSION_KEY) === "1") {
        setAuthenticated(true);
      }
    } catch {
      // ignore
    } finally {
      setAuthChecked(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username.trim().toLowerCase() === ADMIN_USER &&
      password.trim() === ADMIN_PASS
    ) {
      setAuthenticated(true);
      setAuthError(null);
      try {
        window.sessionStorage.setItem(AUTH_SESSION_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setAuthError("Usuario o contraseña incorrectos.");
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setUsername("");
    setPassword("");
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const activeCount = products.filter((p) => p.estado === "disponible").length;
  const soldCount = products.filter((p) => p.estado !== "disponible").length;
  const hiddenCount = products.filter((p) => p.oculta).length;

  const filteredList = useMemo(() => {
    if (filter === "disponible") {
      return products.filter((p) => p.estado === "disponible");
    }
    if (filter === "vendido") {
      return products.filter((p) => p.estado !== "disponible");
    }
    if (filter === "ocultas") {
      return products.filter((p) => p.oculta);
    }
    return products;
  }, [products, filter]);

  const triggerToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    const created = addProduct({
      titulo: titulo.trim(),
      categoria,
      talla,
      condicion: "Segunda mano seleccionada",
      descripcion:
        descripcion.trim() ||
        "Prenda única seleccionada para KALEIDO. Sin cambios ni devoluciones.",
      precioWeb: Number(precioWeb) || 10990,
      precioPresencial: Number(precioPresencial) || 9000,
      medidas: {
        largo: largo || "50 cm",
        pecho: pecho || "84 cm",
        cintura: cintura || "68 cm",
        estira: estira || "No estira",
      },
      referenciaModelo: "Modelo usa talla S",
      fotos: [previewUrl],
    });
    setTitulo("");
    setDescripcion("");
    setShowAddForm(false);
    triggerToast(`"${created.titulo}" publicada en la tienda`);
  };

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center text-xs text-[#a3a3a3]">
        Cargando…
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#d6d3ce]">
              <Lock aria-hidden="true" className="h-3.5 w-3.5 text-[#f87171]" />
              Acceso privado
            </div>
            <h1 className="font-serif text-3xl font-normal text-[#f5f2ed]">
              Panel de vendedora
            </h1>
            <p className="text-xs text-[#a8a29e]">
              Ingresa tus credenciales para gestionar stock, ventas y visibilidad
              de prendas.
            </p>
          </div>

          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="admin-user"
                className="block text-[11px] text-[#a8a29e] mb-1.5"
              >
                Usuario
              </label>
              <input
                id="admin-user"
                name="username"
                type="text"
                required
                autoComplete="username"
                spellCheck={false}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="kaleido"
                className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="block text-[11px] text-[#a8a29e] mb-1.5"
              >
                Contraseña
              </label>
              <input
                id="admin-pass"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
              />
            </div>

            {authError && (
              <p
                role="alert"
                aria-live="polite"
                className="text-xs text-[#f87171]"
              >
                {authError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="min-h-[46px] w-full rounded-full bg-[#b91c1c] py-3.5 text-[11px] font-semibold uppercase tracking-widest text-white shadow-[0_10px_28px_-8px_rgba(220,38,38,0.6)] hover:bg-[#dc2626] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
          >
            Ingresar al panel
          </button>

          <div className="pt-1 text-center">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center text-[11px] text-[#a8a29e] hover:text-[#f5f2ed] underline underline-offset-4 decoration-white/25"
            >
              Volver a la tienda
            </Link>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 pb-16 space-y-6">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full glass-nav px-5 py-2.5 text-xs text-[#f5f2ed] shadow-lg"
        >
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[#f87171]">
            Gestión de inventario
          </p>
          <h1 className="font-serif text-3xl font-normal text-[#f5f2ed]">
            Panel de vendedora
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full glass-pill px-4 text-[10px] font-semibold uppercase tracking-widest text-[#f5f2ed] hover:border-white/35 transition-colors"
          >
            Ver tienda <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Cerrar sesión"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full glass-pill px-4 text-[10px] font-semibold uppercase tracking-widest text-[#c7c2bc] hover:border-white/35 hover:text-[#f5f2ed] transition-colors cursor-pointer"
          >
            <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
            Salir
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
          <p className="text-[10px] uppercase tracking-widest text-[#a8a29e]">
            Disponibles
          </p>
          <p className="mt-1 tabular-nums text-xl font-semibold text-emerald-400">
            {activeCount}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
          <p className="text-[10px] uppercase tracking-widest text-[#a8a29e]">
            Vendidas
          </p>
          <p className="mt-1 tabular-nums text-xl font-semibold text-[#f87171]">
            {soldCount}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-3.5 sm:p-4">
          <p className="text-[10px] uppercase tracking-widest text-[#a8a29e]">
            Ocultas
          </p>
          <p className="mt-1 tabular-nums text-xl font-semibold text-[#e5e2dc]">
            {hiddenCount}
          </p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#b91c1c] py-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-white shadow-[0_10px_24px_-8px_rgba(220,38,38,0.6)] hover:bg-[#dc2626] transition-colors cursor-pointer"
        >
          <PlusCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
          {showAddForm ? "Cerrar" : "Nueva prenda"}
        </button>

        <button
          type="button"
          onClick={() => {
            restoreAllStock();
            triggerToast("Catálogo restaurado al estado inicial");
          }}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-full glass-pill py-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-[#e5e2dc] hover:border-white/35 transition-colors cursor-pointer"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0" />
          Restaurar todo
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddProduct}
          className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-serif text-2xl text-[#f5f2ed]">
            Publicar nueva prenda única
          </h2>

          <div className="flex items-center gap-4">
            <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-black">
              <img
                src={previewUrl}
                alt="Vista previa"
                width={80}
                height={106}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-2">
              <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full glass-pill px-4 py-2 text-xs text-[#f5f2ed] hover:border-white/35">
                <Upload aria-hidden="true" className="h-3.5 w-3.5 text-[#f87171]" />
                Elegir foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFile}
                  className="hidden"
                />
              </label>
              <p className="text-[11px] text-[#a8a29e]">
                Se guarda con vista previa inmediata en este navegador.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="p-title" className="block text-[11px] text-[#a8a29e] mb-1">
                Nombre de la prenda *
              </label>
              <input
                id="p-title"
                required
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ej. Vestido Terciopelo Negro…"
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
              />
            </div>

            <div>
              <label htmlFor="p-cat" className="block text-[11px] text-[#a8a29e] mb-1">
                Categoría
              </label>
              <select
                id="p-cat"
                value={categoria}
                onChange={(e) =>
                  setCategoria(e.target.value as ProductCategory)
                }
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="p-size" className="block text-[11px] text-[#a8a29e] mb-1">
                Talla
              </label>
              <select
                id="p-size"
                value={talla}
                onChange={(e) => setTalla(e.target.value as ProductSize)}
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed]"
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="p-price" className="block text-[11px] text-[#a8a29e] mb-1">
                Precio Web (CLP)
              </label>
              <input
                id="p-price"
                type="number"
                inputMode="numeric"
                value={precioWeb}
                onChange={(e) => setPrecioWeb(e.target.value)}
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 tabular-nums text-sm text-[#f5f2ed]"
              />
            </div>

            <div>
              <label htmlFor="p-ig" className="block text-[11px] text-[#a8a29e] mb-1">
                Precio Instagram (CLP)
              </label>
              <input
                id="p-ig"
                type="number"
                inputMode="numeric"
                value={precioPresencial}
                onChange={(e) => setPrecioPresencial(e.target.value)}
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 tabular-nums text-sm text-[#f5f2ed]"
              />
            </div>

            <div>
              <label htmlFor="p-largo" className="block text-[11px] text-[#a8a29e] mb-1">
                Largo
              </label>
              <input
                id="p-largo"
                type="text"
                value={largo}
                onChange={(e) => setLargo(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2 text-sm text-[#f5f2ed]"
              />
            </div>

            <div>
              <label htmlFor="p-pecho" className="block text-[11px] text-[#a8a29e] mb-1">
                Pecho
              </label>
              <input
                id="p-pecho"
                type="text"
                value={pecho}
                onChange={(e) => setPecho(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2 text-sm text-[#f5f2ed]"
              />
            </div>

            <div>
              <label htmlFor="p-cintura" className="block text-[11px] text-[#a8a29e] mb-1">
                Cintura
              </label>
              <input
                id="p-cintura"
                type="text"
                value={cintura}
                onChange={(e) => setCintura(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2 text-sm text-[#f5f2ed]"
              />
            </div>

            <div>
              <label htmlFor="p-estira" className="block text-[11px] text-[#a8a29e] mb-1">
                Elasticidad
              </label>
              <input
                id="p-estira"
                type="text"
                value={estira}
                onChange={(e) => setEstira(e.target.value)}
                className="w-full min-h-[40px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2 text-sm text-[#f5f2ed]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="p-desc" className="block text-[11px] text-[#a8a29e] mb-1">
                Descripción
              </label>
              <textarea
                id="p-desc"
                rows={2}
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Tela, calce o detalles…"
                className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2 text-sm text-[#f5f2ed] placeholder:text-[#78736e]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[46px] w-full rounded-full bg-[#f5f2ed] py-3.5 text-[11px] font-semibold uppercase tracking-widest text-[#050505] hover:bg-[#b91c1c] hover:text-white transition-colors cursor-pointer"
          >
            Publicar en catálogo
          </button>
        </form>
      )}

      {/* Filter Tabs (single-row clean horizontal scroll on mobile) */}
      <div className="relative">
        <div
          role="tablist"
          aria-label="Filtrar publicaciones"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-full glass-pill p-1"
        >
          {(
            [
              ["todas", `Todas (${products.length})`],
              ["disponible", `Disponibles (${activeCount})`],
              ["vendido", `Vendidas (${soldCount})`],
              ["ocultas", `Ocultas (${hiddenCount})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center rounded-full px-3.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                filter === key
                  ? "bg-[#b91c1c] text-white shadow-[0_4px_14px_-4px_rgba(220,38,38,0.65)]"
                  : "text-[#c7c2bc] hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Management List */}
      <section className="space-y-3">
        {filteredList.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center text-xs text-[#a8a29e]">
            No hay publicaciones en esta vista.
          </div>
        ) : (
          filteredList.map((product) => {
            const isSold = product.estado !== "disponible";
            const isHidden = Boolean(product.oculta);
            return (
              <div
                key={product.id}
                className={`glass-panel rounded-2xl p-3.5 sm:p-4 space-y-3 ${
                  isHidden ? "opacity-65" : ""
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={product.fotos[0]}
                    alt={product.titulo}
                    width={56}
                    height={75}
                    className={`aspect-[3/4] w-14 shrink-0 rounded-xl border border-white/10 object-cover bg-black ${
                      isSold ? "grayscale" : ""
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-widest">
                      <span className="text-[#a8a29e]">
                        Talla {product.talla} · {product.categoria}
                      </span>
                      <span
                        className={
                          isSold ? "text-[#f87171]" : "text-emerald-400"
                        }
                      >
                        {isSold ? "Vendida" : "Disponible"}
                      </span>
                      {isHidden && (
                        <span className="rounded-full border border-white/15 px-2 py-0.5 text-[#d6d3ce]">
                          Oculta
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-0.5 truncate text-sm font-medium ${
                        isSold ? "text-[#b5afa8] line-through" : "text-[#f5f2ed]"
                      }`}
                    >
                      {product.titulo}
                    </p>
                    <p className="tabular-nums text-xs text-[#e5e2dc]">
                      Web {formatCLP(product.precioWeb)}{" "}
                      <span className="text-[#a8a29e]">
                        (IG {formatCLP(product.precioPresencial)})
                      </span>
                    </p>
                  </div>
                </div>

                {/* Two clear mobile-friendly controls: Status + Hide/Show */}
                <div className="grid grid-cols-2 gap-2.5">
                  {isSold ? (
                    <button
                      type="button"
                      onClick={() => {
                        setProductStatus(product.id, "disponible");
                        triggerToast(`"${product.titulo}" marcada disponible`);
                      }}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full glass-pill px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f5f2ed] hover:border-emerald-500/70 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Reactivar stock
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        markSold(product.id);
                        triggerToast(`"${product.titulo}" marcada como vendida`);
                      }}
                      className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#b91c1c] px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#dc2626] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      Marcar vendida
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      toggleProductHidden(product.id);
                      triggerToast(
                        isHidden
                          ? `"${product.titulo}" visible nuevamente en la tienda`
                          : `"${product.titulo}" ocultada de la tienda`
                      );
                    }}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border px-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                      isHidden
                        ? "border-[#b91c1c] bg-red-950/50 text-[#f5f2ed]"
                        : "border-white/15 bg-white/[0.04] text-[#e5e2dc] hover:border-white/35"
                    }`}
                  >
                    {isHidden ? (
                      <>
                        <Eye aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        Mostrar
                      </>
                    ) : (
                      <>
                        <EyeOff aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        Ocultar
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
