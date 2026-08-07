# kanagawa-pet-bousai

神奈川県29市町村における「ペット防災（同行避難・同伴避難）」政策の一次情報調査アプリ。

まだアイデア段階。`/office-hours` で要件を固めてから実装に入ること。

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
