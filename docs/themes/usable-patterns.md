# Usable Patterns

Accessibility testing, usability and design, in English and French. Dark first, to match usablepatterns.net, with a light mode for print, email and documents.

Last updated: November 22, 2026

![Usable Patterns colors in dark and light mode](../images/usable-patterns-colors.svg)

## Colors

| Token | Dark | Light | Use |
|---|---|---|---|
| `action.primary` | orange.500 #FF5500 | orange.700 #B83D00 | Main buttons, eyebrows, the logo accent |
| `action.on-primary` | ink.950 #0B0D10 | neutral.0 #FFFFFF | Text on orange. Never white on #FF5500. |
| `action.secondary` | sky.500 #00AAFF | sky.700 #0070A8 | Links, secondary buttons |
| `background` | ink.950 #0B0D10 | neutral.0 #FFFFFF | Page |
| `surface` | ink.900 #161A20 | neutral.50 #F5F7FA | Cards and panels |
| `text.default` | ink.50 #F3F4F6 | ink.950 #0B0D10 | Body text |
| `text.muted` | ink.300 #B4BAC4 | neutral.600 #4A5260 | Secondary text |

The ink darks come from the live site. They give the brand orange and blue more contrast than the app neutrals do.

## Type

Headings in Hanken Grotesk, text in IBM Plex Sans. The scale matches the Figma text styles: Display 72, H1 48, H2 32, H3 24, Body Large 20, Body 16, Small 14, Label 13 (uppercase).

## Logo and brand rules

The logo set, clear space, minimum sizes and don'ts live in the Figma file "Branding for 3 sites", on the usable patterns page.

- Hexagons are always upright (pointy-top).
- The honeycomb stays orange on every background; only the wordmark flips between white and ink.
- Number steps and label states so color is never the only cue.
- Dark text on solid orange.

## Known gap

The CSS build makes light the default and switches to dark with the system setting. usablepatterns.net should always be dark, so set `data-theme="dark"` on `<html>` until the build learns a per-theme default.
