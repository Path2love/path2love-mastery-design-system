# Path2Love Mastery — Design System

Master design system for **Path2Love Mastery**, the umbrella brand of relationship intelligence coach **Alison Verge**, and **Love Mastery IQ** (LMIQ), the membership platform that ships from it.

This system is the source of truth for every surface that carries the brand: the path2lovemastery.com website rebuild, the LMIQ waitlist landing page, the upcoming LMIQ product, lead magnets, decks, and email.

> **Brand Canon override.** When this README and `/uploads/03-BRAND-CANON.md` disagree, the canon wins. Tier 1 canon is reproduced inline below for safety.

---

## Brands in scope

| Brand | What it is | Primary URL |
| --- | --- | --- |
| **Path2Love Mastery** | Parent brand. Alison Verge's coaching practice. Editorial/memoir tone. | path2lovemastery.com |
| **Love Mastery IQ (LMIQ)** | The platform. Where love meets intelligence. Singles + couples in one room, AI coaching tools, membership opening Summer 2026. | lovemasteryiq.com / firstlook.lovemasteryiq.com/waitlist-2798 |
| **Love Sanctuary** | YouTube meditation channel only. No face, no name. Out of scope for this system except for the wordmark. |
| **The Path2Love Mastery Podcast** | Solo episodes + interviews. NOT a podcast brand of its own; lives under Path2Love Mastery. |

The two products this system actively dresses are **path2lovemastery.com** and the **LMIQ waitlist**. Both are represented as full UI kits in `ui_kits/`.

---

## Source materials

Everything in this system was distilled from:

- `uploads/03-BRAND-CANON.md` — Tier 1 canon (palette, fonts, names, forbidden references). Source of truth.
- `uploads/DESIGN_BRIEF_4_PAGES.md` — Approved design brief for about / work-with-me / quiz / contact pages. Establishes the "warm editorial, magazine over SaaS" direction, the layout-rhythm rule, accessibility floor, and CTA ladder.
- `uploads/FINAL-Website-Home-Copy-v2.md` — Final home-page copy (2026-04-26).
- `uploads/FINAL-LMIQ-Waitlist-Page-v3.md` — Final waitlist copy (2026-04-26). Pricing, tiers, FAQ, voice-of-customer.
- `uploads/logo.png` — Full lockup (heart-and-path mark + Path2Love Mastery wordmark).
- `uploads/brand-mark.png` — Standalone brain-in-heart illustration. The "intelligence meets love" mark.
- `uploads/hero-sunset.png` — Heart-shaped sunset over water. Editorial hero imagery.
- `uploads/alison-headshot.jpg`, `alison-professional.jpg`, `alison-candid.png` — Founder portraits for editorial inline use.

> **No codebase or Figma was attached.** Everything is built from copy decks + brand canon + provided imagery. If you have a live WordPress build, a Figma file, or a component library, send it — the kits in `ui_kits/` should be reconciled against them before production.

---

## Project index

```
.
├─ README.md                    ← you are here — brand context, voice, visual rules
├─ SKILL.md                     ← Agent-Skill entrypoint (Claude Code compatible)
├─ colors_and_type.css          ← all design tokens (colors, fonts, spacing, radii, shadows, motion)
├─ components.css               ← buttons, cards, badges, inputs, layout helpers
├─ assets/                      ← logos, brand mark, hero imagery, founder portraits
├─ preview/                     ← design-system tab cards (one card per concept)
└─ ui_kits/
   ├─ path2lovemastery-website/  ← Home-page UI kit (hero, letter, signals, DNA, L.O.V.E.,
   │                                LMIQ promo, store, audiences, podcast, footer)
   └─ lmiq-waitlist/             ← LMIQ waitlist landing (hero, why, who-for, wall, together,
                                    L.O.V.E., 12 apps, pricing, FAQ, form, footer)
```

## What's in here, in priority order

If you're picking this up cold, read in this order:

1. **`README.md`** (this file) — brand identity, content fundamentals, visual foundations, iconography. Everything that doesn't fit in tokens.
2. **`SKILL.md`** — the agent-load-in. Cliff-notes of the README plus the non-negotiables checklist.
3. **`colors_and_type.css`** — every design token. Import this first on any new surface.
4. **`components.css`** — `.p2l-btn`, `.p2l-card`, `.p2l-badge`, `.p2l-input`, `.p2l-section`, `.p2l-eyebrow`. Compose, don't restyle.
5. **`ui_kits/path2lovemastery-website/`** and **`ui_kits/lmiq-waitlist/`** — working precedent for every section type the brand currently has.
6. **`uploads/`** — original brand canon, copy decks, design brief, source imagery. The source of truth when this README and a canon doc disagree.

The two UI kits are full, interactive, and live: open them via the design-system tab to see hero, editorial body, pricing, FAQ, and form patterns rendered with the real tokens.

---

## Brand Canon (reproduced from `uploads/03-BRAND-CANON.md`)

### Identity
- **Parent brand:** Path2Love Mastery
- **Founder:** Alison Verge — *Relationship Intelligence Coach*
- **Tagline:** *"The love life you want won't happen by accident."*
- **Platform:** Love Mastery IQ — *"Where Love Meets Intelligence."*
- **Positioning (April 2026):** *"Most relationship coaching fails because it relies on exhausted willpower. Love Mastery IQ upgrades your system instead."*

### Palette (canon — these 4 only)

| Role | Name | Hex | Usage |
| --- | --- | --- | --- |
| **Primary** | Deep Wine | `#691D33` | CTAs, primary buttons, major headings, hero panels |
| **Secondary** | True Teal | `#0E6E75` | Highlights, interactive states, active backgrounds |
| **Accent** | Warm Gold | `#C4975A` | Borders, badges, decorative lines |
| **Canvas** | Warm White | `#FAF8F5` | Main background |

**Body-text utility (not a brand colour):** Charcoal `#2D2D2D`. App UI body copy on warm white only. Never used in headlines, buttons, or decoration. Do not list as a brand colour in marketing collateral.

> Any asset using a hex outside this palette is wrong and must be corrected before shipping. Tints/shades of these four (e.g. `#F4ECEE` "wine-light") are acceptable as derived state colours; they are tokenised in `colors_and_type.css` as `--p2l-wine-soft`, `--p2l-wine-deep`, etc.

### Fonts
- **Headlines:** Playfair Display (display serif)
- **Body:** Plus Jakarta Sans (humanist sans)
- **Quotes / pull lines:** Lora (italic editorial serif)

All three are Google Fonts and are loaded via `colors_and_type.css`. **No font substitution required.** If you ship offline or self-host, pull the Google Fonts files into `fonts/` and swap the `@import` for `@font-face`.

---

## CONTENT FUNDAMENTALS

> Voice is "warm editorial, smart, grounded." Not SaaS. Not therapy-speak. Not woo. Not pickup-coach.

### Tone in one paragraph
We talk to accomplished, growth-driven adults who have already done a lot of inner work and are tired of being told to journal harder. They've read the books. They know their attachment style. They want **a system, a guide, and a room of people who get it** — not a course, not a confession booth. The voice is the voice of a smart friend who happens to be the coach: warm, declarative, plain-spoken, occasionally funny, never cute.

### Casing
- **Headlines:** sentence case. *"The wall has a name."* Never Title Case For Headlines.
- **Eyebrows / labels:** `UPPERCASE` with tracked letter-spacing (`0.16em`). Used sparingly — one eyebrow per section max.
- **Buttons:** sentence case with verb-led copy. *"Take the DNA Assessment"*, *"Join the Waitlist"*. Not "GET STARTED", not "Click here".
- **Brand and product names:** as written: **Path2Love Mastery**, **Love Mastery IQ**, **L.O.V.E. Engineering**, **If/Then Protocol**.

### Pronouns
- **Direct address ("you")** as the default. Almost everything is written *to* the reader, not about them.
- **"I" only when Alison is the subject** ("I didn't plan to become a relationship coach.") — usually inside a Letter / About block.
- **"We" only when speaking for the brand or method** ("That's what we do here.", "We work the gap."). Never the royal-we for Alison alone.

### Punctuation and rhythm
- Short sentences. Then a longer one that earns the breath.
- Em-dashes: fine, used sparingly. Triple-line breaks: fine, used to mark a beat.
- Bullet lists are short and parallel — verb-led or noun-led, never both.
- **No exclamation marks** outside of UI confirmation states. The voice doesn't need to shout to land.
- Repetition is a tool. *"Different person. Different timing. Same moment. Same wall."* — let cadence do the work.

### Words we use
- "Pattern" (the central organising word — patterns, not problems)
- "System", "method", "blueprint", "protocol", "practice"
- "Accomplished", "growth-driven", "intentional"
- "Repair", "regulate", "interrupt", "land", "hold"
- "Chapter", "stage", "phase" (for relationship-stage framing)

### Words we do NOT use
- ❌ "Healing journey", "trauma response", "shadow work" — therapy-speak (we're adjacent to therapy, not therapy)
- ❌ "Hack", "trick", "guru", "manifest your soulmate" — pickup / woo register
- ❌ "Effortless", "magnetic", "high-value" — manosphere-adjacent
- ❌ "Bestie", "girlie", "bestie energy" — too young / casual for ICP
- ❌ "Game-changer", "unlock", "level up", "10x" — SaaS register
- ❌ Forbidden refs from canon: *Paperclip*, *Telegram*, *"Logic Gate"* (always **If/Then Protocol**), *"Sanctuary voice"*

### ICP framing
**Approved:** "accomplished, growth-driven professionals who believe in personal growth, who've probably done therapy, who are tired of repeating the same cycles, and who want a partner (or a deeper partnership) to share their life with."

**Banned:** any "professionals over 40" / age-gated framing. The ICP-CANON sweep must be applied to every page (audit hits home.html lines 7 + 69, meta descriptions, blog 1).

### Emoji
**No.** Emoji are not used in marketing copy, headlines, buttons, or body. The brand is editorial. The only acceptable place emoji can appear is inside member-generated content in a future LMIQ community feature, and even there the surrounding chrome stays emoji-free.

### Concrete voice samples
Pulled from canon copy — use these as the calibration target.

> **Hero, home:** *"The love part of your life is not matching what you've built elsewhere."*
>
> **Letter from Alison:** *"That's not a character flaw. That's a pattern. Patterns are just learned responses. Once you name the one running the show, you can work with it instead of against it."*
>
> **Pull-quote, About:** *"I didn't plan to become a relationship coach."*
>
> **Section H2, Waitlist:** *"Knowing is not the same as living it. We work the gap."*
>
> **Microcopy, CTA support:** *"Takes about 3 minutes. Your results are instant."*

If a draft doesn't sound like one of these five, redraft.

---

## VISUAL FOUNDATIONS

> The deck is "warm editorial". Think *The Atlantic*'s long-form layout, with a coaching-practice warmth and a wine/teal/gold palette over warm white. **Magazine spread, not SaaS landing page.**

### Background
- **Default canvas is `--p2l-warm-white` (`#FAF8F5`).** The whole site sits on it.
- **Section banding is restrained.** A page typically has 1–2 alternating bands max: warm white, with occasional wine-light (`--p2l-wine-soft` `#F4ECEE`) panels for emphasis, and the occasional deep wine panel for hero or final-CTA bands.
- **No gradients as backgrounds** except in two specific cases: (1) the quiz hero, which uses a wine-light → warm-white *vertical* gradient; (2) protective gradients over hero imagery to support text contrast. Do NOT use bluish-purple gradients, mesh gradients, or "AI gradient" tropes anywhere.
- **Imagery is photographic and editorial:** founder portraits, the heart-shaped sunset (`assets/hero-sunset.png`), the brain-in-heart mark (`assets/brand-mark.png`). Photos run inline at natural breakpoints in long-form copy, not as full-bleed page heroes by default.
- **No textures, no repeating patterns, no hand-drawn illustrations.** The brand-mark is the only illustrative element and it is used sparingly.

### Layout rhythm
- **The "non-grid" rule (from the design brief):** every page must have at least one non-grid section — asymmetric columns, editorial pull-quote, image-offset block, or varied-height sections. We deliberately break the 3-up card grid to keep the magazine feel.
- **Single-column editorial copy** (max-width 680px / `--p2l-measure-prose`) for long-form like About. Body copy is 18px (`--p2l-size-body`) on `line-height: 1.7` (`--p2l-lh-body`).
- **Page max-width** is 1200px (`--p2l-measure-page`); content max-width on multi-column blocks is 1120px (`--p2l-measure-wide`).
- **Section vertical rhythm** uses a fluid clamp: `clamp(64px, 9vw, 128px)` (`--p2l-section-y`). Tight bands use `clamp(48px, 6vw, 80px)`.

### Type system
- **Display family:** Playfair Display (600/italic 500 for pull-quotes).
- **Body family:** Plus Jakarta Sans (400/500/600/700).
- **Pull-quote family:** Lora italic 500 (only — never Lora roman).
- **Headlines are wine** (`--p2l-fg-display`) on warm white. **Body is charcoal**. **Eyebrows are gold or teal**, never wine. Tracked uppercase, 0.16em.
- **No display ALL CAPS**, ever. Caps are only for eyebrows and the word "MASTERY" inside the logo lockup.
- **Text balance:** display + headlines use `text-wrap: balance`; body uses `text-wrap: pretty`.

### Spacing
- 4px base, 8px rhythm. Tokens: `--p2l-space-1` (4) → `--p2l-space-10` (128). See the Spacing card in `preview/`.
- Buttons: 16/28 padding, 48px tall (large 56px). Touch target floor is 44×44 per the brief.
- Cards: 32px (`--p2l-space-6`) interior padding by default.

### Borders
- **Hairline rule:** 1px `--p2l-rule` (`#E5DED3`) for separators on warm white.
- **Gold accent:** 1px or 1.5px `--p2l-gold`. **Reserved for VIP / accent / decorative use.** Never used as a section divider in lieu of a true rule.
- **Wine accent:** 1px or 2px on TOP edge only (per design brief — 1px side stripes on cards are explicitly banned).
- **Card borders are hairline (`#E5DED3`)** by default. Gold border = "this is the premium tier."

### Corner radii
- **Cards:** 14px (`--p2l-radius-lg`) — large enough to feel editorial-soft, small enough to not look SaaS-bubbly.
- **Buttons:** 4px (`--p2l-radius-sm`) — restrained, not pill-shaped (except for badges).
- **Inputs:** 4px to match buttons.
- **Badges:** pill (`--p2l-radius-pill`).
- **Images:** square by default; 8px radius for inline editorial portraits.
- **Avoid `border-radius: 999px` on anything but badges.** No squircle buttons, no 24px chunky cards.

### Shadow / elevation
A small, warm-tinted system. Shadows are tinted with the wine ink (`rgba(45,22,33, …)`) so they sit warm.

| Token | Use |
| --- | --- |
| `--p2l-shadow-xs` | Hairline lift for hover-pressable elements |
| `--p2l-shadow-sm` | Default card elevation |
| `--p2l-shadow-md` | Card hover, elevated panels |
| `--p2l-shadow-lg` | Modals, sticky CTAs |
| `--p2l-shadow-inset` | Subtle inner ring on light surfaces |

**Inner shadows are only used on the rare elevated text input.** No double-shadow hero panels, no glow effects.

### Hover and press states
- **Buttons:** background goes one shade deeper (wine → wine-deep, teal → teal-deep). No transform, no glow.
- **Cards:** subtle 8px shadow lift (`--p2l-shadow-sm` → `--p2l-shadow-md`) at 220ms ease-out. **No upward translate.** No scale.
- **Offer blocks** (per brief): "subtle wine-light tint, 150ms ease-out, no transform."
- **Press state:** `transform: translateY(1px)` only on buttons. Subtle.
- **Link hover:** color shift teal → teal-deep, no underline appearance change (underline is permanent).

### Focus
- **2px teal focus outline** with 3px offset on every interactive element. WCAG AA. Per brief: hard requirement.

### Motion
- **Easing:** `cubic-bezier(0.22, 0.61, 0.36, 1)` (`--p2l-ease-out`) for most things; symmetric in-out for shared-axis transitions.
- **Durations:** 150ms (fast), 220ms (base), 320ms (slow).
- **Patterns:** scroll-triggered fade-ins on pull-quotes (100ms delay, 300ms duration, **opacity only — never translate**) and on numbered editorial columns (staggered 100ms).
- **No bounces, no spring overshoots, no parallax, no scroll-jacking.**
- **`prefers-reduced-motion` is respected globally** (rule in `colors_and_type.css`).

### Transparency / blur
- Used very rarely. Only valid uses: (1) sticky nav backdrop on scroll (warm-white 90% with 8px backdrop-blur), (2) protective gradient over hero imagery for text contrast.
- **No frosted-glass cards. No blurred photo backgrounds. No coloured glass.**

### Imagery direction
- **Warm tone, golden-hour palette.** The hero-sunset image is the calibration target.
- Founder portraits skew **natural light, soft warmth, professional but unposed**. The candid shot is preferred for editorial inline use.
- **No B&W**, no high-grain, no cool-tone photography.
- **No stock-photo couples-on-the-beach**. Period.

### Iconography (cross-reference, full section below)
Editorial brand. Iconography is used **sparingly**. When used, it is line-only, 1.5px stroke, gold or wine. We do **not** decorate every list with icons. See the ICONOGRAPHY section below.

---

## ICONOGRAPHY

> The honest answer: this brand barely uses iconography. It's editorial, copy-driven, photo-led. Icons exist, but only where they truly aid scanning — never as decoration.

### What's used
- **Lucide Icons** (CDN: `https://unpkg.com/lucide@latest`) is the substituted icon set. Reasoning: line-only, 1.5–2px stroke, neutral, free. **This is a substitution — no icon system was specified in canon.** If the production WordPress build uses a different set (e.g. Phosphor, Heroicons), please flag and we'll swap.
- **Stroke weight:** 1.5px nominal. Never filled.
- **Size:** 16/20/24px in flow; 32–40px for offer-block accents. Don't go larger — this brand expresses scale through type, not icons.
- **Colour:** wine for active / primary, gold for accent / decorative, charcoal for neutral. Never teal-on-warm-white for an icon (teal is for interactive *text*, not iconography).
- **Usage rules:**
  - ✅ Form-field affordances (eye/show, copy)
  - ✅ Social link cluster in footer
  - ✅ Tiny inline accent in a button (e.g. `→` arrow on a CTA, only when the CTA is a redirect to an external domain like quiz)
  - ❌ Decorating every bullet in a feature list
  - ❌ As a substitute for a section heading
  - ❌ Icon-and-headline cards (the design brief explicitly breaks this pattern — see the quiz "What You'll Discover" rule: gold numerals, not icons)

### Logo and brand mark
Two logo files live in `assets/`:

- `assets/logo.png` — full lockup. Heart-and-path icon (wine + teal heart, gold sun, white winding path) + "Path2Love Mastery" wordmark. Use as the primary identity in headers and decks.
- `assets/brand-mark.png` — the brain-in-heart illustration. Watercolour wine heart, teal anatomical brain with gold neural connections lighting up. **This is the "intelligence meets love" mark.** Use as decorative editorial accent in long-form, as Open Graph imagery for LMIQ, and as the watermark on hero panels. **Do not use it as a UI icon** (it's an illustration, not a glyph).

### Emoji
Not used. See Content Fundamentals.

### Unicode characters as icons
- The hairline arrow `→` is acceptable in CTAs and breadcrumbs (e.g. "See what's inside LMIQ →"). It uses the body font.
- The em-dash `—` is the only "decorative typography" we use as a glyph.
- No `·` middle-dot strings, no `★` stars, no `✓` check-glyphs (use Lucide `Check` if you need a checkmark).

### Imagery as iconography
- **The brain-in-heart mark** does the heavy lifting where most brands would use a hero icon. It signals "this is LMIQ, where love meets intelligence" without an explainer.
- **The heart-shaped sunset** (`assets/hero-sunset.png`) is the same idea — a brand "moment" that doesn't need a glyph.

---

## How to use this system

1. **Tokens first.** Import `colors_and_type.css` at the top of any page. Everything downstream is built on its CSS variables. Don't redeclare colours or fonts locally.
2. **Components second.** Import `components.css` for buttons, cards, badges, inputs, layout helpers. Override via the variables, not by re-styling base classes.
3. **Copy lives in canon.** When in doubt about a phrase, check `uploads/FINAL-Website-Home-Copy-v2.md` and `uploads/FINAL-LMIQ-Waitlist-Page-v3.md`. If a phrase isn't there, it goes through Alison.
4. **Layouts lean editorial.** When you have an instinct to "make it a 4-up card grid", first ask: could this be a single-column editorial run with a pull-quote? Usually yes.
5. **Two products, one system.** `path2lovemastery.com` is the brand home; `lovemasteryiq.com` is the product. They share tokens but the LMIQ surfaces lean slightly more on the brain-in-heart mark and on the wine-light bands.

---

## Caveats and substitutions

- **No codebase / Figma was provided.** Every UI kit is built from copy + canon + provided imagery. Reconcile against the live WordPress build before production.
- **Lucide is substituted as the icon set.** No icon system was specified in canon. Flag if production uses a different one.
- **Fonts are loaded from Google Fonts CDN.** No `.woff2` files were provided. If you self-host, drop them in `fonts/` and swap the `@import` for `@font-face` rules.
- **Imagery beyond the 5 provided files** (logo, brand-mark, hero-sunset, 3 portraits) does not exist in the system. The UI kits use these provided assets exclusively; placeholder boxes mark spots where additional photography (product shots for Bundle/Kit, member testimonial photos, etc.) is needed.
- **The Charcoal `#2D2D2D` body utility is not a brand colour.** It exists only because long-form on warm-white needs more readability than wine gives. Per canon: do not list it as a brand colour in marketing collateral.
