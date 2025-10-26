# Raycast拡張機能のインストール手順

## 開発モードと本番モードの違い

### 開発モード（現在）
```bash
npm run dev
```
- コードを変更するたびに自動反映
- ターミナルを開いたまま使用
- 開発中に便利

### 本番モード（推奨）
```bash
npm run build
```
- 一度ビルドすれば、ターミナル不要
- Raycastに常駐
- 普段使いに最適

## 本番用にインストールする手順

### 1. 開発モードを停止

開発モードで起動している場合は、ターミナルで `Ctrl + C` で停止してください。

### 2. 本番用にビルド

```bash
cd /Users/keitaro/Raycastextention
npm run build
```

### 3. Raycastに拡張機能をインポート

1. Raycastを開く（⌘ + Space）
2. 「Import Extension」と入力
3. プロジェクトフォルダを選択：`/Users/keitaro/Raycastextention`
4. 完了！

### 4. APIキーを設定

1. Raycastを開く（⌘ + Space）
2. 「Extensions」→「tldv 議事録取得ツール」
3. 設定アイコンをクリック
4. APIキーを入力：`86c93caf-9072-4d20-9bdd-f90597789622`

## ✅ 完了後

これで、ターミナルを開かなくても、いつでも以下のコマンドが使えます：

- 「会議を検索」
- 「会議一覧を表示」
- 「会議議事録を取得」

## 🔄 コードを変更した場合

コードを変更した場合は、再度ビルドが必要です：

```bash
npm run build
```

その後、Raycastで拡張機能を再読み込み：
1. Raycastを開く
2. 「Extensions」
3. 拡張機能を右クリック → 「Reload Extension」

## 💡 Tips

### 開発を続ける場合
```bash
npm run dev
```
で開発モードに戻せます。

### 完全に削除したい場合
Raycastの「Extensions」から拡張機能を削除できます。
