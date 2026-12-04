# AGENTS.md — Web personal (marcobm1.github.io)

Marco's personal website: Astro, published on GitHub Pages. Read `README.md` first:
it explains how the site is built and how to publish a post.

- Talk to the owner (Marco) in Spanish. `STATUS.md` and `README.md` are in Spanish;
  posts can be in English, Spanish or both (`name.md` + `name.es.md`).
- **Every push to `main` publishes the site.** Check `npm run build` passes before
  finishing; a broken build means a broken site.
- **Never write posts, letters or opinions in Marco's name.** Writing and Thinking are
  his own words: you can fix format, front matter or build errors, but the content is his.
  Don't publish a draft (`draft: false`) unless he asks.
- No company names or the TFM on the site (they go only in the CV). No phone number,
  address or other personal data. No secrets in the repo.
- Keep the site's own style (`src/styles/global.css`): no new frameworks, trackers,
  analytics or third-party requests (fonts are self-hosted on purpose).

## Aprender construyendo (muy importante)

Marco usa sus proyectos para **aprender**. Además de hacer el trabajo: explica
en español el **porqué** de cada paso (alternativas, por qué esta y qué se
pierde), define cada concepto nuevo la primera vez con un ejemplo y, cuando algo
falle, explica la causa y no solo el arreglo. Regla completa:
`Marcobm1/proyectos/AGENTS.md`.

## Project status (Baton)

`STATUS.md` is the single source of truth for where the project stands.

- **Before you start:** read `STATUS.md`. Its `next` field and its "Siguiente"
  list say what comes next. If Marco asked for something else, do that.
- **When you finish a work session that changed anything**, update `STATUS.md`
  in the same commit or pull request:
  - front matter: `updated` = today (YYYY-MM-DD), `updated_by` = your tool
    (`claude-code`, `codex`, `human`, ...), `next` = the next concrete step.
    Change `status` or `priority` only when Marco decides it;
  - tick finished tasks (`- [x]`) and add new ones (`- [ ]`) under "Siguiente";
  - then compare the other unchecked tasks with what you just did: tick any
    your work finished, made obsolete or duplicated, with the date and a short
    reason (`- [x] [GN-03] YYYY-MM-DD Obsolete: covered by GN-02`) instead of
    deleting it. Leave Marco's tasks and unrelated tasks alone, and list these
    changes in your report;
  - keep task IDs (`[GN-01]`) and dependencies (`(after: GN-01)`); when ticking a
    task with an ID, place the date after the ID;
  - update "Bloqueos" and "Decisiones" if they changed;
  - add one line at the top of "Registro": `- YYYY-MM-DD (tool): what changed`.
- Keep it short: `STATUS.md` is a dashboard, not a diary.
- Never put secrets, tokens, passwords or personal data in `STATUS.md`.
