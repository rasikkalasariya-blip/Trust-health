---
name: "Health Trust"
description: "A calm, trustworthy healthcare website design system built on clinical emerald green, soft sage-mist surfaces, geometric display typography, and pill-shaped interactive controls."
---

## Overview

**Health Trust** (DocuVerse) is a modern healthcare and medical clinic web design system crafted to project clinical authority, warmth, and effortless clarity. Designed for patients booking appointments, browsing specialist directories, and exploring digital care features, it pairs a calm, airy **Corporate / Modern** aesthetic with approachable pill-shaped controls and generous breathing room.

The visual language avoids sterile hospital coldness by grounding crisp white cards on a subtle sage-mist canvas, anchored by a confident medical emerald green for primary actions and trust signals.

## Colors

The palette centers on a deep medical emerald (`#00613A` in light mode, `#7ADAA2` in dark mode) paired with soft sage-tinted neutrals and crisp white card surfaces (`#FFFFFF`). A warm amber accent highlights doctor ratings, while a clear sky-blue tone supports hero imagery backdrops.

- **Primary:** Deep medical emerald for primary CTAs ("Book Appointment", "Submit"), active filter pills, and active pagination states.
- **Secondary & Sage Containers:** Muted forest and soft mint-sage containers (`#C5ECD0` / `#EAEFE8`) used for feature highlight bands, testimonial backgrounds, and secondary surfaces.
- **Surfaces:** Light mode pairs a whisper-soft sage-mist page canvas (`#F6FBF4`) with pure white elevated cards (`#FFFFFF`). Dark mode shifts to deep pine-charcoal surfaces (`#0F1511`) without inverting light mode mechanically.
- **Mode-Agnostic Accents:** `rating-amber` (`#F59E0B`) for 5-star review badges and `hero-sky` (`#7FAFD4`) for editorial hero banner backdrops.

```yaml
colors:
  rating-amber: "#F59E0B"
  hero-sky: "#7FAFD4"
  light:
    primary: "#00613A"
    on-primary: "#FFFFFF"
    primary-container: "#0D7C4D"
    on-primary-container: "#B7FFD0"
    secondary: "#436650"
    on-secondary: "#FFFFFF"
    secondary-container: "#C5ECD0"
    on-secondary-container: "#496C56"
    tertiary: "#8D383B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#AC4F52"
    on-tertiary-container: "#FFEAE9"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F6FBF4"
    on-background: "#181D19"
    surface: "#F6FBF4"
    surface-dim: "#D6DBD5"
    surface-bright: "#F6FBF4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F5EE"
    surface-container: "#EAEFE8"
    surface-container-high: "#E5EAE3"
    surface-container-highest: "#DFE4DD"
    on-surface: "#181D19"
    surface-variant: "#DAE6DA"
    on-surface-variant: "#3E4941"
    outline: "#6E7A71"
    outline-variant: "#BECABF"
    inverse-surface: "#2C322D"
    inverse-on-surface: "#EDF2EB"
    inverse-primary: "#7ADAA2"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#7ADAA2"
    on-primary: "#003920"
    primary-container: "#0D7C4D"
    on-primary-container: "#B7FFD0"
    secondary: "#AACFB5"
    on-secondary: "#153724"
    secondary-container: "#2C4E39"
    on-secondary-container: "#99BEA4"
    tertiary: "#FFB3B3"
    on-tertiary: "#5E141B"
    tertiary-container: "#AC4F52"
    on-tertiary-container: "#FFEAE9"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F1511"
    on-background: "#DFE4DD"
    surface: "#0F1511"
    surface-dim: "#0F1511"
    surface-bright: "#353A36"
    surface-container-lowest: "#0A0F0C"
    surface-container-low: "#181D19"
    surface-container: "#1C211D"
    surface-container-high: "#262B27"
    surface-container-highest: "#313632"
    on-surface: "#DFE4DD"
    surface-variant: "#3E4941"
    on-surface-variant: "#BECABF"
    outline: "#88948A"
    outline-variant: "#3E4941"
    inverse-surface: "#DFE4DD"
    inverse-on-surface: "#2C322D"
    inverse-primary: "#006D42"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-family pairing balances geometric authority with clinical legibility. **Alata** anchors hero banners and section headlines with crisp geometric proportions. **Instrument Sans** handles all UI controls, doctor bios, navigation links, and form inputs with open counters and high legibility at small sizes. **Red Hat Mono** formats appointment times, clinic codes, and numerical metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 70px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Alata"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 54px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Alata"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The website uses a **Fixed-Max-Width Grid** (`1240px` max container) on desktop viewports (`>= 1024px`) and a **Fluid Grid** on tablet (`768px`) and mobile (`< 768px`). Doctor directories reflow from a 3-column grid on desktop to 2 columns on tablet and 1 column on mobile. Feature highlights use a 4-column row on desktop collapsing to 2x2 on tablet and stacked on mobile.

Spacing follows a strict `4px` base unit (`8px` primary rhythm). Internal component padding (`gutter-sm`, `gutter-md`) stays distinct from page-level section gaps (`section`, `section-lg`) so cards feel self-contained and sections breathe.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies primarily on **tonal surface layering** and **low-contrast hairline borders** (`outline-variant` at subtle opacity) rather than heavy drop shadows. Doctor profile cards and feature cards sit on `surface-container-lowest` (`#FFFFFF`) against `surface` (`#F6FBF4`) or `surface-container` (`#EAEFE8`), separated by crisp `1px` borders and an ultra-diffused ambient shadow (`0 4px 20px rgba(0, 33, 17, 0.04)`) on hover or featured cards. Translucent glassmorphism (`backdrop-blur-md` over white at 80% opacity) is reserved for hero overlay pills such as "Schedule Meeting".

## Shapes

Rounded geometry softens the clinical domain and makes interactive controls feel inviting. Primary CTAs, filter chips, search bars, and pagination buttons are full pills (`9999px`). Cards and hero banners use generous `16px` (`lg`) to `24px` (`xl`) radii, while inner portrait thumbnails use `12px` (`md`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, reassuring, and purposeful. Hover and filter transitions respond quickly (`150ms`) so directory browsing feels responsive, while modal or drawer entrances decelerate smoothly (`250ms`). All animations use `transform` and `opacity` only and respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, reassuring, and clear. Speak like an attentive care coordinator—never alarmist, never overly casual.
- **Capitalisation:** Title Case for navigation items, doctor specialties, and primary CTA buttons ("Book Appointment", "View Details"); Sentence case for section subtitles, bios, testimonials, and form helper text.
- **Terminology:** Use "Book Appointment" consistently for scheduling (avoid "Reserve" or "Order"); use "Specialists" or "Doctors" rather than "Providers".
- **Button and action labels:** Action-oriented verb phrases ("Book Appointment", "Schedule Meeting", "View Details", "Submit").
- **Empty, loading, and error states:** When a specialty filter yields no doctors, show a calm message ("No specialists available in this category right now") with a single "Show All Doctors" pill reset. Form errors name the missing field and how to fix it inline.
- **Numbers, dates, and units:** Ratings use one decimal place (`4.9`), appointment times use 12-hour format with AM/PM (`10:30 AM`), and office hours use en-dashes (`Monday – Friday, 11 AM – 2 PM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
