# ew — Editorial for Everyone

好奇心のためのデジタルエディトリアルメディア。Astro 5 の静的生成を使い、本文は JavaScript なしで表示します。検索・ブックマーク・閲覧傾向・A/B実験はブラウザのローカルストレージだけで扱います。訪問者向けページに運用ダッシュボードは表示しません。

## 開発

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 記事を追加する

`src/content/articles/index.ts` の `articles` に記事データを追加します。`slug`, `title`, `subtitle`, `category`, `tags`, `date`, `minutes`, `media`, `color`, `icon`, `excerpt`, `body` を定義すると、トップページ、記事ページ、検索インデックスへ反映されます。

## 自動最適化とデータ

トップページではThompson Samplingによる見出しバリアント選択と、閲覧・ブックマークに応じた記事おすすめを自動で行います。集計結果やWeb Vitals、イベントログはページ下部の「DATA」からJSONファイルに書き出せます。データは訪問者ごとのブラウザ内に保存し、外部送信は行いません。そのため、A/B最適化は各ブラウザ内で完結し、全訪問者を横断した集計は行いません。

## GitHub Pages

`main` への push で GitHub Actions がビルドとデプロイを行います。`GITHUB_REPOSITORY` を使って Pages のリポジトリサブパスを設定します。独自ドメインでは `SITE_URL` を指定し、必要に応じて `public/CNAME` を追加してください。
