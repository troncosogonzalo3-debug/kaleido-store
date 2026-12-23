# DESIGN_SYSTEM.md — KALEIDO Editorial Dark Fashion System

## 1. Dirección de Arte
KALEIDO combina la atmósfera editorial oscura de alta gama (referentes: **Killstar**, **Rick Owens**, boutiques dark-romantic independientes) con la compra móvil sin fricción de **labicharraka.cl**.

El protagonista absoluto son las fotografías reales con fondo negro y halo carmesí de `@k_leidoo`. La interfaz desaparece detrás de la prenda mediante silencio visual, proporciones verticales consistentes y líneas ultrafinas de `1px`.

---

## 2. Par Tipográfico (Google Fonts)
- **Display / Titulares (`font-serif`):** `Cormorant Garamond` (pesos `400`, `500`, `600`, normal e *italic*).
  - Usado en el wordmark `KALEIDO`, titulares editoriales (`h1`, `h2`) y acentos en cursiva (*dark romantic*).
- **UI / Navegación / Precios / Botones (`font-sans`):** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`).
  - Micro-etiquetas en mayúsculas con `tracking-[0.2em]` / `tracking-widest`.
  - Precios y medidas con números tabulares (`tabular-nums`) para alineación perfecta.

---

## 3. Disciplina de Color (90 / 8 / 2)
- **90% Negro profundo:**
  - Canvas base: `#050505`
  - Superficies secundarias: `#0A0A0A`
- **8% Blanco hueso, grises neutros y líneas finas:**
  - Texto primario: `#F2F2F2`
  - Texto secundario: `#9A9A9A` / `#6E6E6E`
  - Divisores y bordes: `1px solid #1E1E1E`
- **2% Carmesí profundo (acento reservado):**
  - Carmesí primario: `#B91C1C`
  - Hover / acento activo: `#DC2626`
  - Reservado exclusivamente para acción principal, estado activo o indicador mínimo.

---

## 4. Reglas de Componentes y Prohibiciones
- **Prohibiciones estrictas:**
  - Cero cajas estilo SaaS con íconos en cuadrícula.
  - Cero gradientes genéricos ni halos difuminados artificiales.
  - Cero sombras pesadas (`shadow-2xl`, glows de neón).
  - Cero saturación de badges sobre las fotos del catálogo.
  - Cero menciones a "drops", "Lastarria" ni "encuentro(s)".
- **Tarjetas de Producto (`ProductCard`):**
  - Proporción vertical `aspect-[3/4]` con `object-cover` y bordes rectos (`rounded-none`).
  - Zoom sutil en hover (`group-hover:scale-105 transition-transform duration-700 ease-out`) + transición a segunda foto.
  - Sin badges de stock encima de la fotografía (solo estado `VENDIDA` cuando corresponde).
  - Debajo de la foto: título en 1 línea (`truncate`), precio en CLP + talla discreta en la misma fila, y acción rápida `"Agregar"` (hover en desktop / botón compacto con borde fino `#1E1E1E` en móvil).
- **Bloques Editoriales y Tablas:**
  - Separados únicamente por líneas horizontales `1px solid #1E1E1E`, sin tarjetas cerradas ni íconos decorativos.
