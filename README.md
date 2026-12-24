# Base UI: hydrating a Scroll Area restyles the whole page

A server-rendered page with one `ScrollArea` of `@base-ui/react` 1.10.0 beside 3,000 rows. `repro.mjs` loads it in Chromium and adds up the Recalculate Style events after the first paint.

```sh
npm install
npx playwright install chromium
npm run build
npm run repro
```

- `registered`: Base UI as published. `ScrollArea.Viewport` registers its four overflow properties with `CSS.registerProperty()` while it hydrates.
- `declared`: the page's HTML declares the same four properties with `@property`, and `CSS.registerProperty()` does nothing.

## Output

```
Recalculate Style after first paint, Chromium 161.0.8219.4, 4x CPU slowdown, 9 runs
registered median 16.2 ms (15.7-17.8)
declared   median 0.5 ms (0.1-0.9)
```

`npm run build` keeps the two pages in `dist/`, so they can also be recorded in the Performance panel of DevTools.
