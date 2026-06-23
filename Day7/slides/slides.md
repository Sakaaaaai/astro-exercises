---
theme: seriph
colorSchema: light
title: Day 7 | テンプレート構文を使いこなそう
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

<div class="cover-day-label">Day 7</div>

# テンプレート構文を<br>使いこなそう

## map・条件分岐・filter

---

<div class="nav-label">Day 7 / ゴール</div>

# 今日のゴール

<div class="note-box" style="font-size:1.5rem; margin-top:0.6em">

配列の `map` による繰り返し表示と、条件分岐による**表示の切り替え**を使いこなせるようになる

</div>

このスライドで学ぶこと：

- `.map()` でデータの数だけHTML要素を生成する
- 三項演算子 `? :` で2択の表示を切り替える
- `&&` 演算子で条件を満たすときだけ表示する
- `.filter()` で配列を絞り込む

---

<div class="nav-label">Day 7 / 基礎知識</div>

# map で繰り返し表示する

配列の `.map()` を使えば、データから自動でHTML要素を生成できる

```astro
---
const fruits = ["りんご", "バナナ", "みかん"];
---

<ul>
  {fruits.map((fruit) => (
    <li>{fruit}</li>
  ))}
</ul>
```

<div class="note-box" style="margin-top:0.8em">

`map` の結果は必ず `{}` で囲む。配列が100件になっても**コードは変わらない**

</div>

---

<div class="nav-label">Day 7 / 基礎知識</div>

# オブジェクトの配列でより実用的に

タイトル・日付・カテゴリなどをまとめたオブジェクト配列で使うことが多い

```astro
---
const posts = [
  { id: 1, title: "最初の記事", category: "入門" },
  { id: 2, title: "2番目の記事", category: "応用" },
];
---

<ul>
  {posts.map((post) => (
    <li>
      <strong>{post.title}</strong>
      <span>{post.category}</span>
    </li>
  ))}
</ul>
```

---
layout: two-cols-header
---

<div class="nav-label">Day 7 / 基礎知識</div>

# 条件分岐①：三項演算子

::left::

## 書き方

```
条件 ? trueのとき : falseのとき
```

## 例

```astro
---
const isLoggedIn = true;
---

<p>
  {isLoggedIn ? "ログイン中" : "ログインしてください"}
</p>
```

`isLoggedIn` が `true` なので<br>**ログイン中**と表示される

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## 使い所

2つの表示のうち**どちらかを選ぶ**ときに使う

- ログイン中 / 未ログイン
- 公開 / 非公開
- 在庫あり / 在庫なし

</div>

---
layout: two-cols-header
---

<div class="nav-label">Day 7 / 基礎知識</div>

# 条件分岐②：&& 演算子

::left::

## 書き方

```
条件 && 表示したい要素
```

## 例

```astro
---
const isNew = true;
---

{isNew && <span class="badge">NEW</span>}
```

`isNew` が `true` なら `NEW` が表示される

`isNew` が `false` なら**何も表示されない**

::right::

<div style="border-left: 3px solid #E0DDD3; padding-left: 1.4em">

## 使い所

**条件を満たすときだけ表示し**、満たさないときは何も出したくないとき

- NEW バッジ
- おすすめラベル
- 管理者メニュー

</div>

---

<div class="nav-label">Day 7 / 基礎知識</div>

# filter で配列を絞り込む

`.filter()` で特定の条件を満たす要素だけを取り出す

```astro
---
const posts = [
  { title: "記事A", category: "入門" },
  { title: "記事B", category: "応用" },
  { title: "記事C", category: "入門" },
];

const beginnerPosts = posts.filter((post) => post.category === "入門");
// → [{ title: "記事A" }, { title: "記事C" }] の2件になる
---

<ul>
  {beginnerPosts.map((post) => <li>{post.title}</li>)}
</ul>
```

---

<div class="nav-label">Day 7 / 基礎知識</div>

# 空のときのフォールバック表示

絞り込み結果が0件のとき「データがありません」と表示する

```astro
{posts.length > 0
  ? <ul>{posts.map((post) => <li>{post.title}</li>)}</ul>
  : <p>データがありません</p>
}
```

<div class="col-2" style="margin-top:0.8em">
<div class="note-box">

1件以上あるとき → 一覧表示

</div>
<div class="note-box">

0件のとき → メッセージ表示

</div>
</div>

---
layout: cover
---

<div class="cover-day-label">Day 7 / 演習問題</div>

# 演習問題

`map`・`&&`・`filter` を使って<br>
記事一覧ページを作ろう

---

<div class="nav-label">Day 7 / 演習問題</div>

# 今回の問題

`src/pages/index.astro` を完成させてください

1. 用意されている `posts` 配列を `map` で繰り返し表示する
2. `isNew: true` のフラグがある記事だけ `NEW` バッジを表示する
3. `category` が `チュートリアル` の記事だけを絞り込んで別セクションに表示する

---

<div class="nav-label">Day 7 / 演習問題</div>

# 完成イメージ

```
全記事一覧
───────────────────────────────
• Astroを始めよう [NEW]      ← isNew: true なので NEW バッジあり
• コンポーネント入門
• 動的ルーティング [NEW]
• スタイルの付け方

チュートリアル記事
───────────────────────────────
• Astroを始めよう
• コンポーネント入門
```

---

<div class="nav-label">Day 7 / 演習問題</div>

# 動作確認

以下をすべて確認できたら完了です

- 全記事が一覧表示されている
- `isNew: true` の記事にだけ `NEW` が表示されている
- カテゴリ絞り込みのセクションが表示されている

<div class="note-box" style="margin-top:1em">

チャレンジ：存在しないカテゴリで絞り込むと「データがありません」が表示されるか確認しよう

</div>

---

<div class="nav-label">Day 7 / 演習問題</div>

# ヒント

- `map` の結果は必ず `{}` で囲む: `{posts.map(...)}`
- `isNew` フラグの表示: `{post.isNew && <span>NEW</span>}`
- 絞り込み: `posts.filter((post) => post.category === "チュートリアル")`

```astro
{posts.map((post) => (
  <li>
    {post.title}
    {post.isNew && <span>[NEW]</span>}
  </li>
))}
```

---

<div class="nav-label">Day 7 / 演習問題</div>

# よくあるエラー

| エラー | 原因 | 解決策 |
|--------|------|--------|
| 一覧が表示されない | `{}` で囲み忘れ | `{posts.map(...)}` と書く |
| `map` が動かない | コールバックがJSXを返していない | `(post) => (<li>...</li>)` のように `()` で囲む |
| `0` が表示される | `&&` の左辺に数値 `0` を使っている | `Boolean(count) && ...` のようにする |

---

<div class="nav-label">Day 7 / チャレンジ</div>

# チャレンジ課題（任意）

`posts` 配列に存在しないカテゴリで絞り込んで、0件のとき「データがありません」と表示してみよう

```astro
---
const advancedPosts = posts.filter((post) => post.category === "上級");
---

<h2>上級記事</h2>
{advancedPosts.length > 0
  ? <ul>{advancedPosts.map((post) => <li>{post.title}</li>)}</ul>
  : <p>データがありません</p>
}
```

---
layout: center
---

# まとめ

<br>

<ul class="checklist">
  <li>✓&nbsp; <code>map</code> でデータの数だけHTML要素を生成できる</li>
  <li>✓&nbsp; <strong><code>&&</code> 演算子</strong>で条件付き表示ができる</li>
  <li>✓&nbsp; 三項演算子で2択の表示切り替えができる</li>
  <li>✓&nbsp; <code>filter</code> で配列を絞り込める</li>
</ul>
