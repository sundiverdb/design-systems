# Use the tokens

Every theme builds to CSS for websites, JavaScript for apps, and flat JSON for anything else.

Last updated: November 8, 2026

## On a WordPress site

1. Link the theme's CSS in the site's header, or add it in the theme's custom CSS:

   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/sundiverdb/design-systems@main/build/css/usable-patterns.css">
   ```

2. Use the semantic variables, not the palette: `var(--color-action-primary)`, not `var(--color-blue-600)`. Semantic names keep working when a theme changes color.

jsDelivr can cache `@main` for up to 12 hours. To see a change right away, purge it at `purge.jsdelivr.net` with the same path, or link a tagged release such as `@v0.2.0` instead of `@main`.

## Light and dark mode

The CSS follows the person's system setting. Put `data-theme="dark"` or `data-theme="light"` on `<html>` to let them choose on the site.

## In the Health Suite (React Native)

Copy or import `build/js/app-suite-light.js` and `app-suite-dark.js`. Values are ready for React Native: colors are hex strings, and dimensions are numbers (`space4` is `16`).

## In Figma

The Tokens Studio plugin can read the JSON in `tokens/` straight from GitHub. Check which sync features its free plan includes before relying on it.

## Token names

| Token | CSS | JavaScript |
|---|---|---|
| `color.action.primary` | `--color-action-primary` | `colorActionPrimary` |
| `space.4` | `--space-4` | `space4` |
| `target.touch` | `--target-touch` | `targetTouch` |
