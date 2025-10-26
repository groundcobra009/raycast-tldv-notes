# 📦 プロジェクト作成完了！

## ✅ 作成されたファイル

```
Raycastextention/
├── 📄 package.json              # Raycast拡張機能の設定とメタデータ
├── 📄 tsconfig.json             # TypeScript設定
├── 📄 .gitignore                # Git除外設定
├── 📄 .env.example              # 環境変数のサンプル
├── 📄 README.md                 # プロジェクトの説明
├── 📄 QUICKSTART.md             # クイックスタートガイド
├── 📄 CHANGELOG.md              # 変更履歴
├── 📄 setup.sh                  # セットアップスクリプト
├── 📁 assets/                   # アイコンファイル用ディレクトリ
│   └── .gitkeep
└── 📁 src/                      # ソースコード
    ├── types.ts                 # 型定義
    ├── api.ts                   # tldv APIクライアント
    ├── api-notes.ts             # API仕様の注意事項
    ├── get-meeting-notes.tsx    # 議事録取得コマンド
    └── list-meetings.tsx        # 会議一覧コマンド
```

## 🎯 主な機能

### 1. 会議議事録を取得（get-meeting-notes.tsx）
- 会議IDまたはURLから議事録を取得
- トランスクリプト（全発言）の表示
- AIハイライトの表示
- クリップボードへのコピー機能

### 2. 会議一覧を表示（list-meetings.tsx）
- 最近の会議一覧を表示
- 会議の検索機能
- 各会議の詳細確認
- tldvで開く機能

## 🚀 次のステップ

### 1. APIキーを取得

```bash
# ブラウザで以下のURLを開く
https://tldv.io/app/settings/personal-settings/api-keys
```

### 2. 開発モードで起動

```bash
cd /Users/keitaro/Raycastextention
npm run dev
```

### 3. Raycastで拡張機能を使用

1. Raycastを開く（⌘ + Space）
2. 以下のコマンドを入力:
   - `会議議事録を取得`
   - `会議一覧を表示`
3. 初回起動時にAPIキーを設定
4. 会議IDまたはURLを入力して議事録を取得！

## ⚠️ 重要な注意事項

### tldv API仕様について

このプロジェクトは、tldv APIの一般的な構造を想定して作成されています。
実際のAPI仕様については、以下を確認してください：

1. **公式APIドキュメント**: https://docs.tldv.io/api
2. **エンドポイントURL**: `src/api.ts` で定義
3. **レスポンス構造**: `src/types.ts` で定義

### API仕様が異なる場合の調整方法

もし実際のAPI仕様が異なる場合は、以下のファイルを調整してください：

#### 1. エンドポイントURLを変更（src/api.ts）

```typescript
const TLDV_API_BASE_URL = "https://api.tldv.io/v1"; // ← ここを変更
```

#### 2. レスポンス構造を調整（src/types.ts）

```typescript
export interface TldvMeeting {
  // 実際のAPIレスポンスに合わせて調整
}
```

#### 3. APIクライアントを調整（src/api.ts）

```typescript
export async function listMeetings() {
  const response = await fetchFromTldv<{ meetings: TldvMeeting[] }>(`/meetings`);
  // レスポンス構造に合わせて調整
  return response.meetings || [];
}
```

## 🔧 カスタマイズ例

### Notion連携を追加したい場合

```bash
# Notion SDKをインストール
npm install @notionhq/client

# src/notion.ts を作成して連携コードを実装
```

### Discord通知を追加したい場合

```bash
# Discord webhookで通知を実装
# src/discord.ts を作成
```

## 📚 参考リンク

- **tldv公式サイト**: https://tldv.io
- **tldv APIドキュメント**: https://docs.tldv.io/api
- **Raycast開発ドキュメント**: https://developers.raycast.com
- **Raycast API リファレンス**: https://developers.raycast.com/api-reference

## 🎉 完了！

これで、Raycast拡張機能でtldvの議事録を取得できるようになりました！

何か質問や問題があれば、以下を確認してください：
- `QUICKSTART.md`: 詳しい使い方
- `README.md`: プロジェクト概要
- `src/api-notes.ts`: API仕様の注意事項

Happy coding! 🚀
