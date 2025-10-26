# tldv 議事録取得ツール for Raycast 🎥📝

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)](https://www.typescriptlang.org/)
[![Raycast](https://img.shields.io/badge/Raycast-Extension-red)](https://www.raycast.com/)

Raycast拡張機能で、tldv APIを使って会議の議事録を簡単に取得・検索できます。

![スクリーンショット](https://via.placeholder.com/800x400?text=Screenshot+Coming+Soon)

## ✨ 主な機能

- 🔍 **スマート検索**: 「昨日の会議」「今週の会議」など自然な言葉で検索
- 📊 **ページネーション対応**: 全会議を自動取得（最大259件以上）
- ⭐ **AIハイライト**: 自動生成されたハイライトを即座に確認
- 📝 **トランスクリプト表示**: 発言者別に整理された議事録
- 🚀 **高速アクセス**: Raycastから数秒で会議内容にアクセス
- 📋 **ワンクリックコピー**: 議事録を即座にクリップボードへ

## 📦 インストール

### 前提条件

- Node.js 18以上
- npm または yarn
- Raycast
- [tldv](https://tldv.io/) ビジネス/エンタープライズアカウント

### 手順

#### 1. リポジトリをクローン

```bash
git clone https://github.com/yourusername/raycast-tldv-notes.git
cd raycast-tldv-notes
```

#### 2. 依存関係をインストール

```bash
npm install
```

#### 3. tldv APIキーの取得

1. [tldv設定ページ](https://tldv.io/app/settings/personal-settings/api-keys)にアクセス
2. 「Create API Key」をクリック
3. APIキーをコピー

#### 4. 開発モードで起動

```bash
npm run dev
```

または、便利なaliasを使用：

```bash
# .zshrcに追加済み
tldv
```

#### 5. Raycastで拡張機能をインポート

1. Raycastを開く（⌘ + Space）
2. `Import Extension` と入力
3. プロジェクトフォルダを選択
4. APIキーを設定画面で入力

### 🚀 Mac起動時に自動起動（オプション）

開発モードを毎回起動するのが面倒な場合：

```bash
# すでに設定済み
launchctl load ~/Library/LaunchAgents/com.tldv.raycast.plist
```

次回Mac起動時から自動的に開発モードが起動します。

## 🎯 使い方

### 会議を検索（推奨）

これが最も便利な使い方です！

1. Raycastを開く（`⌘ + Space`）
2. `会議を検索` と入力
3. 右上のドロップダウンで期間を選択：
   - 📅 今日の会議
   - 📅 昨日の会議  
   - 📅 今週の会議
   - 📅 今月の会議
   - 📅 過去3ヶ月
   - 📅 **すべての会議**（デフォルト、2年分）
4. 検索窓でキーワード入力（例: 「プロジェクト」「お客様名」「東京同窓会」）
5. 会議を選択 → 議事録を表示

### その他のコマンド

### その他のコマンド

#### 会議一覧を表示

1. Raycastを開く（⌘ + Space）
2. 「会議一覧を表示」と入力
3. 会議を検索（オプション）
4. 会議を選択して詳細を表示

#### 会議議事録を取得（ID指定）

1. Raycastを開く（⌘ + Space）
2. 「会議議事録を取得」と入力
3. 会議IDまたはURLを入力
4. 議事録とハイライトが表示されます
5. ⌘ + Cで議事録をクリップボードにコピー

## 🛠️ 技術スタック

- **TypeScript** - 型安全な開発
- **Raycast API** - デスクトップ拡張機能フレームワーク
- **tldv API** - 会議議事録取得
  - ベースURL: `https://pasta.tldv.io/v1alpha1`
  - 認証: `x-api-key` ヘッダー
- **React Hooks** - 状態管理

## 📁 プロジェクト構成

```
.
├── src/
│   ├── api.ts              # tldv API クライアント
│   ├── types.ts            # TypeScript 型定義
│   ├── search-meetings.tsx # 会議検索コマンド（メイン）
│   ├── list-meetings.tsx   # 会議一覧コマンド
│   └── get-meeting-notes.tsx # 議事録取得コマンド
├── package.json            # 拡張機能メタデータ
└── tsconfig.json           # TypeScript設定
```

## 🔧 開発

### ビルド

```bash
# 本番ビルド
npm run build

# 開発モード（ホットリロード）
npm run dev
```

### デバッグ

ターミナルでログを確認：

```bash
# 開発モードのログ
tail -f /tmp/tldv-raycast.log
```

## 🐛 トラブルシューティング

### 本番ビルドが動かない

開発モードを使用してください：

```bash
npm run dev
```

### APIエラーが出る

1. APIキーが正しく設定されているか確認
2. tldvのビジネス/エンタープライズアカウントか確認
3. [tldv設定ページ](https://tldv.io/app/settings/personal-settings/api-keys)でAPIキーを再生成

### 古い会議が表示されない

「すべての会議」を選択してください。ページネーション対応により259件以上の会議を取得できます。

## 🤝 コントリビューション

プルリクエスト歓迎！バグ報告や機能要望はIssueでお願いします。

## 📝 ライセンス

MIT License - 詳細は [LICENSE](LICENSE) をご覧ください。

## 🙏 謝辞

- [tldv](https://tldv.io/) - 素晴らしい議事録サービス
- [Raycast](https://www.raycast.com/) - 最高の生産性ツール

---

**作成者**: [@keitaro](https://github.com/yourusername)  
**バージョン**: 1.0.0  
**最終更新**: 2025年10月
