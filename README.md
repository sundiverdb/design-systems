# Design systems

Design tokens and guidelines for Dave Broschinsky's products: the Usable Health Suite apps, startide.net, usablepatterns.net and becomingux.com. One shared core, one theme per product, every color pair checked against WCAG 2.2 AA on every build.

Last updated: December 23, 2026

![Usable Health Suite colors in light and dark mode](docs/images/app-suite-colors.svg)

## How it fits together

| Folder | What's in it | Who edits it |
|---|---|---|
| `tokens/core/` | The shared palette, spacing, type scale, radius, target sizes and motion | People |
| `tokens/themes/<theme>/` | What each product's semantic tokens point to, in light and dark mode, plus the contrast pairs to test | People |
| `docs/` | Guidelines, written in Markdown and edited in Obsidian | People |
| `build/` | CSS, JavaScript, TypeScript and JSON, generated on every push | Nobody: the build writes it |
| `docs/images/` | Specimen pictures of the palette, type, spacing and each theme, generated on every build | Nobody: the build writes it |

Tokens use the [W3C design tokens format](https://www.designtokens.org/) and are built with [Style Dictionary](https://styledictionary.com/).

## Use the tokens

**On a website**, link the theme's CSS and use the variables:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sundiverdb/design-systems@main/build/css/app-suite.css">
```

```css
.button-primary {
  background: var(--color-action-primary);
  color: var(--color-action-on-primary);
  min-height: var(--target-touch);
}
```

Dark mode follows the person's system setting. Set `data-theme="dark"` or `data-theme="light"` on `<html>` to override it.

**In React Native or other JavaScript**, import the values (dimensions are unitless numbers):

```js
import { colorActionPrimary, space4 } from './build/js/app-suite-light.js';
```

More detail: [docs/using-tokens.md](docs/using-tokens.md).

## Work on it

```
npm install
npm test        # builds every theme, then checks contrast
```

A GitHub Action runs the same build on every push to `main`, fails if any color pair misses its contrast minimum, and commits the new `build/` folder.

## Themes

| Theme | Status |
|---|---|
| app-suite | Light and dark, taken from the Health Suite's shared theme |
| startide | Dark and light, from startide.net |
| usable-patterns | Dark, from usablepatterns.net, plus a light mode for print and email |
| becoming-ux | Dark only, from becomingux.com |

## Components

One page per component in [docs/components](docs/components/README.md), with a list of what is ready and what comes next.

## License

Not chosen yet. Until a license file is added, people can view and learn from this repo but have no explicit right to reuse it.
