---
theme: seriph
colorSchema: light
title: Day 3 | レイアウトコンポーネントで共通部分を管理しよう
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

<div class="cover-day-label">Day 3</div>

# レイアウトコンポーネントで<br>共通部分を管理しよう

## ヘッダー・フッターを1か所にまとめる

---

<div class="nav-label">Day 3 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

レイアウトコンポーネントを作り、**ヘッダー・フッターを複数ページで使い回せる**ようになる

</div>

このスライドで学ぶこと：

- レイアウトコンポーネントとは何か・なぜ使うのか
- `src/layouts/` フォルダの役割
- `<slot />` でコンテンツを差し込む仕組み
- ページ側でレイアウトを使う方法

---

<div class="nav-label">Day 3 / 基礎知識</div>

# レイアウトコンポーネントとは

すべてのページで**共通して表示される部分**をまとめるコンポーネント

- ヘッダー（上部のナビゲーション）
- フッター（下部のコピーライト）
- `<head>` タグ（文字コード・タイトル設定）

<div class="note-box" style="margin-top:0.8em">

これらを1つのファイルにまとめておき、各ページは**それを着せるだけ**にする

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 3 / 基礎知識</div>

# レイアウトがないと何が起きる？

::left::

## レイアウトなし

```
index.astro → head・ヘッダー・フッターを書く
about.astro → 全部コピー&ペースト
blog.astro  → またコピー...
```

<div class="warn-box" style="margin-top:0.8em">

**変更のたびに全ページを修正**しなければならない

</div>

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## レイアウトあり

```
BaseLayout.astro → 共通部分を1か所に書く
index.astro      → <BaseLayout>...</BaseLayout>
about.astro      → <BaseLayout>...</BaseLayout>
```

<div class="note-box" style="margin-top:0.8em">

変更は **BaseLayout.astro の1か所だけ**

</div>

</div>

---

<div class="nav-label">Day 3 / 基礎知識</div>

# ファイルの置き場所

レイアウトは **`src/layouts/`** フォルダに置くのが慣習

```
src/
  layouts/
    BaseLayout.astro  ← レイアウトファイル
  pages/
    index.astro
    about.astro
  components/
    Card.astro
```

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

**src/pages/**

URLになるページファイル

</div>
<div class="note-box">

**src/layouts/**

レイアウトファイル。URLにならない

</div>
</div>

---

<div class="nav-label">Day 3 / 基礎知識</div>

# `<slot />` の仕組み

レイアウト内に書く**コンテンツの差し込み口**

- `<slot />` と書いた場所に、各ページのコンテンツが入る
- ページ側でタグの間に書いたHTMLが `<slot />` の位置に差し込まれる

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

**レイアウト側**

```astro
<main>
  <slot />
</main>
```

`<slot />` がコンテンツの受け口

</div>
<div class="warn-box">

**`<slot />` を書き忘れると**

ページのコンテンツが**何も表示されない**

必ず書くこと

</div>
</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 3 / 基礎知識</div>

# BaseLayout.astro を作る

::left::

`src/layouts/BaseLayout.astro`

```astro
---
const { title } = Astro.props;
---
<html lang="ja">
  <head><title>{title}</title></head>
  <body>
    <header>
      <a href="/">ホーム</a>
    </header>
    <main>
      <slot />
    </main>
    <footer><p>© 2026</p></footer>
  </body>
</html>
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## ポイント

- `title` を Props で受け取り `<title>` に使う
- ヘッダー・フッターは**全ページ共通**
- `<slot />` の位置に各ページの内容が入る

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 3 / 基礎知識</div>

# ページ側での使い方

::left::

`src/pages/index.astro`

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="トップページ">
  <h1>ようこそ</h1>
  <p>Astroのサイトへ</p>
</BaseLayout>
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## 流れ

1. `import` でレイアウトを読み込む
2. タグとして使い `title` を Props で渡す
3. タグの**間に書いたHTML**が `<slot />` の位置に入る

<div class="note-box" style="margin-top:0.8em">

`<BaseLayout>` `</BaseLayout>` の間に書いた内容がページごとのコンテンツになる

</div>

</div>

---

<div class="nav-label">Day 3 / 基礎知識</div>

# slot に差し込まれるイメージ

ブラウザに届く最終的なHTMLはこうなる

```html
<html lang="ja">
  <head><title>トップページ</title></head>
  <body>
    <header><a href="/">ホーム</a></header>
    <main>
      <h1>ようこそ</h1>      ← slot の位置にコンテンツが入った
      <p>Astroのサイトへ</p>
    </main>
    <footer><p>© 2026</p></footer>
  </body>
</html>
```

---
layout: cover
---

<div class="cover-day-label">Day 3 / 演習問題</div>

# 演習問題

`src/layouts/BaseLayout.astro` を完成させて<br>
全ページに共通レイアウトを適用しよう

---

<div class="nav-label">Day 3 / 演習問題</div>

# 今回の問題

`src/layouts/BaseLayout.astro` を完成させてください

1. Props で `title`（文字列）を受け取り `<title>` タグに使う
2. ヘッダーに**ホーム**（`/`）と**概要**（`/about`）へのリンクを作る
3. `<main>` タグの中に `<slot />` を置く
4. フッターに `© 2026 Astro Blog` と表示する

<div class="note-box" style="margin-top:0.8em">

`src/pages/index.astro` と `about.astro` はすでに完成しています。`BaseLayout.astro` を完成させると両ページにレイアウトが適用されます

</div>

---

<div class="nav-label">Day 3 / 演習問題</div>

# 完成イメージ

```
[ホーム] [概要]                 ← ナビゲーション（全ページ共通）
─────────────────────────────
（ここにページのコンテンツが入る）
─────────────────────────────
© 2026 Astro Blog             ← フッター（全ページ共通）
```

<div class="note-box" style="margin-top:1em">

`/` と `/about` の両方で**同じヘッダー・フッター**が表示されます

</div>

---

<div class="nav-label">Day 3 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- `/` を開いてヘッダーとフッターが表示されている
- `/about` を開いても同じヘッダーとフッターが表示されている
- ナビゲーションのリンクで `/` ⇔ `/about` を移動できる

<div class="note-box" style="margin-top:1em">

チャレンジ：ヘッダーに背景色が付いているか確認しよう

</div>

---

<div class="nav-label">Day 3 / 演習問題</div>

# ヒント

- Props の受け取り: `const { title } = Astro.props;`
- リンクの書き方: `<a href="/">ホーム</a>`
- `<slot />` を忘れるとページのコンテンツが表示されない

```astro
<main>
  <slot />
</main>
```

---

<div class="nav-label">Day 3 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| コンテンツが表示されない | `<slot />` を書き忘れ | `<main>` の中に `<slot />` を書く |
| レイアウトが適用されない | `import` パスが間違っている | `'../layouts/BaseLayout.astro'` と書く |
| ページが崩れる | 閉じタグが抜けている | `</BaseLayout>` を書く |

---

<div class="nav-label">Day 3 / チャレンジ</div>

# チャレンジ課題（任意）

`<style>` タグでヘッダーに背景色を付けてみよう

`src/layouts/BaseLayout.astro`

```astro
<style>
  header {
    background-color: #1a1a2e;
    padding: 1rem;
  }
  header a {
    color: white;
    margin-right: 1rem;
    text-decoration: none;
  }
</style>
```

<div class="note-box" style="margin-top:0.8em">

Astroのスタイルはそのコンポーネントだけに適用されるため、**他ページに影響しない**

</div>

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>src/layouts/</code> にレイアウトコンポーネントを作れる</li>
  <li>✓&nbsp; <code>&lt;slot /&gt;</code> でコンテンツを差し込む仕組みを理解している</li>
  <li>✓&nbsp; 複数ページで<strong>同じレイアウトを使い回せる</strong></li>
</ul>
