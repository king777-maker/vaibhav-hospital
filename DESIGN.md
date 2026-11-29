---
name: Vaibhav Hospital — Care in Motion
description: Motion-driven healthcare website for Vaibhav Hospital, Kalaburagi ("Caring for every stage of life").
colors:
  teal-primary: "#21cdc0"
  teal-clinical: "#0f766e"
  teal-deep: "#0d5e58"
  mint-soft: "#e8f8f6"
  mint-tint: "#def8f6"
  navy-dark: "#0e204d"
  navy-deep: "#213360"
  slate-muted: "#4a5978"
  gold-accent: "#c5a45c"
  gold-text: "#7a5e21"
  off-white: "#f5f7fa"
  white: "#ffffff"
typography:
  display:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "clamp(2.35rem, 4.4vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  display-md:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "3.4rem"
  display-sm:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "3.15rem"
  h1-page:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "2.85rem"
    fontWeight: 600
    lineHeight: 1.1
  h2-lg:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "2.65rem"
  h2:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
  h2-sm:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "2.2rem"
  h3:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "2rem"
  lead:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1.075rem"
  subhead:
    fontFamily: "'Source Serif 4', Georgia, serif"
    fontSize: "1.06rem"
  body:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  sm:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
  caption:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
rounded:
  xs: "6px"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.navy-dark}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy-dark}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
---

## Overview
Vaibhav Hospital's complete website ("Care in Motion — Caring for every stage of life") pairs healthcare clarity and WCAG AA legibility with organic tree-of-life motion choreography across Home, About Us, Specialties (plus 4 individual service pages), Our Doctors, Appointments, Contact Us, and Privacy Notice.

## Colors
- **Medcity-Verified Palette:** `#21CDC0` (accent teal ribbons & active indicators), `#213360` (deep navy primary buttons), `#0E204D` (dark navy headings, philosophy band, and footer), `#DEF8F6` / `#E8F8F6` (soft mint depth), `#F5F7FA` (off-white canvas), and `#FFFFFF` (surfaces).
- **Accessible Ink:** `#0E204D` primary ink (`14.69:1` on `#F5F7FA`), `#4A5978` muted copy (`6.54:1` on `#F5F7FA`), `#0F766E` teal text (`5.00:1+` on `#E8F8F6`), and restrained `#C5A45C` / `#7A5E21` gold echoing the original crest border.

## Typography
- **Display (`Source Serif 4`, weight 600):** Editorial headlines and doctor/hospital wordmarks echoing the crest serif lettering.
- **UI & Body (`Figtree`, weights 400, 500, 600, `tabular-nums`):** Clean sentence-case navigation, clinical copy, and phone numbers.

## Layout
- 4px spatial scale (`4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 96`), sticky transparent-to-solid header, asymmetric editorial hero, GSAP Flip interactive specialty discovery, alternating doctor showcases, and compact dark navy footer.

## Elevation & Depth
- Hairline 1px borders (`rgba(14, 32, 77, 0.1)`) paired with soft neutral shadows (`--vh-shadow-soft`, `--vh-shadow-card`). No neon glows, colored shadows, or radial backdrop blobs.

## Shapes
- Organic canopy arches (`portrait-canopy-frame`, `doctor-arch-frame`), circular uncropped hospital crest, and crisp `8px`/`12px`/`16px` nested control/panel radii.

## Components
- Three-layer token definitions in `src/styles/tokens.css` (`--vh-*` primitives → `--color-*` semantic → `--header-*` / `--btn-*` component tokens) and motion constants in `src/motion/tokens.ts`.

## Do's and Don'ts
- **Do:** Preserve authentic doctor portraits and hospital logo without distortion, floating loops, or overlaid text.
- **Do:** Respect `prefers-reduced-motion: reduce`, route appointments cleanly via `tel:+918951806316`, and keep gallery/reviews hidden until verified assets/testimonials are supplied.
- **Don't:** Invent hospital hours, statistics, extra departments, or online medical forms.
