---
name: Web personal
status: active
priority: medium
summary: "Web personal de Marco en https://marcobm1.github.io (Astro + GitHub Pages): bio, Projects, Writing, Thinking y CV."
next: Escribir la carta abierta a los eurodiputados (GN-01) y los informes de los sprints de Apart al terminar cada uno
updated: 2026-12-30
updated_by: claude-code
open_source: true
tags: [web, astro, writing]
links:
  Web: https://marcobm1.github.io
---

## Hecho recientemente
- 2026-12-30: sección Projects con Town Hall; quitados dos enlaces de Work que daban 404.
- 2026-12-08: comprobaciones previas al push para Baton (`.baton/preflight.json`).
- 2026-12-04: dada de alta en Huo (este STATUS.md, AGENTS.md y copia local en el PC).
- 2026-12-01: publicada con Astro + GitHub Pages; bio, Work, Education, Writing, Thinking y CV Europass.

## Siguiente
- [ ] [GN-01] (Marco) Escribir la carta abierta a los eurodiputados españoles
  Sustituir las plantillas en borrador `src/content/thoughts/open-letter-meps.md` y `.es.md`
  y quitar `draft: true` cuando esté lista.
- [ ] [GN-02] (Marco) Escribir el informe del sprint de Apart Threat Intelligence & Threat Modelling (4–6 dic)
  Nuevo post en `src/content/articles/`, con la misma estructura que la plantilla de GN-03.
- [ ] [GN-03] (Marco) Escribir el informe del sprint de Apart Agent Attribution (11–13 dic)
  Rellenar la plantilla en borrador `src/content/articles/apart-agent-attribution.md`.
- [ ] [GN-04] (Marco) Avisar cuando Apart termine la revisión de los dos sprints, para volver a ponerlos en Work
  Apart pide no publicar los proyectos hasta entonces. Al volver, cada entrada debe enlazar a su PDF (`href` en `src/site.ts`), no al repo.

## Bloqueos
- Ninguno

## Decisiones
- 2026-12-30 (Marco): los dos sprints de Apart no salen en la web hasta que termine su revisión.
- 2026-12-30 (Marco): de momento, en Projects solo sale Town Hall, con la captura a la derecha.
- 2026-12-30: Projects enseña solo proyectos públicos que se puedan abrir o ejecutar; los datos están en `src/site.ts`.
- 2026-12-01: web estática con Astro en GitHub Pages; se despliega sola con GitHub Actions en cada push a `main`.
- 2026-12-01: sin nombres de empresas ni del TFM en la web (sí en el CV).
- 2026-12-01: estilo propio (Source Serif 4 + IBM Plex, acento verde azulado), inspirado en manonkempermann.eu sin copiarla.
- 2026-12-01: CV Europass en inglés (`public/cv.pdf`), sin foto ni teléfono.

## Registro
- 2026-12-30 (claude-code): quitados de Work los dos sprints de Apart hasta que termine su revisión.
- 2026-12-30 (claude-code): la captura de Town Hall enseña las respuestas de Gemini, Codex y Claude y la conclusión.
- 2026-12-30 (claude-code): Projects pasa a enseñar solo Town Hall, con texto a la izquierda y captura a la derecha.
- 2026-12-30 (claude-code): sección Projects en la portada y en el menú. Build, 4 anchos (320 a 1280 px) y cero peticiones externas comprobados.
- 2026-12-08 (claude-code): GN-187: añadido `.baton/preflight.json` (npm run build + baton check STATUS.md).
- 2026-12-04 (claude-code): STATUS.md y AGENTS.md creados para darla de alta en Huo.
