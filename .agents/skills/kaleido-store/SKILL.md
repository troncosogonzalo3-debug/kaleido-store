---
name: kaleido-store
description: Contexto de marca, dirección visual dark romantic/gothic, guardrails anti-AI-slop y flujo de verificación móvil/desktop para el proyecto e-commerce KALEIDO (@k_leidoo). Activar en cualquier iteración de diseño, UX o código de esta tienda.
---

# KALEIDO Store — Guía de Diseño y Producto

## 1. Marca y Negocio
- **Marca:** **KALEIDO** (`@k_leidoo`), tienda independiente de vestuario alternativo, dark y gothic (nuevo y de segunda mano seleccionada) en Santiago, Chile.
- **Inventario:** Stock único **1/1** por prenda (una sola unidad real por publicación, sin reposición).
- **Precios y entregas:** Precios en **CLP**. Retiro presencial gratuito en **Barrio Lastarria** (Santiago) y envíos a todo Chile mediante tarifa plana por zona (RM Urbano, Regiones Centro, Norte/Sur Extremo) y **Starken por pagar** (`$0` en web, paga al recibir).

## 2. Dirección Visual Fija (Regla 90 / 8 / 2)
- **Atmósfera:** Editorial *dark romantic* / *dark gothic* de alta gama, diseñada para que las fotografías modeladas de `@k_leidoo` (con fondo negro y halo rojo) sean el centro absoluto.
- **90% Negro profundo:** `#050505` – `#0A0A0A` como lienzo y superficies principales.
- **8% Blanco hueso y líneas sutiles:** `#F2F2F2` para texto principal, grises neutros legibles para texto secundario y líneas divisorias de `1px` (`#1E1E1E` / `white/10`).
- **2% Carmesí profundo:** Rojo carmesí (`#B91C1C` / `#DC2626`) reservado exclusivamente para acciones clave (CTA principal, estado activo o acento puntual) en armonía con el halo rojo de las fotos.

## 3. Guardrails Anti-AI-Slop (Reglas Estrictas)
- **Protagonismo total de las fotos reales:** No ensuciar las fotografías con etiquetas, contadores o badges repetidos encima de cada prenda.
- **Geometría editorial limpia:** Usar esquinas rectas o mínimas (`rounded-none` / `2px`).
- **Prohibiciones visuales:**
  - Sin exceso de píldoras `rounded-full`.
  - Sin puntitos luminosos/pulsantes de estado.
  - Sin tarjetas anidadas tipo SaaS ni cuadrículas genéricas de íconos.
  - Sin botones circulares con flecha `↗`.
  - Sin rayas verticales gruesas de acento a la izquierda (`border-l-2` / `border-l-4` decorativas).
  - Sin repetir la fórmula *serif + palabra en cursiva* en cada subtítulo de la página.

## 4. Calidad Mobile-First y Verificación Obligatoria
- **Tráfico principal:** 95% de las compradoras llegan desde Instagram en celular (**viewport `390x844`**). Priorizar siempre jerarquía clara, tap targets cómodos, contraste legible y cero scroll horizontal.
- **Puerta de verificación visual:** Toda mejora visual o estructural debe verificarse con **Playwright MCP** tomando e inspeccionando capturas tanto en **móvil (`390x844`)** como en **desktop (`1440x900`)** antes de desplegar a Vercel.
