---
theme: seriph
colorSchema: light
title: Day 2 | コンポーネントを作ってページを組み立てよう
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

<div class="cover-day-label">Day 2</div>

# コンポーネントを作って<br>ページを組み立てよう

## 部品化でHTMLの重複をなくそう

---

<div class="nav-label">Day 2 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

Astroコンポーネントを作成し、**Propsを使ってデータを渡せる**ようになる

</div>

このスライドで学ぶこと：

- コンポーネントとは何か・なぜ使うのか
- コンポーネントの作り方と置き場所
- `import` してページで使う方法
- Props でコンポーネントにデータを渡す・受け取る方法

---

<div class="nav-label">Day 2 / 基礎知識</div>

# コンポーネントとは何か

UIの**部品**のことです

- ウェブサイトにはカード・ナビバー・ボタンなど**似たデザインが何度も**登場する
- そのたびに同じHTMLをコピー&ペーストすると、変更時に**全箇所を修正**しなければならない
- コンポーネントとして部品化すれば、**1か所を直すだけで全体に反映**できる

<div class="note-box" style="margin-top:0.8em">

一度作った部品を何度でも使い回せる = **再利用性**

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 2 / 基礎知識</div>

# コンポーネントがあると何が変わる？

::left::

## コンポーネントなし

```
index.astro  → カードのHTMLを書く
about.astro  → 同じHTMLをコピー
blog.astro   → またコピー...
```

変更時は**全ページを修正**しなければならない

<div class="warn-box" style="margin-top:0.8em">

**変更のたびにコピー箇所をすべて探して直す**必要がある

</div>

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## コンポーネントあり

```
Card.astro   → カードを1か所に書く
index.astro  → <Card /> と書くだけ
about.astro  → <Card /> と書くだけ
```

変更は **Card.astro の1か所だけ**

<div class="note-box" style="margin-top:0.8em">

全ページに**自動で反映**される

</div>

</div>

---

<div class="nav-label">Day 2 / 基礎知識</div>

# コンポーネントの置き場所

ページとコンポーネントは**置くフォルダが違う**

```
src/pages/      → ページ（URLになるファイル）
src/components/ → コンポーネント（部品として使うファイル）
```

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

**src/pages/**

URLになる。`index.astro` → `/`

ページの全体構成を書く場所

</div>
<div class="note-box">

**src/components/**

URLにならない

ページから使う**部品**を置く場所

</div>
</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 2 / 基礎知識</div>

# コンポーネントをインポートして使う

::left::

## ページ側

`src/pages/index.astro`

```astro
---
import Card from '../components/Card.astro';
---

<Card />
```

1. `import` で読み込む
2. HTMLタグのように `<Card />` と書く

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## コンポーネント側

`src/components/Card.astro`

```astro
---
// フロントマター（準備）
---

<div class="card">
  <h2>カードタイトル</h2>
  <p>説明文</p>
</div>
```

Day1 と同じ `.astro` ファイルの構造

</div>

---

<div class="nav-label">Day 2 / 基礎知識</div>

# `../` パスの意味

`import` のパスは**今いるファイルから**の相対パスで書く

```
src/
  pages/
    index.astro   ← 今いる場所
  components/
    Card.astro    ← 読み込みたいファイル
```

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

**`../`** = 1つ上のフォルダへ移動

`pages/` → `src/` に戻る

</div>
<div class="note-box">

**`../components/Card.astro`**

`src/` から `components/` に入って `Card.astro` を指定

</div>
</div>

---

<div class="nav-label">Day 2 / 基礎知識</div>

# Propsとは

コンポーネントに**情報を渡す仕組み**

- 同じ `Card` でも、カードごとにタイトルや説明が**違う**
- Propsはコンポーネントへの**引数**のようなもの
- 呼び出す側から値を渡し、コンポーネント側で受け取って表示に使う

<div class="note-box" style="margin-top:0.8em">

Propsを使うと**同じコンポーネントを異なる内容で使い回せる**

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 2 / 基礎知識</div>

# Propsを渡す・受け取る

::left::

## 渡す側（ページ）

タグの**属性**として書く

`src/pages/index.astro`

```astro
<Card title="Astro入門"
      description="基礎を学ぼう" />
```

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## 受け取る側（コンポーネント）

`Astro.props` から取り出す

`src/components/Card.astro`

```astro
---
const { title, description } = Astro.props;
---

<div>
  <h2>{title}</h2>
  <p>{description}</p>
</div>
```

</div>

---

<div class="nav-label">Day 2 / 基礎知識</div>

# 同じコンポーネントを使い回す

Propsを変えるだけで**何枚でも**カードを作れる

`src/pages/index.astro`

```astro
---
import Card from '../components/Card.astro';
---

<Card title="カード1" description="1枚目の説明" />
<Card title="カード2" description="2枚目の説明" />
<Card title="カード3" description="3枚目の説明" />
```

<div class="note-box" style="margin-top:0.8em">

カードのデザインを変えたいときは **Card.astro を1か所直すだけ**で全カードに反映される

</div>

---
layout: cover
---

<div class="cover-day-label">Day 2 / 演習問題</div>

# 演習問題

`src/components/Card.astro` を完成させて<br>
カードを3枚表示しよう

---

<div class="nav-label">Day 2 / 演習問題</div>

# 今回の問題

`src/components/Card.astro` を完成させてください

1. `title`（文字列）と `description`（文字列）を Props として受け取る
2. `<div class="card">` の中に `<h2>` で `title` を表示する
3. `<div class="card">` の中に `<p>` で `description` を表示する

<div class="note-box" style="margin-top:0.8em">

`src/pages/index.astro` はすでに完成しています。`Card.astro` を完成させると3枚のカードが表示されます

</div>

---

<div class="nav-label">Day 2 / 演習問題</div>

# 完成イメージ

ブラウザに3枚のカードが表示されれば成功です

```
┌──────────────────────────┐
│ Astro入門                 │  ← h2
│ Astroの基礎を学ぼう        │  ← p
└──────────────────────────┘
┌──────────────────────────┐
│ コンポーネント              │  ← h2
│ UIの部品を作ろう            │  ← p
└──────────────────────────┘
┌──────────────────────────┐
│ Props                    │  ← h2
│ データを渡す仕組み          │  ← p
└──────────────────────────┘
```

---

<div class="nav-label">Day 2 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- プレビューを開いて3枚のカードが表示されている
- 各カードに異なるタイトルと説明が表示されている

<div class="note-box" style="margin-top:1em">

チャレンジ：各カードに `詳しく見る →` リンクが表示されているか確認しよう

</div>

---

<div class="nav-label">Day 2 / 演習問題</div>

# ヒント

- `Astro.props` から値を取り出す：`const { title, description } = Astro.props;`
- コンポーネントの呼び出し方（index.astro を参照）：`<Card title="値" description="値" />`
- インポートパスの `../` に注意：`pages/` から `components/` へは `../components/` と書く

```astro
---
const { title, description } = Astro.props;
---

<div class="card">
  <h2>{title}</h2>
  <p>{description}</p>
</div>
```

---

<div class="nav-label">Day 2 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| カードが表示されない | `import` パスが間違っている | `'../components/Card.astro'` と書く |
| Props の値が表示されない | Props名が一致していない | 渡す側と受け取る側で**同じ名前**を使う |
| 変数が undefined になる | `Astro.props` の取り出しを忘れた | `const { title } = Astro.props;` を書く |

---

<div class="nav-label">Day 2 / チャレンジ</div>

# チャレンジ課題（任意）

`Card` に `link` Props を追加して、カードの下に `詳しく見る →` リンクを表示しよう

`src/components/Card.astro`

```astro
---
const { title, description, link } = Astro.props;
---

<div class="card">
  <h2>{title}</h2>
  <p>{description}</p>
  {link && <a href={link}>詳しく見る →</a>}
</div>
```

`{link && <a>...</a>}` は `link` がある場合だけ表示する書き方です

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>src/components/</code> にコンポーネントを作れる</li>
  <li>✓&nbsp; <code>import</code> してページで<strong>タグとして使える</strong></li>
  <li>✓&nbsp; Props でコンポーネントに<strong>データを渡せる</strong></li>
  <li>✓&nbsp; <code>Astro.props</code> で Props を<strong>受け取れる</strong></li>
</ul>
