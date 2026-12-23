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
          className="border border-[#1e1e1e] bg-[#0a0a0a] p-6 sm:p-8 space-y-5"
        >
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-widest text-[#a3a3a3]">
              <Lock aria-hidden="true" className="h-3.5 w-3.5 text-[#b91c1c]" />
              Acceso privado
            </div>
            <h1 className="font-serif text-3xl font-normal text-[#f2f2f2]">
              Panel de vendedora
            </h1>
            <p className="text-xs text-[#a3a3a3]">
              Ingresa tus credenciales para gestionar stock, ventas y visibilidad
              de prendas.
            </p>
          </div>

          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="admin-user"
                className="block text-[11px] text-[#a3a3a3] mb-1.5"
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
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 text-sm text-[#f2f2f2] placeholder:text-[#666666] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-pass"
                className="block text-[11px] text-[#a3a3a3] mb-1.5"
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
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 text-sm text-[#f2f2f2] placeholder:text-[#666666] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
              />
            </div>

            {authError && (
              <p
                role="alert"
                aria-live="polite"
                className="text-xs text-[#ef4444]"
              >
                {authError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#b91c1c] py-3.5 text-[11px] font-medium uppercase tracking-widest text-white hover:bg-[#dc2626] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
          >
            Ingresar al panel
          </button>

          <div className="pt-1 text-center">
            <Link
              href="/"
              className="text-[11px] text-[#a3a3a3] hover:text-[#f2f2f2] underline underline-offset-4 decoration-[#2e2e2e]"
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
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 border border-[#2e2e2e] bg-[#0a0a0a] px-4 py-2.5 text-xs text-[#f2f2f2] shadow-lg"
        >
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e1e1e] pb-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-widest text-[#b91c1c]">
            Gestión de inventario
          </p>
          <h1 className="font-serif text-3xl font-normal text-[#f2f2f2]">
            Panel de vendedora
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 border border-[#2a2a2a] px-3 py-2 text-[10px] font-medium uppercase tracking-widest text-[#f2f2f2] hover:border-[#525252]"
          >
            Ver tienda <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Cerrar sesión"
            className="inline-flex items-center gap-1.5 border border-[#1e1e1e] px-3 py-2 text-[10px] font-medium uppercase tracking-widest text-[#a3a3a3] hover:border-[#525252] hover:text-[#f2f2f2] cursor-pointer"
          >
            <LogOut aria-hidden="true" className="h-3.5 w-3.5" />
            Salir
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3">
        <div className="border border-[#1e1e1e] bg-[#0a0a0a] p-3.5">
          <p className="text-[10px] uppercase tracking-widest text-[#a3a3a3]">
            Disponibles
          </p>
          <p className="mt-1 tabular-nums text-xl font-medium text-emerald-400">
            {activeCount}
          </p>
        </div>
        <div className="border border-[#1e1e1e] bg-[#0a0a0a] p-3.5">
          <p className="text-[10px] uppercase tracking-widest text-[#a3a3a3]">
            Vendidas
          </p>
          <p className="mt-1 tabular-nums text-xl font-medium text-[#dc2626]">
            {soldCount}
          </p>
        </div>
        <div className="border border-[#1e1e1e] bg-[#0a0a0a] p-3.5">
          <p className="text-[10px] uppercase tracking-widest text-[#a3a3a3]">
            Ocultas
          </p>
          <p className="mt-1 tabular-nums text-xl font-medium text-[#d4d4d4]">
            {hiddenCount}
          </p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="flex items-center justify-center gap-2 bg-[#b91c1c] py-3.5 px-3 text-[11px] font-medium uppercase tracking-widest text-white hover:bg-[#dc2626] transition-colors cursor-pointer"
        >
          <PlusCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
          {showAddForm ? "Cerrar formulario" : "Nueva prenda"}
        </button>

        <button
          type="button"
          onClick={() => {
            restoreAllStock();
            triggerToast("Catálogo restaurado al estado inicial");
          }}
          className="flex items-center justify-center gap-2 border border-[#2a2a2a] bg-[#0a0a0a] py-3.5 px-3 text-[11px] font-medium uppercase tracking-widest text-[#d4d4d4] hover:border-[#525252] transition-colors cursor-pointer"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0" />
          Restaurar todo
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddProduct}
          className="border border-[#2a2a2a] bg-[#0a0a0a] p-5 space-y-4"
        >
          <h2 className="font-serif text-2xl text-[#f2f2f2]">
            Publicar nueva prenda única
          </h2>

          <div className="flex items-center gap-4">
            <div className="aspect-[3/4] w-20 shrink-0 overflow-hidden border border-[#1e1e1e] bg-black">
              <img
                src={previewUrl}
                alt="Vista previa"
                width={80}
                height={106}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1 space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-2 border border-[#2e2e2e] px-3.5 py-2 text-xs text-[#f2f2f2] hover:border-[#525252]">
                <Upload aria-hidden="true" className="h-3.5 w-3.5 text-[#dc2626]" />
                Elegir foto
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFile}
                  className="hidden"
                />
              </label>
              <p className="text-[11px] text-[#a3a3a3]">
                Se guarda con vista previa inmediata en este navegador.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="p-title" className="block text-[11px] text-[#a3a3a3] mb-1">
                Nombre de la prenda *
              </label>
              <input
                id="p-title"
                required
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ej. Vestido Terciopelo Negro…"
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 text-sm text-[#f2f2f2] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#dc2626]"
              />
            </div>

            <div>
              <label htmlFor="p-cat" className="block text-[11px] text-[#a3a3a3] mb-1">
                Categoría
              </label>
              <select
                id="p-cat"
                value={categoria}
                onChange={(e) =>
                  setCategoria(e.target.value as ProductCategory)
                }
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 text-sm text-[#f2f2f2]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="p-size" className="block text-[11px] text-[#a3a3a3] mb-1">
                Talla
              </label>
              <select
                id="p-size"
                value={talla}
                onChange={(e) => setTalla(e.target.value as ProductSize)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 text-sm text-[#f2f2f2]"
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="p-price" className="block text-[11px] text-[#a3a3a3] mb-1">
                Precio Web (CLP)
              </label>
              <input
                id="p-price"
                type="number"
                inputMode="numeric"
                value={precioWeb}
                onChange={(e) => setPrecioWeb(e.target.value)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 tabular-nums text-sm text-[#f2f2f2]"
              />
            </div>

            <div>
              <label htmlFor="p-ig" className="block text-[11px] text-[#a3a3a3] mb-1">
                Precio Instagram (CLP)
              </label>
              <input
                id="p-ig"
                type="number"
                inputMode="numeric"
                value={precioPresencial}
                onChange={(e) => setPrecioPresencial(e.target.value)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2.5 tabular-nums text-sm text-[#f2f2f2]"
              />
            </div>

            <div>
              <label htmlFor="p-largo" className="block text-[11px] text-[#a3a3a3] mb-1">
                Largo
              </label>
              <input
                id="p-largo"
                type="text"
                value={largo}
                onChange={(e) => setLargo(e.target.value)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>

            <div>
              <label htmlFor="p-pecho" className="block text-[11px] text-[#a3a3a3] mb-1">
                Pecho
              </label>
              <input
                id="p-pecho"
                type="text"
                value={pecho}
                onChange={(e) => setPecho(e.target.value)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>

            <div>
              <label htmlFor="p-cintura" className="block text-[11px] text-[#a3a3a3] mb-1">
                Cintura
              </label>
              <input
                id="p-cintura"
                type="text"
                value={cintura}
                onChange={(e) => setCintura(e.target.value)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>

            <div>
              <label htmlFor="p-estira" className="block text-[11px] text-[#a3a3a3] mb-1">
                Elasticidad
              </label>
              <input
                id="p-estira"
                type="text"
                value={estira}
                onChange={(e) => setEstira(e.target.value)}
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="p-desc" className="block text-[11px] text-[#a3a3a3] mb-1">
                Descripción
              </label>
              <textarea
                id="p-desc"
                rows={2}
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Tela, calce o detalles…"
                className="w-full border border-[#2a2a2a] bg-[#050505] px-3 py-2 text-sm text-[#f2f2f2]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#f2f2f2] py-3.5 text-[11px] font-medium uppercase tracking-widest text-[#050505] hover:bg-[#b91c1c] hover:text-white transition-colors cursor-pointer"
          >
            Publicar en catálogo
          </button>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-[#1e1e1e]">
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
            onClick={() => setFilter(key)}
            className={`shrink-0 border-b py-2.5 text-[10px] font-medium uppercase tracking-widest transition-colors cursor-pointer ${
              filter === key
                ? "border-[#b91c1c] text-[#f2f2f2]"
                : "border-transparent text-[#a3a3a3] hover:text-[#f2f2f2]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Products Management List */}
      <section className="space-y-3">
        {filteredList.length === 0 ? (
          <div className="border border-[#1e1e1e] bg-[#0a0a0a] p-10 text-center text-xs text-[#a3a3a3]">
            No hay publicaciones en esta vista.
          </div>
        ) : (
          filteredList.map((product) => {
            const isSold = product.estado !== "disponible";
            const isHidden = Boolean(product.oculta);
            return (
              <div
                key={product.id}
                className={`border bg-[#0a0a0a] p-3.5 space-y-3 ${
                  isHidden ? "border-[#1e1e1e] opacity-65" : "border-[#1e1e1e]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={product.fotos[0]}
                    alt={product.titulo}
                    width={56}
                    height={75}
                    className={`aspect-[3/4] w-14 shrink-0 object-cover bg-black ${
                      isSold ? "grayscale" : ""
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-widest">
                      <span className="text-[#a3a3a3]">
                        Talla {product.talla} · {product.categoria}
                      </span>
                      <span
                        className={
                          isSold ? "text-[#dc2626]" : "text-emerald-400"
                        }
                      >
                        {isSold ? "Vendida" : "Disponible"}
                      </span>
                      {isHidden && (
                        <span className="text-[#a3a3a3] border border-[#2a2a2a] px-1.5 py-0.5">
                          Oculta
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-0.5 truncate text-sm font-medium ${
                        isSold ? "text-[#b3b3b3] line-through" : "text-[#f2f2f2]"
                      }`}
                    >
                      {product.titulo}
                    </p>
                    <p className="tabular-nums text-xs text-[#d4d4d4]">
                      Web {formatCLP(product.precioWeb)}{" "}
                      <span className="text-[#8a8a8a]">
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
                      className="flex items-center justify-center gap-1.5 border border-[#2a2a2a] py-3 text-[10px] font-medium uppercase tracking-widest text-[#f2f2f2] hover:border-emerald-600 transition-colors cursor-pointer"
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
                      className="flex items-center justify-center gap-1.5 bg-[#b91c1c] py-3 text-[10px] font-medium uppercase tracking-widest text-white hover:bg-[#dc2626] transition-colors cursor-pointer"
                    >
                      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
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
                    className={`flex items-center justify-center gap-1.5 border py-3 text-[10px] font-medium uppercase tracking-widest transition-colors cursor-pointer ${
                      isHidden
                        ? "border-[#b91c1c] bg-[#160808] text-[#f2f2f2]"
                        : "border-[#2a2a2a] bg-transparent text-[#d4d4d4] hover:border-[#525252]"
                    }`}
                  >
                    {isHidden ? (
                      <>
                        <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                        Mostrar en tienda
                      </>
                    ) : (
                      <>
                        <EyeOff aria-hidden="true" className="h-3.5 w-3.5" />
                        Ocultar publicación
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
