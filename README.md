# ew — Editorial for Everyone

好奇心のためのデジタルエディトリアルメディア。Astro 5 の静的生成を使い、本文は JavaScript なしで表示します。検索・ブックマーク・閲覧傾向はブラウザのローカルストレージだけで扱います。

## 開発

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 記事を追加する

`src/content/articles/index.ts` の `articles` に記事データを追加します。`slug`, `title`, `subtitle`, `category`, `tags`, `date`, `minutes`, `media`, `color`, `icon`, `excerpt`, `body` を定義すると、トップページ、記事ページ、検索インデックスへ反映されます。

## PPDAC Lab

`/ppdac/` でブラウザ内の閲覧集計と実験のデモを確認できます。シミュレーションはサンプルデータをローカルに保存します。運用データの自動収集やAI記事生成は設定していません。

## GitHub Pages

`main` への push で GitHub Actions がビルドとデプロイを行います。`GITHUB_REPOSITORY` を使って Pages のリポジトリサブパスを設定します。独自ドメインでは `SITE_URL` を指定し、必要に応じて `public/CNAME` を追加してください。
