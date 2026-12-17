---
name: wanrif Portfolio — Pop Art
description: The portfolio as a comic book. Bilingual, light and dark.
colors:
  paper: '#FFFDF4'
  ink: '#141414'
  panel: '#FFFFFF'
  yellow: '#FFD400'
  red: '#D7141A'
  blue: '#1746C9'
  cyan: '#00B8F0'
  pink: '#FF5FA8'
  on-accent: '#141414'
  paper-dark: '#17123A'
  panel-dark: '#251E5C'
  ink-dark: '#FFF6D8'
  shadow-dark: '#FF5FA8'
typography:
  display:
    fontFamily: 'Bangers, Impact, sans-serif'
    fontSize: 'clamp(2.75rem, 9vw, 7rem)'
    fontWeight: 400
    lineHeight: 0.95
  panel-title:
    fontFamily: 'Bangers, Impact, sans-serif'
    fontSize: 'clamp(1.75rem, 3vw, 2.25rem)'
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: 'Archivo, system-ui, sans-serif'
    fontSize: 'clamp(1rem, 1.2vw, 1.125rem)'
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'Archivo, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 700
  code:
    fontFamily: 'JetBrains Mono, ui-monospace, monospace'
    fontSize: '0.875rem'
rounded:
  panel: '0px'
  sticker: '999px'
spacing:
  gutter-mobile: '1rem'
  gutter-desktop: '1.5rem'
  section: 'clamp(3rem, 8vw, 6rem)'
---

# Design System: wanrif Portfolio — Pop Art

## Overview

**Creative north star: the portfolio is a comic book.** The hero is the cover,
work experience is a panel strip, each project is a four-panel story, and
contact is the back cover.

Pop Art grew out of comic printing and product packaging, so the system uses
heavy ink outlines, Ben-Day dots, flat print colors, and speech bubbles.

The goal does not change: recruiters and clients should quickly believe that
Redwan can own a product end to end. Decoration never gets in the way of reading
that.

This replaces the previous terminal/OS identity.

## Colors

| Token    | Light     | Dark      | Use                              |
| -------- | --------- | --------- | -------------------------------- |
| `paper`  | `#FFFDF4` | `#17123A` | Page background                  |
| `panel`  | `#FFFFFF` | `#251E5C` | Neutral panel fill               |
| `ink`    | `#141414` | `#FFF6D8` | Text and outlines                |
| `shadow` | `#141414` | `#FF5FA8` | Offset shadows                   |
| `yellow` | `#FFD400` | same      | Hero, highlights, primary button |
| `red`    | `#D7141A` | same      | Status, strong accent            |
| `blue`   | `#1746C9` | same      | Backend panels, light-mode links |
| `cyan`   | `#00B8F0` | same      | Frontend panels, dark-mode links |
| `pink`   | `#FF5FA8` | same      | Stickers and speech bubbles      |

**Text on color**

- Use white text only on `red` and `blue`.
- Use `on-accent` (`#141414`) on `yellow`, `cyan`, and `pink`, in both themes.
- Do not use `yellow`, `cyan`, or `pink` as text color on light `paper`.
- On dark `paper`, links use `cyan`. `blue` text is too faint there, and `red`
  is for large text only.

## Typography

- **Bangers** for the name, section headings, and panel titles. Short text only.
- **Archivo** for everything people read: paragraphs, buttons, chips, metadata.
- **JetBrains Mono** for code only.

Keep body lines to about 70 characters. Self-host all three fonts. The old
Franchise files can be removed.

## Layout

- Single column container, `max-width: 72rem`.
- Section order: Hero, Experience, Projects, Skills, Now and Philosophy,
  Contact.
- Panels sit on a grid with a 16px gutter on mobile and 24px on desktop.
- Every grid collapses to one column on mobile, keeping reading order.
- Ben-Day dots appear on the hero and section headers, never behind paragraphs.

## Elevation and Shapes

- Depth comes from hard offset shadows: `3px 3px 0` (small), `6px 6px 0`
  (panel). No blur.
- Outlines are `3px solid` on panels and `2px solid` on chips.
- Panels have square corners. Only stickers and chips are pills.

## Tokens (Tailwind v4)

```css
@theme {
  --color-paper: #fffdf4;
  --color-panel: #ffffff;
  --color-ink: #141414;
  --color-shadow: #141414;
  --color-on-accent: #141414;
  --color-yellow: #ffd400;
  --color-red: #d7141a;
  --color-blue: #1746c9;
  --color-cyan: #00b8f0;
  --color-pink: #ff5fa8;

  --font-display: 'Bangers', Impact, sans-serif;
  --font-sans: 'Archivo', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --shadow-pop-sm: 3px 3px 0 var(--color-shadow);
  --shadow-pop: 6px 6px 0 var(--color-shadow);

  --radius-panel: 0px;
  --radius-sticker: 999px;
}

@layer base {
  .dark {
    --color-paper: #17123a;
    --color-panel: #251e5c;
    --color-ink: #fff6d8;
    --color-shadow: #ff5fa8;
  }
}

@utility panel {
  border: 3px solid var(--color-ink);
  box-shadow: var(--shadow-pop);
}

@utility benday {
  background-image: radial-gradient(
    color-mix(in srgb, var(--color-ink) 22%, transparent) 1.5px,
    transparent 1.6px
  );
  background-size: 10px 10px;
}
```

## Components

| Component      | Look                                                       | Behavior                                                       |
| -------------- | ---------------------------------------------------------- | -------------------------------------------------------------- |
| Button         | `yellow` or `panel` fill, ink outline, `shadow-pop-sm`     | On press: moves 3px, shadow disappears                         |
| ComicPanel     | Flat color block with a caption box in the corner          | Static                                                         |
| SkillChip      | Pill with 2px outline                                      | No animation                                                   |
| SpeechBubble   | Bubble with a tail, for intro and calls to action          | Static                                                         |
| Starburst      | "In progress" and "Open for work" labels                   | Appears once                                                   |
| ProjectCover   | Screenshot with halftone, title in Bangers                 | Opens the four panels: Problem, Architecture, Stack, Tradeoffs |
| Navbar         | Solid bar with text links, language and theme toggles      | Sticky; full menu on mobile                                    |
| CommandPalette | Panel with `shadow-pop`                                    | Cmd/Ctrl + K, arrows, Enter, Esc                               |
| Focus ring     | 3px outline, 3px offset; `blue` in light, `yellow` in dark | On every interactive element                                   |

## Motion

- One main moment: on load, the cover panels "print" in one by one, in under 1
  second, without blocking content. No boot screen.
- All other motion answers an action, such as pressing a button or opening a
  case study.
- Respect `prefers-reduced-motion`.
- Use `framer-motion` only. Remove GSAP.

## Do's and Don'ts

**Do**

- Keep colors flat.
- Keep English and Indonesian strings in sync.
- Check every component in both themes.
- Keep the accent colors purposeful: one dominant color per panel.

**Don't**

- Use gradients, blurred shadows, or glass effects.
- Set paragraphs in Bangers.
- Add skill percentages or progress bars.
- Invent testimonials, metrics, or client names.
- Use characters or artwork from existing comics or artists.
