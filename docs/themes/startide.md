# startide.net

Dave's portfolio. Dark by default, with a light mode the visitor can switch to. The same rules as the other themes: headings in Hanken Grotesk, text in IBM Plex Sans.

Last updated: December 23, 2026

![startide.net colors in light and dark mode](../images/startide-colors.svg)

## Colors

| Token | Dark | Light | Use |
|---|---|---|---|
| `action.primary` | sky.500 #00AAFF | sea.700 #0069A8 | Links, buttons |
| `action.on-primary` | ink.950 #0B0D10 | neutral.0 #FFFFFF | Text on buttons |
| `action.secondary` | sky.500 #00AAFF | sea.700 #0069A8 | Outlined buttons |
| `accent.emphasis` | orange.500 #FF5500 | sea.700 #0069A8 | Eyebrow labels |
| `accent.shape` | orange.500 #FF5500 | orange.500 #FF5500 | Card top bars and image borders only |
| `container.primary` | ink.800 #1D232B | neutral.150 #E8EAEE | Cards, the featured card |
| `background` | ink.950 #0B0D10 | neutral.0 #FFFFFF | Page |
| `surface` | ink.900 #161A20 | ink.50 #F3F4F6 | Sections |
| `text.default` | ink.50 #F3F4F6 | neutral.975 #14171C | Body text |
| `text.muted` | ink.300 #B4BAC4 | neutral.650 #4B5563 | Captions, labels |

## Why links and buttons are blue

Blue means "you can click this" in both modes, the same as Usable Patterns. Orange is the brand color. In dark mode it also carries eyebrow labels.

Bright #FF5500 is only 3.2:1 on white, and any orange dark enough to pass 4.5:1 looks brown. So light mode splits the job: blue #0069A8 for anything people read or click (5.86:1 on white), and bright orange for shapes only, which need 3:1.

- Orange never carries small text in light mode.
- In dark mode, orange eyebrow labels are 6.07:1 on the page and blue links are 7.59:1.
- Dark text on blue buttons in dark mode (7.59:1), white text in light mode (5.86:1).

## Contrast

| Pair | Dark | Light |
|---|---|---|
| Text on page | 17.68 | 17.96 |
| Button text on its fill | 7.59 | 5.86 |
| Links on section | 6.81 | 5.32 |
| Eyebrow label on section | 5.45 | 5.32 |
| Muted text on section | 8.95 | 6.87 |
| Orange shapes on page (3:1 needed) | 6.07 | 3.21 |

## On the site

The live site uses WordPress palette slugs that map to these tokens: `base` = background, `contrast` = text.default, `accent-1` = accent.emphasis (and action.primary in light mode), `accent-2` = surface, `accent-3` = container.primary, `accent-4` = text.muted. The full story of how light and dark mode work is in the project notes, "Light and dark mode on startide.net".

## Known gap

Like Usable Patterns, the site defaults to dark, but the CSS build defaults to light. Set `data-theme` on `<html>` (the site's toggle already does).

## Figma

The "Branding for 3 sites" Figma file matches these tokens, with one difference: its light mode uses orange for `accent/emphasis`, while the live site and this repo use blue. Its Brand collection has a "Startide Dark" mode (blue #00AAFF for controls, orange #FF5500 for emphasis) and a "Startide Light" mode (blue #0069A8 for controls, white page). The earlier cyan direction (#01AEEF, #1B7AEE) was retired on November 27, 2026: its blue failed 4.5:1 on cards, and the cyan failed on white (2.5:1). Those two primitives are still in the file, unused.
