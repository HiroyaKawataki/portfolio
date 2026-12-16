# portfolio

ポートフォリオサイト。Astro で作り、GitHub Pages で公開している。

Astro の開発サーバーの使い方とドキュメントへのリンク: @AGENTS.md

## 作業の決まり

- `main` に直接プッシュしない。作業用のブランチで変更する
  - ただし持ち主に頼まれた時は、作業用のブランチで `npm run check` と `npm run build` を確かめてから `main` にプッシュしてよい。プッシュの直前に `main` が進んでいないか確かめ、競合があれば止めて持ち主に伝える
- 持ち主から別の指示がない限り、作業はいつも 1 本の作業用ブランチで行う。今の作業用ブランチは `claude`(2026-12-16 に持ち主が指定。それまでは `claude/top_works`、その前は `claude/work`)
  - PR がマージされたり `main` にプッシュしたりしたら、次の作業を始める前に最新の `main` を作業用ブランチに取り込む
  - そのため PR は同時に出さず、1 つずつ順番に進める
- PR は作るように言われてから作る
- PR のマージはしない(マージはリポジトリの持ち主が行う)
- 書く内容や直し方に迷ったら、決めつけずに訊く
- 作業を始める前に `WORKLOG.md` を読み、作業が終わったら内容を追記する(未完了の項目も更新する)

## コマンド

- `npm run dev`: 開発サーバー
- `npm run check`: 型チェック(`astro check`)
- `npm run build`: ビルド(`dist/` に出力)
- 変更したら `npm run check` と `npm run build` が通ることを確かめる

## 公開

- `main` にプッシュ(PRのマージを含む)すると、`.github/workflows/deploy.yml` が動いて GitHub Pages の公開サイトに反映される
- サイトは `/portfolio` 以下で公開している(`astro.config.mjs` の `base`)。サイト内リンクや `public/` のファイルは `${import.meta.env.BASE_URL}/...` の形で書く

## フォルダ構成

- `src/pages/index.astro`: トップページ
- `src/pages/work-[slug].astro`: 作品ページ
- `src/layouts/`: `BaseLayout.astro`(全ページ共通)、`WorkLayout.astro`(作品ページ)
- `src/components/`: 部品。トップページのセクション用は `Index○○` で始まる
- `src/content/works/`: 作品の MDX。項目の形は `src/content.config.ts`
- `src/assets/scripts/`: `script.ts`(全ページ)、`index.ts`(トップページ)、`work.ts`(作品ページ)、`particles.ts`(背景パーティクルの共通設定)
- `src/assets/styles/`: `style.css`(全ページ)、`index.css`(トップページ)、`work.css`(作品ページ)、`components/`(部品ごと)
- import には `@components/`、`@assets/`、`@layouts/` を使う(`tsconfig.json`)

## 名前の決まり

- 作品のコレクションやトップページのセクションは `works` で揃える(例: `IndexWorks`、`IndexWorksCard`、`IndexSkillsMeter`)
- 作品ページの URL は `/work-○○` のまま変えない(`src/pages/work-[slug].astro`)

## 共通の部品

- `SiteNav.astro`: トップページの各セクションへのリンク。ヘッダーメニュー(`HeaderMenu.astro`)とフッター(`Footer.astro`)で共通なので、リンクを増やす・名前を変える時はここだけ直す
- `Header.astro`: 右上のメニューボタン。`type="open"`(ハンバーガー)と `type="close"`(☓)で共通
- `CategoryIcons.astro`: 作品カードと作品ページのカテゴリアイコン

## CSS

- カスケードレイヤーを使っている: `reset`(destyle.css)、`base`、`components`、`utilities`
- トップページの各セクションの CSS(`components/index_*.css`)と `work.css` は `utilities` レイヤー
