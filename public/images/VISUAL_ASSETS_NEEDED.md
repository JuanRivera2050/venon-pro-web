# Recursos visuales necesarios

Imágenes y fotografías pendientes para completar la identidad premium de la landing.
Mientras no existan, el sitio utiliza composiciones SVG, mockups y capas gráficas.

## Prioridad alta

| ID | Descripción | Uso sugerido | Formato | Dimensiones |
|----|-------------|--------------|---------|-------------|
| `hero-taller-pvc` | Operario midiendo vano o marco de ventana PVC en taller | Hero / sección problema | WebP | 1600×1200 |
| `perfiles-aluminio` | Perfiles de aluminio apilados o en corte | Sección transformación | WebP | 1400×900 |
| `cotizacion-tablet` | Tablet o notebook mostrando cotización en taller (sin UI inventada) | Sección beneficios | WebP | 1200×900 |
| `ventana-terminada` | Ventana PVC o aluminio instalada, luz natural | Perfiles de empresa | WebP | 1200×800 |
| `og-cover` | Portada Open Graph con logo, navy y cobre | SEO / redes | JPG | 1200×630 |

## Prioridad media

| ID | Descripción | Uso sugerido |
|----|-------------|--------------|
| `vidrio-corte` | Operario o mesa con vidrio y regla | Flujo fabricación |
| `pauta-corte-papel` | Pauta técnica impresa sobre mesa de trabajo | Sección problema (contraste antes/después) |
| `taller-fabricacion` | Vista amplia de taller de ventanas, sin personas genéricas de stock | Fondo editorial LATAM |
| `perfiles-pvc-color` | Perfiles PVC blancos o color en estantería | Selector PVC en perfiles |

## Restricciones creativas

- No usar ejecutivos de stock, apretones de manos ni oficinas corporativas.
- No usar imágenes abstractas de IA ni centros de datos.
- Preferir talleres reales, materiales, herramientas, medición y fabricación.
- Mantener paleta compatible: navy `#0B2239`, ivory `#F7F4EE`, copper `#C9873A`.
- Tratar imágenes con overlay navy al 40–60 % cuando se usen como fondo.

## Ubicación en el proyecto

Colocar archivos finales en:

```
public/images/
  hero/
  taller/
  materiales/
  og-cover.jpg
```

Actualizar referencias en componentes cuando las imágenes estén disponibles.
