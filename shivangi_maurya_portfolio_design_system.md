---
name: "Nocturne Amethyst Portfolio"
description: "A dark-purple engineering portfolio system pairing deep plum surfaces, soft violet gradients, rounded cards with subtle hover glow, and clean geometric typography."
---

## Overview

Nocturne Amethyst is a dark-mode-first portfolio design system crafted for a Cloud, DevOps, and AI engineer. It balances technical authority with approachable warmth: deep obsidian-plum surfaces ground the canvas, soft violet-to-lavender gradients create atmospheric depth without visual noise, and rounded cards respond to hover with a restrained purple glow.

The audience includes technical recruiters, engineering managers, and open-source collaborators evaluating cloud infrastructure, CI/CD automation, and applied AI work.

## Colors

The palette derives from deep plum (`#642D5E`) and dusty lavender (`#80719E`), producing high-contrast dark surfaces with luminous lavender-pink (`#F7B0EA`) and soft violet (`#D0BEF0`) accents.

- **Primary (`#F7B0EA` dark / `#4A1646` light):** High-emphasis actions, primary buttons, and active section highlights.
- **Secondary (`#D0BEF0` dark / `#655782` light):** Skill tags, supporting badges, and secondary interactive elements.
- **Surface & Containers:** Layered dark plum neutrals (`#171215` to `#393337`) establish clear card elevation without harsh borders.

```yaml
colors:
  light:
    primary: "#4A1646"
    on-primary: "#FFFFFF"
    primary-container: "#642D5E"
    on-primary-container: "#DD98D0"
    secondary: "#655782"
    on-secondary: "#FFFFFF"
    secondary-container: "#DECCFF"
    on-secondary-container: "#62547F"
    tertiary: "#1F3100"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#314903"
    on-tertiary-container: "#9BB968"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF7F9"
    on-background: "#1F1A1E"
    surface: "#FFF7F9"
    surface-dim: "#E2D7DC"
    surface-bright: "#FFF7F9"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FCF1F6"
    surface-container: "#F6EBF0"
    surface-container-high: "#F0E5EA"
    surface-container-highest: "#EBE0E5"
    on-surface: "#1F1A1E"
    surface-variant: "#EFDEE8"
    on-surface-variant: "#4F434B"
    outline: "#81737C"
    outline-variant: "#D3C2CC"
    inverse-surface: "#352F33"
    inverse-on-surface: "#F9EEF3"
    inverse-primary: "#F7B0EA"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#F7B0EA"
    on-primary: "#501B4B"
    primary-container: "#642D5E"
    on-primary-container: "#DD98D0"
    secondary: "#D0BEF0"
    on-secondary: "#362951"
    secondary-container: "#50426C"
    on-secondary-container: "#C1B0E1"
    tertiary: "#B2D17E"
    on-tertiary: "#233600"
    tertiary-container: "#314903"
    on-tertiary-container: "#9BB968"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#171215"
    on-background: "#EBE0E5"
    surface: "#171215"
    surface-dim: "#171215"
    surface-bright: "#3E373B"
    surface-container-lowest: "#110D10"
    surface-container-low: "#1F1A1E"
    surface-container: "#231E22"
    surface-container-high: "#2E282C"
    surface-container-highest: "#393337"
    on-surface: "#EBE0E5"
    surface-variant: "#4F434B"
    on-surface-variant: "#D3C2CC"
    outline: "#9B8D96"
    outline-variant: "#4F434B"
    inverse-surface: "#EBE0E5"
    inverse-on-surface: "#352F33"
    inverse-primary: "#854A7C"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A clean modern pairing: **Outfit** delivers crisp geometric authority for headings and UI labels, **Lato** provides warm, effortless legibility for project descriptions and bio copy, and **Source Code Pro** anchors technical stack tags, graduation metadata, and infrastructure terms.

```yaml
typography:
  display-lg:
    fontFamily: "Outfit"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Outfit"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Outfit"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Outfit"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Outfit"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Outfit"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Outfit"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Outfit"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Outfit"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Outfit"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop web layout uses a **Fixed-Max-Width Container** (`max-w-6xl`, 1152px) centered with generous horizontal padding and a 12-column CSS Grid. Sections are separated by wide vertical rhythm (`64px`–`96px`) so each band—Hero, About, Skills, Projects, Internships, Contact—breathes independently. On smaller viewports (`< 768px`), multi-column grids collapse cleanly to a single column and display headlines step down to `-mobile` tokens.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`), paired with subtle translucent borders (`outline-variant` at low opacity) and soft radial purple gradients behind key focal areas. Interactive cards feature a **subtle purple glow on hover** achieved through a soft tinted shadow and a gentle border-tint shift, avoiding heavy drop shadows or harsh neon outlines.

## Shapes

Cards, skill groups, and containers use generous rounded corners (`16px`–`24px`) for a modern, approachable feel. Buttons and technology chips use pill (`9999px`) or soft rounded (`12px`) radii. Nested badges inside `16px`-padded cards step down to `8px` or `9999px` so inner and outer radii stay concentric.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and responsive. Hovering a project or skill card transitions `transform` (a gentle `-2px` lift), border color, and subtle purple shadow glow over `200ms`. Button presses land within `120ms`. Animations strictly target `transform`, `opacity`, `border-color`, and `box-shadow`—never layout properties—and respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Confident, concise, and engineering-grounded. Describe systems by what they automate, scale, or solve—avoid hype words.
- **Capitalisation:** Sentence case for descriptions and section subheads; Title Case for project names, roles, and primary navigation links.
- **Button and action labels:** Action-oriented and direct (`View GitHub`, `Get in Touch`, `Send Email`).
- **Numbers & dates:** Use consistent four-digit years (`2027`) and clear duration ranges (`Jun 2025 – Aug 2025`) with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
