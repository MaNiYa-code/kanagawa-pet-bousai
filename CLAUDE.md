# kanagawa-pet-bousai

神奈川県33市町村における「ペット防災（同行避難・同伴避難）」政策の一次情報調査アプリ。Astro + React island構成。DESIGN.mdに視覚言語の方針あり。

## gstack

このプロジェクトは gstack（~/.claude/skills/gstack）を開発フレームワークとして使う。

- Web ブラウジングは必ず gstack の `/browse` を使うこと。`mcp__claude-in-chrome__*` ツールは使わない。
- 利用可能なスキル: `/office-hours`, `/plan-ceo-review`, `/plan-eng-review`, `/plan-design-review`,
  `/design-consultation`, `/review`, `/ship`, `/land-and-deploy`, `/canary`, `/benchmark`, `/browse`,
  `/qa`, `/qa-only`, `/design-review`, `/setup-browser-cookies`, `/setup-deploy`, `/retro`,
  `/investigate`, `/document-release`, `/codex`, `/cso`, `/autoplan`, `/careful`, `/freeze`, `/guard`,
  `/unfreeze`, `/gstack-upgrade`。
- gstack スキルが動かない場合は `cd ~/.claude/skills/gstack && ./setup` を実行してビルド・再登録する。

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec

## Development

OGP images (`public/og/*.png`) are gitignored and generated from `src/data/municipalities.ts`.
Run `npm run og` once after cloning (or before `npm run dev`) so share-link previews render locally.
`npm run build` runs it automatically and fails the build if any image fails to generate.

`npm run preview` (astro's own preview) daemonizes itself in this Astro version — for one-off
manual checks prefer `npx serve dist -l <port>` instead, which stays in the foreground (this is
what `playwright.config.ts` uses for e2e tests, and what avoided a
"Process from config.webServer exited early" failure during setup).

## Deployment

Manual deploy only — `vercel --prod --yes`. No GitHub↔Vercel auto-deploy-on-push (same as
the sibling maniya-sticker project). `vercel git connect` was attempted and failed
repeatedly with "You need to add a Login Connection to your GitHub account first" even
after both the personal GitHub login connection and the Vercel GitHub App's org-level
access to MaNiYa-code were confirmed correctly configured — likely a transient Vercel-side
issue. Not worth chasing further; push to `origin main`, then run `vercel --prod --yes`
to reflect changes in production (`https://kanagawa-pet-bousai.vercel.app`).

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
