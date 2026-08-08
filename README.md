# いっしょにかえるパス

神奈川県33市町村のペット同伴避難情報を、自治体の公式一次情報にもとづいて検証・公開するアプリ。詳しい経緯は `CLAUDE.md` / `DESIGN.md` / `TODOS.md` を参照。

## Commands

| Command             | Action                                                                 |
| :------------------ | :---------------------------------------------------------------------|
| `npm install`        | Install dependencies                                                  |
| `npm run og`          | Generate OGP images (`public/og/*.png`) from `src/data/municipalities.ts` |
| `npm run dev`         | Start the dev server at `localhost:4321` (run `npm run og` first)     |
| `npm run build`       | Generate OGP images, then build the static site to `./dist/`          |
| `npm run test`        | Run Vitest unit/component tests                                       |
| `npm run test:e2e`    | Run Playwright end-to-end tests (builds + serves `dist/` first)       |

## Project Structure

```text
/
├── src/
│   ├── data/municipalities.ts   # the 33-municipality dataset
│   ├── lib/                      # generateChecklist, freshness calculation
│   ├── components/                # React islands (Select, FreshnessBadge, Share, Print)
│   ├── layouts/Layout.astro       # shared page shell + design tokens (see DESIGN.md)
│   └── pages/                    # index (search) + [slug] (per-municipality) + 404
├── scripts/generate-og-images.mjs # OGP image pipeline (fails build on any error)
└── e2e/                          # Playwright tests
```

See `CLAUDE.md` for a dev-environment note on `astro preview` (it daemonizes itself in
this Astro version — `npm run test:e2e` uses `serve` instead).
