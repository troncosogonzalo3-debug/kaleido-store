---
name: kaleido-store
description: Contexto de marca, dirección visual dark luxury editorial estilo YSL + dark romantic/goth (@k_leidoo), elementos intocables (transparencias, halo carmesí, animaciones motion blur) y verificación móvil/desktop para la tienda KALEIDO. Activar en cualquier iteración de diseño, UX o código de esta tienda.
---

# KALEIDO Store — Guía de Diseño y Producto

## 1. Marca y Negocio
- **Marca:** **KALEIDO** (`@k_leidoo`), tienda independiente de vestuario alternativo, dark y gothic (nuevo y de segunda mano seleccionada) en Santiago, Chile.
- **Inventario:** Stock único **1/1** por prenda (una sola unidad real por publicación, sin reposición).
- **Precios y entregas:** Precios en **CLP**. Entrega presencial gratuita en **estación de Metro a coordinar (`$0`)** en Santiago y envíos a todo Chile mediante tarifa plana por zona (RM Urbano, Regiones Centro, Norte/Sur Extremo) y **Starken por pagar** (`$0` en web, paga al recibir).
- **Copy:** Voz directa y elegante de marca independiente chilena. **Nunca** usar la palabra `"encuentro"` ni mencionar `"Barrio Lastarria"`. En `/admin`, el botón rápido de venta se llama simplemente `"Marcar vendida"` (1 toque).

## 2. Dirección Estética: Dark Luxury Editorial (YSL / Saint Laurent × @k_leidoo)
- **Referencia central:** Minimalismo sensual de moda de lujo oscura moderna (**YSL / Saint Laurent**) fusionado con la identidad *dark romantic / goth* de `@k_leidoo`.
- **Atmósfera:** Profundidad cinematográfica, negro carbón (`#050505` / `#0b0b0c`), marfil cálido (`#f5f2ed`), transparencias oscuras sutiles y halo ambiental carmesí (`#b91c1c` / `#dc2626`) que conversa con la iluminación roja de las fotografías modeladas.
- **Tipografía:** Contraste editorial de casa de moda — `Instrument Serif` (con cursiva elegante en titulares de impacto), `Cinzel` para identidad `KALEIDO` y `Plus Jakarta Sans` con `tabular-nums` en UI y precios.
- **Fotografía protagonista:** Dejar que las fotos respiren con aire de editorial/lookbook, jerarquía limpia y sin cajas rígidas pesadas.

## 3. Elementos Intocables del Sitio (Preservar SIEMPRE)
- **Transparencias y profundidad:** Mantener siempre `backdrop-blur` / glassmorphism oscuro sutil (`.glass-nav`, `.glass-panel`, `.glass-pill`, barra sticky translúcida y overlays de cristal oscuro).
- **Halo ambiental carmesí:** Conservar el resplandor rojo ambiental superior (`body::before`), `.animate-aura` y los halos sutiles en hover (`.card-crimson-hover`).
- **Fluidez y curvas editoriales:** Preservar las siluetas suaves, arcos góticos del Hero y retrato editorial, y bordes curvos elegantes.
- **Animaciones con motion blur:** Preservar `MotionPhotoStack` con sus transiciones lentas y cinematográficas (`blur(10px)` → `blur(0px)` + desplazamiento/escala suave) tanto en *Disponibles ahora* (`autoCycle`) como en hover/carrusel de prendas.

## 4. Prohibiciones Estrictas
- **Prohibido encajonar la web** en bloques planos, cuadrados o rígidos con bordes duros de `1px` estilo plantilla anticuada de 2007.
- **Prohibido sacrificar atmósfera, transparencias o movimiento** por un minimalismo plano sin vida.
- **No ensuciar el catálogo por defecto** con decenas de prendas vendidas: mantener separación clara (`Disponibles` | `Archivo vendido`) sin romper el estilo translúcido de la barra de filtros.
- **Acceso admin discreto:** Mantener el acceso a `/admin` oculto en el texto `© 2026 KALEIDO` del footer (login `kaleido` / `kaleido`).

## 5. Calidad Mobile-First y Verificación Obligatoria
- **Tráfico principal:** 95% de las compradoras llegan desde Instagram en celular (**viewport `390x844`**). Priorizar siempre jerarquía clara, respiración editorial, tap targets cómodos, contraste legible y cero scroll horizontal.
- **Puerta de verificación:** Antes de desplegar a Vercel, ejecutar `npm run build` y confirmar visualmente en móvil (`390x844`) y desktop (`1440x900`) que las fotos, transparencias (`backdrop-blur`), halo carmesí y animaciones motion blur funcionan limpiamente.
