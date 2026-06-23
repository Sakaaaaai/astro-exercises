---
theme: seriph
colorSchema: light
title: Day 8 | データファイルで記事を管理しよう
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

<div class="cover-day-label">Day 8</div>

# データファイルで<br>記事を管理しよう

## データと表示の責務を分ける

---

<div class="nav-label">Day 8 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

記事データを別ファイルに分離して複数ページで共有し、**データと表示の責務を分けられる**ようになる

</div>

このスライドで学ぶこと：

- なぜデータを別ファイルに分離するのか
- `src/data/posts.js` にデータを `export` する方法
- `import` でデータを読み込む方法
- データ・コンポーネント・ページの3層構成

---
layout: two-cols-header
---

<div class="nav-label">Day 8 / 基礎知識</div>

# なぜデータを別ファイルに分離するのか

::left::

## データが散らばった状態

```
index.astro  → posts 配列をここに書く
[slug].astro → 同じ posts 配列をコピー
search.astro → またコピー...
```

<div class="warn-box" style="margin-top:0.8em">

記事を1件追加するたびに**3つのファイルを全部修正**

</div>

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## データを1か所で管理

```
src/data/posts.js → ここだけにデータを書く
index.astro       → import して使うだけ
[slug].astro      → import して使うだけ
```

<div class="note-box" style="margin-top:0.8em">

**posts.js を1か所直すだけ**で全ページに反映

</div>

</div>

---

<div class="nav-label">Day 8 / 基礎知識</div>

# データファイルの作り方

`src/data/posts.js` に `export` を付けてデータを定義する

```js
// src/data/posts.js
export const posts = [
  { slug: "hello", title: "Hello World", date: "2026-01-10" },
  { slug: "guide", title: "Astroガイド", date: "2026-01-15" },
];
```

<div class="warn-box" style="margin-top:0.8em">

**`export` を付けること** — 付けないと他のファイルから読み込めない

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 8 / 基礎知識</div>

# import して使う

::left::

## index.astro から読み込む

```astro
---
import { posts } from '../data/posts.js';
---

{posts.map((post) => (
  <a href={`/posts/${post.slug}`}>
    {post.title}
  </a>
))}
```

## [slug].astro から読み込む

```astro
---
import { posts } from '../../data/posts.js';
//                        ^^ フォルダが1段深いので
//                           ../ が1つ増える
---
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## import のポイント

- `{ posts }` の `{}` は「`posts` という名前でexportされたものを取り出す」という意味
- パスは今いるファイルからの**相対パス**

<div class="note-box" style="margin-top:0.8em">

`../` の数はファイルの深さによって変わる

</div>

</div>

---

<div class="nav-label">Day 8 / 基礎知識</div>

# 3層の役割分担

それぞれのファイルの責任を分けることで**修正箇所が明確**になる

```
src/data/posts.js             ← 何のデータか：記事データを管理
src/components/PostCard.astro ← どう見せるか：カードのUIを管理
src/pages/index.astro         ← どこに並べるか：一覧レイアウトを管理
src/pages/posts/[slug].astro  ← 各記事をどう表示するか
```

<div class="note-box" style="margin-top:0.8em">

カードのデザインを変えたいなら `PostCard.astro` **だけ**修正すればよい

</div>

---
layout: cover
---

<div class="cover-day-label">Day 8 / 演習問題</div>

# 演習問題

データファイル・コンポーネント・ページを分けて<br>
ブログサイトを作ろう

---

<div class="nav-label">Day 8 / 演習問題</div>

# 今回の問題

以下の4つを完成させてください

1. `src/data/posts.js` に記事データを定義して export する（3件以上）
2. `src/components/PostCard.astro` を完成させる（`title`・`date`・`slug` を受け取りカード表示）
3. `src/pages/index.astro` でデータをインポートして `map` で PostCard を並べる
4. `src/pages/posts/[slug].astro` でデータをインポートして動的ページを生成する

---

<div class="nav-label">Day 8 / 演習問題</div>

# 完成イメージ

**トップページ（/）**

```
ブログ
───────────────────────────────
┌───────────────────────────┐
│ Astroを始めよう            │
│ 2026-01-10  詳しく読む →  │
└───────────────────────────┘
（他の記事も同様に表示）
```

**記事ページ（/posts/hello）**

```
← 一覧に戻る

Astroを始めよう
投稿日: 2026-01-10
```

---

<div class="nav-label">Day 8 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- トップページに全記事のカードが表示されている
- `詳しく読む` リンクで記事ページに移動できる
- `posts.js` に記事を追加すると自動でページが増える

<div class="note-box" style="margin-top:1em">

チャレンジ：`tags` 配列を追加して記事ページでタグを表示できるか確認しよう

</div>

---

<div class="nav-label">Day 8 / 演習問題</div>

# ヒント

- データのインポート: `import { posts } from '../data/posts.js';`
- `[slug].astro` から `data/` へは `'../../data/posts.js'`（2段上がる）

```astro
---
import { posts } from '../../data/posts.js';

export async function getStaticPaths() {
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}
const { post } = Astro.props;
---
```

---

<div class="nav-label">Day 8 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| データが読み込めない | `export` を付け忘れ | `export const posts = [...]` と書く |
| `import` エラー | パスが間違っている | ファイルの場所からの相対パスを確認 |
| `posts` が undefined | `{}` を忘れた | `import { posts } from '...'` の形で書く |

---

<div class="nav-label">Day 8 / チャレンジ</div>

# チャレンジ課題（任意）

記事データに `tags` 配列を追加して記事ページでタグを表示してみよう

```js
export const posts = [
  {
    slug: "hello",
    title: "Astroを始めよう",
    tags: ["astro", "入門"],
  },
];
```

```astro
{post.tags.map((tag) => <span>{tag}</span>)}
```

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; データを別ファイルに分離して管理できる</li>
  <li>✓&nbsp; 同じデータファイルを複数ページで共有できる</li>
  <li>✓&nbsp; <strong>各ファイルの責務の分け方</strong>を理解している</li>
</ul>
