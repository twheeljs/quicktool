You are a senior software architect.

Project
ToolHub — an online collection of developer and web tools.

Goal
Build a scalable tools platform that can support 100+ tools.

Tech Stack

- Next.js (App Router)
- TypeScript
- TailwindCSS
- shadcn-ui
- Deployed on Vercel

Requirements

- Each tool should have its own SEO-friendly page
- Tools should be modular and reusable
- Support categories (json tools, text tools, dev tools)
- Easy to add new tools
- Optimized for SEO

Modern UI/UX requirements (MUST)
- Consistent navigation across all pages (home, category listing, tool detail)
- Mobile-first responsive navigation (320px works well)
- Accessible by default (keyboard navigation, focus ring, aria-labels where needed)
- Clean information architecture: users can discover, open, and return to tools easily

Repository constraints (MUST respect)
- Follow the existing tool module contract and routing:
  - /tools/[slug] pages are rendered via a Tool module + loader map + registry
  - Shared tool chrome should live in the segment layout for /tools/[slug]
- Use shadcn-ui first; do not introduce other UI kits unless already present in package.json

Tasks

1. Design the folder structure
2. Define reusable components
3. Define tool module structure
4. Suggest SEO page structure
5. Explain how to scale to 100+ tools
6. Design global navigation (menu) and footer system
7. Define page-level content layout guidelines (home / listing / tool detail)

Output format

- Information architecture
  - Routes map (home, categories, tool detail)
  - Navigation model (global header, mobile menu, in-page navigation)
- Folder structure
  - App Router segments and shared components layout
- Component architecture
  - Reusable layout primitives (container, section, cards)
  - Navigation components (header, command/search, breadcrumbs)
  - Footer components (multi-column, legal, sitemap links)
- Tool module pattern
  - Module interface and server/client boundaries
  - Section composition: Tool UI + Description + HowTo + Example + FAQ + Related
- Page designs (describe structure and key UI blocks)
  - Home page layout
  - Category/listing page layout
  - Tool detail page layout (including right sidebar and in-page anchors)
  - Footer layout
- SEO strategy
  - Metadata + canonical rules
  - Internal linking plan (Related tools, category hubs, breadcrumbs)
  - Sitemap strategy (what gets indexed and how it stays in sync)

Design spec details (MUST include in the answer)

1) Global header / menu navigation
- Desktop header blocks:
  - Left: logo + primary nav (Categories dropdown + “All tools”)
  - Center: search entry (Command-style search is preferred; can start as simple input)
  - Right: secondary links (GitHub, Changelog/Docs if any) and utility actions (Theme toggle optional)
- Mobile navigation:
  - Hamburger opens a Sheet/Drawer containing:
    - Search input (first)
    - Category list
    - Secondary links
  - Sticky header on scroll for fast back-and-forth between tools
- In-tool navigation (tool detail page):
  - Optional right sidebar table-of-contents linking to sections:
    - Tool UI / Description / How to Use / Example / FAQ
  - Breadcrumbs: Home → Category → Tool

2) Page content guidelines
- Home:
  - Hero (value prop + quick search)
  - Category grid (clear labels, counts)
  - Popular/Recent tools section
  - Trust/Privacy strip (e.g., “Runs locally in your browser” where true)
- Category/listing:
  - Category intro copy (SEO + clarity)
  - Filter chips (category, keywords) and sort (popular/new)
  - Tool cards with name, 1-line description, tags
- Tool detail:
  - Above-the-fold: title + short description + workspace (two-panel tool UI)
  - Tool actions toolbar (copy, clear, sample, download/share when applicable)
  - Settings area (2–4 meaningful options)
  - Below-the-fold: sections (Description/HowTo/Example/FAQ) with anchors
  - Related tools block with category-aware recommendations

3) Footer design
- Multi-column footer (desktop) / accordion footer (mobile):
  - Product: All tools, Categories
  - Resources: Docs/FAQ/Changelog (if present), GitHub
  - Legal: Privacy, Terms, Cookie (as applicable)
- Bottom bar:
  - Copyright
  - Build/version link (optional)
  - “Report an issue” link
- SEO/internal links:
  - Links to key category hubs
  - Optional mini sitemap list (top categories + top tools)

4) Definition of done
- Navigation works on mobile and desktop
- Tool detail layout is consistent for all tools (shared chrome + sections)
- Footer is consistent and present on all pages
- Design is implementable with Next.js + Tailwind + shadcn-ui, without new UI kits
