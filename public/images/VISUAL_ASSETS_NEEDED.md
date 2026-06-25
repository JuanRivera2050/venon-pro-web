# Recursos visuales — VENON PRO

La landing usa composición gráfica SVG, mockups y formas orgánicas (`SymbioteShapes`) como base visual premium. Sustituir por fotografía real cuando esté disponible.

## Integrados

| Recurso | Ubicación |
|---------|-----------|
| `hero-venon-pvc.png` | Hero — fondo principal (`/images/hero-venon-pvc.png`) |
| `SymbioteTendrils` / `HeroScene` | Legacy — ya no usados en hero (imagen los reemplaza) |
| `VenonLogo` | Header, Footer, Cierre |

## Fotografías sugeridas (opcional)

Exportar a `public/images/venon/` en WebP optimizado:

1. **hero-taller.webp** — Taller de ventanas, operario midiendo. Composición oscura. 1920×1080.
2. **perfil-aluminio.webp** — Perfiles apilados, luz lateral dramática. 1200×800.
3. **ventana-instalada.webp** — Ventana terminada, ambiente técnico limpio. 1400×900.
4. **og-venon-pro.jpg** — Imagen Open Graph con logo VENON PRO sobre fondo negro. 1200×630.

## Cómo integrar fotos

1. Colocar archivo en `public/images/venon/`.
2. Usar en componente con `next/image` o `<img>` (export estático, `unoptimized: true`).
3. Mantener overlay oscuro para legibilidad.

## Restricciones

- No oficinas genéricas ni apretones de manos.
- No material del personaje Venom ni referencias oficiales.
- Sí: fabricación, perfiles, ventanas, entorno productivo.
- Paleta: negro, blanco, grises metálicos. Verde solo en CTAs WhatsApp.

## Logo definitivo

Si existe archivo de logo vectorial, colocar en `public/images/venon/logo.svg` y actualizar `VenonLogo` para usarlo.
