# Accessible by default, in every layer

One rule set for every theme: Usable Patterns, startide.net, Becoming UX and the Usable Health Suite. Each layer catches what the one before it can't, so accessibility never depends on someone remembering it.

Last updated: December 23, 2026

Target: WCAG 2.2 AA, mapped to EN 301 549 for work in Europe and to Section 508 in the US.

![Accessible by default, in every layer: tokens, components, patterns and content, testing, governance](images/accessible-by-default.png)

## 1. Tokens: checked by the build

| Rule | Minimum | WCAG |
|---|---|---|
| Text on its background | 4.5:1 | 1.4.3 |
| Controls, focus rings and meaningful shapes on their background | 3:1 | 1.4.11 |

Each theme lists its pairs in `tokens/themes/<theme>/pairs.json`. The build fails if any pair, in light or dark mode, falls short. Add a pair whenever you add a text or background token.

Also built into the tokens:

- **Target size:** `target.min` is 24px (2.5.8). `target.touch` is 44px, the goal for anything tapped.
- **Body text:** 16px, never smaller. Line height 1.5 (1.4.12).
- **Motion:** `motion.duration.*` drops to 0ms when someone turns on Reduce Motion (2.3.3).

## 2. Components: checked in design review

- Native HTML elements first. Custom widgets follow the WAI-ARIA Authoring Practices pattern for their type.
- Every control has default, hover, focus and disabled states.
- Focus is a 3px ring with a 3px gap, at least 3:1 against the page, and never hidden behind a sticky header (2.4.7, 2.4.11, 2.4.13).
- Controls are at least 48px tall on the web, with room between them.
- The accessible name contains the visible label (2.5.3).
- Borders that define a control use the action color. The shared border token (`#1D232B`, 1.2:1) is for dividers only.

See the button rules below for a worked example.

## 3. Patterns and content: checked in content review

- Headings in order, one H1 per page. Eyebrow labels are styled paragraphs, not headings.
- Plain language, short sentences.
- Labels are real text, never baked into images, so translation and screen readers work. French runs 20 to 30% longer; leave room.
- Color is never the only cue: steps are numbered, states are named, status colors come with a word or icon (1.4.1).
- Pages set their language, and passages in another language set theirs (3.1.1, 3.1.2).
- Layouts reflow at 320px wide and survive 200% zoom (1.4.10, 1.4.4).

## 4. Testing: automated, then manual

1. **Automated, on every change:** axe, WAVE and the Usable Patterns accessibility agent.
2. **Keyboard only:** every task, start to finish.
3. **Screen readers:** JAWS and NVDA on Windows, VoiceOver on macOS and iOS, TalkBack on Android.
4. **Zoom and reflow:** 200% and 320px wide.
5. **People:** testing with people with disabilities before launch.

A clean automated result is not proof of accessibility. Automated tools find roughly a third of issues; the rest takes people.

## 5. Governance: owned by the team

- A shared definition of done (below) for every component and page.
- Each component's page lists its accessibility notes.
- Releases record what changed.
- VPATs and ACRs are written from test results, not memory.

## Definition of done

- [ ] Works with the keyboard alone
- [ ] Focus is visible and never hidden
- [ ] Name, role and state are announced
- [ ] Contrast pairs pass in every theme and mode
- [ ] Targets are at least 24px, 44px to tap
- [ ] Nothing relies on color alone
- [ ] Reflows at 320px and 200% zoom
- [ ] Respects Reduce Motion
- [ ] Tested with a screen reader

## Worked example: buttons

![Buttons that work for everyone: accessible name, target size, readable text, visible focus, visible edges](images/accessible-buttons.png)

| | Rule | WCAG |
|---|---|---|
| 1 | The accessible name matches the visible label | 2.5.3 |
| 2 | 48px tall, with a gap between buttons | 2.5.8 |
| 3 | Text on the button is at least 4.5:1. On bright blue that means dark text, never white | 1.4.3 |
| 4 | A 3px focus ring with a 3px gap, 3:1 or more | 2.4.7, 2.4.13 |
| 5 | Secondary buttons have a 2px border in the action color | 1.4.11 |

- **Keyboard:** Tab reaches every button in reading order. Enter and Space activate it.
- **Button or link:** if it goes somewhere, it is a link; if it does something, it is a button.
- **Disabled:** avoid it. If an action is unavailable, say why next to it.

| Theme | Button text on fill | Secondary on page | Focus ring on page |
|---|---|---|---|
| Usable Patterns | 7.6:1 | 7.6:1 | 7.6:1 |
| startide.net (dark / light) | 7.6:1 / 5.9:1 | 7.6:1 / 5.9:1 | 7.6:1 / 5.9:1 |
| Becoming UX | 11.6:1 | 6.5:1 | 11.6:1 |

On startide.net in dark mode, the header links and the theme toggle use an orange focus ring, 6.1:1.
