# Usable Health Suite

The theme for the Migraine, Glucose, Diet, Sleep and Exercise trackers. Light and dark, taken from `packages/ui/src/theme.ts` in the health-suite repo.

Last updated: November 8, 2026

## Brand color

`color.blue.600` (#2D5DA6) is the brand blue, carried over from the migraine app. White text on it is 6.5:1.

## In use

The semantic colors on a sample screen, in light and dark mode, with each status tone's contrast ratio.

![Usable Health Suite colors on a sample Log a migraine card, light and dark mode, with the five status tones and their contrast ratios](../images/app-suite-colors.svg)

## Semantic colors

| Token | Light | Dark | Use |
|---|---|---|---|
| `color.action.primary` | #2D5DA6 | #A9C4F0 | Main buttons and links |
| `color.action.on-primary` | #FFFFFF | #0E2A55 | Text on main buttons |
| `color.action.secondary` | #4A6488 | #B4C6E0 | Secondary actions |
| `color.container.primary` | #DCE6F7 | #1E3F73 | Highlighted areas |
| `color.background` | #F5F7FA | #111418 | Page background |
| `color.surface` | #FFFFFF | #1A1E24 | Cards and sheets |
| `color.text.default` | #1A1E24 | #ECEFF3 | Body text (new; theme.ts used the Paper default) |
| `color.text.muted` | #4A5260 | #C3C8D2 | Secondary text |

## Status tones

Each status has a background and a text color, and always comes with a word or icon.

| Tone | Meaning in the apps |
|---|---|
| good | Low severity, good sleep or energy |
| warn | Middle of the range |
| alert | High severity, poor quality |
| info | Neutral information |
| neutral | No judgment |

## Next step

Switch `packages/ui/src/theme.ts` to import from `build/js/app-suite-light.js` and `app-suite-dark.js`, so the app and the docs share one source.
