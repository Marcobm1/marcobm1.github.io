# marcobm1.github.io

Mi web personal: quién soy, mis proyectos, artículos (Writing) y notas (Thinking).
Hecha con [Astro](https://astro.build) y publicada gratis en GitHub Pages.

## Uso diario

```bash
npm install        # solo la primera vez
npm run dev        # http://localhost:4321, se recarga al guardar (los borradores se ven)
npm run build      # genera la web final en dist/ (sin borradores)
```

### Publicar un post

1. Crea un `.md` en `src/content/articles/` (Writing) o `src/content/thoughts/` (Thinking).
2. Pon la cabecera:

   ```md
   ---
   title: "Título"
   description: "Una frase que resuma el post"
   date: 2026-12-20
   tags: [ai-safety]
   draft: false
   ---
   ```

3. Escribe en Markdown, `git commit` y `git push`. En 1-2 minutos está en la web.

El nombre del archivo es la URL: `src/content/thoughts/mi-idea.md` se publica en `/thinking/mi-idea/`.

### Publicar en dos idiomas

Crea dos archivos con el mismo nombre base:

```
src/content/thoughts/carta-eurodiputados.md      -> /thinking/carta-eurodiputados/     (inglés)
src/content/thoughts/carta-eurodiputados.es.md   -> /thinking/carta-eurodiputados/es/  (español)
```

La web los enlaza solos ("Also in Español" / "También en English"), muestra una sola entrada
en los listados y pone fechas y textos de la página en el idioma de cada versión.

### Cambiar bio, enlaces o proyectos

Todo está en **`src/site.ts`**. No hace falta tocar las plantillas.

- **Foto:** guárdala como `public/photo.jpg` y pon `photo: '/photo.jpg'` en `site.ts`.
- **CV:** guárdalo como `public/cv.pdf`. Lo que haya en `public/` se publica tal cual.

## Añadir un proyecto

Añade un bloque a `PROJECTS` en `src/site.ts` con título, tipo, fecha, resumen y
enlaces. Si tiene `image`, la captura sale a la derecha del texto. Guarda la captura en
`public/projects/` como `.webp` de unos 1120 px de ancho: pesa mucho menos que un
PNG y se ve nítida en pantallas de alta densidad. Pon solo proyectos públicos,
porque un enlace a un repo privado da un 404 a quien te visita.

## Cómo está construida (y por qué)

```
src/
  site.ts              ← tus datos (bio, enlaces, proyectos)
  content.config.ts    ← define las dos colecciones y valida la cabecera de cada post
  content/articles/    ← posts de Writing (.md)
  content/thoughts/    ← posts de Thinking (.md)
  lib/posts.ts         ← lógica: idiomas, URLs, ordenar, borradores
  layouts/Base.astro   ← <head>, cabecera y pie comunes a todas las páginas
  components/          ← piezas reutilizables (lista de posts, página de post)
  pages/               ← cada archivo aquí es una URL
  styles/global.css    ← todo el diseño; colores y fuentes arriba del todo
public/                ← se copia tal cual (favicon, foto, cv.pdf)
.github/workflows/     ← despliegue automático
```

**¿Por qué una web estática?** Astro convierte el Markdown en HTML *una vez*, al hacer
el build. Lo que se sube son archivos ya hechos: no hay servidor ejecutando código ni base
de datos. Por eso es rapidísima, gratis de alojar y casi no tiene superficie de ataque.

**¿Por qué Astro y no HTML a mano?** Con HTML a mano, cada post nuevo implica copiar una
página entera, y cambiar el menú implica editar todas. Astro separa *contenido* (Markdown)
de *diseño* (plantillas): escribes solo el texto y el resto se genera.

**¿Por qué "colecciones" con esquema?** `content.config.ts` usa Zod para comprobar cada
cabecera. Si te falta la fecha o escribes `drafft`, el build falla con un error claro en vez
de publicar una página rota.

**¿Por qué el idioma va en el nombre del archivo?** Porque así es imposible equivocarse:
el nombre base une las traducciones y el sufijo dice el idioma. No hay que mantener una
lista de traducciones a mano.

**¿Por qué fuentes de Fontsource y no Google Fonts?** Las fuentes se sirven desde tu propia
web. Así el navegador del visitante no tiene que pedir nada a Google (privacidad) y se ahorra
una conexión extra (velocidad).

**¿Cómo se publica?** `.github/workflows/deploy.yml` es un workflow de GitHub Actions.
En cada `push` a `main`, una máquina de GitHub instala dependencias, ejecuta `npm run build`
y publica la carpeta `dist/` en GitHub Pages.

**Extras incluidos:** feed RSS (`/rss.xml`) para quien quiera seguirte, `sitemap` para
buscadores, etiquetas Open Graph para que el enlace se vea bien en LinkedIn/X/WhatsApp,
página 404 y diseño adaptado a móvil.

## Puesta en marcha (una sola vez)

1. Crea en GitHub un repo **público** llamado exactamente `marcobm1.github.io`
   (con ese nombre GitHub lo sirve en la raíz `https://marcobm1.github.io`).
2. Sube este proyecto a la rama `main`.
3. En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Mira la pestaña **Actions**: cuando el workflow salga en verde, la web está en línea.

### Si algún día compras un dominio

Cambia `site` en `astro.config.mjs`, crea `public/CNAME` con el dominio dentro y
configúralo en Settings → Pages → Custom domain.
