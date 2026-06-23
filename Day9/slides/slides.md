---
theme: seriph
colorSchema: light
title: Day 9 | 404ページとナビゲーションを改善しよう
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

<div class="cover-day-label">Day 9</div>

# 404ページとナビゲーションを<br>改善しよう

## 存在しないURLの対応・アクティブリンク

---

<div class="nav-label">Day 9 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

存在しないURLにアクセスしたときの404ページを作り、**現在のページを強調するナビゲーション**を実装できるようになる

</div>

このスライドで学ぶこと：

- 404ページの作り方（ファイル名だけで完成）
- `Astro.url.pathname` で現在のURLを取得する
- 三項演算子でアクティブなリンクを強調する
- NavLink コンポーネントで再利用しやすくする

---

<div class="nav-label">Day 9 / 基礎知識</div>

# 404ページとは・なぜ必要か

存在しないURLにアクセスされたとき**「ページが見つかりません」と伝える専用ページ**

```
ユーザーが /xyz にアクセス
  → そんなページはない
  → 何も表示しない → ユーザーが迷子になる  ✗

  → 404ページを表示 → 「トップへ戻る」リンクで誘導  ✓
```

<div class="note-box" style="margin-top:0.8em">

ユーザーが迷子にならないよう、**必ずトップへ戻るリンク**を付ける

</div>

---

<div class="nav-label">Day 9 / 基礎知識</div>

# 404ページの作り方

`src/pages/404.astro` というファイルを作るだけ。特別な設定は不要

```
src/pages/
  index.astro    → /
  about.astro    → /about
  404.astro      → 存在しないURLにアクセスしたとき自動で表示される
```

```astro
---
// 404.astro
---
<html lang="ja">
  <body>
    <h1>404 - ページが見つかりません</h1>
    <p>お探しのページは存在しません。</p>
    <a href="/">トップページへ戻る</a>
  </body>
</html>
```

---

<div class="nav-label">Day 9 / 基礎知識</div>

# アクティブリンクとは

**今開いているページのナビゲーションリンクを強調表示**する機能

```
/ ページを開いているとき:
  [ホーム（太字・下線）] [概要]    ← 今いるページが強調される

/about ページを開いているとき:
  [ホーム] [概要（太字・下線）]    ← /about のリンクが強調される
```

<div class="note-box" style="margin-top:0.8em">

ユーザーが今どこにいるかを視覚的に伝えられるため、**使いやすいサイト**になる

</div>

---

<div class="nav-label">Day 9 / 基礎知識</div>

# `Astro.url` で現在のURLを取得する

`Astro.url.pathname` で今開いているページのパスを取得できる

```astro
---
const currentPath = Astro.url.pathname;
// / を開いているとき      → currentPath = "/"
// /about を開いているとき → currentPath = "/about"
---
```

<div class="note-box" style="margin-top:0.8em">

`Astro.url` はどの `.astro` ファイルからでも使えるグローバルな値

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 9 / 基礎知識</div>

# アクティブリンクの実装

::left::

`currentPath` とリンク先を比較してクラスを切り替える

```astro
---
const currentPath = Astro.url.pathname;
---
<nav>
  <a href="/" class={currentPath === "/" ? "active" : ""}>
    ホーム
  </a>
  <a href="/about" class={currentPath === "/about" ? "active" : ""}>
    概要
  </a>
</nav>

<style>
  .active { font-weight: bold; border-bottom: 2px solid currentColor; }
</style>
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## ポイント

- 三項演算子で `"active"` か `""` かを切り替える
- `===` で**完全一致**を確認する

<div class="note-box" style="margin-top:0.8em">

Day7で学んだ三項演算子をナビゲーションに応用

</div>

</div>

---

<div class="nav-label">Day 9 / 基礎知識</div>

# NavLink コンポーネントで再利用する

リンクを追加するたびに同じコードを書かないよう、コンポーネント化する

`src/components/NavLink.astro`

```astro
---
const { href, label } = Astro.props;
const currentPath = Astro.url.pathname;
const isActive = currentPath === href;
---

<a href={href} class={isActive ? "active" : ""}>{label}</a>

<style>
  .active { font-weight: bold; border-bottom: 2px solid white; }
</style>
```

使う側: `<NavLink href="/" label="ホーム" />`

---
layout: cover
---

<div class="cover-day-label">Day 9 / 演習問題</div>

# 演習問題

404ページを作り、<br>
ナビゲーションにアクティブ表示を付けよう

---

<div class="nav-label">Day 9 / 演習問題</div>

# 今回の問題

以下の3つを完成させてください

1. `src/pages/404.astro` を作成する（分かりやすいメッセージとトップへのリンク）
2. `src/components/NavLink.astro` を完成させる（`href` と `label` を受け取り、現在ページなら強調表示）
3. `src/layouts/BaseLayout.astro` のナビゲーションに `NavLink` を使ってアクティブ表示を追加する

---

<div class="nav-label">Day 9 / 演習問題</div>

# 完成イメージ

**通常のページ（/）**

```
[ホーム（下線あり）] [概要]
───────────────────────────
トップページのコンテンツ
```

**存在しないURL（/xyz など）**

```
404 - ページが見つかりません

お探しのページは存在しません。

→ トップページへ戻る
```

---

<div class="nav-label">Day 9 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- `/` を開いてホームのリンクが強調されている
- `/about` を開いて概要のリンクが強調されている
- `/xyz` など存在しないURLで404ページが表示される

<div class="note-box" style="margin-top:1em">

チャレンジ：404ページにユーモアのあるメッセージを追加してみよう

</div>

---

<div class="nav-label">Day 9 / 演習問題</div>

# ヒント

- `Astro.url.pathname` で現在のパスを取得する
- 三項演算子でクラスを切り替える

```astro
---
const { href, label } = Astro.props;
const currentPath = Astro.url.pathname;
const isActive = currentPath === href;
---

<a href={href} class={isActive ? "active" : ""}>{label}</a>
```

- 404ページはファイル名が `404.astro` であれば自動的に機能する

---

<div class="nav-label">Day 9 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| 404ページが表示されない | ファイル名が違う | `src/pages/404.astro` になっているか確認 |
| 全リンクがアクティブになる | `===` でなく `==` を使っている | `===` で完全一致を確認する |
| `Astro.url` が undefined | フロントマター外で使っている | `---` の中（フロントマター）で使う |

---

<div class="nav-label">Day 9 / チャレンジ</div>

# チャレンジ課題（任意）

404ページに遊び心のあるメッセージや絵文字を追加してみよう

```astro
<div style="text-align: center; padding: 4rem;">
  <p style="font-size: 5rem;">( ._. )</p>
  <h1>404 - ページが見つかりません</h1>
  <p>探し物は見つかりませんでした。</p>
  <p>URLに間違いがないか確認してください。</p>
  <a href="/">→ トップページへ戻る</a>
</div>
```

<div class="note-box" style="margin-top:0.8em">

エラーページも**ユーザー体験**の一部です

</div>

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>404.astro</code> を作成して404ページを表示できる</li>
  <li>✓&nbsp; <code>Astro.url.pathname</code> で現在のURLを取得できる</li>
  <li>✓&nbsp; <strong>三項演算子でアクティブスタイル</strong>を切り替えられる</li>
</ul>
