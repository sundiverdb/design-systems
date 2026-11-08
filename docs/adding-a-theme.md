# Add a theme

A theme is a folder in `tokens/themes/` that points the semantic tokens at palette colors.

1. Copy `tokens/themes/app-suite/` and rename it, for example `usable-patterns`.
2. In `light.json` and `dark.json`, point each semantic token at a palette color: `"primary": { "$value": "{color.blue.600}" }`.
3. Need a color the palette doesn't have? Add it to `tokens/core/color.json` first, in its family and step.
4. Keep `pairs.json` as is, and add a pair for any new text or background token.
5. Run `npm test`. Fix any pair that fails before pushing.
6. Add a page in `docs/themes/` with the theme's colors and where it's used.

The build picks up any folder that has a `light.json`. `dark.json` is optional.
