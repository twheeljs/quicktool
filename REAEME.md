# QuickTool

QuickTool is a collection of fast and simple online developer tools.

The goal is to build a scalable platform that can support 100+ tools such as:

- JSON Viewer
- Base64 Encoder / Decoder
- Timestamp Converter
- Regex Tester
- Text Utilities

All tools run entirely in the browser.

---

## Tech Stack

- Next.js
- TypeScript
- TailwindCSS
- shadcn-ui
- Vercel

---

## AI Development

This project is designed for AI-assisted development using Claude Code.

AI rules and prompts are located in:

- /AI_CONTEXT.md: Project context and stack
- /AI_RULES.md: Development rules and principles
- /ai/prompts: Collection of prompts for Coding
- /ai/workflows: AI development workflows

## AI Development Workflow

1. Read AI_CONTEXT.md
2. Read AI_RULES.md
3. Choose prompt from /ai/prompts
4. Make a plan based on the prompt
5. Generate tool
6. Review code
7. Refactor if necessary

## A Template for Tool Development

```
Read AI_CONTEXT.md and AI_RULES.md.
Follow ai/workflows/ai-development.md.

Create a new tool: Base64 Encoder / Decoder
```