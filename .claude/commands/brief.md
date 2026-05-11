---
description: Parse the first page of a .pen file to auto-generate the project brief
argument-hint: [path-to-.pen-file]
---

Run Phase 0: Auto-generate project brief from a Pencil design file.

.pen file path: $ARGUMENTS

**Pre-flight**: Before doing anything else, follow `.claude/rules/phase-init-framework-setup.md` — detect the user's framework, ask them to pick one if none exists (Astro recommended for marketing sites, Next.js for web apps), and scaffold it. The brief writes design tokens to `global.css` in the framework's expected location, so this must be settled first.

Then:

1. Use `open_document` with the provided path to open the .pen file
2. Use `get_editor_state(include_schema: true)` to understand the file structure and identify pages/frames
3. Use `get_variables` to extract design tokens (colors, typography, spacing, etc.)
4. Use `batch_get` on the first page's top-level nodes to extract design details
5. Use `get_screenshot` on the first page's root frame for visual reference

From the first page, extract:
- Project name (from file name or heading text)
- Brand colors (all unique hex values, categorized: primary, secondary, accent, neutrals)
- Typography (font families, weights, sizes, line heights, source)
- Spacing system (recurring gap/margin/padding values)
- Border radius values
- Shadow values
- **Content max-width** (top-level frame width → becomes `--container-max`)
- Decorative patterns (grid lines, dividers) and their width constraints
- Special interactions implied by the design (sliders, modals, hover states)
- Reusable component patterns (buttons, cards, inputs, etc.)

Save everything to `PROJECT_BRIEF.md` and update your global stylesheet (`global.css` from this starter — relocate to your framework's standard location: `app/globals.css` for Next.js, `src/app.css` for SvelteKit, `src/styles/global.css` for Astro/Vite) so the design tokens match.

If `PROJECT_BRIEF.md` already exists, show its contents and ask if the user wants to regenerate it from the design file.
