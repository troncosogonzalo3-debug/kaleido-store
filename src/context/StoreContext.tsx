"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { INITIAL_PRODUCTS, Product, ProductStatus } from "@/data/products";
import {
  calculateOutfitDiscount,
  SHIPPING_OPTIONS,
  ShippingMethodId,
} from "@/lib/format";

const STORAGE_PRODUCTS_KEY = "kaleido_products_v3";
const STORAGE_CART_KEY = "kaleido_cart_v3";

interface StoreContextValue {
  products: Product[];
  cartIds: string[];
  cartItems: Product[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  hydrated: boolean;
  subtotal: number;
  discount: number;
  hasOutfitDiscount: boolean;
  shippingMethod: ShippingMethodId;
  setShippingMethod: (method: ShippingMethodId) => void;
  shippingCost: number;
  total: number;
  addToCart: (productId: string) => boolean;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  markSold: (productId: string) => void;
  setProductStatus: (productId: string, status: ProductStatus) => void;
  toggleProductHidden: (productId: string) => void;
  restoreAllStock: () => void;
  addProduct: (product: Omit<Product, "id" | "stock" | "estado" | "oculta">) => Product;
  completeDemoCheckout: () => Product[];
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>("flat_rm");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedProducts = window.localStorage.getItem(STORAGE_PRODUCTS_KEY);
      if (savedProducts) {
        const parsed = JSON.parse(savedProducts) as Product[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
        }
      }
      const savedCart = window.localStorage.getItem(STORAGE_CART_KEY);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart) as string[];
        if (Array.isArray(parsedCart)) {
          setCartIds(parsedCart);
        }
      }
    } catch {
      // fallback to initial state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // ignore quota errors
    }
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartIds));
    } catch {
      // ignore
    }
  }, [cartIds, hydrated]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_PRODUCTS_KEY && e.newValue) {
        try {
          setProducts(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
      if (e.key === STORAGE_CART_KEY && e.newValue) {
        try {
          setCartIds(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const cartItems = useMemo(() => {
    return cartIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p && p.estado === "disponible" && !p.oculta));
  }, [cartIds, products]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.precioWeb, 0),
    [cartItems]
  );

  const discount = useMemo(
    () => calculateOutfitDiscount(subtotal, cartItems.length),
    [subtotal, cartItems.length]
  );

  const shippingCost = useMemo(() => {
    if (cartItems.length === 0) return 0;
    const found = SHIPPING_OPTIONS.find((opt) => opt.id === shippingMethod);
    return found ? found.cost : 0;
  }, [shippingMethod, cartItems.length]);

  const total = Math.max(0, subtotal - discount + shippingCost);

  const addToCart = (productId: string): boolean => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.estado !== "disponible" || product.oculta) return false;
    setCartIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
    setCartOpen(true);
    return true;
  };

  const removeFromCart = (productId: string) => {
    setCartIds((prev) => prev.filter((id) => id !== productId));
  };

  const clearCart = () => setCartIds([]);

  const isInCart = (productId: string) =>
    cartItems.some((item) => item.id === productId);

  const markSold = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, estado: "vendido" } : p))
    );
    setCartIds((prev) => prev.filter((id) => id !== productId));
  };

  const setProductStatus = (productId: string, status: ProductStatus) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, estado: status } : p))
    );
    if (status !== "disponible") {
      setCartIds((prev) => prev.filter((id) => id !== productId));
    }
  };

  const toggleProductHidden = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, oculta: !p.oculta } : p))
    );
    setCartIds((prev) => prev.filter((id) => id !== productId));
  };

  const restoreAllStock = () => {
    setProducts(INITIAL_PRODUCTS);
    setCartIds([]);
  };

  const addProduct = (
    input: Omit<Product, "id" | "stock" | "estado" | "oculta">
  ): Product => {
    const slug = input.titulo
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const newProduct: Product = {
      ...input,
      id: `${slug || "prenda"}-${Date.now().toString().slice(-4)}`,
      stock: 1,
      estado: "disponible",
      oculta: false,
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const completeDemoCheckout = (): Product[] => {
    const purchased = [...cartItems];
    const purchasedIds = new Set(purchased.map((p) => p.id));
    setProducts((prev) =>
      prev.map((p) => (purchasedIds.has(p.id) ? { ...p, estado: "vendido" } : p))
    );
    setCartIds([]);
    return purchased;
  };

  const value: StoreContextValue = {
    products,
    cartIds,
    cartItems,
    cartOpen,
    setCartOpen,
    hydrated,
    subtotal,
    discount,
    hasOutfitDiscount: discount > 0,
    shippingMethod,
    setShippingMethod,
    shippingCost,
    total,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    markSold,
    setProductStatus,
    toggleProductHidden,
    restoreAllStock,
    addProduct,
    completeDemoCheckout,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
