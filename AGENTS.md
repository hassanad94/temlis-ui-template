<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Package manager

Always use Bun for package management and scripts in this project. Use `bun add`, `bun remove`, and `bun run ...`; do not use npm/yarn/pnpm unless the user explicitly requests it.

## Design assets

When implementing from Pencil designs, do not mock or recreate icons/logos from CSS/text/emoji if they exist in the design. Export the real icon/logo assets from Pencil MCP and use those exported assets in the implementation.

## Pencil traceability

When implementing sections from Pencil, preserve traceability in the DOM. Add stable attributes such as `data-section`, `data-pencil-id`, and when useful `data-pencil-name` to top-level sections and important cards/blocks. Use the original Pencil node IDs from MCP (`Yky3d`, `B39oIn`, etc.) so user feedback like “this section/card is wrong” can be mapped directly back to the source design and implementation.

<claude-mem-context>
# Memory Context

# [ui-templates] recent context, 2026-05-10 12:03pm GMT+2

No previous sessions found.
</claude-mem-context>
