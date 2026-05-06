---
title: "Design Brief. 4 Remaining Pages"
status: APPROVED
created: 2026-04-20
pages: [about.html, work-with-me.html, quiz.html, contact.html]
baseline_spec: "6-REFERENCE/Website_Redesign_Spec.md"
design_context: ".impeccable.md"
---

# Design Brief: About, Work With Me, Quiz, Contact

> This brief inherits brand tokens and principles from `.impeccable.md` and layout baselines from `Website_Redesign_Spec.md` (Sections 2, 3, 4, 9). Where the two diverge, this brief wins because canon has moved since the spec was written (March 21, 2026). Baseline section numbers reference the original spec, not this doc.

---

## Shared Across All 4 Pages

**Design direction:** Warm editorial. Magazine spread over SaaS landing page. Wine leads, gold accents, teal guides. Light theme. Playfair / Plus Jakarta Sans / Lora italic (locked).

**Layout rhythm rule:** Break the card-grid pattern established on home.html. Every page should have at least one non-grid section: asymmetric columns, editorial pull-quote, image-offset block, or varied-height sections.

**Accessibility:** WCAG AA. 2px teal focus outline on all interactive elements. 44×44px minimum touch targets on mobile. Skip-to-content link. Semantic HTML. `prefers-reduced-motion` respected.

**Responsive:** Desktop 1200px+, tablet 768 to 1199, mobile under 768. Sticky nav collapses to hamburger under 768.

**Shared CTA ladder (do not stack all three on every page):**
- Free, quiz at path2lovemastery.info/secret-love-block
- Kit $47, at path2lovemastery.info/love-block-breakthough-set
- Waitlist, at firstlook.lovemasteryiq.com/waitlist-2798

---

## Page: about.html

### 1. Feature Summary
The origin-story page. Shows prospective clients that Alison is a real coach with a real method built from real experience. Reader leaves thinking: "she gets it, and she has a system."

### 2. Primary User Action
Finish the story. Then take the free quiz.

### 3. Design Direction
Editorial memoir. Centred single-column copy, generous whitespace, Lora italic pull-quotes every 2-3 blocks. No photo background hero (decision 2026-04-20). Portraits appear inline as editorial breaks.

### 4. Layout Strategy
**Hero (Section 2.1, revised):** Warm-white background. Gold eyebrow "THE STORY BEHIND THE SYSTEM". Playfair headline "I didn't plan to become a relationship coach." Plus Jakarta Sans subtitle. No CTA in hero; the hero's job is to pull them into the story.

**Story body (Section 2.2):** Single column, max 680px, centred. 18px body type, line-height 1.8. Five copy blocks (Corporate Years, Divorce and Diagnosis, Discovery, Building the System, What I Believe). Two Lora-italic pull-quotes in wine, offset from the text rhythm. 3 inline portrait photos (professional, outdoor, candid) at natural breakpoints.

**Credentials (Section 2.3):** Two-column on desktop, stacked mobile. Left: certifications and training as a plain list (not cards). Right: a single gold-bordered testimonial or media mention.

**Closing CTA band (new):** Wine-light background strip. Playfair "Find the pattern running your love life." Wine button to quiz. Nothing else.

### 5. Key States
- **Default:** copy loaded, fonts swapped in, images lazy-loaded.
- **Slow connection:** fonts use `font-display: swap`, images lazy with explicit width/height to prevent CLS.
- **Print:** clean print stylesheet, hide nav/footer/CTAs.

### 6. Interaction Model
- Scroll-triggered subtle fade-in on pull-quotes (100ms delay, 300ms duration, opacity only, disabled under `prefers-reduced-motion`).
- Pull-quotes and images use `loading="lazy"`.
- No scroll-jacking. No parallax.

### 7. Content Requirements
Rewrite Block 4 of Section 2.2 to remove the "professionals over 40" framing. Replace with canon-approved reframing: "accomplished, growth-driven professionals who believe in personal growth, who've probably done therapy, who are tired of repeating the same cycles, and who want a partner (or a deeper partnership) to share their life with." Also audit for any banned ICP phrases per `+/_CORE/01-ICP-CANON.md` before writing the file.

### 8. Impeccable references
`reference/typography.md` (editorial hierarchy), `reference/spatial-design.md` (single-column rhythm), `reference/motion-design.md` (reduced-motion scroll reveals).

### 9. Open Questions
- Which three portrait photos? (Flag: needs photo selection from `+/Reference/Creative-Assets/` or Alison uploads.)
- Certification list: what's final? Spec lists NLP Practitioner, Gottman Method, Attachment Theory, Somatic Experiencing. Confirm current.

---

## Page: work-with-me.html

### 1. Feature Summary
The decision page. Shows current live offers, filters visitors to the right rung of the ladder, and captures waitlist emails for platform tiers not yet live. Must reflect canon pricing as of 2026-04-20, not the March spec.

### 2. Primary User Action
Pick a starting point. Most readers to Quiz. Kit-ready readers to $47 Kit. Serious readers to Waitlist or VIP application.

### 3. Design Direction
Editorial matrix, not a SaaS pricing grid. Each offer gets a dedicated block with its own rhythm, not a 4-up identical card row. Gold frames only on VIP. Wine on primary CTAs.

### 4. Layout Strategy (canon-aligned, replaces Section 3.2)
**Hero:** Warm-white. "Find the right level of support for where you are right now." Subtitle rewritten to remove the L.O.V.E. Engineering name from hero (canon: framework name never leads).

**Offer 1: Secret Love Block Quiz (Free).** Small intro block at top, teal CTA. Frames the ladder: "Start here if you're not sure."

**Offer 2: Love Manifestation Sanctuary Bundle ($27).** Asymmetric block, wine-light background. Left column: product shot placeholder. Right column: 5 bundle items + bonus, single wine CTA. (Note: canon says sales page + Stripe pending as of 2026-04-20; flag if not ready by May 4.)

**Offer 3: Love Block Breakthrough Kit ($47).** Warm-white section. Editorial two-column layout. Wine CTA to `path2lovemastery.info/love-block-breakthough-set`. Pull Kit contents from the live sales page at build time (per memory: vault drifts).

**Offer 4: Love Mastery IQ membership (Waitlist).** Wine-light section. Editorial copy explaining the three LMIQ tiers per canon:
- Visitor Pass (free 7-day, not yet live at time of writing)
- Love Mastery ($97/mo or $997/yr)
- Founding Member (same $97/mo or $997/yr, locked for life, first 100 only)

Single teal Waitlist CTA to `firstlook.lovemasteryiq.com/waitlist-2798`. No Stripe links here.

**Offer 5: VIP 1:1 ($2,500+, application only).** Gold-bordered block on warm-white. Short, restrained copy. Gold button: "Apply for VIP Coaching." No public pricing beyond "$2,500+ starting."

**NOT shipping at launch (removed from old spec):** $49/mo LMIQ (superseded), 16-Week Group Coaching (not live), 12-Week Digital Course $497 (not in canon), Coach Mentor Studio Vault (launch planned later), 90-Day Transformation Intensive (not launched).

**Comparison table (Section 3.3, revised):** Rebuild against current live offers: Quiz | Bundle | Kit | LMIQ Membership | VIP 1:1. Remove superseded tiers.

**FAQ (Section 3.4):** Keep 6 questions. Rewrite pricing references and age framing. Update "Love Mastery IQ is designed for 30 to 60 minutes per week" to match current canon features.

### 5. Key States
- **Default:** all offers visible.
- **Bundle not yet live on Stripe:** add a "Join the wait" banner on Offer 2 that links to quiz or waitlist until Stripe flips.
- **VIP application form not ready:** CTA links to contact.html with `?subject=VIP` prefill.

### 6. Interaction Model
- No modal pricing reveal. Prices visible immediately.
- Smooth in-page anchors from the intro ladder to each offer block.
- Hover states on offer blocks: subtle wine-light tint, 150ms ease-out, no transform.

### 7. Content Requirements
Fresh copy for every offer block grounded in canon pricing. Kit contents sourced live from the sales page. No invented features. Never claim Live Labs or Couples Repair Room as shipped.

### 8. Impeccable references
`reference/spatial-design.md` (non-grid rhythm), `reference/ux-writing.md` (offer copy), `reference/interaction-design.md` (anchor nav, hover states).

### 9. Open Questions
- Bundle Stripe: is it live by May 4 or ship the "wait" version?
- VIP application form: GHL form or contact redirect?
- Product shots for Bundle and Kit: Canva exports ready, or use typographic placeholders?

---

## Page: quiz.html

### 1. Feature Summary
A dedicated landing page that sells the free quiz and sends the visitor to `path2lovemastery.info/secret-love-block`. Decision 2026-04-20: landing-page-with-CTA, not iframe embed.

### 2. Primary User Action
Click "Start the Quiz" and take it on the quiz domain.

### 3. Design Direction
Quietly confident, low-friction. Wine-light gradient hero matches spec. Single dominant CTA. No competing offers on this page.

### 4. Layout Strategy
**Hero (Section 4.1):** Wine-light to warm-white gradient background. Teal eyebrow "FREE ASSESSMENT". Playfair "What's the hidden block keeping you stuck in love?" Subtitle. Large wine CTA "Start the Quiz (it's free)" linking to `https://path2lovemastery.info/secret-love-block`. Microcopy below: "Takes about 3 minutes. Your results are instant."

**What You'll Discover (Section 4.2):** Three editorial columns (not icon cards). Each: small gold number (01, 02, 03), Playfair sub-headline, body paragraph. Break from home's icon+heading card pattern.

**Social proof strip (Section 4.4, simplified):** Single-row strip with three stats in Plus Jakarta Sans: total quiz takes, top block reported, average completion time. Wine-light background.

**Closing repeat CTA:** Large wine button. Same link as hero. "Find out what's running your love life on autopilot."

### 5. Key States
- **Default:** loaded, CTAs ready.
- **Quiz domain down:** CTA still renders; handled server-side on the quiz domain.
- **External link behaviour:** open in same tab (keep the session linear). Not `target="_blank"`.

### 6. Interaction Model
- CTAs use `rel="noopener"` as a hygiene habit even on same-origin redirects.
- Scroll-triggered fade-in on "What You'll Discover" columns, staggered 100ms.

### 7. Content Requirements
Remove spec claim of "Over 5,000 professionals have taken it" unless the current number is verified. If unverified, replace with softer social proof ("Hundreds of professionals from Canada, the US, and the UK").

### 8. Impeccable references
`reference/motion-design.md` (staggered reveals), `reference/ux-writing.md` (CTA microcopy).

### 9. Open Questions
- Verified quiz-take count? If none available, use softer framing.
- Any testimonial quotes from past quiz takers for the social proof strip?

---

## Page: contact.html

### 1. Feature Summary
Simple, warm contact page. GHL-embedded form routes enquiries into the CRM. Decision 2026-04-20: GHL embed, not native HTML form.

### 2. Primary User Action
Send a message via the GHL form.

### 3. Design Direction
Quietly warm. Not a traditional "Contact Us" page. One human-sized sentence invites the message; the form is secondary but accessible immediately.

### 4. Layout Strategy
**Hero (Section 9.1):** Warm-white. Playfair "Let's talk." 3 lines of Plus Jakarta Sans subtitle. No image.

**Body (Section 9.2, revised):** Two-column on desktop (form left 60%, aside right 40%). On mobile, form above aside.

- **Left (GHL form iframe):** Inject GHL's contact form iframe with inline CSS variables matching the brand. If GHL iframe styling is constrained, wrap in a warm-white card with a 1px wine accent on the top edge. (Absolute ban is greater than 1px side stripes; a 1px full-width top accent is acceptable.)
- **Right (aside):** Response time note. Social links (Instagram, YouTube, LinkedIn, TikTok, Pinterest, email). Office-hours note.

**Footer CTA strip (new):** Small warm-white band. "Not sure what to ask? Take the free quiz first." Teal text link to quiz. Low-pressure off-ramp.

### 5. Key States
- **Default:** GHL iframe loads.
- **Iframe fails to load:** fallback "Email hello@path2lovemastery.com directly."
- **Form submitted:** GHL handles the success state inside the iframe.

### 6. Interaction Model
- Iframe `loading="lazy"`.
- Skip-link targets the form directly.
- Focus ring on "Email hello@..." link passes 3:1 contrast.

### 7. Content Requirements
Confirm social handles are current (spec lists @path2love_alison on IG, @path2love elsewhere). Confirm email address: hello@path2lovemastery.com.

### 8. Impeccable references
`reference/interaction-design.md` (form accessibility), `reference/responsive-design.md` (iframe behaviour on small screens).

### 9. Open Questions
- Correct GHL form embed URL / iframe snippet?
- Confirm social handles and email address.

---

## Cross-Page Canon Fixes (apply before or during build)

These need resolving on existing home.html as well, not just the new pages:

1. **home.html lines 7 and 69:** remove the "over 40" framing. Replace with approved framing from `+/_CORE/01-ICP-CANON.md`.
2. **Meta descriptions sitewide:** audit for banned ICP phrases.
3. **Blog 1 pilot (`3-BLOGS/BLOG_1_PILOT_REWRITE.md`):** audit for the same issues before Blogs 2-11 queue.
4. **Footer (global):** update tagline placement, confirm all 6 social handles.

---

## Build Order

1. **Canon fix pass:** fix home.html age framing first (5-min change). Confirms the build cycle is clean.
2. **quiz.html:** simplest page, validates the design system against a new page without complicated copy.
3. **about.html:** longest copy, highest narrative risk. Done second while style system is fresh.
4. **contact.html:** depends on GHL iframe snippet. Build shell while iframe is being confirmed.
5. **work-with-me.html:** most canon-sensitive. Do last so pricing and LMIQ copy are confirmed fresh against canon.

---

*Next step: hand this brief to `/impeccable craft` to build each page.*
