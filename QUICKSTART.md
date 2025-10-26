# 🚀 tldv Raycast拡張機能 - クイックスタートガイド

## 📋 概要

この拡張機能は、tldv APIを使用して会議の議事録を取得するRaycastコマンドです。

### 主な機能

- 📝 **会議議事録を取得**: 会議IDまたはURLから完全な議事録を取得
- 📋 **会議一覧を表示**: 最近の会議を一覧表示・検索
- ⭐ **AIハイライト**: 重要なポイントを自動抽出
- 📄 **トランスクリプト**: 発言者ごとの全発言を時系列で表示

## 🔧 セットアップ手順

### 1. 必要要件の確認

- ✅ Node.js 18以上
- ✅ Raycastアプリ
- ✅ tldv ビジネス/エンタープライズアカウント

### 2. tldv APIキーの取得

1. [tldv設定ページ](https://tldv.io/app/settings/personal-settings/api-keys)にアクセス
2. 「Create API Key」をクリック
3. APIキーをコピー（後で使用します）

### 3. 依存関係のインストール

```bash
# プロジェクトディレクトリに移動
cd /Users/keitaro/Raycastextention

# 依存関係をインストール
npm install
```

### 4. 開発モードで起動

```bash
# Raycast開発モードで起動
npm run dev
```

このコマンドを実行すると、Raycastが自動的に拡張機能を読み込みます。

### 5. APIキーの設定

1. Raycastを開く（⌘ + Space）
2. 「会議議事録を取得」または「会議一覧を表示」と入力
3. 初回起動時に設定画面が表示されます
4. 「tldv API Key」フィールドに取得したAPIキーを入力
5. 保存

## 📖 使い方

### 会議議事録を取得

1. **Raycastを開く**
   - ⌘ + Space を押す

2. **コマンドを検索**
   - 「会議議事録を取得」と入力

3. **会議IDまたはURLを入力**
   - 例1: `https://app.tldv.io/meetings/abc123xyz`
   - 例2: `abc123xyz`

4. **Enterキーを押す**
   - 議事録が取得され、詳細画面が表示されます

5. **議事録を活用**
   - ⌘ + C: 議事録をクリップボードにコピー
   - ⌘ + O: tldvで会議を開く

### 会議一覧を表示

1. **Raycastを開く**
   - ⌘ + Space を押す

2. **コマンドを検索**
   - 「会議一覧を表示」と入力

3. **会議を検索（オプション）**
   - 検索バーにキーワードを入力

4. **会議を選択**
   - 矢印キーで会議を選択
   - Enter で詳細を表示

5. **アクション**
   - ⌘ + O: tldvで会議を開く
   - ⌘ + C: 会議URLをコピー

## 🎯 利用例

### 議事録をNotionにコピー

1. 「会議議事録を取得」コマンドを実行
2. 会議IDを入力
3. ⌘ + C で議事録をコピー
4. Notionページに貼り付け

### 会議のハイライトをSlackで共有

1. 「会議一覧を表示」コマンドを実行
2. 対象の会議を選択
3. ハイライトセクションをコピー
4. Slackに貼り付け

### 議事録を検索

1. 「会議一覧を表示」コマンドを実行
2. 検索バーにキーワードを入力（例: "プロジェクト"）
3. 該当する会議が絞り込まれます

## 🔍 トラブルシューティング

### APIキーエラーが出る

**エラー**: "APIキーが設定されていません"

**解決方法**:
1. Raycastで拡張機能の設定を開く
2. tldv API Keyを確認
3. [tldv設定ページ](https://tldv.io/app/settings/personal-settings/api-keys)で新しいキーを生成

### 会議が見つからない

**エラー**: "会議詳細の取得に失敗しました"

**解決方法**:
1. 会議IDが正しいか確認
2. tldvで会議にアクセス権があるか確認
3. APIキーが有効か確認

### 依存関係のインストールに失敗

**エラー**: npm install でエラーが出る

**解決方法**:
```bash
# npm キャッシュをクリア
npm cache clean --force

# 再インストール
npm install
```

## 🛠️ 開発情報

### プロジェクト構造

```
Raycastextention/
├── src/
│   ├── api.ts                    # tldv API クライアント
│   ├── types.ts                  # 型定義
│   ├── get-meeting-notes.tsx     # 議事録取得コマンド
│   └── list-meetings.tsx         # 会議一覧コマンド
├── package.json                  # 拡張機能設定
├── tsconfig.json                 # TypeScript設定
└── README.md                     # ドキュメント
```

### ビルド

```bash
# 本番ビルド
npm run build

# リンターチェック
npm run lint

# リンター自動修正
npm run fix-lint
```

### 公開（オプション）

```bash
# Raycast Storeに公開
npm run publish
```

## 📚 APIリファレンス

### tldv API エンドポイント

- **GET /v1/meetings**: 会議一覧を取得
- **GET /v1/meetings/{id}**: 会議の詳細を取得
- **GET /v1/meetings/{id}/transcript**: トランスクリプトを取得
- **GET /v1/meetings/{id}/highlights**: ハイライトを取得

詳細: [tldv API Documentation](https://docs.tldv.io/api)

## 🆘 サポート

### 公式リソース

- [tldv公式サイト](https://tldv.io)
- [tldv APIドキュメント](https://docs.tldv.io/api)
- [Raycast拡張機能ガイド](https://developers.raycast.com/)

### よくある質問

**Q: 無料プランで使えますか？**
A: いいえ、tldv APIはビジネス/エンタープライズプランが必要です。

**Q: 対応している会議プラットフォームは？**
A: Google Meet、Zoom、Microsoft Teamsに対応しています。

**Q: 議事録はリアルタイムで取得できますか？**
A: 会議終了後に録画処理が完了してから取得可能です。

## 📝 ライセンス

MIT License

## 🎉 次のステップ

拡張機能をカスタマイズしたい場合：

1. **Notion連携を追加**: 議事録を自動でNotionに保存
2. **Discord通知**: 会議終了時にDiscordに通知
3. **Google Drive保存**: 議事録をPDFでGoogle Driveに保存

これらの機能は `src/` ディレクトリにファイルを追加することで実装できます。

---

**Happy Meeting! 🎥📝**
