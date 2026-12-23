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
        <div className="border border-white/10 bg-[#0d0d0d] p-7 text-center space-y-5">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-emerald-400">
              Pedido registrado (Demo Mercado Pago)
            </p>
            <h1 className="mt-1 font-serif text-3xl text-[#f2efe9]">
              Gracias por tu compra
            </h1>
            <p className="mt-1 tabular-nums text-xs text-[#8e8982]">
              Orden #{orderCompleted.code}
            </p>
          </div>

          <div className="border border-white/[0.08] bg-[#090909] p-4 text-left text-xs space-y-2">
            <p className="text-[#cfc9c0] font-medium">
              Prendas marcadas como vendidas en el catálogo:
            </p>
            <ul className="space-y-1 text-[#8e8982]">
              {orderCompleted.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-2">
                  <span>
                    {item.titulo} ({item.talla})
                  </span>
                  <span className="tabular-nums text-[#f2efe9]">
                    {formatCLP(item.precioWeb)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="border-t border-white/[0.08] pt-2 flex justify-between text-[#a6a19a]">
              <span>Entrega:</span>
              <span className="text-right text-[#f2efe9]">
                {orderCompleted.shippingLabel}
              </span>
            </div>
            <div className="flex justify-between text-sm font-medium text-[#f2efe9]">
              <span>Total:</span>
              <span className="tabular-nums">
                {formatCLP(orderCompleted.totalPaid)}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#8e8982]">
            Te contactaremos a{" "}
            <span className="text-[#f2efe9]">{instagram || "@tu_usuario"}</span>{" "}
            para coordinar tu despacho o entrega.
          </p>

          <div className="pt-2">
            <Link
              href="/"
              className="block w-full bg-[#f2f2f2] py-3 text-xs font-medium uppercase tracking-widest text-[#050505] hover:bg-[#b91c1c] hover:text-white transition-colors"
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
        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#8e8982] hover:text-[#f2efe9]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Seguir viendo prendas
      </Link>

      <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#f2efe9]">
        Envío y pago
      </h1>
      <p className="mt-1 text-xs text-[#8e8982]">
        Despachos a todo Chile o entrega presencial en Santiago a coordinar.
      </p>

      {cartItems.length === 0 ? (
        <div className="mt-8 border border-white/[0.08] bg-[#0e0e0e] p-12 text-center">
          <p className="font-serif text-2xl text-[#f2efe9]">
            No tienes prendas en tu bolsa
          </p>
          <Link
            href="/"
            className="mt-5 inline-block bg-[#f2efe9] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#090909]"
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
            <section className="border border-white/[0.08] bg-[#0d0d0d] p-5 space-y-4">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[#f2efe9]">
                1. Opción de envío (Chile)
              </h2>

              <div className="space-y-2.5">
                {SHIPPING_OPTIONS.map((opt) => {
                  const active = shippingMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      onClick={() => setShippingMethod(opt.id as ShippingMethodId)}
                      className={`flex cursor-pointer items-start gap-3 border p-3.5 transition ${
                        active
                          ? "border-[#9b1c24] bg-[#160c0d]"
                          : "border-white/[0.08] bg-[#101010] hover:border-white/20"
                      }`}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        value={opt.id}
                        checked={active}
                        onChange={() => setShippingMethod(opt.id)}
                        className="mt-1 accent-[#9b1c24]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-medium text-[#f2efe9]">
                            {opt.label}
                          </span>
                          <span className="shrink-0 tabular-nums text-xs font-medium text-[#f2efe9]">
                            {opt.cost === 0 ? "$0" : formatCLP(opt.cost)}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#8e8982]">
                          {opt.sublabel}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="border border-white/[0.08] bg-[#0d0d0d] p-5 space-y-4">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[#f2efe9]">
                2. Datos de contacto
              </h2>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] text-[#8e8982] mb-1">
                    Nombre y apellido *
                  </label>
                  <input
                    required
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Valentina Rojas"
                    className="w-full border border-white/15 bg-[#090909] px-3 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#55514c] focus:border-[#9b1c24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#8e8982] mb-1">
                    Usuario de Instagram *
                  </label>
                  <input
                    required
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@tu_usuario"
                    className="w-full border border-white/15 bg-[#090909] px-3 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#55514c] focus:border-[#9b1c24] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] text-[#8e8982] mb-1">
                    WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+56 9 1234 5678"
                    className="w-full border border-white/15 bg-[#090909] px-3 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#55514c] focus:border-[#9b1c24] focus:outline-none"
                  />
                </div>

                {needsAddress && (
                  <>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] text-[#8e8982] mb-1">
                        Dirección o sucursal Starken *
                      </label>
                      <input
                        required
                        type="text"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                        placeholder="Calle, número, depto o sucursal"
                        className="w-full border border-white/15 bg-[#090909] px-3 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#55514c] focus:border-[#9b1c24] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] text-[#8e8982] mb-1">
                        Comuna y Región *
                      </label>
                      <input
                        required
                        type="text"
                        value={comuna}
                        onChange={(e) => setComuna(e.target.value)}
                        placeholder="Ej. Providencia, RM / Viña del Mar, Valparaíso"
                        className="w-full border border-white/15 bg-[#090909] px-3 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#55514c] focus:border-[#9b1c24] focus:outline-none"
                      />
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 border border-white/[0.08] bg-[#0d0d0d] p-5 space-y-4">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[#f2efe9]">
                Resumen ({cartItems.length}{" "}
                {cartItems.length === 1 ? "prenda" : "prendas"})
              </h2>

              <ul className="divide-y divide-white/[0.06] max-h-64 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-2.5">
                    <img
                      src={item.fotos[0]}
                      alt={item.titulo}
                      className="h-16 w-13 object-cover bg-black shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-serif text-base text-[#f2efe9]">
                        {item.titulo}
                      </p>
                      <p className="text-[11px] text-[#8e8982]">
                        Talla {item.talla} · Pieza única
                      </p>
                      <p className="tabular-nums text-xs text-[#cfc9c0]">
                        {formatCLP(item.precioWeb)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-[#7c7770] hover:text-[#d2464f] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>

              {hasOutfitDiscount && (
                <p className="border-l-2 border-emerald-600 pl-3 text-xs text-emerald-400">
                  10% OFF automático por outfit completo aplicado.
                </p>
              )}

              <div className="space-y-2 border-t border-white/[0.08] pt-3 text-xs">
                <div className="flex justify-between text-[#a6a19a]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#f2efe9]">
                    {formatCLP(subtotal)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Descuento 10%</span>
                    <span className="tabular-nums">-{formatCLP(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#a6a19a]">
                  <span className="truncate pr-2">{selectedShipping.label}</span>
                  <span className="tabular-nums text-[#f2efe9] shrink-0">
                    {shippingCost === 0 ? "$0" : formatCLP(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base font-medium text-[#f2efe9]">
                  <span>Total a pagar</span>
                  <span className="tabular-nums">{formatCLP(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="flex w-full items-center justify-center gap-2 bg-[#009ee3] py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-white hover:bg-[#0089c7] transition disabled:opacity-60 cursor-pointer"
              >
                <CreditCard className="h-4 w-4" />
                {processing
                  ? "Procesando..."
                  : "Pagar con Mercado Pago (Demo)"}
              </button>

              <p className="text-center text-[11px] text-[#7c7770]">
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
