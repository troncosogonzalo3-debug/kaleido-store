"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/data/products";
import {
  formatCLP,
  SHIPPING_OPTIONS,
  ShippingMethodId,
} from "@/lib/format";

export default function CheckoutPage() {
  const {
    cartItems,
    removeFromCart,
    subtotal,
    discount,
    hasOutfitDiscount,
    shippingMethod,
    setShippingMethod,
    shippingCost,
    total,
    completeDemoCheckout,
  } = useStore();

  const [nombre, setNombre] = useState("");
  const [instagram, setInstagram] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [direccion, setDireccion] = useState("");
  const [comuna, setComuna] = useState("");
  const [processing, setProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState<{
    code: string;
    items: Product[];
    totalPaid: number;
    shippingLabel: string;
  } | null>(null);

  const selectedShipping =
    SHIPPING_OPTIONS.find((s) => s.id === shippingMethod) || SHIPPING_OPTIONS[0];
  const needsAddress = shippingMethod !== "santiago_coordinar";

  const handlePayDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setProcessing(true);
    setTimeout(() => {
      const paidTotal = total;
      const purchased = completeDemoCheckout();
      const orderCode = `KLD-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderCompleted({
        code: orderCode,
        items: purchased,
        totalPaid: paidTotal,
        shippingLabel: selectedShipping.label,
      });
      setProcessing(false);
    }, 600);
  };

  if (orderCompleted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14">
        <div className="glass-panel rounded-3xl p-7 text-center space-y-5">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-400">
              Pedido registrado (Demo Mercado Pago)
            </p>
            <h1 className="mt-1 font-serif text-3xl text-[#f5f2ed]">
              Gracias por tu compra
            </h1>
            <p className="mt-1 tabular-nums text-xs text-[#a8a29e]">
              Orden #{orderCompleted.code}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/45 p-4 text-left text-xs space-y-2">
            <p className="text-[#e5e2dc] font-medium">
              Prendas marcadas como vendidas en el catálogo:
            </p>
            <ul className="space-y-1 text-[#a8a29e]">
              {orderCompleted.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-2">
                  <span>
                    {item.titulo} ({item.talla})
                  </span>
                  <span className="tabular-nums text-[#f5f2ed]">
                    {formatCLP(item.precioWeb)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/10 pt-2 flex justify-between text-[#a8a29e]">
              <span>Entrega:</span>
              <span className="text-right text-[#f5f2ed]">
                {orderCompleted.shippingLabel}
              </span>
            </div>
            <div className="flex justify-between text-sm font-medium text-[#f5f2ed]">
              <span>Total:</span>
              <span className="tabular-nums">
                {formatCLP(orderCompleted.totalPaid)}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#a8a29e]">
            Te contactaremos a{" "}
            <span className="text-[#f5f2ed]">{instagram || "@tu_usuario"}</span>{" "}
            para coordinar tu despacho o entrega.
          </p>

          <div className="pt-2">
            <Link
              href="/"
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#f5f2ed] py-3 text-xs font-semibold uppercase tracking-widest text-[#050505] hover:bg-[#b91c1c] hover:text-white transition-colors"
            >
              Volver al catálogo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-20 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#a8a29e] hover:text-[#f5f2ed] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Seguir viendo prendas
      </Link>

      <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#f5f2ed]">
        Envío y pago
      </h1>
      <p className="mt-1 text-xs text-[#a8a29e]">
        Despachos a todo Chile o entrega presencial en estación de Metro a coordinar ($0).
      </p>

      {cartItems.length === 0 ? (
        <div className="mt-8 glass-panel rounded-3xl p-12 text-center">
          <p className="font-serif text-3xl text-[#f5f2ed]">
            No tienes prendas en tu bolsa
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#f5f2ed] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#050505] hover:bg-[#b91c1c] hover:text-white transition-colors"
          >
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePayDemo}
          className="mt-7 grid gap-8 lg:grid-cols-12"
        >
          {/* Left column */}
          <div className="space-y-6 lg:col-span-7">
            <section className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5f2ed]">
                1. Opción de envío (Chile)
              </h2>

              <div className="space-y-2.5">
                {SHIPPING_OPTIONS.map((opt) => {
                  const active = shippingMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      onClick={() => setShippingMethod(opt.id as ShippingMethodId)}
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-colors ${
                        active
                          ? "border-[#b91c1c] bg-red-950/35"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      }`}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        value={opt.id}
                        checked={active}
                        onChange={() => setShippingMethod(opt.id)}
                        className="mt-1 accent-[#dc2626]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-medium text-[#f5f2ed]">
                            {opt.label}
                          </span>
                          <span className="shrink-0 tabular-nums text-xs font-semibold text-[#f5f2ed]">
                            {opt.cost === 0 ? "$0" : formatCLP(opt.cost)}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#a8a29e]">
                          {opt.sublabel}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5f2ed]">
                2. Datos de contacto
              </h2>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] text-[#a8a29e] mb-1.5">
                    Nombre y apellido *
                  </label>
                  <input
                    required
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Valentina Rojas"
                    className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus:border-[#dc2626] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#a8a29e] mb-1.5">
                    Usuario de Instagram *
                  </label>
                  <input
                    required
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@tu_usuario"
                    className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus:border-[#dc2626] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-[#a8a29e] mb-1.5">
                    WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+56 9 1234 5678"
                    className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus:border-[#dc2626] focus:outline-none"
                  />
                </div>

                {needsAddress && (
                  <>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] text-[#a8a29e] mb-1.5">
                        Dirección o sucursal Starken *
                      </label>
                      <input
                        required
                        type="text"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                        placeholder="Calle, número, depto o sucursal"
                        className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus:border-[#dc2626] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] text-[#a8a29e] mb-1.5">
                        Comuna y Región *
                      </label>
                      <input
                        required
                        type="text"
                        value={comuna}
                        onChange={(e) => setComuna(e.target.value)}
                        placeholder="Ej. Providencia, RM / Viña del Mar, Valparaíso"
                        className="w-full min-h-[44px] rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-[#f5f2ed] placeholder:text-[#78736e] focus:border-[#dc2626] focus:outline-none"
                      />
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5f2ed]">
                Resumen ({cartItems.length}{" "}
                {cartItems.length === 1 ? "prenda" : "prendas"})
              </h2>

              <ul className="divide-y divide-white/[0.08] max-h-64 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-2.5">
                    <img
                      src={item.fotos[0]}
                      alt={item.titulo}
                      className="h-16 w-12 rounded-xl border border-white/10 object-cover bg-black shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-serif text-lg leading-snug text-[#f5f2ed]">
                        {item.titulo}
                      </p>
                      <p className="text-[11px] text-[#a8a29e]">
                        Talla {item.talla} · Pieza única
                      </p>
                      <p className="tabular-nums text-xs font-medium text-[#e5e2dc]">
                        {formatCLP(item.precioWeb)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Quitar prenda"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#a8a29e] hover:bg-white/[0.06] hover:text-[#f87171] transition-colors cursor-pointer"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              {hasOutfitDiscount && (
                <p className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-3.5 py-2 text-xs text-emerald-300">
                  10% OFF automático por outfit completo aplicado.
                </p>
              )}

              <div className="space-y-2 border-t border-white/10 pt-3 text-xs">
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
                  <span className="truncate pr-2">{selectedShipping.label}</span>
                  <span className="tabular-nums text-[#f5f2ed] shrink-0">
                    {shippingCost === 0 ? "$0" : formatCLP(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold text-[#f5f2ed]">
                  <span>Total a pagar</span>
                  <span className="tabular-nums">{formatCLP(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#009ee3] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_28px_-10px_rgba(0,158,227,0.65)] hover:bg-[#0089c7] transition disabled:opacity-60 cursor-pointer"
              >
                <CreditCard aria-hidden="true" className="h-4 w-4" />
                {processing
                  ? "Procesando..."
                  : "Pagar con Mercado Pago (Demo)"}
              </button>

              <p className="text-center text-[11px] text-[#a8a29e]">
                Prototipo demostrativo: no realiza cobros reales. Al confirmar,
                las prendas pasan a estado vendido.
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
