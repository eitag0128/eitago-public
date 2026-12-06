# EitaGo 公式サイト（公開用リポジトリ）

公開サイト [https://eitago.jp/](https://eitago.jp/) の Astro 静的サイトソースです。  
GitHub Pages（GitHub Actions 自動デプロイ）で配信します。

> **厳守事項**：このリポジトリは公開前提です。本人用の下書き・非公開資料・認証情報・トークン・確認用サイト設定は一切含めないでください。

## 編集場所

| 変更したい内容 | ファイル |
| --- | --- |
| トップページ | `src/pages/index.astro` |
| ゲーム紹介（RE:PLAN NIPPON HOKKAIDO） | `src/pages/game.astro` |
| 自己紹介 | `src/pages/about.astro` |
| お問い合わせ | `src/pages/contact.astro` |
| ブログ一覧・記事テンプレート | `src/pages/articles/index.astro`, `src/pages/articles/[slug].astro` |
| 記事本文（Markdown） | `src/content/articles/*.md` |
| サイト共通レイアウト・メタ情報 | `src/layouts/SiteLayout.astro` |
| ヘッダー・フッター・ロゴ | `src/components/Header.astro`, `Footer.astro`, `GameLogo.astro` |
| サイト設定・ナビゲーション | `src/lib/site.ts` |
| スタイル全体 | `src/styles/global.css` |
| 画像・JS・favicon・OG画像 | `public/images/portfolio/`, `public/assets/site.js`, `public/favicon.svg`, `public/og.png` |

## ローカルでの編集・プレビュー・更新（Claude Code / Antigravity 共通）

```powershell
# 初回のみ依存パッケージをインストール
npm install

# 開発サーバー（編集内容を即時プレビュー）
npm run dev
# → http://127.0.0.1:4321/ で確認

# 本番用静的ビルド & プレビュー確認
npm run build
npm run preview
```

### 公開更新手順

```powershell
git status
git add .
git commit -m "変更内容の説明"
git push origin main
```

`main` ブランチへ push すると `.github/workflows/deploy.yml` が自動実行され、GitHub Pages に反映されます。

## カスタムドメイン（eitago.jp）への切替メモ

- 仮 URL 期間（例：`https://eitag0128.github.io/eitago-public/`）は GitHub Actions が自動で `SITE_BASE` を付与します。
- GitHub リポジトリの **Settings → Pages → Custom domain** に `eitago.jp` を設定（または `public/CNAME` に `eitago.jp` を 1 行記載）し、お名前.com の DNS を切り替えると、自動的にルート配信（`SITE_BASE=/`）になります。
- 現行 `eitago.jp`（Sites v31）に合わせて `src/layouts/SiteLayout.astro` の既定値に `noindex = true`（`<meta name="robots" content="noindex,nofollow">`）を残しています。検索エンジンへ掲載したい場合は `noindex = false` に変更してください。
