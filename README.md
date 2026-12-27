# NyaaUi

A React interface for the [Nyaa](https://nyaa.si) RSS feed.

## Requirements

Node 26 (`nvm use`)

## Scripts

| Command | Description |
|---|---|
| `npm start` | Development server on http://localhost:3000/nyaa-ui/ |
| `npm test` | Run tests |
| `npm run lint` | Lint |
| `npm run build` | Production build in `build/` |
| `npm run preview` | Serve the production build |

## Deployment

Merging to `master` runs lint, tests and the build, then deploys to GitHub Pages. This needs a one-time setting: Settings > Pages > Source: GitHub Actions.

## Structure

```
src/
  app/        App shell, providers, routes, store
  config/     Source URL, preset filters
  features/   torrents, search, filters
  pages/      Route pages
  shared/     Reusable components, styles, utilities
```

## Filters

Preset filters live in `src/config/filters.js`. Filters created in the app are saved in `localStorage` under `savedFilters`. Both are arrays of the same object, so a saved filter can be pasted into the preset file. Give each one a unique `id`.

## RSS URL

The button next to search copies the `nyaa.si` RSS URL for the current filter, search and category, ready to paste into a torrent client. A filter's minimum seeders is applied only in this app, so the copied feed does not include it.

## CORS

`nyaa.si` does not allow cross-origin requests. The dev and preview servers proxy the feed. Static hosting such as GitHub Pages has no proxy, so the feed cannot load there.
