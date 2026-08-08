# TODOS

## Deferred from /plan-ceo-review (2026-08-07)

- **位置情報APIによる市町村自動判定**: 現在地から市町村を自動判定し、ドロップダウンの初期選択を省く。発災直前のパニック時にタップ数を減らせるが、ブラウザの位置情報許可ダイアログ・HTTPS必須などの実装コストが増えるため、MVPでは見送り。Effort: M（human: 約4時間 / CC: 〜40分）。
- ~~横浜市・川崎市・海老名市・大磯町の一次調査~~ → **完了**（2026-08-07、`/plan-eng-review`中に調査。4市町とも確定情報を確認。詳細はdesign doc参照。政令指定都市の区単位別制度という当初の懸念は該当せず、両市とも市全体で統一ガイドラインあり）

## Deferred from /plan-eng-review (2026-08-07)

- **チェックリストのチェック状態保存（localStorage）**: 何:チェックリストの各項目をタップでチェックでき、ブラウザに保存されて次回訪問時も残る。なぜ:MVPは静的表示のみだが、実際のユーザーテスト（N=3以上）で「チェックしたい」という要望が出る可能性が高い（Outside Voiceレビューでも指摘）。Pros: 実用性向上、行動化を後押し（office-hoursの核心インサイト「知っていても行動できない」に直接効く）。Cons: 状態管理の実装が増える、チェックリスト生成ロジック（generateChecklist純粋関数）との統合設計が必要。Context: ユーザーテストのフィードバックを見てから優先度を判断する。アカウント不要でlocalStorageのみなので、Constraintsの「個人情報の保存は行わない」方針とも矛盾しない。Depends on: ユーザーテストの実施（Success Criteria参照）。
- **年次データ再確認の自動リマインダー**: 何:33市町村のデータを年1回再確認する運用ルール（design doc Dependencies）を、GitHub Actions等で定期的にリマインドする仕組み。なぜ:手動運用だと形骸化するリスクが高い。命に関わる情報の鮮度を保つには自動化が望ましい。Pros: 運用の抜け漏れ防止、情報鮮度表示（Scope Decision #1）の信頼性を裏付ける。Cons: CI/CD設定の追加、通知先（メール/Slack等）の選定が必要。Context: 今回の実装スコープ外。公開後、運用フェーズに入ってから着手。Depends on: なし（独立して着手可能）。

## Deferred from /plan-design-review (2026-08-07)

- **要調査市町村向けの電話確認質問例**: 何:要調査市町村のページに「自治体に電話で確認する際の質問例」（例:「同伴避難は可能ですか？」「備蓄は必要ですか？」）を追加する。なぜ:Pass 3（ユーザージャーニー）で発見。「情報がない」で終わらせず、不安を具体的な行動に変える一押しになる。Pros: office-hoursの核心インサイト「知っていても行動できない」への追加対応。実装コストは低い（静的テキスト追加のみ）。Cons: 質問文言の作成に一次調査的な検討が必要（自治体ごとに何を聞くべきか）。Context: MVPのSuccess Criteria（N=3ユーザーテスト）を待ってから優先度判断でもよい。Depends on: なし。

## Not implemented (P3, from /plan-eng-review Implementation Tasks T10)

- **プライバシー重視の軽量解析タグ導入**: 何:共有・印刷ボタンのクリック数をPlausible等（Cookie・IP保存なし）で計測する（CEO Plan「成功指標」参照）。なぜ実装しなかったか:サードパーティサービスのアカウント作成・ドメイン登録が必要で、自律的に完結できる作業ではないため実装フェーズでは見送った。Context: サイト公開後、Plausibleのアカウントを作成し、`<script>`タグ1本をLayout.astroに追加するだけで導入できる。Depends on: なし（`astro.config.mjs`のsiteは`kanagawa-pet-bousai.vercel.app`で設定済み）。

## Deferred from /review (2026-08-08)

- **`src/data/municipalities.ts`のスキーマ整合性テスト**: 何:33件のデータについて「`confirmationStatus=confirmed`の行は`evacuationType`が`unknown`ではなく`lastConfirmed`がnullでない」「`confirmed`以外の行は`evacuationType=unknown`かつ`lastConfirmed=null`」等の相互整合性をVitestで検証する。なぜ:Claude adversarial reviewで指摘。手入力の478行のデータは、将来の編集で矛盾した状態（例: `confirmed`なのに`evacuationType: unknown`）が入り込んでもテストで検知できない。Pros: データ品質の継続的な保証、低コスト（既存のVitestセットアップに1ファイル追加するだけ）。Cons: なし特になし。Context: 実装スコープ外としたが、次にデータを編集する際に着手する価値が高い。Depends on: なし。
- **OGP画像生成スクリプトの失敗パステスト**: 何:`scripts/generate-og-images.mjs`が1件でも画像生成に失敗した場合にビルド全体が失敗する（exit 1）ことをテストする。なぜ:eng reviewで決定した重要な信頼性担保ロジックだが、テストがなく、リファクタ時に静かに壊れうる。Pros: 重要な失敗保護ロジックの回帰防止。Cons: `sharp`の失敗をモックする必要があり、他のテストよりやや手間がかかる。Context: 実装スコープ外。Depends on: なし。
