export function formatCLP(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

export type ShippingMethodId =
  | "santiago_coordinar"
  | "flat_rm"
  | "flat_centro"
  | "flat_extremo"
  | "starken_por_pagar";

export interface ShippingOption {
  id: ShippingMethodId;
  group: "entrega" | "tarifa_plana" | "starken";
  label: string;
  sublabel: string;
  cost: number;
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: "flat_rm",
    group: "tarifa_plana",
    label: "Envío Región Metropolitana (Santiago urbano)",
    sublabel: "Despacho a domicilio en 24–48 hrs hábiles.",
    cost: 3500,
  },
  {
    id: "flat_centro",
    group: "tarifa_plana",
    label: "Envío Regiones Centro",
    sublabel: "Valparaíso, Coquimbo, O'Higgins, Maule y Biobío (2–4 días hábiles).",
    cost: 4500,
  },
  {
    id: "flat_extremo",
    group: "tarifa_plana",
    label: "Envío Norte y Sur Extremo",
    sublabel: "Arica a Atacama / La Araucanía a Magallanes (3–6 días hábiles).",
    cost: 6500,
  },
  {
    id: "starken_por_pagar",
    group: "starken",
    label: "Envío por pagar vía Starken",
    sublabel: "$0 en web — pagas el envío al retirar en sucursal o recibir en domicilio.",
    cost: 0,
  },
  {
    id: "santiago_coordinar",
    group: "entrega",
    label: "Entrega presencial en Santiago (a coordinar)",
    sublabel: "Coordinamos día y estación de Metro por mensaje directo de Instagram.",
    cost: 0,
  },
];

export const OUTFIT_DISCOUNT_THRESHOLD = 25000;
export const OUTFIT_DISCOUNT_MIN_ITEMS = 2;
export const OUTFIT_DISCOUNT_RATE = 0.1;

export function calculateOutfitDiscount(subtotal: number, itemCount: number): number {
  if (itemCount >= OUTFIT_DISCOUNT_MIN_ITEMS || subtotal >= OUTFIT_DISCOUNT_THRESHOLD) {
    return Math.round(subtotal * OUTFIT_DISCOUNT_RATE);
  }
  return 0;
}
