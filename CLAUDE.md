# Portfolio

川瀧弘也のポートフォリオサイト。Astro で作り、GitHub Pages で公開する。

- デザインの決まり: @design.md
- 作業記録と残っている作業: @task.md

## 作業の決まり

- 作業を始める前に `task.md` を読み、終わったら内容を追記する(「残っていること」も更新する)
- デザインを変えたら `design.md` も同じ内容に直す
- 変更したら `pnpm check` と `pnpm build` が通ることを確かめる
- プッシュ・PR の作成・マージは、持ち主に頼まれた時だけ行う。`main` へのプッシュは公開サイトに反映される
- 書く内容や直し方に迷ったら、決めつけずに訊く
- ファーストビュー(名前と動く円)の見た目は、持ち主の指示がない限り変えない

## コマンド

パッケージマネージャーは pnpm だけを使う(`npm` や `yarn` でインストールしない)。

- `pnpm install`: パッケージのインストール
- `pnpm dev`: 開発サーバー
- `pnpm check`: 型チェック
- `pnpm build`: ビルド(`dist/` に出力)
- `pnpm preview`: ビルドしたサイトの確認

## 技術の使い分け

| 使うもの | 使う場面 |
| --- | --- |
| Astro | ページと、動きのない部品の全部 |
| Tailwind CSS | 見た目の指定の全部。値は `src/styles/global.css` の `@theme` に置く |
| shadcn/ui | ボタン、区切り線、メニューなど、用意されている部品 |
| lucide | アイコンの全部。`.astro` では `@lucide/astro`、`.tsx` では `lucide-react` |
| React | 開閉など、状態を持つ部品だけ |

- 新しい部品は、まず shadcn/ui にあるか調べる。追加は `pnpm dlx shadcn@latest add 部品名`
- React の部品をブラウザで動かす(`client:*` を付ける)のは、操作に反応する必要がある時だけ。今は `SiteMenu.tsx` だけ
- `.astro` のリンクをボタンの見た目にする時は `class={cn(buttonVariants(), "...")}` を使う。`<Button asChild>` は、Astro から渡した要素には効かない
- アニメーションのライブラリは入れない。Tailwind で書きにくい動きは `src/styles/motion.css` にまとめる

## フォルダ構成

- `src/pages/`: `index.astro`(トップページ)、`work-[slug].astro`(作品ページ)
- `src/layouts/BaseLayout.astro`: 全ページ共通の土台
- `src/components/`: 共通の部品
  - `ui/`: shadcn/ui の部品。なるべくそのまま使い、見た目は使う側のクラスで変える
  - `home/`: トップページのセクション
  - `work/`: 作品ページの部品
- `src/content/works/`: 作品の MDX。項目の形は `src/content.config.ts`
- `src/content/about/`: 自己紹介の文章
- `src/data/`: `sections.ts`(メニューの項目)、`skills.ts`(スキルの一覧)
- `src/scripts/`
  - `motion.ts`: 表示・退場・視差の合図(全ページ)
  - `page-transition.ts`: メニューから移動した時に、ページ切り替えの動きを止める(全ページ)
  - `hero-particles.ts`、`particles.ts`: ファーストビューの円(tsParticles)
- `src/styles/`: `global.css`(Tailwind とデザインの値)、`motion.css`(動き)

## 書き方の決まり

- import は `@/` から始める(`@/components/...`、`@/assets/...`)
- 色・文字の大きさ・余白は、`global.css` の値(`bg-surface`、`text-title`、`gap-fluid-m` など)を使う。ほかで使わない細かい値だけ `[]` で書いてよい
- `global.css` で足した文字の大きさ(`text-heading` など)を `cn()` に渡すと、色のクラスと間違えられて消えることがある。`text-[length:var(--text-heading)]` と書く
- PC 表示への切り替えは `lg:`(960px)
- コメントは日本語で、理由が分かりにくい所にだけ書く。`.astro` の HTML の中は `{/* */}` を使う(公開ページに残らない)
- サイト内のリンクと `public/` のファイルは `${import.meta.env.BASE_URL}/...` の形で書く
- 作品ページの URL は `/work-○○` のまま変えない

## アクセシビリティ

- アイコンだけのボタンには `aria-label` を付ける。飾りには `aria-hidden="true"` を付ける
- 1文字ずつ動かす文字は `SplitText.astro` を使う(読み上げには元の文がそのまま渡る)
- 「視差効果を減らす」設定の時は動かさない
- キーボードで選んだ時の枠を消さない

## 公開

- `main` にプッシュすると `.github/workflows/deploy.yml` が動き、GitHub Pages に反映される
- 公開先は `https://hiroyakawataki.github.io/portfolio/`。パスはリポジトリ名と大文字・小文字まで揃う必要があるので、公開時は `astro.config.mjs` が実際のリポジトリ名を自動で使う。リポジトリ名を変えたら、公開の処理をもう一度実行する
