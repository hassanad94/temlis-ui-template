---
description: Rules for Phase 1 — analyzing Pencil (.pen) designs, mapping site structure, and exporting images
---

# Phase 1: Pencil Design Analysis

## 1.1 — Extract the Design

Use Pencil MCP tools in this order:

1. `open_document` — open the .pen file by absolute path
2. `get_editor_state(include_schema: true)` — file structure, page names, top-level frames (MUST include schema before any other operation)
3. `get_variables` — extract all design tokens (colors, typography, spacing, shadows, border-radius)
4. `batch_get` — for each page/section, read nodes with `readDepth: 3` to extract design details
5. `get_screenshot` — capture visual references for QA comparison

## 1.2 — Map the Site Structure

Produce `SITE_MAP.md` documenting:

- **Pencil file path** (`filePath`, absolute path to the .pen file) at the top of the document — Phase 2 agents need this to call Pencil MCP tools
- Pages identified (Home, About, Contact, etc.)
- Sections per page (Hero, Features, Testimonials, Footer, etc.) — **each section MUST include its `nodeId`** so Phase 2 agents can call `batch_get` and `get_screenshot` directly
- Shared components (Navbar, Footer, Buttons, Cards, etc.)
- Design tokens observed (colors, spacing, typography, border radius, shadows)
- **Content max-width** from the top-level frame (used for `--container-max`)

## 1.3 — Export and Store Images

Use `export_nodes` to export image nodes directly to disk. No URLs or download scripts needed.

The static asset folder depends on your framework:
- Next.js / Astro / Vite: `public/assets/images/`
- SvelteKit: `static/assets/images/`

**For every image in the design:**

1. **Identify image nodes** using `batch_get` — look for nodes with `type: "image"` or image fills
2. **Export using `export_nodes`** — pass the filePath, the nodeIds array, outputDir (your static asset folder), and format (`png` or `webp`). The tool writes files and returns their absolute paths.
3. **Rename exported files** from their node-ID-based names to descriptive kebab-case names using `Bash mv` (e.g., `hero-background.png`, `team-james-vile.png`, `icon-chair.svg`)
4. **Verify the actual file type** after exporting — run `file <path>` to check. If a file is actually SVG but saved as `.png`, rename to `.svg`.
5. **Verify file size is reasonable** — raster images (PNG/WEBP) for content areas should generally be >5KB. Files under 1KB may be empty or failed exports — flag in IMAGE_MANIFEST.md and notify the user.
6. Record in `IMAGE_MANIFEST.md` with: filename, dimensions, actual file type, file size, description, export status

**If an export fails:**

- Log the failure in `IMAGE_MANIFEST.md` with status `FAILED` and the reason
- Use a placeholder (`/assets/images/placeholder.svg`) as a temporary fallback in the component
- **Immediately notify the user** which image failed, what component it belongs to, and why it failed
- Do NOT silently skip failed exports — the user must always know

**Filename conventions:**
- Use kebab-case: `hero-background.jpg`, `logo-partner-vision.svg`
- Prefix with section name: `hero-`, `about-`, `team-`, `services-`, `footer-`
- Icons: `icon-{name}.svg`
- Logos: `logo-{name}.svg`
- Team/people: `team-{person-name}.jpg`

## 1.4 — Layout Analysis

For each section, determine:
- **Background treatment**: Does the background (color, image, gradient) span full viewport width?
- **Content width**: What is the max-width of the actual content within the section? (Usually matches the Figma frame width)
- **Decorative elements**: Do any decorative elements (grid lines, dividers, patterns) exist? What width do they span?

Document these findings in `SITE_MAP.md` so Phase 2 builds the correct layout structure.

## 1.5 — SITE_MAP.md Format (CRITICAL for Phase 2)

The SITE_MAP.md MUST include Pencil references so Phase 2 agents can call Pencil MCP tools directly. Without these, agents will build from text descriptions and produce inaccurate results.

**Required format:**

```markdown
# Site Map

**Pencil File Path**: `/absolute/path/to/design.pen`
**Container Max-Width**: `<frame width>px`

## Pages

### Page: Home
Node ID: `<pageNodeId>`

#### Sections

| Section | Node ID | Component | Background | Notes |
|---------|---------|-----------|------------|-------|
| Navbar  | `<id>`  | Navbar    | transparent | Shared |
| Hero    | `<id>`  | Hero      | dark        | Full-width bg image |
| ...     | ...     | ...       | ...         | ... |

## Shared Components
| Component | Node ID | Description |
|-----------|---------|-------------|
| Button    | `<id>`  | Primary/secondary variants |
| ...       | ...     | ... |
```

The "Component" column lists the component name only — append your framework's file extension when you create the file (`.tsx` for Next.js/React, `.astro` for Astro, `.vue` for Vue, `.svelte` for SvelteKit).

Every section entry MUST have a `nodeId`. Phase 2 depends on these references to call `batch_get` and `get_screenshot` per section.
