---
name: farmv-trust-ui
description: Use this skill whenever working on the FarmV website (farmv.in) UI — landing page, dashboard, forms, or any new section. Ensures the design reads as a trustworthy, professional agri-tech startup rather than a generic AI/SaaS template. Trigger on any request to build, redesign, or add to FarmV's frontend, including "make the UI good", "redesign hero", "add a section", "make it look trustworthy/professional", or any .html/.jsx/.tsx work under the FarmV project.
---

# FarmV Trust UI Skill

Goal: every screen should make a farmer, investor, or partner feel "this is a real, serious company," not "this is a generic AI landing page." Specificity and restraint build trust. Buzzwords, gradients, and stock photography destroy it.

Apply this skill to every page/component you touch. If a rule below conflicts with a one-off user instruction in chat, the user's explicit instruction wins — but flag the conflict.

---

## 1. Design Tokens (use these, don't invent new ones)

**Color**
```
--color-bg:        #FAF8F3   /* warm off-white, not pure white */
--color-surface:   #FFFFFF
--color-text:      #1F2A1D   /* near-black with green undertone */
--color-muted:     #5C6B57
--color-primary:   #2F5D34   /* deep farm green — headings, nav, primary buttons */
--color-primary-hover: #244A29
--color-accent:    #C97A2B   /* soil/amber — CTAs, highlights, use sparingly */
--color-border:    #E4DFD3
--color-success:   #3A7D44
--color-warning:   #B8862B
--color-error:     #B3413A
```
Never use purple/blue SaaS gradients. No neon. No pure black (#000) or pure white (#FFF) as large fields — always the warm-tinted versions above.

**Typography**
- Headings: Manrope or Sora, weight 600–700
- Body: Inter, weight 400–500
- Scale: 14 / 16 / 18 / 24 / 32 / 48 / 64px — don't introduce sizes outside this scale
- Line height: 1.5 body, 1.15 headings
- Max line length for paragraphs: ~65-75 characters (`max-width: 65ch`)

**Spacing**
- 4px base unit. Use only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Section vertical padding: 96px desktop / 48px mobile minimum

**Radius & elevation**
- Cards/inputs: 8px radius
- Buttons: 6px radius
- Shadows: one subtle level only — `0 2px 8px rgba(31,42,29,0.08)`. Never stack multiple shadow layers.

---

## 2. Page structure (landing page)

Build/order sections exactly like this unless told otherwise:

1. **Nav** — logo left, 4-5 links max, one filled CTA button right. Sticky, becomes solid bg on scroll.
2. **Hero** — one concrete headline (what it does + who it's for, not "Revolutionizing Agriculture"), one supporting sentence, ONE primary CTA button, real farm/farmer photo (not stock-looking AI imagery). No secondary CTA competing for attention.
3. **Proof strip** — logos of partners/pilots/investors, or 3 hard numbers (farmers onboarded, acres covered, states active). If no real data exists yet, replace with founder credibility, not fabricated stats. Never invent numbers.
4. **Problem** — plain-language statement of the farmer's actual pain point. No jargon.
5. **How it works** — 3-4 numbered steps, icon + short label + one line, laid out horizontally on desktop / stacked on mobile. Not a wall of paragraph text.
6. **Product detail** — feature cards or alternating image/text blocks, one clear benefit per block.
7. **Testimonial / case study** — real quote with name, role, location if available. If unavailable, omit this section entirely rather than faking one.
8. **Team / founder story** — photos, names, one-line credibility (agri background, prior experience).
9. **Final CTA** — restate the offer, one button.
10. **Footer** — real address, phone, email, social links, and legal links. A thin footer with no contact info reads as untrustworthy.

---

## 3. Component rules

- **Buttons**: exactly two variants — primary (filled, `--color-primary` or `--color-accent`) and secondary (outline). Every button needs visible hover, focus-visible, and disabled states.
- **Forms**: every input has a visible label (not placeholder-only), inline validation with specific error text ("Enter a valid phone number," not "Invalid input"), and a clear loading state on submit.
- **Cards**: consistent padding (24px), consistent border or shadow — pick one, not both.
- **Images**: never use generic stock photos of "AI/tech" (glowing circuits, floating holograms). Use real or realistic farm/crop/people photography. Fixed aspect ratios to prevent layout shift.
- **Icons**: one icon set only (e.g., Lucide). Don't mix icon styles.

---

## 4. Copywriting rules (apply even when writing UI copy, not just code)

- Replace vague claims ("cutting-edge AI," "revolutionizing," "empowering") with specific ones ("crop advisory," "price alerts for 12 mandis," "soil data from 3 sensors").
- Every stat on the page must be real or explicitly marked as a projection/target. Never fabricate metrics.
- Microcopy on buttons should say the action, not "Learn More" everywhere — e.g. "Get a Demo," "Talk to Us," "See Pricing."

---

## 5. Technical quality bar

- Mobile-first. Test at 375px width before desktop — most farmers/buyers in India will view on mobile.
- No layout shift: images and embeds need explicit width/height or aspect-ratio CSS.
- Favicon, proper OG image (1200x630) that actually renders a real preview when the link is shared — verify this, don't assume.
- All interactive elements keyboard-navigable with visible focus rings.
- Lighthouse targets: Performance ≥85, Accessibility ≥95 on the built page.

---

## 6. Before marking any UI task done, self-check:

- [ ] Does any section use a fabricated stat, fake testimonial, or fake logo? → remove or flag to user.
- [ ] Any purple/blue gradient, neon color, or generic "AI hologram" imagery snuck in? → replace per token palette.
- [ ] Is there more than one primary CTA competing in the hero? → cut to one.
- [ ] Does the footer have real contact info?
- [ ] Does it look OK at 375px width?

If any check fails, fix it before presenting the result to the user.