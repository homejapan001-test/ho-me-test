# タスク管理Webアプリ

文章をコピペするだけでタスクを一括登録できる、シンプルなカンバン形式のタスク管理アプリです。

## 技術スタック
- React + TypeScript
- Tailwind CSS
- @dnd-kit/core（ドラッグ＆ドロップ）
- データはブラウザの localStorage に保存（サーバー・API不要）

## セットアップ

```bash
npm install
npm run dev
```

`http://localhost:5173` をブラウザで開くと確認できます。

## 本番ビルド

```bash
npm run build
```

`dist` フォルダに静的ファイルが出力されます。

## Cloudflare Pages へのデプロイ

### 方法A：GitHub連携（おすすめ）
1. このフォルダをGitHubリポジトリにpushする
2. Cloudflareダッシュボード → Workers & Pages → 「Create application」→「Pages」→「Connect to Git」
3. リポジトリを選択し、以下を設定
   - Build command: `npm run build`
   - Build output directory: `dist`
4. 「Save and Deploy」を押すと数十秒でデプロイ完了

### 方法B：直接アップロード（Wrangler CLI）
```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist
```
初回はCloudflareへのログインを求められます（無料アカウントでOK）。
