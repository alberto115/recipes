# Our Recipes

A small Jekyll site published with GitHub Pages. Each recipe is a Markdown file in `_recipes/`; pushing a file deploys it automatically.

## Adding a recipe

Create `_recipes/<slug>.md` with front matter:

```yaml
---
title: Chili con Carne
time: 45 min
servings: 4
ingredients:
  - 500 g ground beef
steps:
  - Brown the beef.
---
```

The filename becomes the permanent URL: `/recipes/<slug>/`.
