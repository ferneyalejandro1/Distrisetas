# AGENTS.md

Landing page for **Distribuidora Setas** (local edible-mushroom distributor). Spanish-only content. Stack: Vite 6 + vanilla TypeScript (no framework, no tests, no linter). UI follows the `ui-ux-pro-max` skill (Organic Biophilic, Lora/Raleway, semantic color tokens).

## Commands
- `npm run dev` — dev server (access via `http://localhost:5173/`; vite binds IPv6, `127.0.0.1` may refuse).
- `npm run build` — `tsc --noEmit && vite build` (typecheck + build; this is the verification step).
- `npm run preview` — serve `dist`.
- `npm run deploy` — runs `predeploy` (build) then `gh-pages -d dist`; publishes to the `gh-pages` branch for GitHub Pages. Site lives at `https://ferneyalejandro1.github.io/Distrisetas/`.
- `push.bat` (Windows) — `git push -u origin main` helper.
- No `lint`/`test`/`format` scripts exist.

## Architecture
- `index.html` — static shell, SVG `<symbol>` icon sprite, and the inline theme script (sets `data-theme` on `<html>` before first paint to avoid flash).
- `src/data.ts` — **single source of content**: WhatsApp number, product copy/presentations, how-to steps, benefits, audience, testimonials, wa.me message templates.
- `src/main.ts` — injects products/beneficios/pasos/audiencia/testimonios into blank containers in the HTML, wires WhatsApp hrefs, theme toggle, mobile menu + focus trap, scroll reveal.
- `src/style.css` — all design tokens and styles.
- `vite.config.ts` — sets `base: "/Distrisetas/"` (the repo is served from the `/Distrisetas/` sub-path on GitHub Pages). Keep this base when touching vite config; asset references in `index.html` are relative (`./favicon.svg`) for the same reason.

## Conventions
- Content edits go in `src/data.ts`, not the HTML. CTA messages are built via `waLink()` with `encodeURIComponent`; anything mentionable in a WhatsApp message is edited in `MESSAGES`.
- WhatsApp is the **only** contact channel (number `573016419429`). Prices are intentionally NOT shown — catalog is quote-based.
- **Do not publish fake testimonials**: `TESTIMONIOS` in `data.ts` are editable placeholders; replace with real reviews and remove `NOTE_TESTIMONIOS`.
- Theme: toggled via `localStorage["setas-theme"]` + `data-theme` attr; when no stored pref, follows system `prefers-color-scheme`. Keep this behavior when touching theme code.
- Icons: no emojis. Add SVG icons as `<symbol>` entries in the `index.html` sprite and reference via `<use href="#icon-name">`.
- Use `--color-*` tokens from `style.css` (`:root` light / `html[data-theme="dark"]` dark); no raw hex in components.
- Accessibility is non-negotiable: `:focus-visible` rings, touch targets ≥44px, `aria-pressed` on chips/toggles, `prefers-reduced-motion` respected (reveal + float animations gated).

## Environment quirks
- This repo lives on a Windows drive mounted in WSL; node/npm run from Windows shims, so child processes can be odd. Don't background a dev server with `&` in a shell tool call without `setsid` + full fd redirect (`> log 2>&1 </dev/null`) — otherwise the shell tool call hangs on an open pipe.
- Build output goes to `dist/`; `gh-pages -d dist` ships that folder to the `gh-pages` branch. `dist/` and `node_modules/` are committed to `main`; don't edit them by hand, just rebuild via `npm run build`. The only ignored path is `node_modules/.cache/` (gh-pages writes an embedded git clone there — never commit it).