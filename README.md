# ODK Design System

The shared design foundation for ODK products.

This repository is the canonical source for shared design tokens and styles used across ODK applications, starting with ODK Central.

## Goals

- Maintain one shared source of truth for design tokens.
- Keep visual foundations consistent across ODK products.
- Allow product teams to consume shared styles without copying token definitions.
- Preserve compatibility with existing product-specific styles while gradually adopting shared tokens.
- Make changes traceable, versioned, and reviewable.

## Repository structure

```text
src/styles/
  central-source/
    _variables.scss
    _mixins.scss
    app.scss
  tokens.scss
  tokens-entry.scss
  index.scss
```

### Stylesheets

- `tokens.scss` exposes selected semantic design tokens as CSS custom properties.
- `tokens-entry.scss` provides a tokens-only Sass entry point.
- `index.scss` exposes the broader shared Sass entry point, including the original Central mixins.
- `central-source/` contains the original Central Sass foundations from which the initial shared tokens are derived.

## Consuming the tokens

The package currently provides Sass entry points.

For a product using Sass, import the tokens-only entry point:

```scss
@import 'design-system/src/styles/tokens-entry.scss';
```

This makes semantic CSS custom properties available, including:

```css
var(--odk-color-primary)
var(--odk-color-bg)
var(--odk-color-surface)
var(--odk-color-text)
var(--odk-color-border)
```

The broader Sass entry point is available at:

```scss
@import 'design-system';
```

Consumers should retain their own product-specific styles and migrate to shared tokens incrementally.

## Development

Install dependencies:

```bash
npm install
```

Start Storybook:

```bash
npm run storybook
```

Build Storybook:

```bash
npm run build-storybook
```

## Source and maintenance

The initial design foundations are derived from ODK Central.

Changes to shared tokens should be made in this repository, reviewed, and released with a version number. Product repositories should consume explicit releases rather than depend on unreviewed changes to the main branch.

When upstream Central styles change, those changes should be reviewed and reconciled with the shared token definitions rather than copied automatically.

## License

Apache License 2.0. See the source files for their original copyright and license notices.