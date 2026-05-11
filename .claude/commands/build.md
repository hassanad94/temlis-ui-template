---
description: Run the full design-to-code build pipeline from a .pen file
argument-hint: [path-to-.pen-file]
---

Run the complete orchestration pipeline for: $ARGUMENTS

## Pre-flight checks
1. Verify Pencil MCP is connected (try `get_editor_state(include_schema: true)`)
2. Verify the .pen file path is valid and exists

## Execute phases in order

0. **Setup — Framework detection & scaffold.** Follow `.claude/rules/phase-init-framework-setup.md`. Detect the user's framework from `package.json`. If none, ask the user which framework to use (Astro recommended for marketing sites, Next.js for web apps), scaffold it into the current directory, and move `global.css` into the framework's expected location. Skip this step only if a framework is already detected.

1. **Phase 0** — Parse the first page of the .pen file to auto-generate `PROJECT_BRIEF.md`, set `--size-container-ideal` from frame width, and update design tokens. All token values in em. Set `--size-container-max: 1440px` on desktop. Add responsive `--container-padding` overrides (tablet: 1.5em, mobile: 1em). Skip if brief already exists.
2. **Phase 1** — Analyze all pages: extract structure, export all images via `export_nodes` to your framework's static asset folder (`public/assets/images/` for Next.js/Astro/Vite, `static/assets/images/` for SvelteKit), map components. Report any failed image exports to the user immediately. **SITE_MAP.md must include `filePath` at the top and `nodeId` for every section.**
3. **Pre-Phase-2 validation** — Before starting Phase 2, verify that SITE_MAP.md contains:
   - A `filePath` value at the top (absolute path to the .pen file)
   - A `nodeId` for every section entry
   - If either is missing, go back and fix SITE_MAP.md before proceeding. Phase 2 agents CANNOT build accurately without these references.
4. **Phase 2** — Build all components. For EACH section:
   a. Read SITE_MAP.md to get the `filePath` and `nodeId`
   b. Call `batch_get` with the filePath and nodeId (readDepth: 3) to get exact text, colors, spacing, layout
   c. Call `get_screenshot` with the filePath and nodeId for visual reference
   d. Build the component from the Pencil MCP data — not from text descriptions or summaries
   e. Use em for sizing, px for letter-spacing, unitless for line-height
   f. Every section uses full-width bg + max-width centered content
   g. Include responsive styles from the start
   h. Wire up downloaded images from your static asset folder
   - **Do NOT add animations, scroll effects, parallax, or hover transitions unless they are in the Figma design or explicitly requested by the user**
5. **Phase 3** — QA: Figma source-of-truth check (text accuracy, layout verification against screenshot, no invented features), visual fidelity check, code quality check (em usage, letter-spacing in px, line-height unitless, container-max ≤1440px, responsive padding overrides, responsive media queries present), auto-correction loop
6. **Phase 5** — SEO & accessibility pass
7. **Phase 6** — Final review: production build must pass (e.g., `npm run build`, `pnpm build`), verify all breakpoints
8. **Phase 7** — Launch: Start the dev server (e.g., `npm run dev`) so the user can preview the site immediately

Between each phase, confirm the build still compiles with your framework's build command.

Report progress at each phase transition.
