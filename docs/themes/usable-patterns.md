# Usable Patterns

Accessibility testing, usability and design, in English and French. Dark first, to match usablepatterns.net, with a light mode for print, email and documents.

Last updated: December 23, 2026

![Usable Patterns colors in dark and light mode](../images/usable-patterns-colors.svg)

## Colors

| Token | Dark | Light | Use |
|---|---|---|---|
| `action.primary` | sky.500 #00AAFF | sky.700 #0070A8 | Main buttons, links |
| `action.on-primary` | ink.950 #0B0D10 | neutral.0 #FFFFFF | Text on buttons. Never white on #00AAFF. |
| `action.secondary` | sky.500 #00AAFF | sky.700 #0070A8 | Outlined buttons |
| `accent.emphasis` | orange.500 #FF5500 | orange.700 #B83D00 | Eyebrow labels |
| `accent.shape` | orange.500 #FF5500 | orange.500 #FF5500 | The logo accent and card top bars |
| `background` | ink.950 #0B0D10 | neutral.0 #FFFFFF | Page |
| `surface` | ink.900 #161A20 | neutral.50 #F5F7FA | Cards and panels |
| `text.default` | ink.50 #F3F4F6 | ink.950 #0B0D10 | Body text |
| `text.muted` | ink.300 #B4BAC4 | neutral.600 #4A5260 | Secondary text |

The ink darks come from the live site. They give the brand orange and blue more contrast than the app neutrals do.

## Why buttons are blue

Orange buttons were overwhelming next to the orange logo and labels. Since December 2026 blue means "you can click this" and orange is the brand color. That matches the live site.

## Type

Headings in Hanken Grotesk, text in IBM Plex Sans. The scale matches the Figma text styles: Display 72, H1 48, H2 32, H3 24, Body Large 20, Body 16, Small 14, Label 13 (uppercase).

## Logo and brand rules

The logo set, clear space, minimum sizes and don'ts live in the Figma file "Branding for 3 sites", on the usable patterns page.

- Hexagons are always upright (pointy-top).
- The honeycomb stays orange on every background; only the wordmark flips between white and ink.
- Number steps and label states so color is never the only cue.
- Dark text on solid orange and on solid blue.

## Known gap

The CSS build makes light the default and switches to dark with the system setting. usablepatterns.net should always be dark, so set `data-theme="dark"` on `<html>` until the build learns a per-theme default.
