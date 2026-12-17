---
name: ferreteria-vimat-guidance
description: Guía de marca y UI/UX para crear o modificar secciones, componentes, catálogo, cotización, movimiento y SEO en Ferretería Vimat. Aplicar antes de cambiar cualquier interfaz del proyecto.
---

# Ferretería Vimat · Guía de interfaz

La referencia visual es **C · Arquitectura & Lifestyle**, en `design/ferreteria-vimat-ui.free`. Consultá sus vistas de 1440 y 390 px si cambiás una composición. `src/styles/global.css` contiene los tokens y la implementación responsive; `src/components/` contiene los patrones reutilizables. Si necesitás un patrón nuevo, mantené la jerarquía y el ritmo de C.

## Identidad y composición

- Naranja Vimat `#F08243`: acción principal, llamados a cotizar y marcadores. Arena `#F1E9DB`, papel `#F9F4EA`, carbón `#26241C`, marrón `#645749` y óxido `#8C4822` completan la paleta. Usá texto carbón sobre naranja, y papel claro sobre carbón. Comprobá el contraste de cualquier combinación nueva.
- Georgia para encabezados editoriales; Arial para texto, controles y datos. Los antetítulos cortos van en mayúsculas con espaciado. Una idea por título; un solo `h1` por página.
- Retícula fluida, contenido de hasta `80rem`, esquinas rectas, separadores finos y secciones amplias. La jerarquía editorial nace de tipografía, fotografía y espaciado: evitá introducir gradientes, sombras pesadas o radios grandes.
- En móvil, apilá las composiciones dobles y conservá el orden del contenido. Usá tarjetas que se adapten a textos largos y controles de al menos `3rem` de alto. Revisá al menos 390 px y 1440 px, además de un ancho pequeño de 320 px.
- Fotografías propias cuando estén disponibles. Registrá las fuentes de imágenes provisionales en el README y los datos del catálogo, sin añadir rótulos de producción a la interfaz. Productos y servicios pendientes de confirmar nunca se presentan como inventario disponible ni trabajos realizados.
- Mostrá las marcas del negocio con sus logos originales, en color y sin deformaciones. Usá el nombre de cada marca como texto alternativo.
- La «V» tipográfica es un monograma provisional. Si llega un logotipo oficial, adaptá su espacio y contraste sin reconstruir la navegación.

## Componentes y contenido

- Reutilizá `.shell`, `.section`, `.split`, `.button`, `.text-link` y `SectionHeading.astro`. Cargá los estilos globales desde el layout y evitá duplicar tokens.
- Localizá para `es-NI` y usá voseo coherente: «encontrá», «consultá», «prepará». Las llamadas a la acción nombran lo que pasa después.
- Las tarjetas del catálogo muestran categoría, nombre y «Consultar precio». Los productos se mantienen en `src/content/products/`; la información comercial verificada vive en `src/data/business.ts`.
- Las cotizaciones permiten elegir cantidades y hacer consultas libres. Abrí WhatsApp con el mensaje preparado y dejá que el cliente lo revise y envíe. Guardá únicamente identificadores de productos y cantidades, no el nombre ni el mensaje.
- Usá controles nativos con etiquetas visibles, foco visible, enlaces con nombres claros y avisos de estado accesibles. El contenido y el acceso a WhatsApp deben permanecer disponibles si JavaScript falla.

## Movimiento, 3D y SEO

- Transiciones breves de botones y enlaces; los revelados de sección marcan la lectura con desplazamientos cortos. No hagás que un texto o botón espere a que termine una animación para poder verse o usarse.
- Conservá `prefers-reduced-motion`; Three.js es un adorno arquitectónico, con carga diferida, escena sin bucle permanente y fondo estático equivalente. No pongás 3D en el elemento principal de carga ni como condición para acceder a contenido.
- Escribí títulos, metadescripciones y textos alternativos específicos. No agregués URLs canónicas de prueba, horarios, precios, reseñas, coordenadas o stock sin confirmación. Usá el dominio de producción con `SITE_URL` para canonical, Open Graph y sitemap.
- Antes de entregar: ejecutá `npm run check` y `npm run build`; probá navegación con teclado, móvil, filtro vacío, consulta libre, cantidades, persistencia y movimiento reducido según lo que cambiaste.
