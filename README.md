# 社会科クイズアリーナ（リアルタイム対戦版）Render公開手順

GitHub と Render の「Web Service」でそのまま動きます。
開発環境なし・ブラウザだけでアップロードできます。

## 同梱ファイル（4つ・すべて同じ階層に置いてOK）
- package.json   （Express / Socket.IO の設定）
- server.js      （ルーム管理・早押し採点・同期サーバー）
- index.html     （スマホ対応クイズ画面・司会＆参加者両用）
- questions.js   （世界地理50問・歴史80問＝全130問。問題文を差し替えたいときはここを編集）

## 公開手順
1. このZIPを展開し、中の 4ファイル を GitHub のリポジトリ直下へアップロード（Add file → Upload files）
   ※既存の index.html を上書きして問題ありません。
2. Render のダッシュボードで **New → Web Service** を作成（Static Site ではなく Web Service）
   - Runtime: **Node**
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Instance Type: **Free**
3. デプロイ完了後、発行された URL を開く
   - 「ルームを作る」で4桁の番号が出ます。
   - 「参加リンクをコピー」をLINEなどで送れば、相手のスマホからワンタップで同じルームに入れます。

## 注意
- Render無料プランの Web Service はしばらくアクセスがないとスリープするため、遊ぶ直前に1回URLを開いて起こしておくとスムーズです。
- ルーム状態はメモリ上に保存されるため、サーバー再起動時はルームを作り直してください。
