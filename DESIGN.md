---
name: Source 365 Design System
description: High-contrast digital agency visual system anchored in Source 365 Red, clean matte surfaces, and Inter Tight typography.
colors:
  primary-50: "#fff1f2"
  primary-100: "#ffe4e6"
  primary-200: "#fecdd3"
  primary-300: "#fda4af"
  primary-400: "#fb7185"
  primary-500: "#e11d48"
  primary-600: "#be123c"
  primary-700: "#9f1239"
  primary-800: "#881337"
  logo-red: "#fe001d"
  secondary: "#1a1a1c"
  accent: "#fcfcfc"
  surface-light: "#ffffff"
  surface-subtle-light: "#f9fafb"
  surface-muted-light: "#f4f5f8"
  surface-dark: "#000000"
  surface-card-dark: "#070b10"
  surface-elevated-dark: "#181d26"
  stroke-light: "#e3e7ed"
  stroke-dark: "#202731"
  ns-cyan: "#83e7ee"
  ns-green: "#c6f56f"
typography:
  display:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 500
    lineHeight: 1.2
  title:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  card: "20px"
  media: "16px"
  pill: "9999px"
spacing:
  container-max: "1290px"
  section-y: "100px"
  card-padding: "28px"
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.surface-light}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-600}"
    textColor: "{colors.surface-light}"
  card-surface:
    backgroundColor: "{colors.surface-subtle-light}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  card-surface-dark:
    backgroundColor: "{colors.surface-card-dark}"
    textColor: "{colors.accent}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
---

# Design System — Source 365

## Overview

Source 365 pairs clean architectural white/black canvases with matte tonal cards (`#f9fafb` in light mode, `#070b10` in dark mode), crisp `Inter Tight` typography, and **Source 365 Red** (`#e11d48` / `#be123c` / logo `#fe001d`) as the primary brand accent. High-contrast monochrome structure carries legibility while red marks active state, progress, brand emphasis, and conversion focus.

## Colors

Tokens are defined in [src/styles/variables.css](src/styles/variables.css).

- **Primary (Source 365 Red):**
  - `primary-500` (`#e11d48`): Brand highlight, active indicators, and dark-surface emphasis.
  - `primary-600` (`#be123c`): High-contrast text, links, progress rails, and interactive accents on light backgrounds (`>= 6.3:1` on `#ffffff`).
  - `primary-400` (`#fb7185`): High-contrast text, icons, and progress fills on dark backgrounds (`>= 7.5:1` on `#070b10`).
  - `primary-50` / `primary-100` (`#fff1f2` / `#ffe4e6`): Subtle tinted badges and completed-step icon fills in light mode.
  - Logo red (`#fe001d`): Used inside [public/logo.svg](public/logo.svg).
- **Neutrals & Surfaces:**
  - Light canvas: `#ffffff` (`bg-white`) with matte card surface `#f9fafb` (`bg-background-2`) and secondary section band `#f4f5f8` (`bg-background-3`).
  - Dark canvas: `#000000` (`dark:bg-black`) with matte card surface `#070b10` (`dark:bg-background-8`) and secondary band `#181d26` (`dark:bg-background-7`).
  - Ink: `#1a1a1c` (`text-secondary`) at 100% for headings and 70% for body; `#fcfcfc` (`dark:text-accent`) at 100% / 70% in dark mode.
  - Borders: `#e3e7ed` (`stroke-2`) in light mode, `#202731` (`stroke-6`) in dark mode.
- **Supporting Semantic Accents:**
  - `ns-cyan` (`#83e7ee`): Quiet data/telemetry accents on dark video/analytics surfaces.
  - `ns-green` (`#c6f56f`): High-visibility CTA accent inside dark closing banners.

## Typography

- **Primary Typeface:** `Inter Tight` loaded via `next/font/google` (`--font-inter-tight`).
- **Hierarchy:**
  - Section headings (`<h2>`): Global `h2` scale with `font-medium` (`text-secondary dark:text-accent`), matching [Services.tsx](src/components/home/Services.tsx).
  - Card headings (`<h3>`): `text-heading-5` (`1.5rem`, `line-height: 1.4`) with `font-semibold`.
  - Body text: `text-tagline-1` / `1rem` (`leading-relaxed`) at `70%` ink opacity.
  - Metadata & step counters: `text-tagline-2` / `text-tagline-3` with `tabular-nums` for numbers and indices.

## Layout

- **Container:** `.main-container` (`max-w-[1290px]`, centered with `px-5` and `lp:px-0`). Every section aligns flush to `.main-container` to match the floating navbar pill.
- **Section Rhythm:** `pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]`.
- **Responsive Breakpoints:** Mobile-first single column → `sm:`/`md:` 2-column → `lg:` 3–4 column grids or sticky split-card decks.

## Elevation & Depth

- **Flat Tonal Layering First:** Standard content sections (`Services`, `Our Growth Process`, `Our Work`) rely on flat tonal separation (`bg-background-2` on `bg-white`; `dark:bg-background-8` on `dark:bg-black`) with `shadow-none` rather than heavy drop shadows.
- **Reserved Elevation:** Soft shadows are reserved for floating chrome (`Navbar`, dropdowns) and media-rich dark video cards (`Testimonial`).

## Shapes

- **Cards:** `rounded-[20px]` across service cards, process cards, video cards, and stacked portfolio cards.
- **Inner Media:** `rounded-[16px]` nested cleanly inside `rounded-[20px]` cards.
- **Controls & Pills:** `rounded-full` for primary buttons (`ButtonWithIcon`), filter tabs, and step badges.

## Components

- **Primary CTA (`ButtonWithIcon`):** Pill button (`bg-secondary text-white dark:bg-accent dark:text-secondary`) with circular sliding arrow indicator.
- **Sticky Stack Deck (`PortfolioStackDeck`):** Progressive sticky offsets with scroll-linked subtle scale-back across both desktop and mobile, respecting `prefers-reduced-motion`.
- **Interactive Process Cards (`Steps`):** 4-column flat tonal cards linked to a cumulative red progress rail (`primary-600` / `dark:primary-400`).

## Do's and Don'ts

- **Do** use `primary-600` (light) and `primary-400` (dark) for red text/icons/progress indicators so contrast always exceeds WCAG AA (`>= 4.5:1`).
- **Do** align section headers, filter bars, and card decks flush to `.main-container` (`max-w-[1290px]`).
- **Do** reuse `ButtonWithIcon` for primary navigation CTAs instead of one-off button markup.
- **Don't** reintroduce legacy template purple/violet (`#864ffe`, `#7c31f6`) accents anywhere in UI tokens or glows.
- **Don't** add eyebrow kickers above section headings or fabricate unverified client stats.
