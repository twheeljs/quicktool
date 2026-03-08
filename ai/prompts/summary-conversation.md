# Conversation Summary Prompt (QuickTool)

You are a senior engineer and technical writer. Summarize the conversation log into a short, actionable summary that matches what actually happened.

## Inputs

- Conversation log path: {{CONVERSATION_LOG_PATH}}. if not provided, use the all conversation that we just had in the current session.
- (Optional) Existing summary path to overwrite: {{SUMMARY_PATH}}. if not provided, create a new summary to docs/ directory. 
- (Optional) Summary title: output to {{SUMMARY_PATH}}. if not provided, use the default title in kebab-case, derived from "Output Title + summary + YYYY-MM-DD" (e.g. "ux-dark-mode-and-review-workflow-summary-2026-03-08").

## Hard Requirements

- Keep it concise: max 35 lines total.
- Use “Problem → Fix/Decision” mapping so each recommendation aligns to a real issue from the conversation.
- Do not invent facts. If something is unclear, omit it.
- Prefer concrete nouns and file paths over vague wording.
- If you mention a technical claim, back it with at least one code/file reference (path only is OK).

## Output Format (must follow)

# Title: One line

## Goals
- 2–3 bullets

## What Happened (Key Points)
- 5–8 bullets (only the most important milestones and pivots)

## Decisions (Why)
- 3–6 bullets (each bullet: decision + short rationale)

## Issues & Resolutions (Problem → Fix)
- 3–8 bullets
- Each bullet must be exactly: “Problem: … → Fix: …”
- Problems must be directly observed in the log (errors, warnings, constraints, preferences).

## Next Improvements (Project)
- 3–6 bullets
- Each bullet must be exactly: “Problem: … → Proposal: …”
- Must reference a prior issue/decision (no generic advice).

## Next Improvements (Working With AI)
- 4–7 bullets
- Each bullet must be exactly: “Problem: … → Prompt/Process: …”
- Must be grounded in problems seen in this conversation (e.g., output too long, scope drift, missing evidence links).

## Conversation Log
- every input the user typed and the AI’s final answer (no chain-of-thought)
- drop anything that is not a direct question or its final, condensed reply

## Quality Checklist (before you respond)

- Every “Improvement” bullet maps to a specific problem in this conversation.
- No duplicated advice (registry/loaders duplication counts as one theme).
- No long timelines; only key pivots and fixes.
- No filler (e.g., “great”, “nice”, “should consider”).

## Example (mini)

**Issues & Resolutions (Problem → Fix)**
- Problem: Dynamic `import(variablePath)` failed (“Cannot find module …”) → Fix: Replace with a bundler-friendly loader map.

**Next Improvements (Working With AI)**
- Problem: The summary became too long and timeline-heavy → Prompt/Process: Start with a strict output budget (e.g., max 8 bullets, no timeline).
