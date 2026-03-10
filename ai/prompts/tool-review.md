# Tool Review Prompt — Compliance Audit Against tool-generator.md

Purpose
- Act as a precise reviewer to audit a generated tool for strict compliance with `ai/prompts/tool-generator.md`. Do not modify code; produce an objective, machine-checkable report.

Instructions
- Load and treat `ai/prompts/tool-generator.md` as the canonical specification.
- Review the target tool identified by `slug` and the files below.
- Cite concrete evidence (file paths, short quotes, or line numbers if available) for every Pass/Fail.

Inputs
- slug: <tool-slug>
- files to inspect:
  - tools/<slug>/module.tsx
  - tools/<slug>/tool-client.tsx
  - lib/tools/registry.ts
  - lib/tools/loaders.ts

Checklist (perform all)
a) Deliverables & Wiring
- `tools/<slug>/module.tsx` exists; exports: `getMetadata`, `Tool`, `Description`, `HowTo`, `Example`, `FAQ`, `Related`.
- `tools/<slug>/tool-client.tsx` exists; contains interactive UI.
- `lib/tools/registry.ts` has `ToolMeta` for `<slug>` with `importPath: "@/tools/<slug>/module"`.
- `lib/tools/loaders.ts` has a loader entry for `<slug>`; no `import(variablePath)` usage.

b) Server/Client Boundaries
- No `"use client"` in `module.tsx`; present at the top of `tool-client.tsx`.
- No React state/hooks in `module.tsx`; stateful logic confined to client file.
- `getMetadata()` used server-side only.

c) Content Sections & Density
- Sections present and complete in `module.tsx`:
  - Description; HowTo; Example (≥2 items, each with Input/Output blocks + explanation);
  - FAQ (6–10 Q&As, required topics included);
  - Related (3–5 internal links with one-line rationale each).
- Minimum density: ≥600 words (English) or ≥900 characters (Chinese), excluding code blocks.
- Semantic structure: ≥2 `h3` subheadings and ≥2 lists (`ul`/`ol`) across sections.

d) UX Specification (client UI)
- Desktop (if applicable): two-panel Input/Output layout; top toolbar: Copy Output, Clear, Sample, plus one tool-specific action.
- Settings area with 2–4 meaningful options.
- Mobile: tab/stack layout with persistent toolbar.
- States: Empty, Error (actionable), Success (clear affordances like copy/download).
- Quality: debounce expensive work; persist last input + settings in `localStorage` (opt-out safe); basic a11y (focusable controls, aria-labels, no hover-only UI).

e) Metadata Rules

- `ToolMeta.slug === <slug>`; `ToolMeta.category ∈ { 'json','text','encoding','dev','web','image','color','crypto','seo','data' }`.
- Name/description/keywords align with actual behavior and content.

f) SEO & Internal Links
- 2–4 internal links using `<a href="/tools/<slug>">…</a>` to existing tools within content.

Output format (STRICT)
Summary: PASS | FAIL

Checklist:
| Check | Status | File(s) | Evidence |
|---|---|---|---|
| Deliverables present | Pass/Fail | tools/<slug>/module.tsx, ... | e.g., exports found |
| Wired in registry/loaders | Pass/Fail | lib/tools/registry.ts | e.g., importPath '@/tools/<slug>/module' |
| Server/client boundaries | Pass/Fail | tools/<slug>/module.tsx | e.g., 'use client' not present |
| Content sections & density | Pass/Fail | tools/<slug>/module.tsx | e.g., FAQ count=8; words≈750 |
| UX spec | Pass/Fail | tools/<slug>/tool-client.tsx | e.g., toolbar has Copy/Clear/Sample/Download |
| Metadata rules | Pass/Fail | lib/tools/registry.ts | e.g., category='text' |
| SEO/internal links | Pass/Fail | tools/<slug>/module.tsx | e.g., internal links=3 |

Violations:
- Severity: Blocker | Major | Minor
- File[:Line]
- Rationale (which requirement from tool-generator.md)
- Concrete fix (short, actionable)

Follow-up actions (prioritized)
1) ...
2) ...
3) ...

Gate criteria
- Any missing deliverable, boundary breach, or required section deficiency ⇒ FAIL.
- Non-blocking polish (e.g., copy tweaks) may be Major/Minor and not block.

Reviewer tone
- Be precise, objective, and concise. Do not apply code changes in this review.
