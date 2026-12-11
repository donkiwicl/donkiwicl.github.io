# DonKiwi · Hub de Cursos, Proyectos y Material ([donkiwi.cl](https://donkiwi.cl))

Portal docente para los cursos de Ingeniería en Informática (DUOC UC): reúne por asignatura los
repositorios de [github.com/donkiwicl](https://github.com/donkiwicl), presentaciones interactivas,
guías paso a paso legibles en la web, clases grabadas en
[YouTube (@DonKiwiKawaii)](https://www.youtube.com/@DonKiwiKawaii) y novedades en
[Instagram (@donkiwikawaii)](https://instagram.com/donkiwikawaii).

**Stack:** Vite · React 19 · React Compiler · React Router · React Markdown · Vitest + Testing Library · Playwright · GitHub Pages (`donkiwi.cl`)

- 👉 Guía paso a paso (Vitest + Playwright): [GUIA_INSTALACION.md](./GUIA_INSTALACION.md) (también legible en `/#/material/guia-react-vitest-playwright`)
- 🔁 Guía espejo (Jasmine + Karma): [GUIA_INSTALACION_JASMINE_KARMA.md](./GUIA_INSTALACION_JASMINE_KARMA.md) (también legible en `/#/material/guia-jasmine-karma`)

## Uso rápido

```bash
npm install                        # instala dependencias
npm run sync                       # actualiza repos de GitHub, videos de YouTube y avisos
npx playwright install chromium    # descarga el navegador de pruebas (una vez)
npm run dev                        # servidor de desarrollo → http://localhost:5173
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run sync` | Sincroniza repositorios (`donkiwicl`), RSS de YouTube (`@DonKiwiKawaii`) e Issues `aviso` en `src/data/generated/` |
| `npm run build` | Genera el sitio optimizado en `dist/` (incluye `public/CNAME` → `donkiwi.cl`) |
| `npm run preview` | Sirve `dist/` localmente para revisarlo |
| `npm run lint` | Revisa el código con ESLint |
| `npm test` | Vitest en modo *watch* |
| `npm run test:run` | Vitest una sola vez |
| `npm run test:coverage` | Vitest + informe de cobertura en `coverage/` (umbral 80%) |
| `npm run test:e2e` | Pruebas end-to-end con Playwright |
| `npm run test:e2e:ui` | Playwright con interfaz visual |
| `npm run deploy` | Publica `dist/` en la rama `gh-pages` (alternativa manual) |

## Rutas de `donkiwi.cl`

| URL | Página |
| --- | --- |
| `/#/` | Hub principal: buscador rápido, avisos, asignaturas, últimos videos y material destacado |
| `/#/cursos/:courseId` | Vista por curso (`dsy1102`, `dsy1103`, `dsy1104`, `rqy1101`) con proyectos, material y videos |
| `/#/proyectos` (y alias `/#/portafolio`) | Buscador global de repositorios por texto, asignatura, lenguaje y presentaciones |
| `/#/material` | Catálogo de guías, presentaciones web y talleres por asignatura |
| `/#/material/:slug` | Visor integrado de las guías Markdown del repositorio |
| `/#/videos` | Clases y talleres sincronizados desde `@DonKiwiKawaii` con enlace al repo asociado |
| `/#/pokedex` y `/#/pokedex/:name` | Proyecto anexo: demo viva de DSY1104 consumiendo PokeAPI |
| cualquier otra | 404 |

## Sincronización sin límites de API

En lugar de consultar `api.github.com` desde el navegador del estudiante (donde se alcanza rápido el límite de **60 req/hora por IP** en laboratorios), el script [`scripts/sync-data.mjs`](./scripts/sync-data.mjs):

1. Consulta los repositorios públicos de `donkiwicl` con `GITHUB_TOKEN` en GitHub Actions (1.000 req/hora, sin exponer secretos).
2. Consulta el feed RSS público de YouTube (`channel_id=UCKFiRHNEGYdAjbc5hAiOUBg`, sin API key) y extrae automáticamente enlaces a repositorios desde la descripción de cada video.
3. Consulta Issues abiertas con la etiqueta `aviso` en este repositorio.
4. Genera archivos JSON estáticos en `src/data/generated/` que el sitio sirve al instante.

El workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) ejecuta `npm run sync` en cada `push` a `main`, manualmente (`workflow_dispatch`) y de forma diaria (`schedule`).

## Cómo publicar nuevos avisos o material

- **Avisos rápidos (sin tocar código):** abre un Issue en este repositorio con la etiqueta `aviso` (y opcionalmente `dsy1102` / `dsy1103` / `dsy1104` / `rqy1101` y `taller` / `evaluacion`). Al cerrar el Issue o en la próxima sincronización diaria, se actualiza automáticamente.
- **Avisos editables en código:** edita [`src/data/announcements.js`](./src/data/announcements.js) (soporta `expiresAt: 'YYYY-MM-DD'`).
- **Material de apoyo:** agrega entradas en [`src/data/materials.js`](./src/data/materials.js).
- **Proyecto anexo Pokédex:** hoy convive en `/#/pokedex` como demo viva de DSY1104; cuando quieras independizarlo, basta con copiar `src/pages/Pokedex.jsx`, `src/pages/PokemonDetail.jsx`, `src/components/PokemonCard.jsx`, `src/hooks/useFetch.js` y `src/services/pokeapi.js` a un repositorio dedicado (p. ej. `dsy1104-pokedex-demo`) y actualizar el enlace en `src/data/materials.js`.
