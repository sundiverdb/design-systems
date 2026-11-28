# Becoming UX

Mentoring and coaching. Dark only, with neon accents taken from the logo. Headings in Hanken Grotesk, text in IBM Plex Sans.

Last updated: November 27, 2026

![Becoming UX colors](../images/becoming-ux-colors.svg)

## Colors

Becoming UX has one mode, so `tokens/themes/becoming-ux/light.json` holds the dark values and there is no `dark.json`.

| Token | Value | Use |
|---|---|---|
| `action.primary` | neon.cyan #05DDE7 | Main buttons, links, focus ring |
| `action.on-primary` | night.950 #0D0C14 | Text on cyan |
| `action.secondary` | neon.purple #A380F7 | Secondary buttons, highlights |
| `container.primary` | night.800 #201E31 | Cards |
| `background` | night.950 #0D0C14 | Page |
| `surface` | night.900 #171624 | Sections |
| `text.default` | night.50 #F4F2FB | Body text |
| `text.muted` | night.300 #B9B5CC | Captions, labels |

The palette also has neon.pink #FF5CC1 for gradients and accents.

## The neon gradient

The logo gradient runs cyan to purple to pink. Use it for thin lines, gradient text on large headings, and button outlines, never as a fill behind small text. On becomingux.com, buttons are a dark fill with a gradient ring.

Every color in the gradient passes 4.5:1 on the page (the lowest is purple at 6.47:1), so gradient text on large headings is safe.

## Contrast

| Pair | Ratio |
|---|---|
| Text on page | 17.54 |
| Button text on cyan | 11.58 |
| Cyan on section | 10.63 |
| Purple on section | 5.94 |
| Muted text on section | 8.96 |

## Figma

The "Branding for 3 sites" Figma file uses the shared ink base and a slightly different cyan (#15D4E9) for Becoming UX. The live site uses the violet-tinted night base and #05DDE7. These tokens follow the live site.
