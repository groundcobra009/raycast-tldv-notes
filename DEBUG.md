# デバッグガイド

## エラーが発生した場合の確認手順

### 1. Raycastのログを確認

Raycastの開発コンソールでログを確認できます：

```bash
# ターミナルで開発モードを起動
npm run dev
```

### 2. ブラウザコンソールでログ確認

Raycastの開発モードでは、コンソールログが表示されます。
`⌘ + Option + I` でデベロッパーツールを開けます（Raycastウィンドウがアクティブな状態で）。

### 3. エラーの種類

#### APIキーエラー
- エラー: "APIキーが設定されていません"
- 解決: Raycastの拡張機能設定からAPIキーを入力

#### API接続エラー
- エラー: "APIエラー: 401" または "APIエラー: 403"
- 解決: APIキーが正しいか確認
  - APIキー: `86c93caf-9072-4d20-9bdd-f90597789622`
  - [tldv設定ページ](https://tldv.io/app/settings/personal-settings/api-keys)で確認

#### 会議が見つからない
- エラー: "APIエラー: 404"
- 解決: 会議IDが正しいか確認

### 4. 現在入力されている会議URL

```
https://tldv.io/app/meetings/68f88f09b197060013b0434
```

抽出される会議ID: `68f88f09b197060013b0434`

### 5. tldv APIエンドポイント確認

実際に使用されているエンドポイント：
- ベースURL: `https://api.tldv.io/v1`
- 会議詳細: `/meetings/{id}`
- トランスクリプト: `/meetings/{id}/transcript`
- ハイライト: `/meetings/{id}/highlights`

### 6. 手動でAPIをテスト

```bash
# APIキーとエンドポイントが正しいかテスト
curl -H "Authorization: Bearer 86c93caf-9072-4d20-9bdd-f90597789622" \
  "https://api.tldv.io/v1/meetings/68f88f09b197060013b0434"
```

### 7. よくある問題

#### 問題1: APIエンドポイントが間違っている
tldv APIの実際のエンドポイント構造は公式ドキュメントで確認してください：
https://doc.tldv.io/

#### 問題2: APIキーの権限が不足
ビジネス/エンタープライズプランが必要です。

#### 問題3: 会議URLの形式が違う
URLの形式は以下のいずれかである必要があります：
- `https://tldv.io/app/meetings/{id}`
- `https://app.tldv.io/meetings/{id}`
- 会議ID直接入力: `{id}`

## 次のステップ

1. **ターミナルでcurlテストを実行**して、APIが正しく動作するか確認
2. **エラーメッセージを確認**して、具体的な問題を特定
3. **必要に応じてapi.tsのエンドポイントを調整**

## サポート

問題が解決しない場合は、以下を確認してください：
- [tldv公式ドキュメント](https://doc.tldv.io/)
- [tldv サポート](https://intercom.help/tldv/en/)
