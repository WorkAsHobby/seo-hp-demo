# seo-hp-demo

単一データ仕様 `content/site-spec.yaml` と `brand_tokens` から全ページ・ナビゲーション・内部リンク・メタ情報・JSON-LD構造化データを一貫生成する、Next.js 静的エクスポート版コーポレートサイトデモです。

## アーキテクチャ

- **単一ソース駆動**: `content/site-spec.yaml`（`site-spec.schema.json` v2.0 準拠）を `src/lib/site-spec.ts` でビルド時に読み込み、100% AI特化構成の全23ルート・`:root` デザイントークン・FAQ/Service/Organization/BreadcrumbList/Article JSON-LD を一貫生成します。
- **静的配信設定**: `output: "export"`、`basePath: "/seo-hp-demo"`、`trailingSlash: true`、GitHub Pages 自動デプロイ（`.github/workflows/pages.yml`）。
- **検索エンジン非公開**: 全ページ `noindex, nofollow`、`public/robots.txt` (`Disallow: /`)、`sitemap.xml` 非出力。
- **フォーム挙動**: 各フォームは入力検証と確認表示のみを行い、外部への POST 送信は発生しません。

## ローカル検証

```bash
npm ci
npm run lint
npm run build
```
