---
theme: seriph
colorSchema: light
title: Day 10 | 総合演習：ブログサイトを完成させよう
fonts:
  sans: BIZ UDPGothic
  serif: M PLUS 1p
  mono: JetBrains Mono
  provider: google
highlighter: shiki
lineNumbers: false
drawings:
  persist: false
---

<div class="cover-day-label">Day 10</div>

# 総合演習：<br>ブログサイトを完成させよう

## Day1〜Day9のすべてを組み合わせる

---

<div class="nav-label">Day 10 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

Day1〜Day9で学んだすべてのスキルを組み合わせて、**完成度の高いブログサイト**を作る

</div>

今日やること：

- 10日間の学習内容を振り返り、どこで使うかを確認する
- ファイルの依存関係を理解して順番に実装する
- スタイル・コンポーネント・動的ルーティング・ナビゲーションを統合する

---

<div class="nav-label">Day 10 / 振り返り</div>

# 10日間で学んだこと

<div style="font-size:0.88em">

| Day | 学んだこと | 使うファイル |
|-----|-----------|------------|
| Day1 | .astro の構造・変数・テンプレート | 全 .astro ファイル |
| Day2 | コンポーネント・Props | PostCard・NavLink |
| Day3 | レイアウト・`<slot />` | BaseLayout.astro |
| Day4 | 動的ルーティング・getStaticPaths | [slug].astro |
| Day5 | CSS（scoped / global / 変数） | global.css・各.astro |
| Day6 | Markdown・frontmatter・レイアウト | MarkdownLayout・.md |
| Day7 | map・条件分岐・filter | index.astro |
| Day8 | データファイルで一元管理 | posts.js |
| Day9 | 404 ページ・アクティブナビ | 404.astro・NavLink |

</div>

---

<div class="nav-label">Day 10 / 全体像</div>

# 今日作るサイトのファイル構成

```
src/
├── data/
│   └── posts.js          ← 記事データを1か所に（Day8）
├── styles/
│   └── global.css        ← 全体スタイル・CSS変数（Day5）
├── layouts/
│   └── BaseLayout.astro  ← ヘッダー・フッター・slot（Day3）
├── components/
│   ├── NavLink.astro     ← アクティブ対応ナビリンク（Day9）
│   └── PostCard.astro    ← 記事カードのUI部品（Day2）
└── pages/
    ├── index.astro       ← トップページ・map（Day7）
    ├── about.astro       ← 概要ページ
    ├── 404.astro         ← エラーページ（Day9）
    └── posts/[slug].astro ← 記事詳細・動的生成（Day4）
```

---

<div class="nav-label">Day 10 / 全体像</div>

# 実装の順番：依存関係に沿って進める

ファイルには依存関係がある。使われる側から先に作ること

```
1. posts.js（データ）を先に作る
       ↓
2. global.css（全体スタイル）を次に作る
       ↓
3. BaseLayout.astro（レイアウト）を作る
       ↓
4. NavLink.astro・PostCard.astro（部品）を作る
       ↓
5. index.astro・[slug].astro・404.astro（ページ）を作る
```

<div class="note-box" style="margin-top:0.8em">

上から順番に進めると、エラーが起きにくい

</div>

---
layout: cover
---

<div class="cover-day-label">Day 10 / 演習問題</div>

# 演習問題

各ファイルのTODOコメントを上から順番に実装して<br>
ブログサイトを完成させよう

---

<div class="nav-label">Day 10 / 演習問題</div>

# 実装の流れ（推奨順序）

1. `src/data/posts.js` → 記事データを定義・export
2. `src/styles/global.css` → CSS変数・body スタイル
3. `src/layouts/BaseLayout.astro` → ヘッダー・フッター・NavLink
4. `src/components/NavLink.astro` → アクティブ対応リンク
5. `src/components/PostCard.astro` → 記事カードUI
6. `src/pages/index.astro` → 一覧・map で PostCard 並べる
7. `src/pages/posts/[slug].astro` → 動的ページ生成
8. `src/pages/404.astro` → エラーページ

---

<div class="nav-label">Day 10 / 演習問題</div>

# 完成イメージ①：トップページ

```
[ホーム（アクティブ）] [概要]
──────────────────────────────
My Blog

┌─────────────────────────────┐
│ Astroを始めよう              │
│ 2026-01-10   詳しく読む →  │
└─────────────────────────────┘
（他の記事カードも続く）
──────────────────────────────
© 2026 My Blog
```

---

<div class="nav-label">Day 10 / 演習問題</div>

# 完成イメージ②：記事ページ・404ページ

**記事ページ（/posts/hello）**

```
[ホーム] [概要]
──────────────────────
← 一覧に戻る
Astroを始めよう
投稿日: 2026-01-10
Astroはとても便利な...
```

**404ページ（/xyz など）**

```
[ホーム] [概要]
──────────────────────
404 - ページが見つかりません
お探しのページは存在しません。
→ トップページへ戻る
```

---

<div class="nav-label">Day 10 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- トップページに全記事カードが表示されている
- カードのリンクで記事詳細ページに移動できる
- ヘッダーのナビゲーションがページに応じてアクティブになる
- 存在しないURLで404ページが表示される
- サイト全体に統一されたスタイルが適用されている

---

<div class="nav-label">Day 10 / 演習問題</div>

# ヒント

- 実装の順序通りに進めると、依存関係でエラーになりにくい
- エラーが出たらターミナルのメッセージを確認する（importパスのミスが多い）
- `[slug].astro` は `pages/posts/` にあるので `../../` と2段上がることに注意

```astro
---
// [slug].astro から data/ へのパス
import { posts } from '../../data/posts.js';
---
```

---

<div class="nav-label">Day 10 / チャレンジ</div>

# チャレンジ課題①：タグ表示

記事データに `tags` 配列を追加してタグを表示する

```js
// posts.js
{ slug: "hello", title: "Astroを始めよう", tags: ["astro", "入門"] }
```

```astro
{post.tags.map((tag) => <span class="tag">{tag}</span>)}
```

---

<div class="nav-label">Day 10 / チャレンジ</div>

# チャレンジ課題②：記事件数・ホバーアニメーション

**トップページに記事の件数を表示する**

```astro
<h1>My Blog</h1>
<p>全{posts.length}件の記事</p>
```

**記事カードにホバーアニメーションを追加する**

```css
.card {
  transition: box-shadow 0.2s;
}
.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

---
layout: center
---

# 10日間お疲れ様でした

<br>

<ul class="checklist">
  <li>✓&nbsp; 10日間の学びを1つのサイトに統合できる</li>
  <li>✓&nbsp; 各ファイルの役割を分けて実装できる</li>
  <li>✓&nbsp; <strong>完成したサイトをブラウザで問題なく操作できる</strong></li>
</ul>
