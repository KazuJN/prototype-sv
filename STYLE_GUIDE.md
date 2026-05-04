# SHEIN VERSE — UI Style Guide

This guide describes the **current** prototype skin: **flat, square, black actions**, tight horizontal padding. Reference PDFs in `../References` informed early colour extraction; the live app uses a **monochrome** control set (no red CTAs).

## Design principles (current)

1. **Flat**: no drop shadows; product/collection tiles have **no** card border or box.
2. **Square**: **0** border-radius on controls, media, and sheet chrome unless noted.
3. **Black actions**: primary buttons are **black fill / white label**; navigation “active” is **bold black**, not colour accent.
4. **Tight gutters**: `--sv-space-gutter: 4px` for shell padding; extra **`--sv-space-below-search`** gap under the header search.

## Foundations — CSS variables (`tokens.css`)

| Variable | Value | Usage |
|----------|-------|--------|
| `--sv-color-bg` | `#FFFFFF` | Canvas |
| `--sv-color-text` | `#000000` | Copy, strokes |
| `--sv-color-muted` | `#5C5C5C` | Secondary text |
| `--sv-color-border` | `#EBEBEB` | Hairlines (nav top, sheet top, promote separator) |
| `--sv-color-border-strong` | `#DCDCDC` | Inputs |
| `--sv-color-button` | `#000000` | Primary button fill |
| `--sv-color-button-pressed` | `#333333` | Primary hover |
| `--sv-color-on-button` | `#FFFFFF` | Text on primary button |
| `--sv-color-surface-elevated` | `#FAFAFA` | Image placeholder / subtle chip fill |
| `--sv-radius` | `0` | All corners |
| `--sv-space-gutter` | `4px` | Horizontal page padding + sheet padding |
| `--sv-space-below-search` | `14px` | Space below search bar before content |
| `--sv-focus-ring` | black double ring | Input focus |

## Components

- **Product / collection “cards”**: image + text only; no bounding box.
- **Buttons**: square; **primary** = black; **secondary** = white with black border; **ghost** = text.
- **PDP sheet**: top **hairline** border only; **no** elevation shadow; hero image square corners.
- **Promote block**: **border-top** separator only; no rounded panel box.

## Maintenance

Adjust **`tokens.css`** first; avoid hard-coded colours in TSX.
