---
theme: seriph
colorSchema: light
title: Day 1 | Astroを起動してHello Worldページを作ろう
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

<div class="cover-day-label">Day 1</div>

# Astroを起動して<br>Hello World ページを作ろう

## Astroの基本構造を理解してページを表示しよう

---

<div class="nav-label">Day 1 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

Astroプロジェクトを起動し、**ブラウザにページを表示できるようになる**

</div>

このスライドで学ぶこと：

- Astroとは何か・何が得意か
- `.astro` ファイルの2つのエリア（フロントマター / HTMLテンプレート）
- `{変数名}` でHTMLに値を埋め込む方法
- ファイル名がそのままURLになる仕組み

---

<div class="nav-label">Day 1 / 基礎知識</div>

# Astroとは何か

ウェブサイトを作るための**フレームワーク（道具箱）**

フレームワークとは、よく使う機能が**あらかじめ用意された便利な道具セット**のことです

- ゼロからすべてを自分で書かなくてよい
- Astroの仕組みを活用することで**速く・きれいに**サイトを作れる
- **HTMLをベースにしている**ため、HTMLを少し知っているだけでも始められる

<div class="note-box" style="margin-top:0.8em">

難しそうに聞こえるかもしれませんが、HTMLを書いた経験があれば十分に使いこなせます

</div>

---

<div class="nav-label">Day 1 / 基礎知識</div>

# Astroが得意なこと

**コンテンツ中心のサイト**に特に向いています

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

**向いているサイト**

- ブログ
- ポートフォリオ
- ドキュメントサイト

</div>
<div class="note-box">

**なぜ得意なのか**

HTMLを基本として、必要な部分だけJavaScriptを使う設計のため、ページの読み込みが**速い**

</div>
</div>

---

<div class="nav-label">Day 1 / 基礎知識</div>

# .astroファイルの構造

ページファイルは **2つのエリア** に分かれています

| エリア | 場所 | 役割 |
|--------|------|------|
| **フロントマター** | `---` で囲んだ部分 | ページ表示前の**準備**（変数定義など） |
| **HTMLテンプレート** | `---` の下 | ブラウザに**表示される**部分 |

<div class="note-box" style="margin-top:1em">

`.astro` ファイルを開いたら、まず `---` を探そう

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 1 / 基礎知識</div>

# 2つのエリアを見てみよう

::left::

## エリア 1：フロントマター

`src/pages/index.astro`

```js
---
// ここに JavaScript を書く
const title = "Astroへようこそ";
---
```

ページを表示する前の**仕込み**場所

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## エリア 2：HTMLテンプレート

`src/pages/index.astro`

```html
<!-- フロントマターの下 -->
<h1>{title}</h1>
```

書いたものがブラウザに**表示される**

</div>

---

<div class="nav-label">Day 1 / 基礎知識</div>

# 2つのエリアの関係

**料理**で例えると...

<br>

<div class="col-2">
<div class="note-box">

**フロントマター**<br>= 厨房での**仕込み**

変数を定義したり<br>データを用意する場所

</div>
<div class="note-box">

**HTMLテンプレート**<br>= お客さんに出す**料理**

書いたものが<br>ブラウザに表示される

</div>
</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 1 / 基礎知識</div>

# `{変数名}` でHTMLに値を埋め込む

::left::

`src/pages/index.astro`

```astro {1-3|6}
---
const name = "太郎";
const age = 25;
---

<p>{name}さんは{age}歳です。</p>
```

ブラウザには「**太郎さんは25歳です。**」と表示される

::right::

- `{name}` と書くと、変数 `name` の中身が表示される
- `{}` を書き忘れると `name` という**文字がそのまま**表示されてしまう

<div class="warn-box" style="margin-top:1em">

**注意**：`{title}` と書くこと<br>
`title` だけでは変数として認識されない

</div>

---

<div class="nav-label">Day 1 / 基礎知識</div>

# ファイル名がそのままURLになる

`src/pages/` 内の `.astro` ファイルは**自動的にページになります**

```
src/pages/index.astro  →  /（トップページ）
src/pages/about.astro  →  /about
src/pages/blog.astro   →  /blog
```

<br>

特別な設定は**一切不要！**

<div class="note-box">

`about.astro` を作れば `/about` というURLのページが自動で生まれる

</div>

---

<div class="nav-label">Day 1 / 基礎知識</div>

# 開発サーバーの起動方法

```bash
npm install    # 必要なパッケージをインストール（初回だけ）
npm run dev    # 開発サーバーを起動
```

<div class="col-2" style="margin-top:1em">
<div class="note-box">

**`npm install`**

必要な道具を全部まとめてインストール。初回だけ実行すればOK

</div>
<div class="note-box">

**`npm run dev`**

開発サーバーを起動。保存するたびに**自動で反映**

StackBlitz では**開くと自動起動**します

</div>
</div>

---
layout: cover
---

<div class="cover-day-label">Day 1 / 演習問題</div>

# 演習問題

`src/pages/index.astro` を編集して<br>
ページを完成させよう

---

<div class="nav-label">Day 1 / 演習問題</div>

# 今回の問題

`src/pages/index.astro` を編集して以下の仕様を満たしてください

1. フロントマターに変数 `title` を定義して `Astroへようこそ` を代入する
2. フロントマターに変数 `authorName` を定義して自分の名前を代入する
3. `<h1>` タグで `title` の値を表示する
4. `<p>` タグで `authorName` の値を `制作者: 太郎` のように表示する

---

<div class="nav-label">Day 1 / 演習問題</div>

# 完成イメージ

ブラウザにこのように表示されれば成功です

```
Astroへようこそ     ← h1タグで表示される

制作者: 太郎        ← pタグで表示される
```

<div class="note-box" style="margin-top:1em">

`太郎` の部分は自分の名前になります。`authorName` に代入した値が表示されます

</div>

---

<div class="nav-label">Day 1 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- `<h1>` に `Astroへようこそ` と表示されている
- `<p>` に `制作者: 〇〇（自分の名前）` と表示されている

<div class="note-box" style="margin-top:1em">

チャレンジ：`今日の日付: 2026/6/21` のように日付も表示されているか確認しよう

</div>

---

<div class="nav-label">Day 1 / 演習問題</div>

# ヒント

- フロントマターは `---` で囲む（開きと閉じの**両方**が必要）
- 変数の定義: `const 変数名 = "値";`
- HTML側で変数を使うときは `{変数名}` と書く
- 文字列と変数を組み合わせるにはバッククォートを使う

```astro
<p>{`制作者: ${authorName}`}</p>
```

---

<div class="nav-label">Day 1 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| ページが表示されない | `---` が1つしかない | 開きと閉じの `---` が**両方**必要 |
| 変数名がそのまま表示される | `{}` を書き忘れ | `{title}` と書く |
| 更新が反映されない | 保存し忘れ | ファイルを保存する |

---

<div class="nav-label">Day 1 / チャレンジ</div>

# チャレンジ課題（任意）

`new Date().toLocaleDateString('ja-JP')` を使って、<br>
**今日の日付をページに表示**してみよう

`src/pages/index.astro`

```astro
---
const today = new Date().toLocaleDateString('ja-JP');
---

<!-- 以下を追加 -->
<p>今日の日付: {today}</p>
```

表示例 → `今日の日付: 2026/6/21`

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>.astro</code> ファイルの<strong>2つのエリア</strong>を理解している</li>
  <li>✓&nbsp; フロントマターで<strong>変数を定義</strong>できる</li>
  <li>✓&nbsp; <code>{変数名}</code> でHTMLに<strong>変数を埋め込める</strong></li>
</ul>
