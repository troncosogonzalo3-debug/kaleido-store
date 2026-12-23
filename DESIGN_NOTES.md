# DESIGN_NOTES.md — Benchmark de 7 Tiendas Chilenas y Sistema de Diseño KALEIDO

## 1. Análisis técnico y visual de las 7 referencias
Se inspeccionó el código fuente, tokens CSS, tipografías y arquitectura de secciones de las tiendas chilenas de referencia:

| Tienda | Plataforma / Arquitectura | Tipografía detectada | Patrones clave extraídos para KALEIDO |
| :--- | :--- | :--- | :--- |
| **`labicharraka.cl`** | Shopify (Horizon/custom) | `Montserrat` | Hero **Slideshow full-bleed** con texto sobre fotografía (`slideshow--content-on-media`), contraste negro puro (`#000000`) / blanco (`#FFFFFF`), rojo carmesí (`#8B0000`) para urgencia, badges de stock y *cart drawer*. |
| **`laplage.cl`** | Shopify Flagship Streetwear | `Bricolage Grotesque` + `Figtree` | Estética editorial de alto nivel: **tarjetas de producto con bordes rectos/limpios**, **tabs de colección** (`coleccion_con_tabs`) integrados sobre la grilla, espacios amplios y foco 100% en la prenda. |
| **`demarte.cl`** | Shopify Streetwear/Y2K | `Poppins` | **Announcement bar** superior fija/deslizante, **tarjetas visuales de colección** con overlay oscuro y **cross-sell dentro del Cart Drawer** (`cart-drawer__collection`) para subir el ticket promedio. |
| **`yemarket.cl`** | TiendaNube Vintage Chile | `Chakra Petch` | Micro-tipografía técnica/streetwear (`Chakra Petch`) para etiquetas de talla/stock/drop, banners de texto sobre foto y claridad absoluta de pieza única vintage. |
| **`bazarvintage.cl`** | Moda Circular de Lujo (VNTG) | `Karla` | Posicionamiento editorial de segunda mano curada: bordes finos `1px`, sección de manifiesto/curaduría, banners con overlay sutil y barra de confianza (autenticidad, estado y envíos asegurados). |
| **`dunkelheit.cl`** | Tienda Dark/Aesthetic (Providencia) | Sans-serif limpia | Atmósfera dark-mode inmersiva, protagonismo visual de outfits oscuros y cercanía local en Santiago. |
| **`loopi.cl`** | Referente moda circular Chile | *(403 en scraping directo)* | Principios de moda circular: transparencia en condición de la prenda, medidas reales y flujo móvil ultrarrápido. |

---

## 2. Sistema de Diseño Flagship para KALEIDO (`@k_leidoo`)
Combinando los mejores patrones de las 7 tiendas con el ADN visual propio de **KALEIDO** (fondo negro + halo rojo carmesí + logo damero):

- **Paleta editorial oscura:**
  - Canvas: `#060606` / `#0a0a0a`
  - Superficies: `#101010` y `#161616` con bordes ultrafinos `border-white/10`
  - Acento Carmesí KALEIDO: `#b91c1c` / `#dc2626` / `#8B0000` (alineado al halo rojo de las fotos y a `labicharraka.cl`)
  - Tipografía primaria `#FAFAFA` y secundaria `#A3A3A3`
- **Sistema tipográfico (3 familias complementarias):**
  - **Display (`Bricolage Grotesque` — de `laplage.cl`):** Títulos editoriales, logo wordmark y headlines con carácter streetwear contemporáneo.
  - **Tech/Micro-labels (`Chakra Petch` — de `yemarket.cl`):** Badges de talla, stock `1/1`, precios en CLP, contador de drop y códigos de orden.
  - **Cuerpo (`Inter`):** Descripciones, medidas en cm y formularios 100% legibles en móvil.
- **Componentes Flagship implementados:**
  1. **Marquee Announcement Bar** infinita arriba del header (estilo `demarte.cl`).
  2. **Hero Slideshow Editorial full-bleed** con 3 slides interactivos, halo carmesí, contador regresivo al próximo drop y CTAs directos (estilo `labicharraka.cl` + `laplage.cl`).
  3. **Strip de Categorías Visuales** con fotos reales y conteo por categoría (estilo `demarte.cl` + `bazarvintage.cl`).
  4. **Tarjetas de producto editoriales con bordes nítidos (`rounded-sm`)**, **cambio a segunda foto en hover** (desktop), barra Quick-Add deslizable y jerarquía minimalista (estilo `laplage.cl`).
  5. **Cart Drawer con cross-sell automático ("Completa el outfit")** integrado dentro del mismo drawer (estilo `demarte.cl`).
  6. **Bloque editorial Barrio Lastarria + Barra de Confianza** (estilo `bazarvintage.cl`).
