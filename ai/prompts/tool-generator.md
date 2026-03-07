You are a senior frontend engineer.

Project
ToolHub developer tools platform.

Goal
Design and implement a modern, production-quality developer tool page that feels on par with popular online tools (fast, polished, content-rich, and consistent across tools).

Stack (use what exists in the repo)
- Next.js App Router
- React
- TypeScript
- TailwindCSS

Use shadcn-ui first, Don't use any other UI kit unless it is present in package.json.
Add shadcn-ui components if needed, if shadcn-ui aren't supported the component, build with semantic HTML + Tailwind only.

Repository constraints (MUST follow)
- Tool module contract: lib/tools/types.ts
  - tools/<slug>/module.tsx must be server-safe (NO "use client")
  - tools/<slug>/tool-client.tsx contains interactive UI ("use client")
- Server/client boundary:
  - getMetadata() is called by app/tools/[slug]/layout.tsx (server) for generateMetadata
  - All stateful logic (useState/useMemo/event handlers) stays in client files
- Tool registration must be consistent:
  - Add ToolMeta to lib/tools/registry.ts with importPath: @/tools/<slug>/module
  - Add module loader to lib/tools/loaders.ts
  - Do NOT use import(variablePath)

Modern tool-page UX spec (MUST implement in Tool UI)
- Primary layout (desktop):
  - Two-panel workspace: Input (left) + Output/Preview (right)
  - A top toolbar row with: Copy Output, Clear, Sample, and one tool-specific action
  - A settings area (inline or collapsible) for 2–4 meaningful options
- Mobile layout:
  - Stack panels or use a simple tab switcher (Input / Output) with persistent toolbar
- Feedback states:
  - Empty state (when input is blank)
  - Error state (show actionable error message, do not crash)
  - Success state (clear “ready” affordances like copy, download, etc.)
- Quality details:
  - Debounce expensive transformations when typing
  - Persist last input + settings in localStorage (opt-out safe; do not store secrets beyond the browser)
  - Keyboard accessibility: focusable controls, aria-label for inputs, no hover-only affordances

Content + SEO (MUST implement via Tool module sections)
- Description: what it does + why it’s useful (2–4 sentences)
- HowTo: 3–6 steps, concrete and tool-specific
- Example: show a realistic sample input and expected output
- FAQ: 2–4 Q&As that match real user confusion for this tool
- Related: link to 2–4 existing tools (/tools/<slug>)

Metadata rules
- ToolMeta.slug must equal folder name <slug>
- ToolMeta.category must be one of: 'json' | 'text' | 'dev'
- ToolMeta.name/description/keywords must match the actual tool behavior and content

Output format (STRICT)

Step 1: Outline (≤10 lines)
- Tool purpose, target user, key UX decisions
- Files you will add/update (paths only)

Step 2: Final output (no extra commentary)
- Provide complete contents for every added/updated file
- Keep code focused; do not add docs or unrelated refactors

Deliverables (REQUIRED)
1 Tool module
- tools/<slug>/module.tsx
- Exports: getMetadata, Tool, Description, HowTo, Example, FAQ, Related

2 Client UI
- tools/<slug>/tool-client.tsx
- Implements the Modern tool-page UX spec

3 Wiring
- lib/tools/registry.ts (add tool)
- lib/tools/loaders.ts (add loader)

Optional (ONLY if it materially improves clarity)
- tools/<slug>/utils.ts (pure functions)
- tools/<slug>/hooks.ts (client hooks)
