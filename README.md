# Type Challenges Web
スマホ向け型パズル MVP。5問の独自テスト、ブラウザ内の TypeScript 型チェック、localStorage 保存。

## 開発
Node.js 22.12+ を使用。
```sh
npm install
npm run dev
```
## 公開
Cloudflare Pages で GitHub リポジトリを接続し、ビルドコマンド `npm run build`、出力 `dist` を設定。
既存リポジトリへの解答同期、公式全問題の取り込み、PWA は未実装。テストは公式の完全なテストセットではありません。
