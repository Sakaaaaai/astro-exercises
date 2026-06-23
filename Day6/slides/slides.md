---
theme: seriph
colorSchema: light
title: Day 6 | Markdownでブログ記事を書こう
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

<div class="cover-day-label">Day 6</div>

# Markdownで<br>ブログ記事を書こう

## `.md` ファイルをページとして使う

---

<div class="nav-label">Day 6 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

`.md` ファイルをAstroのページとして使い、**frontmatterでメタデータを管理**できるようになる

</div>

このスライドで学ぶこと：

- AstroでMarkdownファイルをページとして扱う方法
- Markdownの基本的な記法
- frontmatter（記事のメタデータ）の書き方
- MarkdownページにレイアウトとAstroを適用する方法

---

<div class="nav-label">Day 6 / 基礎知識</div>

# AstroでMarkdownを使う

`src/pages/` に `.md` ファイルを置くだけで**URLが自動生成**される

```
src/pages/posts/hello.md  →  /posts/hello というページになる
```

<div class="note-box" style="margin-top:0.8em">

Markdownは簡単な記号でHTMLを書ける記法。`# 見出し` と書くだけで `<h1>見出し</h1>` に変換される

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 6 / 基礎知識</div>

# Markdownの基本的な書き方

::left::

## Markdownで書く

```markdown
# 見出し1（大見出し）
## 見出し2（中見出し）

普通のテキストはそのまま書くと
段落になります。

- リスト項目1
- リスト項目2

**太字** と *斜体* も簡単です。
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## 自動変換されるHTML

```html
<h1>見出し1</h1>
<h2>見出し2</h2>

<p>普通のテキスト...</p>

<ul>
  <li>リスト項目1</li>
  <li>リスト項目2</li>
</ul>

<strong>太字</strong>
```

</div>

---

<div class="nav-label">Day 6 / 基礎知識</div>

# frontmatter：記事の情報欄

`.md` ファイルの先頭に `---` で囲んだブロックを書くと**記事のメタデータ**を定義できる

```markdown
---
title: "Astroを始めよう"
date: "2026-01-10"
description: "Astroの基礎を解説します"
---

ここから本文が始まります。

## はじめに

Astroはとても便利なフレームワークです。
```

<div class="note-box" style="margin-top:0.8em">

`---` より下が記事の本文。YAML形式でキー・バリューを書く

</div>

---

<div class="nav-label">Day 6 / 基礎知識</div>

# Markdownにレイアウトを適用する

frontmatterで `layout` を指定するとヘッダー・フッターが適用される

```markdown
---
layout: ../../layouts/MarkdownLayout.astro
title: "記事タイトル"
date: "2026-01-10"
---
```

<div class="warn-box" style="margin-top:0.8em">

パスは `.md` ファイルの場所からの**相対パス**で書く

`src/pages/posts/` にあるなら `../../layouts/` と2段上がる

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 6 / 基礎知識</div>

# `Astro.props.frontmatter` で受け取る

::left::

`src/layouts/MarkdownLayout.astro`

```astro
---
const { frontmatter } = Astro.props;
---

<html lang="ja">
  <head>
    <title>{frontmatter.title}</title>
  </head>
  <body>
    <h1>{frontmatter.title}</h1>
    <p>投稿日: {frontmatter.date}</p>
    <slot />
  </body>
</html>
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## ポイント

- 通常は `Astro.props` だが Markdown では `Astro.props.frontmatter`
- `frontmatter.title`・`frontmatter.date` でメタデータを使える
- `<slot />` にMarkdown本文が入る

<div class="warn-box" style="margin-top:0.8em">

`<slot />` を忘れると**本文が表示されない**

</div>

</div>

---

<div class="nav-label">Day 6 / 基礎知識</div>

# データの流れ

```
first-post.md の frontmatter
  title: "Astroを始めよう"
  date: "2026-01-10"
       ↓ Astro が自動で渡してくれる
MarkdownLayout.astro
  const { frontmatter } = Astro.props;
  frontmatter.title → "Astroを始めよう"
  frontmatter.date  → "2026-01-10"
       ↓ テンプレートで使う
  <h1>{frontmatter.title}</h1>  → Astroを始めようと表示される
```

---
layout: cover
---

<div class="cover-day-label">Day 6 / 演習問題</div>

# 演習問題

`MarkdownLayout.astro` と `first-post.md` を完成させて<br>
Markdownブログを作ろう

---

<div class="nav-label">Day 6 / 演習問題</div>

# 今回の問題

以下の2つを完成させてください

1. `src/layouts/MarkdownLayout.astro` を完成させる
   - `frontmatter` から `title`・`date` を受け取り表示する
2. `src/pages/posts/first-post.md` を完成させる
   - frontmatter（`layout`・`title`・`date`）を書く
   - Markdown で本文を書く

<div class="note-box" style="margin-top:0.8em">

`src/pages/index.astro` はすでに完成済みなので、記事ページへのリンクが機能することを確認してください

</div>

---

<div class="nav-label">Day 6 / 演習問題</div>

# 完成イメージ

**記事ページ（/posts/first-post）**

```
← 一覧に戻る

Astroを始めよう
投稿日: 2026-01-10

はじめに
────────────────
Astroはとても便利なフレームワークです...
```

---

<div class="nav-label">Day 6 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- `/` を開いて記事一覧が表示されている
- リンクをクリックして `/posts/first-post` に移動できる
- 記事ページにタイトル・投稿日・本文が表示されている

<div class="note-box" style="margin-top:1em">

チャレンジ：`second-post.md` を自分で追加してトップに2件目のリンクが出るか確認しよう

</div>

---

<div class="nav-label">Day 6 / 演習問題</div>

# ヒント

- `Astro.props.frontmatter` で frontmatter のデータを受け取る
- Markdownの `layout` パスは `.md` ファイルからの相対パスで書く

```astro
---
const { frontmatter } = Astro.props;
---
<h1>{frontmatter.title}</h1>
<slot />
```

---

<div class="nav-label">Day 6 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| レイアウトが適用されない | `layout` のパスが違う | `.md` の場所からの相対パスで書く |
| 本文が表示されない | `<slot />` を書き忘れ | レイアウトに `<slot />` を追加する |
| タイトルが表示されない | `frontmatter.` を書き忘れ | `{frontmatter.title}` と書く |

---

<div class="nav-label">Day 6 / チャレンジ</div>

# チャレンジ課題（任意）

`src/pages/posts/second-post.md` を自分で作成してみよう

```markdown
---
layout: ../../layouts/MarkdownLayout.astro
title: "コンポーネントの使い方"
date: "2026-01-15"
---

## コンポーネントとは

UIの部品のことです。一度作れば複数の場所で再利用できます。
```

<div class="note-box" style="margin-top:0.8em">

トップページのリンク一覧にも自動で追加されることを確認しよう

</div>

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>.md</code> ファイルをAstroのページとして使える</li>
  <li>✓&nbsp; frontmatterにメタデータを定義できる</li>
  <li>✓&nbsp; <code>frontmatter</code> をMarkdownレイアウトで受け取れる</li>
  <li>✓&nbsp; <code>&lt;slot /&gt;</code> でMarkdown本文を差し込める</li>
</ul>
