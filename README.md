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

The button next to search copies the proxy RSS URL for the current filter, search and category, ready to paste into a torrent client. The feed contains magnet links, so the client needs nothing from `nyaa.si`. A filter's minimum seeders is applied only in this app, so the copied feed does not include it.

## CORS

`nyaa.si` does not allow cross-origin requests. The dev and preview servers proxy the feed. The deployed site uses the Vercel function in `vercel-proxy/`, at `https://nyaa-rss-proxy.vercel.app/api/rss`.

To deploy the function after changing it:

```bash
cd vercel-proxy
npx vercel@latest deploy --prod
```

Anyone with the URL can read the `nyaa.si` feed through the proxy. Browsers block other websites from using it, but torrent clients and scripts are not restricted.
