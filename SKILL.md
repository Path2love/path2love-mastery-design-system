---
name: path2love-mastery-design-system
description: Design system for Path2Love Mastery (parent brand) and Love Mastery IQ (the membership platform). Use when designing surfaces for Alison Verge's coaching practice — the path2lovemastery.com website, LMIQ waitlist or product, lead magnets, decks, or email. Voice is warm editorial, not SaaS or therapy-speak.
---

# Path2Love Mastery — Agent Skill

This skill points an agent at the Path2Love Mastery / Love Mastery IQ design system. Read `README.md` in this directory for the complete brand guide; this file is the short load-in.

## When to use
Activate when the user asks for any of:
- A page, section, or component for **path2lovemastery.com**
- A page or component for **lovemasteryiq.com** / the **LMIQ waitlist**
- A deck, lead magnet, email, or social asset carrying the **Path2Love Mastery** or **Love Mastery IQ** brand
- Anything attributed to **Alison Verge** as Relationship Intelligence Coach

Do NOT use it for **Love Sanctuary** (YouTube meditation; out of scope here).

## Load order
1. Read `README.md` — brand canon, content fundamentals, visual foundations, iconography. Source of truth.
2. Open `colors_and_type.css` — every token starts with `--p2l-`. Use these, never invent colors or sizes.
3. Open `components.css` — `.p2l-btn`, `.p2l-card`, `.p2l-badge`, `.p2l-input`, `.p2l-section`, `.p2l-eyebrow`, layout helpers. Compose, don't restyle.
4. If building a full page, browse `ui_kits/path2lovemastery-website/` and `ui_kits/lmiq-waitlist/` for working precedent.
5. Read the relevant copy deck before writing any words:
   - `uploads/FINAL-Website-Home-Copy-v2.md` — home page
   - `uploads/FINAL-LMIQ-Waitlist-Page-v3.md` — waitlist
   - `uploads/03-BRAND-CANON.md` — names, palette, forbidden references
   - `uploads/DESIGN_BRIEF_4_PAGES.md` — about / work-with-me / quiz / contact

## Non-negotiables
- **Palette is 4 colors only:** Wine `#691D33`, Teal `#0E6E75`, Gold `#C4975A`, Warm White `#FAF8F5`. Charcoal `#2D2D2D` is a body-text utility, not a brand color.
- **Fonts are 3:** Playfair Display (display), Plus Jakarta Sans (body), Lora italic (pull-quotes). All loaded from Google Fonts via `colors_and_type.css`.
- **Voice is warm editorial.** Sentence-case headlines. Direct "you" address. No exclamation marks in marketing. No emoji. No SaaS register ("level up", "unlock", "10x"). No therapy-speak ("healing journey", "trauma response"). No pickup register ("magnetic", "high-value").
- **Layout leans editorial, not SaaS.** Single-column long-form bodies (680px max). Every page must include at least one **non-grid** section (asymmetric, pull-quote, image-offset). No 3-up card grids as the default rhythm.
- **No gradients** as backgrounds (except the quiz hero's wine-light → warm-white vertical gradient and protective overlays on hero photos). No mesh, no AI-gradient tropes.
- **Iconography is sparing.** Lucide Icons, 1.5px stroke, line-only, in wine/gold/charcoal — never on every list item. The brain-in-heart mark (`assets/brand-mark.png`) carries the symbolic weight icons usually would.
- **Hover states** = color shift + shadow lift only. No scale, no upward translate (per design brief). Press = `translateY(1px)` on buttons only.
- **Focus** = 2px teal outline with 3px offset, on every interactive element. WCAG AA.
- **`prefers-reduced-motion` is respected globally** via the rule already in `colors_and_type.css`.

## Forbidden references (canon)
- *Paperclip* (the AI tool name) — never use
- *Telegram* — never use
- *Logic Gate* — always say **If/Then Protocol**
- *Sanctuary voice* — never use
- "Professionals over 40" — banned ICP framing; use "accomplished, growth-driven adults"

## Pattern library (where to copy from)
- Hero with editorial photo + pull-quote → `ui_kits/path2lovemastery-website/Hero.jsx`
- Letter-from-Alison long-form + portrait → `ui_kits/path2lovemastery-website/LetterFromAlison.jsx`
- L.O.V.E. method 4-phase grid → `ui_kits/path2lovemastery-website/LoveMethod.jsx` and `ui_kits/lmiq-waitlist/LovePhases.jsx`
- Pricing cards (gold-bordered Founding tier) → `ui_kits/lmiq-waitlist/Pricing.jsx`
- FAQ accordion → `ui_kits/lmiq-waitlist/Faq.jsx`
- Pattern-named editorial blocks → `ui_kits/lmiq-waitlist/WallHasName.jsx`
- Site footer → `ui_kits/path2lovemastery-website/SiteFooter.jsx`

## Common substitutions to flag
- **No live codebase or Figma was provided.** Reconcile any production build against the kits in `ui_kits/`.
- **Lucide is the substituted icon set.** Flag if production uses a different one.
- **Fonts come from Google Fonts CDN.** If self-hosting, replace the `@import` in `colors_and_type.css` with `@font-face` and supply `.woff2` files in `fonts/`.
- **Only 5 provided images exist** (logo, brand-mark, hero-sunset, 3 founder portraits). Flag spots where additional photography is needed.
