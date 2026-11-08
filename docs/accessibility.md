# Accessibility rules

Every theme targets WCAG 2.2 AA. Some rules are enforced by the build; the rest are checked in design and code review.

Last updated: November 8, 2026

## Checked on every build

| Rule | Minimum | WCAG |
|---|---|---|
| Text on its background | 4.5:1 | 1.4.3 |
| UI parts and icons on their background | 3:1 | 1.4.11 |

Each theme lists its pairs in `tokens/themes/<theme>/pairs.json`. The build fails if any pair, in light or dark mode, falls short. Add a pair whenever a new text or background token is added.

## Built into the tokens

- **Target size:** `target.min` is 24px (2.5.8). `target.touch` is 44px, the goal for anything tapped.
- **Body text:** `font.size.md` is 16px, and body text never goes smaller.
- **Line height:** `font.line-height.body` is 1.5 (1.4.12).
- **Motion:** set `motion.duration.*` to 0ms when the person has turned on reduced motion.

## Checked by people

- Color is never the only signal: status colors always come with a word or icon (1.4.1).
- Focus is visible on every control, and never hidden behind sticky headers (2.4.7, 2.4.11).
- Layouts reflow at 320px wide and survive 200% zoom (1.4.10, 1.4.4).
- Native elements first. Custom widgets follow the WAI-ARIA Authoring Practices pattern for their type.
