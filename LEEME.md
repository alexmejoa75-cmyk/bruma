# BRUMA Bakery Gluten Free · landing page

Landing estática (React + Vite, GSAP, Lenis, React Bits). No usa base de datos ni servicios externos.

## Comandos
- `npm install`
- `npm run dev` para trabajar en local
- `npm run build` genera `dist/` con el HTML pre-renderizado (Google ve todo el menú sin JavaScript). Se sube a cualquier hosting estático.
- `VITE_PREVIEW=true npm run build` genera la versión de vista previa (rutas relativas y mapa estático).

## Dónde se edita el contenido
- `src/data/contenido.json`: menú real de Fudo (7 categorías, 94 productos, precios y links), textos, horarios, contacto, WhatsApp (`business.whatsapp_e164`, hoy vacío) y lista de fotos.
- `src/data/static.js`: datos de Google (4,8 ★, 114 opiniones, verificado el 08/12/2026), reseñas copiadas de Google Maps, posts de Instagram.
- Fotos: en `public/fotos/` (.webp de 800 px más una `-sm.webp` de 480 px), listadas en `gallery` del JSON. Hoy hay 6, tomadas del Instagram de Bruma con su permiso (cheesecake, key lime, cookie NY, budín, Brumanola, alfajor). Las capturas son de ~800 px: para la versión final conviene pedir los originales en alta. Los espacios sin foto (proceso, local, equipo, medialunas) dicen "Foto pendiente".

## Cómo funciona "Calificanos"
Estrellas de 0,5 a 5. Con 3,5 o menos se abre el formulario de mejora; con más, queda disponible. El comentario se arma listo para enviar por email (holu.bruma@gmail.com) o por WhatsApp cuando se cargue el número. El botón de reseña en Google está siempre visible.

## Antes de publicar en el dominio final
1. `VITE_SITE_URL=https://dominio` y `VITE_INDEXABLE=true` para activar indexación, canonical y sitemap.
2. `VITE_GOOGLE_PLACE_ID` para el enlace directo a "Escribir reseña".
3. Revisar los precios contra Fudo: se copiaron el 08/12/2026 y no se actualizan solos.

## Falta de parte de Bruma
- Fotos originales en alta y fotos del local, del proceso, del equipo y de medialunas.
- Número de WhatsApp, si quieren recibir pedidos por ahí (hoy los botones van a Instagram).
- Confirmar horario: Google e Instagram dicen lun a sáb 10 a 19:30; Fudo dice 10 a 14 y 16 a 19:30.
- Historia y nombres de quienes fundaron Bruma (no se publicó nada sin confirmar).
- Archivo del logo y nombre de la tipografía original (se usa Fraunces Soft como alternativa gratuita).
- Información sobre contaminación cruzada o certificación sin TACC.
- Place ID de Google.

Ver también `investigacion.md` con todas las fuentes verificadas.
