# seo-hp-demo

単一データ仕様 `content/site-spec.yaml`（`site-spec.schema.json` v3.3 準拠）および 1記事1Markdown の `content/columns/<slug>.md`（`column-article.schema.json` v3.3 準拠）から全ページ・ナビゲーション・内部リンク・自動目次・OGP・JSON-LD構造化データを一貫生成する、Next.js 静的エクスポート版コーポレートサイトデモです（`seo-hp-kit/starter/` v3.3 統一構造）。

## アーキテクチャ

- **サイト仕様と記事Markdownの分離**：`content/site-spec.yaml`（v3.3）で固定構造（濃色FV実務UIモック・2×3ヘアラインアイコングリッド・4列構造ストリップ・支援モデル `service_models`・総額対比料金カード・公平比較表 `/reason/`）を管理し、実務コラムは `content/columns/<slug>.md`（`react-markdown` + `remark-gfm`・自動目次・`status: "draft"` 完全隔離）で運用します。
- **脱AI生成画像**：装飾的なAI生成画像および箱矢印SVGを排除し、コード描画UIモック・タイポグラフィ構造・モノクロ統一の代表ポートレートで構成しています。
- **静的配信設定**：`output: "export"`、`SITE_MODE=demo NEXT_PUBLIC_BASE_PATH=/seo-hp-demo` による `sync-crawl-assets.mjs` 自動切替、GitHub Pages 自動デプロイ（`.github/workflows/pages.yml`）。
- **検索エンジン非公開**：全ページ `noindex, nofollow`、`robots.txt`（`Disallow: /`）、`sitemap.xml` / `llms.txt` 非出力。
- **フォーム挙動**：`demo` モード時は実 POST 送信を行わず、営業クイズはサーバー側でソルト付き SHA-256 変換して平文非露出としています。

## ローカル検証

```bash
npm ci
npm run lint
SITE_MODE=demo NEXT_PUBLIC_BASE_PATH=/seo-hp-demo npm run build
```
