# 作業記録

Claude が行った作業の記録。次の作業を始める前に読み、作業が終わったら追記する。
新しいものを上に書く。

## 未完了・決まっていること

- PR #6 はマージ済み。今は `claude/work` で Works の矢印をカードに寄せる変更の PR(PR #7)を出している。マージは持ち主が行う。マージ後は最新の `main` を `claude/work` に取り込んでから次の作業をする
- `claude/claude-md` ブランチは PR #6 のマージで不要になったので消してよい
- 古いブランチ: `main` と `claude/work` 以外は消す。消すのは持ち主が GitHub で行う(Claude からの削除は GitHub への接続で拒否された)。`main` に入っていない変更がある 3 本(`ccr-89f45bb6-1rcsz8`、`ccr-6d553d22-d8pqgj`、`claude/cool-cray-djyrm3`)も、内容は別のブランチで実装済みなので消してよい
- OGP は持ち主があとでアイコンと一緒に追加する
- ヘッダーのボタンは今後変えるので、アクセシビリティの手直し(ハンバーガーボタンの名前など)はまだしていない
- 作品の `portfolio copy` 〜 `portfolio copy 4` は仮のデータ
- ブラウザで未確認: PR #4 のモバイル Firefox でのパーティクル数、PR #5 のタップで増える動き、PR #6 の戻るボタン、PR #7 で寄せた Works の矢印の位置(背の低い画面で矢印とカードが詰まりすぎないか)

## 2026-12-15

### PR #7 Works の上下の矢印を作品カードのすぐ近くに寄せる(`claude/work`)
- 持ち主の `main` の更新(711730d、文章と戻るボタンの修正)を先に `claude/work` に取り込んだ
- `index_works.css`(横に動くアニメーションが有効な時だけ): `.decoration-works_box` を `flex: none` にしてカードの高さにし、上の矢印に `margin-top: auto`、下の矢印に `margin-bottom: auto`。上の矢印・カード・下の矢印をひとまとまりにして、タイトルの下の残りの高さの中央に置いた
- 矢印とカードの間には、まだ `.works_ul` の上下の余白(40px)が残っている。もっと寄せるならここを減らす

### PR #6 作品ページの戻るボタン、Works の矢印、M PLUS 2 の先読み(マージ済み)
- `WorkLayout.astro` / `work.css`: 作品ページの一番下(フッターの上)に「Worksへ戻る」ボタン。濃いグレー(`#424242`)の横長ボタンで、Lucide の `Undo2` 付き。リンク先は `/#works`。白いピル型・見出し風リンクの案もあったが、持ち主が濃いグレーを選んだ
- `IndexWorks.astro` / `index_works.css`: 作品一覧の上に `ChevronUp`、下に `ChevronDown`(`aria-hidden`)。縦スクロールで横に動くアニメーションが有効な時だけ表示し、それぞれの向きへ 6px 揺れる。普通の横スクロールになる時(未対応ブラウザ、動きを減らす設定)は向きが合わないので隠す。持ち主の指定で上下の矢印にした
- `BaseLayout.astro`: M PLUS 2 の latin のファイルを `preload`。日本語のファイルは Google Fonts の CSS で目印のコメントがなく、そのまま全部読み込まれる(必要な文字の分だけ)。日本語は先読みしない
- 注意: 最初「日本語は読み込まれていない」と推測して伝えたが誤りだった。フォントの話は Google Fonts の実際の CSS を見てから判断する

### CLAUDE.md と作業記録を作成(PR #6 に取り込み)
- `CLAUDE.md`: コマンド、公開の流れ、フォルダ構成、名前の決まり、共通の部品、CSS のレイヤー、作業の決まり(作業ブランチは `claude/work` の 1 本など)。`AGENTS.md` を読み込む
- `WORKLOG.md`(このファイル)を追加

### PR #5 ファーストビューのタップでパーティクルが増えるように直す(マージ済み)
- PR #4 のあと、ファーストビューのタップでパーティクルが増えなくなっていた。`z-index: -1` のファーストビューが `main` の後ろに隠れ、クリックが届いていなかった
- `index_first-view.css` だけを変更: `main:has(> .first-view)` に `isolation: isolate`、`.section_inner` に `height: 100%`、`.site-title` に `pointer-events: none`
- 副作用: タイトルの文字は選択できない。2500px より広い画面では左右の余白は反応しない
- 検討してやめた案: クリック処理を TypeScript で自分で書く案、`z-index` を 0 にして他のセクションを `z-index: 1` にする案

## 2026-12-14

### PR #4 パーティクルの数とタップ時の増え方、画像の読み込みを修正(マージ済み)
- モバイル Firefox でファーストビューのパーティクルが 6 個でなく 10 個になる件: 境目を `max-width: 428px` → `480px` に、viewport に `initial-scale=1` を追加
- タップで増えるのをファーストビューの中だけ(`detectsOn: "parent"`)にし、上限を最初の数の 2 倍に
- `<Image>` に `widths` と `sizes` を指定して srcset で配信。作品ページ上部の画像は `loading="eager"`、`fetchpriority="high"`

### PR #3 作品カード・スキルメーターの名前を works/skills に統一し、ヘッダーを共通化(マージ済み)
- `IndexWorkCard` → `IndexWorksCard`、`IndexSkillMeter` → `IndexSkillsMeter`。class 名、collection 名も `works` に。作品ページの URL(`/work-○○`)はそのまま
- カードのタイトルは `works_card_title`(`works_title` は Works 見出しの class のため)
- `Header.astro` を開く・閉じるで共通化(`type="open" | "close"`)。☓はハンバーガーと同じ位置・大きさで背景は透明

### PR #2 ヘッダー・フッターのナビを SiteNav コンポーネントに共通化(マージ済み)
- `SiteNav.astro` を追加し、`src/data/siteSections.ts` を削除。フッターのリンクにも `data-no-transition`

### PR #1 アクセシビリティ対応とフォント読み込みの整理(マージ済み)
- Skills のメーターに `role="meter"` と「(ツール名)習得度」の名前、背景の canvas に `aria-hidden="true"`、nav に「メインメニュー」「フッターメニュー」の名前
- Tab の順番をヘッダー → 本文 → フッターに。カテゴリアイコンに名前(デザイン/開発/映像/音楽)
- `CategoryIcons`、`SectionTitle`、`WorkSection` などをコンポーネント化。使っていない About の canvas を削除
- フォントを実際に使う太さと通常体だけに絞った
