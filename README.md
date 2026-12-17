# Ferretería Vimat

Landing estática basada en la propuesta **C · Arquitectura & Lifestyle** de `design/ferreteria-vimat-ui.free`.

## Desarrollo

```sh
npm ci
npm run dev
npm run check
npm run build
```

La compilación genera `dist/`. Al compilar para producción, configurá `SITE_URL` con el dominio HTTPS definitivo: el valor se usa para el canonical, la imagen de redes y el sitemap. Sin dominio no se generan URLs públicas de prueba.

## Contenido y publicación

- `src/data/business.ts`: teléfono, dirección, categorías, marcas y servicios. El enlace de Google Maps usa una búsqueda por texto hasta que se confirme el pin exacto.
- `src/content/products/`: una ficha JSON por producto. Agregá la marca cuando esté confirmada y señalá las fotos provisionales con `illustrative: true`.
- Las imágenes de esta versión son de referencia de Unsplash: [planos](https://images.unsplash.com/photo-1503387762-592deb58ef4e), [herramientas](https://images.unsplash.com/photo-1530124566582-a618bc2615dc) y [taladro](https://images.unsplash.com/photo-1504148455328-c376907d081c). Reemplazalas por fotografías propias cuando estén disponibles. Confirmá el número internacional, el pin y el horario con el negocio antes de publicar.
- La cotización se arma en el navegador y abre WhatsApp. Solo se guardan localmente los productos y sus cantidades.

Los logotipos se sirven desde `public/brands/`. Fuentes: [DeWalt](https://www.dewalt.com/), [Truper clásico](https://cdn.worldvectorlogo.com/logos/truper-1.svg), [bticino](https://www.bticino.com/), [Stanley](https://www.stanleytools.com/), [Pretul](https://www.truper.com/), [Eagle](https://eagle.cr/), [Sylvania](https://sylvania-latam.com/) y [ComfortStar](https://commons.wikimedia.org/wiki/File:Logo_ComfortStar.png).

La guía de interfaz está en [ferreteria-vimat-guidance](.opencode/skills/ferreteria-vimat-guidance/SKILL.md).
