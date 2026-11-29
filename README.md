# Lookbook

Lookbook independiente de prendas auténticas **Alo Yoga** y **lululemon**.  
No es la tienda oficial de ninguna de las dos marcas, ni está afiliado, autorizado o respaldado por ellas. Las fotografías y los nombres de estilo son oficiales de cada marca, usados para identificar mercancía auténtica de reventa. Los precios son de este lookbook, no de las marcas.

**Sitio:** https://dylanfernandezduran-cmyk.github.io/capsula/

Demostración: el checkout no cobra y no pide datos de tarjeta.

La versión estática anterior quedó en la rama `backup/static-v1` y en el tag `v1-static`.

## Inventario

123 estilos con fotografía oficial: 92 Alo Yoga, 31 lululemon.  
(lululemon no está a la par porque su tienda bloquea la recolección desde este entorno.)

Las tallas son de demostración (no hay inventario por talla): ropa S–XL, gorras y accesorios Unitalla.

### Precios (MXN)

Niveles por categoría, no precios de lista de las marcas. Los 6 estilos originales de la cápsula se mantienen en $1,500.

| Nivel | Precio | Categorías |
| --- | --- | --- |
| Accesorios y gorras | $800 | accesorios, gorras |
| Bras, shorts, faldas | $1,200 | bras, shorts, faldas |
| Cápsula original y prendas de estudio | $1,500 | 6 originales, leggings, tops, pantalones |
| Sudaderas (salvo los originales) | $1,800 | hoodies |
| Chaquetas | $2,000 | jackets |
| Conjuntos | $2,500 | sets |

### Merchandising honesto

- **Iconos** es una selección curada de esenciales, no un ranking de ventas.
- **La edición / En sala** agrupa estilos añadidos después de la cápsula inicial. No es un listado de novedades: no tenemos fechas de lanzamiento.
- **Por actividad** asigna una sola etiqueta curatorial por prenda (prioridad tennis > pilates > gym > everyday). No es una clasificación oficial de las marcas. Las reglas están en `src/lib/activities.ts`.
- **Pasarela / Shop the look** usa solo fotografías oficiales del inventario. Los pines apuntan únicamente a prendas identificables que existen en el catálogo. No hay descuentos inventados: “Añadir el look” suma los precios listados.

## Video de portada

«Two Female Tennis Player Standing at Court», cottonbro studio, [Pexels nº 5741120](https://www.pexels.com/video/two-female-tennis-player-standing-at-court-5741120/), licencia Pexels (uso libre, crédito en el pie).

## Referencia de diseño (Meridian Runway)

El registro de la pasarela se inspiró en [Meridian Runway](https://horizonx.so/explore/meridian-runway) (HorizonX), sin copiar su código, marca, textos ni assets. De esa referencia se tomó:

- un escenario de estudio en pizarra con retícula técnica de hilo
- etiquetas tipográficas en mono, tipo HUD de backstage
- un titular tipográfico grande sobre el escenario
- la línea de looks: el activo nítido al frente, los demás atrás y desenfocados
- pines numerados, vista de look y cámara que se acerca a la prenda
- panel «En este look» con miniatura, color, precio, talla y añadir
- navegación por flechas, índices numerados y reproducción automática (se respeta `prefers-reduced-motion`)

No se tomó su nombre, eslóganes, modelos, ni el descuento del 10 % «Complete the look».

## Desarrollo

Next.js (export estático) + React + TypeScript + Tailwind, con GSAP, Motion y Lenis. `basePath` `/capsula` para GitHub Pages.

```bash
pnpm install
pnpm dev     # http://localhost:3000/capsula/
pnpm build   # sale en out/
```

El despliegue corre en GitHub Actions y publica la rama `gh-pages`.
