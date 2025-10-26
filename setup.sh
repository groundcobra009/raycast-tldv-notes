#!/bin/bash

# tldv Raycast拡張機能セットアップスクリプト

echo "🚀 tldv Raycast拡張機能のセットアップを開始します..."

# Node.jsのバージョンチェック
if ! command -v node &> /dev/null; then
    echo "❌ Node.jsがインストールされていません"
    echo "Node.js v18以上をインストールしてください: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js v18以上が必要です（現在: v$NODE_VERSION）"
    exit 1
fi

echo "✅ Node.js $(node -v) を検出しました"

# 依存関係のインストール
echo ""
echo "📦 依存関係をインストールしています..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依存関係のインストールに失敗しました"
    exit 1
fi

echo "✅ 依存関係のインストールが完了しました"

# アイコンファイルの確認
if [ ! -f "assets/command-icon.png" ]; then
    echo ""
    echo "⚠️  アイコンファイルが見つかりません"
    echo "assets/command-icon.png を配置してください"
    echo "または、以下のコマンドでデフォルトアイコンを作成します："
    echo "  mkdir -p assets"
fi

echo ""
echo "✅ セットアップが完了しました！"
echo ""
echo "次のステップ："
echo "1. tldv APIキーを取得: https://tldv.io/app/settings/personal-settings/api-keys"
echo "2. 開発モードで起動: npm run dev"
echo "3. Raycastで拡張機能を開き、APIキーを設定"
echo ""
echo "使い方："
echo "- Raycastを開く (⌘ + Space)"
echo "- '会議議事録を取得' または '会議一覧を表示' と入力"
echo ""
echo "Happy coding! 🎉"
