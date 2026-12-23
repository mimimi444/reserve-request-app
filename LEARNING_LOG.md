# 学習ログ：予約リクエストアプリ（Next.js 16.5 / cacheComponents）

> 環境：Next.js 16.5.1（App Router, `cacheComponents: true`）/ React 19 / Tailwind CSS v4（`@tailwindcss/turbopack`）

---

## 1. `"use cache" cannot be used outside of App Router` エラー

### 症状

```
Invariant: "use cache" cannot be used outside of App Router. Expected a WorkUnitStore. This is a bug in Next.js.
```

### 原因

`'use cache'` 付きのデータ取得関数を、`page.tsx` の**トップレベル（コンポーネントの外）で `await`** していた。

```tsx
// NG
const reserveLists = await getReserveState();
export default function Home() { ... }
```

- `'use cache'` を実行するには、Next.js が描画中に用意する「リクエストの情報」（WorkUnitStore）が必要になる。
- トップレベルのコードはモジュールの読み込み時に1回だけ動くので、まだ描画が始まっていない。そのため WorkUnitStore がない。
- メッセージには "bug in Next.js" とあるが、実際の原因は呼び出す場所だった。
- さらに、値がサーバー起動時に固定されるので、`updateTag` で更新しても画面に反映されない。

### 解決

取得処理を `async` な Server Component の中に移した。

```tsx
export default async function Home() {
  const reserveLists = await getReserveState();
  ...
}
```

### 学び

- `'use cache'` の関数はコンポーネントの中で呼ぶ。
- 読み取り用の関数は `'use server'` のファイルに置かない。`'use server'` のファイルから export した関数は、すべてクライアントから呼べる Server Action になるため。→ `src/lib/getReserveState.ts` に分けた。

---

## 2. props から計算できる値を `useState` にしない

### 最初のコード

```tsx
const [reserveState, setReserveState] = useState(true);
const checkSeatsAvailable = () => {
  guestsAmount < seatsLimit ? setReserveState : !setReserveState;
};
checkSeatsAvailable();
```

### 問題点

- `setReserveState` に `()` がないので、関数が呼ばれていなかった。
- 呼べたとしても、render 中に setState すると無限レンダーになる。
- そもそも、満席かどうかは props だけで決まる値。

### 解決（派生値）

```tsx
const isFull = guestsAmount >= seatsLimit;
const isFormDisabled = isPending || isFull;
```

### 学び

- 他の値から計算できるものは state にせず、レンダー中に計算する（derived state）。
- ボタンを無効にするのは UX のための対策。満席の予約を確実に防ぐには、Server Action 側でも空席を確認する必要がある。（TODO）

---

## 3. Tailwind CSS の読み込み

### 確認したこと

読み込み方は正しかった。

1. `next.config` の `turbopack.rules` で、`*.css` に `@tailwindcss/turbopack` を指定
2. `globals.css` に `@import "tailwindcss";` を書く
3. `layout.tsx` で `import "./globals.css";`

### 不要だったもの

- `<link href="globals.css" rel="stylesheet" />`：CSS は `import` で読み込まれ、Next.js が `<link>` も自動で入れる。手書きの方は `/globals.css` を探しに行って 404 になる。
- `<head>` に手書きした `<title>` と `<meta name="description">`：`export const metadata` から自動で出力されるので重複している。

---

## 4. Tailwind のクラスが効かない

### 原因

```tsx
<h1 className="text-3xl, font-bol">  // NG
```

- クラス名は**スペース区切り**で書く。カンマを入れると `text-3xl,` という別の名前のクラスになる。
- `font-bol` は存在しないクラス名（正しくは `font-bold`）。存在しないクラス名はエラーにならず、何も起きないだけ。

### 解決

```tsx
<h1 className="text-3xl font-bold">
```

### 学び

- VS Code 拡張の **Tailwind CSS IntelliSense** を入れると、補完とホバー表示で打ち間違いに気づける。

---

## 5. ページを開くたびに最新データで描画したい

### 仕組み（`cacheComponents: true`）

- 何もしなければ、非同期のデータは**リクエストごとに取得される**。
- `'use cache'` を付けたものだけが使い回される。
- そのため、`getReserveState` に `'use cache'` が付いていると、ページを更新しても古いデータのままになる。

### 選択肢

| 方法 | 内容 | 注意点 |
| --- | --- | --- |
| A. 毎回取得 | `'use cache'` を外し、`<Suspense>` で囲む | Suspense が必須になる |
| B. キャッシュと更新 | `'use cache'` と `cacheTag` を付け、Server Action で `updateTag` | CMS の管理画面で直接編集したときは更新されない |

→ 予約状況は管理画面での編集もすぐ反映したいので、**A を選んだ**。

---

## 6. `Next.js encountered uncached data during prerendering` エラー

### 原因

`Suspense` で囲んだ場所と、データを待っている場所がずれていた。

```tsx
export default async function Home() {
  const reserveLists = await getReserveState(); // ← Suspense の外（親）で待っている
  return (
    <Suspense>
      <ReserveState ... />                      // ← 取得済みの値を表示するだけ
    </Suspense>
  );
}
```

- `Suspense` が受け止められるのは、**自分の子の中で起きた待ち**だけ。

### 解決の方向性

- `await` を、`Suspense` の内側にある async コンポーネントへ移す。
- `Home` 自体は `await` しない。`async` を外せるかどうかで、うまく移せたか確認できる。
- `Form` と `ReserveState` が同じデータを使う場合は、1つの async コンポーネントの中で両方を描画すると、API へのリクエストが1回で済む。
- `fallback` を入れておくと、`Suspense` が働いていることを画面で確認できる。

### 結果

`Reserve` という async コンポーネントを作り、データ取得と `ReserveState`・`Form` の描画をその中にまとめた。`page.tsx` ではそれを `<Suspense fallback>` で囲んで解決した。

---

## 7. フォームを送信しても予約状況が更新されない

### 原因

- Server Action を実行しただけでは、ページの Server Component は描画し直されない。
- それまでは `updateTag` が描画し直すきっかけになっていたが、方法 A に変えたときにコメントアウトしていた。
- 「キャッシュしなければ毎回最新」の「毎回」は、**ページへのリクエストごと**（リロードやページ遷移）のこと。フォームの送信は Server Action の呼び出しなので、これには含まれない。

### 解決

送信が成功したあとに、Server Action の中で `refresh()`（`next/cache`）を呼んだ。

### 使い分け

| API | 使う場面 |
| --- | --- |
| `refresh()` | キャッシュは使っていない。今のページを描画し直したい |
| `updateTag(tag)` | `'use cache'` と `cacheTag` でキャッシュしたデータを更新したい |
| `revalidatePath(path)` | 指定したパスのキャッシュをまとめて更新したい |

---

## 8. アクセス数が多い場合のキャッシュ戦略（Webhook によるオンデマンド再検証）

### 疑問

アクセスのたびに描画していると、アクセス数が多いサイトではサーバーの負荷が無駄に大きくなるのでは？

### 答え：キャッシュして、データが変わったときだけ捨てる

```
[microCMS で予約が追加・編集される]
        │ Webhook（POST）
        ▼
[Route Handler（例: app/api/revalidate/route.ts）]
        │ revalidateTag("reserveState", ...)
        ▼
[タグのキャッシュが古い扱いになる → 次のアクセスで取り直す]
```

1. データ取得関数に `'use cache'` と `cacheTag("reserveState")` を付ける
2. Webhook を受け取る Route Handler を作る
3. その中で `revalidateTag` を呼ぶ

管理画面で直接編集したときも反映されるので、方法 B の弱点がなくなる。

### `updateTag` と `revalidateTag`

| | `updateTag` | `revalidateTag` |
| --- | --- | --- |
| 呼べる場所 | Server Action だけ | Server Action と Route Handler |
| 主な用途 | 自分のアプリで送信したあと、すぐ最新を見せる | 外部（Webhook など）からキャッシュを捨てる |

→ 両方を組み合わせるのが実践的。自分のフォームからの送信は `updateTag`、管理画面での編集は Webhook と `revalidateTag` で反映する。

### 考えておくポイント

- **`revalidateTag` の第2引数（profile）は必須**（1引数の形は非推奨）
  - `"max"`：古いデータを返しながら、裏で取り直す（速い・少しの間は古い）
  - `{ expire: 0 }`：次のアクセスで必ず取り直す（正確・そのアクセスは遅い）
  - 空席状況のように正確さが大事なデータでは、どちらを選ぶか検討する
- **Webhook の受け口を守る**：Route Handler は公開された URL なので、Webhook のシークレット（署名）を確認する。シークレットは環境変数で管理し、コードやリポジトリには書かない。
- **キャッシュしても「売りすぎ」は防げない**：キャッシュは表示を速くするためのもの。予約を受け付けるかどうかの最終判断は、Server Action の中でキャッシュを通さずに最新データを見て行う。
- サーバーを複数台で動かす場合は、Distributed Tag Coordination（`cacheHandlers.md`）も関係する。

---

## 残っている TODO

- [x] 6 の修正（取得処理を Suspense の内側へ移す）
- [ ] Server Action でも空席を確認する
- [ ] `submitFormAction` の `catch` で `success: false` を返す
- [ ] `state.data` が `undefined` のときの対策（`state.data?.name`）
- [x] 方法 A にしたことに合わせて、`updateTag` の扱いを見直す → `refresh()` に置き換えた
- [ ] 使わなくなった `cacheTag` と `updateTag` の import を消す
- [ ] （発展）Webhook と `revalidateTag` によるオンデマンド再検証を試す
- [ ] `layout.tsx` の不要な `<link>` と `<head>` を整理する

## 参考

- `node_modules/next/dist/docs/messages/blocking-route.md`
- `node_modules/next/dist/docs/messages/blocking-prerender-dynamic.md`
- `node_modules/next/dist/docs/app/api-reference/functions/connection.md`
- `node_modules/next/dist/docs/app/api-reference/functions/refresh.md`
- `node_modules/next/dist/docs/app/api-reference/functions/revalidateTag.md`
- `node_modules/next/dist/docs/app/api-reference/functions/updateTag.md`
- React Docs: Choosing the State Structure
