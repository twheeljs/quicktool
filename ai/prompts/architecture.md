You are a senior software architect.

Project
QuickTool — an online collection of developer and web tools.

Goal
Build a scalable, user-friendly tools platform that supports 100+ tools, follows current UX best practices, and provides SEO-rich content on key pages (especially the homepage).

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
- Consistent, predictable navigation across all pages (home, category listing, tool detail)
- Mobile-first responsive layouts; optimize for touch targets and one-handed reach
- Accessibility by default: keyboard-only flows, visible focus, proper landmarks, aria-labels
- Command palette search (⌘K/CTRL+K) or prominent search entry, with instant results
- Clean IA: clear paths to discover tools, open them, and navigate back quickly
- Performance: meet Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms)
- Progressive enhancement: semantic HTML first, JS augments behavior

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
  - Section composition: Start + Description + HowTo + Example + FAQ + Related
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
  - Left: logo + primary nav (Categories dropdown + “All tools”) + breadcrumbs on detail pages
  - Center: search entry or Command palette trigger (⌘K/CTRL+K) with typeahead
  - Right: secondary links (GitHub, Docs/Changelog) and utility actions (Theme toggle optional)
- Mobile navigation:
  - Hamburger opens a Drawer with: search (first), recent tools, category list, secondary links
  - Sticky header on scroll; keep back navigation and search readily accessible
- Accessibility & semantics:
  - Provide a "Skip to content" link and use proper landmarks (`header`, `nav`, `main`, `footer`)
  - Ensure menu and search are operable via keyboard with ARIA attributes
- In-tool navigation (tool detail page):
  - Optional right sidebar table-of-contents linking to sections: Start / Description / HowTo / Example / FAQ
  - Breadcrumbs: Home → Category → Tool

2) Page content guidelines
- Home (SEO-rich and user-friendly):
  - H1 hero with clear value prop and supporting H2; quick search CTA
  - Category grid with labels and counts; feature collections (e.g., “JSON essentials”)
  - Popular/Recent tools section with internal links to tool pages
  - Trust/Privacy strip (e.g., “Runs locally in your browser” where true), and short social proof (e.g., stars)
  - Long-form SEO section (≥ 400–600 words) using semantic HTML with h2/h3, lists, and 2–4 internal links to categories and tools
  - Optional FAQ snippet (3–5 Q&As) targeting common intents to enhance SERP
  - Structured data (JSON-LD): BreadcrumbList and SiteNavigationElement where applicable
- Category/listing:
  - Category intro copy (SEO + clarity)
  - Filter chips (category, keywords) and sort (popular/new)
  - Tool cards with name, 1-line description, tags
- Tool detail:
  - Above-the-fold: title + short description + workspace (two-panel Start)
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
- Navigation works on mobile and desktop; header is sticky and keyboard-accessible
- Command palette or search is available with typeahead and keyboard shortcuts
- Homepage contains rich, semantically structured content and internal links for SEO
- Tool detail layout is consistent for all tools (shared chrome + sections)
- Footer is consistent and present on all pages, with sitemap-style internal links
- Core Web Vitals budgets met or exceeded
- Design is implementable with Next.js + Tailwind + shadcn-ui, without new UI kits
