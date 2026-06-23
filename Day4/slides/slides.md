---
theme: seriph
colorSchema: light
title: Day 4 | 動的ルーティングで複数ページを自動生成しよう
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

<div class="cover-day-label">Day 4</div>

# 動的ルーティングで<br>複数ページを自動生成しよう

## データの数だけページを自動で作る

---

<div class="nav-label">Day 4 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

`getStaticPaths` を使って、**データの数だけページを自動生成**できるようになる

</div>

このスライドで学ぶこと：

- 動的ルーティングとは何か
- `[slug].astro` というファイル名の意味
- `getStaticPaths` でURLをAstroに教える方法
- `params`（URL）と `props`（データ）の使い分け

---
layout: two-cols-header
---

<div class="nav-label">Day 4 / 基礎知識</div>

# 手作業 vs 動的ルーティング

::left::

## 手作業（大変）

```
first-post.astro  → 1件目を手作業で作る
second-post.astro → 2件目も手作業
third-post.astro  → 3件目も...
```

<div class="warn-box" style="margin-top:0.8em">

**10件になったら10ファイル作成が必要**

</div>

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## 動的ルーティング（楽）

```
[slug].astro という1つのファイルだけ
  ↓
データに合わせて自動でページが生まれる
```

<div class="note-box" style="margin-top:0.8em">

**ファイルは1つ**、ページは何件でも自動生成

</div>

</div>

---

<div class="nav-label">Day 4 / 基礎知識</div>

# ファイル名 `[slug]` の意味

`src/pages/posts/[slug].astro` — `[]` で囲むと動的ルートになる

```
ファイル: src/pages/posts/[slug].astro
                                ^^^^
                                URLのここが変動する

アクセスURL: /posts/hello-world  →  slug = "hello-world"
アクセスURL: /posts/astro-guide  →  slug = "astro-guide"
```

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

`[]` の中の名前が**変数名**になる

後で `params.slug` として使える

</div>
<div class="note-box">

URLの `/posts/` の後ろの部分が**自動的に**変数に入る

</div>
</div>

---

<div class="nav-label">Day 4 / 基礎知識</div>

# `getStaticPaths`：URLをAstroに教える

`[slug].astro` だけではどんなページを作るか分からない → `getStaticPaths` で教える

```astro
---
export async function getStaticPaths() {
  return [
    { params: { slug: "hello-world" } },  // → /posts/hello-world が生成される
    { params: { slug: "astro-guide" } },  // → /posts/astro-guide が生成される
  ];
}
---
```

<div class="warn-box" style="margin-top:0.8em">

**`export` を付けるのを忘れないこと** — 付けないとAstroが関数を認識できない

</div>

---

<div class="nav-label">Day 4 / 基礎知識</div>

# `params` と `props` の違い

<div class="col-2">
<div class="note-box">

**params**

URLを決めるための値

`slug`・`id` など

```
params: { slug: "hello" }
→ /posts/hello というURLが生成される
```

</div>
<div class="note-box">

**props**

そのページのコンテンツデータ

`title`・`content` など

```
props: { post }
→ Astro.props で受け取れる
```

</div>
</div>

<div class="note-box" style="margin-top:0.8em">

URLを**どう作るか**が params、ページに**何を表示するか**が props

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 4 / 基礎知識</div>

# データを渡してページを表示する

::left::

`src/pages/posts/[slug].astro`

```astro
---
export async function getStaticPaths() {
  const posts = [
    { slug: "hello", title: "Hello World" },
    { slug: "guide", title: "Astroガイド" },
  ];
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}
const { post } = Astro.props;
---

<h1>{post.title}</h1>
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## ポイント

- `posts.map(...)` で配列を `{ params, props }` の形に変換
- `Astro.props` から `post` を受け取る
- `{post.title}` でデータを表示

</div>

---
layout: cover
---

<div class="cover-day-label">Day 4 / 演習問題</div>

# 演習問題

`src/pages/posts/[slug].astro` を完成させて<br>
3件の記事ページを自動生成しよう

---

<div class="nav-label">Day 4 / 演習問題</div>

# 今回の問題

`src/pages/posts/[slug].astro` を完成させてください

1. `getStaticPaths` 関数をエクスポートする
2. すでに用意されている3件の記事データ（`slug`・`title`・`content`）を `params` と `props` に変換して返す
3. ページで `Astro.props` から `post` を受け取り、`title` と `content` を表示する

<div class="note-box" style="margin-top:0.8em">

`src/pages/index.astro` はすでに完成しています。各記事ページへのリンクがトップに表示されます

</div>

---

<div class="nav-label">Day 4 / 演習問題</div>

# 完成イメージ

```
/posts/first-post  → 最初の投稿というタイトルの記事ページ
/posts/second-post → 2番目の投稿というタイトルの記事ページ
/posts/third-post  → 3番目の投稿というタイトルの記事ページ
```

<div class="note-box" style="margin-top:1em">

トップページから各リンクをクリックすると、それぞれの記事ページに移動できます

</div>

---

<div class="nav-label">Day 4 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- `/` のトップページを開いて3件のリンクが表示されている
- `最初の投稿` のリンクをクリックして記事ページに移動できる
- 各記事ページに異なるタイトルと内容が表示されている

<div class="note-box" style="margin-top:1em">

チャレンジ：記事ページに `← 一覧に戻る` リンクが表示されているか確認しよう

</div>

---

<div class="nav-label">Day 4 / 演習問題</div>

# ヒント

- `getStaticPaths` は必ず `export` する

```astro
export async function getStaticPaths() {
  return posts.map((post) => ({
    params: { slug: post.slug },
    props: { post },
  }));
}
```

- ページで受け取るには: `const { post } = Astro.props;`

---

<div class="nav-label">Day 4 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| ページが見つからない | `export` を付け忘れ | `export async function` と書く |
| URLが生成されない | `params` の名前が違う | `[slug].astro` なら `params: { slug: ... }` |
| データが表示されない | `Astro.props` の受け取り忘れ | `const { post } = Astro.props;` を書く |

---

<div class="nav-label">Day 4 / チャレンジ</div>

# チャレンジ課題（任意）

各記事ページの上部に `← 一覧に戻る` リンクを追加してみよう

```astro
<a href="/">← 一覧に戻る</a>
<h1>{post.title}</h1>
<p>{post.content}</p>
```

<div class="note-box" style="margin-top:0.8em">

`href="/"` でトップページへのリンクになります

</div>

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>[slug].astro</code> で動的ルートを作る仕組みを理解している</li>
  <li>✓&nbsp; <code>getStaticPaths</code> でURLを指定する方法を理解している</li>
  <li>✓&nbsp; <strong>params</strong> と <strong>props</strong> の使い分けを理解している</li>
</ul>
