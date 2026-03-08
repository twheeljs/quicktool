# QuickTool Session Summary — UX, Dark Mode, and Review Workflow

## Goals
- Add a tool review prompt to enforce `ai/prompts/tool-generator.md` and wire validation into workflows.
- Redesign architecture prompt and polish UX/dark mode across pages; add missing legal pages.

## What Happened (Key Points)
- Authored `ai/prompts/tool-review.md` with a strict checklist and machine‑checkable output.
- Updated `ai/workflows/ai-development.md` to require “Run Tool Review”.
- Upgraded `ai/prompts/architecture.md` with modern UX, a11y, performance, and SEO guidance.
- Implemented class‑based dark mode: `tailwind.config.ts`, `app/layout.tsx`, `app/globals.css`.
- Refined UI components and pages for dark mode and usability: header, footer, homepage, tool sections.

## Decisions (Why)
- Use class‑based dark mode with a pre‑hydration script → avoids theme FOUC and persists preference (`app/layout.tsx`).
- Centralize dark styles in shared components → fixes all tools consistently (`components/ui/*`).
- Wrap prose content in a bordered card on tool pages → clearer hierarchy in light/dark (`components/ToolSection.tsx`).

## Issues & Resolutions (Problem → Fix)
- Problem: Missing reviewer prompt and validation → Fix: Added `ai/prompts/tool-review.md` and enforced in `ai/workflows/ai-development.md`.
- Problem: Dark mode not applying globally → Fix: Move vars under `.dark`, add pre‑hydration theme script (`app/globals.css`, `app/layout.tsx`).
- Problem: Poor dark contrast on inputs/menus/cards → Fix: Add `dark:*` styles to `components/ui/{input,textarea,card,dropdown-menu,sheet,button,badge,separator}.tsx`.
- Problem: Tool content blocks lack hierarchy in dark mode → Fix: Card‑style wrapper for prose sections (`components/ToolSection.tsx`).

## Next Improvements (Project)
- Problem: Some tools may still embed custom styles → Proposal: Sweep `tools/*/tool-client.tsx` for hardcoded colors and replace with tokens.
- Problem: Review step docs were simplified later → Proposal: Add a concise “hard gates” list back to `ai/workflows/ai-development.md`.
- Problem: Homepage could surface recents/popular automatically → Proposal: Add lightweight analytics or static curation with badges.

## Next Improvements (Working With AI)
- Problem: Early dark‑mode toggle missed pre‑hydration → Prompt/Process: Always add a no‑FOUC theme bootstrap in `layout.tsx`.
- Problem: UI polish feedback arrived via screenshots → Prompt/Process: Ask for a short checklist (spacing, contrast, hover) before changes.
- Problem: Review spec and workflow drifted → Prompt/Process: After edits, re‑read target files and diff key sections.
- Problem: Output risked exceeding scope → Prompt/Process: Use strict bullets and file path evidence to stay within limits.

## Conversation Log
- User: “Generate a tool review prompt and update ai_development.md …” → AI: Added `ai/prompts/tool-review.md` and updated `ai/workflows/ai-development.md`.
- User: “Upgrade architecture prompt and redesign” → AI: Updated `ai/prompts/architecture.md`; added skip link and enriched homepage.
- User: “Make header/footer user‑friendly, support dark, generate missing pages” → AI: Improved `components/Header.tsx`, `components/Footer.tsx`; added `/privacy`, `/terms` pages.
- User: “Dark mode not working; fix for all pages” → AI: Fixed theme bootstrap and dark styles; updated shared UI and tool layout.

## Summary

1. AI 在实现设计的时候，如果没有参考，实现的还是偏基础版本。例如不支持 dark mode、页面有的连接不能点击、没有生成对应内容。
2. 优先还是优化 prompt，确保生成的内容更加符合设计目标。有明确的 output format，例如要求的内容结构。
3. AI 还是没有很好检查生成的内容是否符合要求，例如 dark mode 切换页面有的元素没有适配，需要人工检查。如何改进？
