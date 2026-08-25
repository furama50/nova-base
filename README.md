# NOVA BASE

NOVA BASEは、架空のコワーキングスペースを題材にしたWebサイトです。Web制作、Astro、TypeScript、Codexを活用した開発フローを学ぶためのポートフォリオプロジェクトとして制作しています。

掲載している施設、所在地、営業時間、料金などはすべて架空の設定です。実在する施設やサービスではありません。

## 主なページ

| ルート | ページ | 内容 |
| --- | --- | --- |
| `/` | HOME | NOVA BASEの特徴、空間、料金、問い合わせ導線をまとめたトップページ |
| `/about` | ABOUT | NOVA BASEが大切にする価値観や目指す働き方を紹介 |
| `/spaces` | SPACES | 利用できる4つの空間と設備、利用シーンを紹介 |
| `/pricing` | PRICING | DROP-IN、MONTHLY、TEAMの料金と選び方を案内 |
| `/access` | ACCESS | 架空の所在地、営業時間、駅からの行き方、入館方法を案内 |
| `/contact` | CONTACT | 見学や利用相談を想定した非送信のデモフォーム |
| カスタム404 | PAGE NOT FOUND | 存在しないURLからHOMEや主要ページへ戻るための案内 |

## 主な特徴

- Astroによる静的サイト
- 通常のCSSによるレスポンシブ対応
- `BaseLayout`、Header、Footerと再利用可能なUIコンポーネント
- HOMEとPRICINGで共通利用する料金データ
- HTML標準機能とクライアントサイドJavaScriptを組み合わせたデモフォーム
- 主要ページへの復帰導線を持つカスタム404
- title、description、Open Graph、Twitter Cardの共通メタ基盤
- スキップリンク、フォーカス表示、フォームラベル、ARIA、reduced motionへの配慮
- `astro check`によるAstro・TypeScript診断

## 技術スタック

| 技術 | 用途 |
| --- | --- |
| Astro 7.2.6 | ページ、コンポーネント、静的サイト生成 |
| TypeScript 6.0.3 | Propsやデータ構造の型定義、静的診断 |
| CSS | デザイン、レイアウト、レスポンシブ対応 |
| Node.js 22.12.0以上 | 開発・ビルド実行環境 |
| npm | 依存関係とscriptsの管理 |

## セットアップ

Node.js 22.12.0以上とnpmが必要です。リポジトリを取得後、プロジェクトルートで次のコマンドを実行します。

```sh
npm install
npm run dev
```

開発サーバーは通常 `http://localhost:4321` で起動します。

## npm scripts

| コマンド | 用途 |
| --- | --- |
| `npm run dev` | Astroの開発サーバーを起動 |
| `npm run check` | `.astro`とTypeScriptの型・構文診断を実行 |
| `npm run build` | 公開用の静的ファイルを `dist/` に生成 |
| `npm run verify` | `check`に成功した後で`build`を実行 |
| `npm run preview` | ビルド済みの`dist/`をローカルでプレビュー |
| `npm run astro -- <command>` | Astro CLIのコマンドを直接実行 |

変更後の基本的な品質確認には、次のコマンドを使用します。

```sh
npm run verify
```

## ディレクトリ構成

```text
.
├── public/                 # faviconなどの静的ファイル
├── src/
│   ├── components/        # Header、Footer、カード、フォームなど
│   ├── data/
│   │   └── pricing.ts     # HOMEとPRICINGで共通利用する料金データ
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/             # 各ルートとカスタム404
│   └── styles/
│       └── global.css     # CSSカスタムプロパティと共通スタイル
├── AGENTS.md              # Codex向けのプロジェクト固有ルール
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## CONTACTフォーム

CONTACTは操作とバリデーションを確認するためのデモフォームです。

- 入力内容を実際には送信しません
- APIや外部フォームサービスへ通信しません
- 入力内容をデータベースやブラウザストレージへ保存しません
- JavaScript有効時はカスタム日本語バリデーション、無効時はHTML標準バリデーションを利用します

実在する個人情報を入力する必要はありません。

## SEOの実装状況

実装済み：

- ページごとのtitleとmeta description
- Open Graphのtitle、description、type、site name、locale
- Twitter Cardのtitle、description
- `Astro.site`設定後にcanonicalやURL系メタを出力できる共通基盤
- 404の`noindex, follow`

未設定：

- 本番公開URLを指定する`site`
- canonicalと`og:url`の実出力
- OGP画像と画像メタの実出力
- `robots.txt`
- sitemap

公開URLに依存する項目は、デプロイ先の決定後に設定します。

## 今後の課題

- 公開先と本番URLの設定
- canonical、robots、sitemapなどURL依存SEOの完成
- 共通OGP画像の追加
- 必要性に応じたブラウザテストやアクセシビリティテストの自動化
