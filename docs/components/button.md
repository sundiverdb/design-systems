# Button

**Status:** Ready. Live on usablepatterns.net and startide.net. becomingux.com has it too, but its focus ring is still 2px.

Starts an action. Three styles, so the most important action on a page is easy to find.

Last updated: December 23, 2026

[Overview](#overview) · [Usage](#usage) · [States](#states) · [Accessibility](#accessibility) · [Tokens](#tokens) · [Code](#code)

![Buttons that work for everyone: accessible name, target size, readable text, visible focus, visible edges](../images/accessible-buttons.png)

## Overview

| Style | Looks like | Use it for |
|---|---|---|
| Primary | Solid fill | The one main action in a section |
| Secondary | 2px outline, no fill | Other actions next to a primary |
| Tertiary | Underlined text | Low-key actions |

The live sites use a full pill shape. All three styles share one height, so they line up side by side.

## Usage

**Do**

- Use one primary button per section.
- Start the label with a verb: "Start a conversation", "Download my resume".
- Leave at least 16px between buttons.

**Don't**

- Don't use "Click here" or "Submit". Say what happens.
- Don't put two primary buttons side by side.
- Don't disable a button without saying why next to it.

**Button or link?** If it goes somewhere, it is a link. If it does something, it is a button. A link can be styled as a button, but it stays an `<a>` in the code.

## States

| State | What changes |
|---|---|
| Default | Solid fill or outline |
| Hover | The fill changes color. The label stays readable. |
| Focus | A 3px ring with a 3px gap |
| Disabled | Avoid it. If you must, explain why next to it. |

## Accessibility

| Rule | WCAG |
|---|---|
| The accessible name contains the visible label | 2.5.3 |
| At least 48px tall | 2.5.8 |
| Label text is at least 4.5:1 on its fill | 1.4.3 |
| The focus ring is 3px with a 3px gap, 3:1 or more against the page | 2.4.7, 2.4.13 |
| The outline is 2px, in the action color, 3:1 or more | 1.4.11 |

- **Keyboard:** Tab reaches it. Enter activates links and buttons. Space activates buttons only.
- **Screen reader:** use `<button>` or `<a>`, and the role and name come for free. An icon-only button needs a text label.

| Theme | Label on fill | Outline on page |
|---|---|---|
| Usable Patterns | 7.6:1 | 7.6:1 |
| startide.net, dark | 7.6:1 | 7.6:1 |
| startide.net, light | 5.9:1 | 5.9:1 |
| Becoming UX (token values) | 11.6:1 | 6.5:1 |

becomingux.com draws its buttons differently: a dark fill with a gradient ring. See the [Becoming UX theme](../themes/becoming-ux.md).

## Tokens

| Token | Used for |
|---|---|
| `color.action.primary` | Primary fill |
| `color.action.on-primary` | Primary label |
| `color.action.secondary` | Secondary outline and label |

## Code

```html
<a class="button" href="/contact/">Start a conversation</a>
<button class="button button-outline" type="button">See the code</button>
```

```css
.button {
  display: inline-block;
  min-height: 48px;
  box-sizing: border-box;
  padding: 14px 34px;
  border: 2px solid var(--color-action-primary);
  border-radius: 999px;
  background: var(--color-action-primary);
  color: var(--color-action-on-primary);
  font: inherit;
  font-weight: 600;
  text-decoration: none;
}
.button-outline {
  border-color: var(--color-action-secondary);
  background: transparent;
  color: var(--color-action-secondary);
}
.button:focus-visible {
  outline: 3px solid var(--color-text-default);
  outline-offset: 3px;
}
```
