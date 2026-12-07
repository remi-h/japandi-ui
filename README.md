# Japandi UI

**A React design system built the way a room is built.**
[ui.remihiguchi.com](https://ui.remihiguchi.com/)

Japandi UI takes Japanese architecture literally. Instead of recolouring a
generic component kit, every piece starts from a real element of a traditional
room and borrows its behaviour as well as its look:

| Component | From | What it does |
| --- | --- | --- |
| `Shoji` 障子 | Paper screens on a kumiko lattice | The base surface. Five real lattice patterns, optional light glowing through. |
| `Tatami` 畳 | Rush mats, always 1 : 2 | A layout of 2, 3, 4½, 6 or 8 mats, laid so four corners never meet. |
| `Fusuma` 襖 | Opaque sliding doors | Tabs whose panels slide along a track. |
| `Noren` 暖簾 | Split shop curtains | Navigation; the current flap hangs longer. |
| `Tokonoma` 床の間 | The display alcove | Holds the one thing on a page that matters. |
| `Hanko` 判子 | Ink seals | Badges, pressed slightly off-true. |
| `Enso` 円相 | The brushed circle | Progress, heavy where the brush lands and left open at the end. |
| `Tategaki` 縦書き | Vertical writing | Text set top-to-bottom, right-to-left. |

Plus the controls you need to build with it — `Button`, `Input`, `Textarea`,
`Label`, `Select`, `Checkbox`, `RadioGroup`, `Dialog`, `Separator` and
`Container` — built on Radix primitives and styled from the same materials.

Colours are traditional materials and dyes (sumi ink, washi paper, hinoki
cypress, igusa rush, ai indigo, bengara red-oxide, shu seal vermilion), with a
warm lamplit dark mode.

## Install

Requires React 19 and Tailwind CSS v4.

```bash
pnpm add @remih/japandi-ui
```

```css
/* your app's stylesheet */
@import "tailwindcss";
@import "@remih/japandi-ui/styles.css";
```

Headings are designed for [Shippori Mincho](https://fonts.google.com/specimen/Shippori+Mincho)
and text for [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New);
load them however you prefer (for example `@fontsource/shippori-mincho`).
Without them, the system falls back to Hiragino / Yu fonts and then serif / sans-serif.

```tsx
import { Button, Shoji, Tatami } from "@remih/japandi-ui"

export function Room() {
  return (
    <Shoji pattern="yokoshige" lit className="p-8">
      <h2 className="font-serif text-xl">Tea at four</h2>
      <Tatami jo={4.5}>
        <p>Guests</p>
        <p>Tea</p>
        <p>Season</p>
        <p>Scroll</p>
        <Button>Enter</Button>
      </Tatami>
    </Shoji>
  )
}
```

Dark mode follows a `.dark` class on any ancestor (usually `<html>`).

## Developing

This repository is both the library (`src/components`, `src/styles/japandi.css`)
and its documentation site (`src/routes`, `src/site`, built with TanStack Start).

```bash
pnpm install
pnpm dev          # documentation site on http://localhost:3000
pnpm test         # vitest — includes a check that every tatami plan is auspicious
pnpm typecheck
pnpm check        # biome lint + format
pnpm build        # documentation site
pnpm build:lib    # the published package, into dist/
```
