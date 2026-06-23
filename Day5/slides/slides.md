---
theme: seriph
colorSchema: light
title: Day 5 | スタイルを付けよう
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

<div class="cover-day-label">Day 5</div>

# スタイルを付けよう

## スコープ付きCSS・グローバルCSS・CSS変数

---

<div class="nav-label">Day 5 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

スコープ付きCSSとグローバルCSSの違いを理解し、**ページとコンポーネントにスタイルを適用**できるようになる

</div>

このスライドで学ぶこと：

- `<style>` タグでコンポーネントにスタイルを付ける
- スコープ付きCSSでファイル内に閉じたスタイルを管理する
- グローバルCSSでサイト全体のスタイルを管理する
- CSS変数で色やサイズを1か所で管理する

---

<div class="nav-label">Day 5 / 基礎知識</div>

# Astroでスタイルを書く基本

`.astro` ファイルの中に `<style>` タグを書くだけでCSSが適用される

```astro
<h1>タイトル</h1>

<style>
  h1 {
    color: royalblue;
    font-size: 2rem;
  }
</style>
```

<div class="note-box" style="margin-top:0.8em">

HTMLファイルにCSSを書くのと**同じ感覚**で使える

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 5 / 基礎知識</div>

# スコープ付きCSS

::left::

## このファイルだけに効く

```astro
<div class="card">
  <h2>{title}</h2>
</div>
<style>
  h2 {
    color: royalblue;
  }
  .card {
    border: 1px solid #ccc;
    padding: 1rem;
    border-radius: 8px;
  }
</style>
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## どう動くか

```
Card.astro の <style> に書いた h2
  → Card.astro の h2 にだけ適用  ✓
  → 他ページの h2 に影響しない   ✓
```

<div class="note-box" style="margin-top:0.8em">

**スタイルを変えても他の場所が崩れない**ので安心して修正できる

</div>

</div>

---

<div class="nav-label">Day 5 / 基礎知識</div>

# グローバルCSS：サイト全体に効かせる

フォント設定や余白リセットなど、**全ページに同じスタイル**を当てたい場合に使う

`src/styles/global.css`

```css
body {
  font-family: sans-serif;
  margin: 0;
  padding: 0;
}
```

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

**スコープ付きCSS**

このコンポーネントだけに適用

`<style>` タグで書く

</div>
<div class="note-box">

**グローバルCSS**

サイト全体に適用

`src/styles/global.css` に書く

</div>
</div>

---

<div class="nav-label">Day 5 / 基礎知識</div>

# グローバルCSSの読み込み方

レイアウトコンポーネントで `import` するだけで全ページに適用される

`src/layouts/BaseLayout.astro`

```astro
---
import '../styles/global.css';   // ← これだけでサイト全体に適用される
const { title } = Astro.props;
---
```

<div class="note-box" style="margin-top:0.8em">

レイアウトは全ページで使われるため、**ここで読み込むと全ページに反映**される

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 5 / 基礎知識</div>

# CSS変数：色を1か所で管理する

::left::

## `:root` で定義する

```css
/* global.css */
:root {
  --color-primary: #3b82f6;
  --color-text: #1a1a1a;
  --spacing-base: 1rem;
}
```

## `var()` で使う

```css
h1 {
  color: var(--color-primary);
  margin-bottom: var(--spacing-base);
}
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## なぜ使うのか

色を何か所にも直接書いていると変更時に全部修正が必要

<div class="note-box" style="margin-top:0.8em">

`--color-primary` を1か所変えるだけで**その変数を使っている全スタイルに反映**される

</div>

</div>

---
layout: cover
---

<div class="cover-day-label">Day 5 / 演習問題</div>

# 演習問題

スコープ付きCSS・グローバルCSS・CSS変数を使って<br>
サイトにスタイルを付けよう

---

<div class="nav-label">Day 5 / 演習問題</div>

# 今回の問題

以下の3つを完成させてください

1. `src/styles/global.css` を完成させる（body のフォント・余白リセット・CSS変数の定義）
2. `src/layouts/BaseLayout.astro` でグローバルCSSを読み込み、ヘッダーにスタイルを付ける
3. `src/pages/index.astro` でスコープ付きCSSを使って見出しとカードを装飾する

---

<div class="nav-label">Day 5 / 演習問題</div>

# 完成イメージ

```
┌─────────────────────────────────┐
│  My Astro Blog        ホーム    │  ← 色付きヘッダー
└─────────────────────────────────┘
  スタイル演習

  ┌───────────────────────────┐
  │ カード1                    │  ← 枠線・角丸のカード
  │ 説明テキスト               │
  └───────────────────────────┘
┌─────────────────────────────────┐
│ © 2026 My Blog                  │  ← フッター
└─────────────────────────────────┘
```

---

<div class="nav-label">Day 5 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- ヘッダーに背景色が付いている
- カードに枠線と角丸が付いている
- サイト全体のフォントが変わっている

<div class="note-box" style="margin-top:1em">

チャレンジ：カードにマウスを乗せると影が強くなる（hover効果）か確認しよう

</div>

---

<div class="nav-label">Day 5 / 演習問題</div>

# ヒント

- グローバルCSSのインポート: `import '../styles/global.css';`（フロントマターに書く）
- CSS変数の定義: `:root { --変数名: 値; }`
- CSS変数の使用: `color: var(--変数名);`
- スコープ付きCSSは `<style>` タグをHTMLの後に書くだけ

---

<div class="nav-label">Day 5 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| グローバルCSSが効かない | パスが違う | `'../styles/global.css'` の相対パスを確認 |
| スコープCSSが効かない | `<style>` の書く場所が違う | HTMLの外（ファイル末尾）に書く |
| CSS変数が効かない | `:root` の外に書いている | `:root {}` の中に変数を定義する |

---

<div class="nav-label">Day 5 / チャレンジ</div>

# チャレンジ課題（任意）

カードに `:hover` セレクターでマウスを乗せたとき影が付くスタイルを追加してみよう

```css
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1rem;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <strong>スコープ付きCSS</strong> と <strong>グローバルCSS</strong> の違いを説明できる</li>
  <li>✓&nbsp; グローバルCSSを <code>import</code> して読み込める</li>
  <li>✓&nbsp; CSS変数を定義して <code>var()</code> で使える</li>
</ul>
