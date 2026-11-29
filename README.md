# ICONIC CLUB

Lookbook independiente de prendas auténticas **Alo Yoga** y **lululemon**.  
No es la tienda oficial de ninguna de las dos marcas, ni está afiliado, autorizado o respaldado por ellas. Las fotografías y los nombres de estilo son oficiales de cada marca, usados para identificar mercancía auténtica de reventa. Los precios son de esta casa, no de las marcas.

**Sitio:** https://dylanfernandezduran-cmyk.github.io/iconic-club/

El checkout es una prueba: no cobra y no pide datos de tarjeta. Envío y devoluciones: por confirmar.

La versión estática anterior quedó en la rama `backup/static-v1` y en el tag `v1-static`. El lookbook Next.js anterior al rediseño editorial quedó en el tag `v3-tenis` y en la rama `backup/v3-tenis`.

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
- **La edición** agrupa estilos añadidos después de la cápsula inicial. No es un listado de novedades: no tenemos fechas de lanzamiento.
- **Por actividad** asigna una sola etiqueta curatorial por prenda (prioridad tennis > pilates > gym > everyday). No es una clasificación oficial de las marcas. Las reglas están en `src/lib/activities.ts`.
- **Lookbook / Shop the look** (ruta `/pasarela`) usa solo fotografías oficiales del inventario. Los puntos interactivos apuntan únicamente a prendas identificables que existen en el catálogo. No hay descuentos inventados: “Añadir el look” suma los precios listados.

## Video de portada

«Two Female Tennis Player Standing at Court», cottonbro studio, [Pexels nº 5741120](https://www.pexels.com/video/two-female-tennis-player-standing-at-court-5741120/), licencia Pexels (uso libre, crédito en el pie).

## Dirección de diseño

Rediseño editorial (marfil, chocolate, rosa empolvado y vino; tipografía Cormorant Garamond y Outfit). El wordmark vive en `src/lib/site.ts` (`SITE_NAME`) y se puede sustituir cuando haya un nombre comercial. El video de portada de tennis se conserva. Se respeta `prefers-reduced-motion`.

## Desarrollo

Next.js (export estático) + React + TypeScript + Tailwind, con GSAP, Motion y Lenis. `basePath` `/iconic-club` para GitHub Pages.

```bash
pnpm install
pnpm dev     # http://localhost:3000/iconic-club/
pnpm build   # sale en out/
```

El despliegue corre en GitHub Actions y publica la rama `gh-pages`.
