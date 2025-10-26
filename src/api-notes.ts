/**
 * 注意: このファイルは実際のtldv APIレスポンスの構造を
 * 確認してから調整が必要な場合があります。
 * 
 * tldv APIの実際のレスポンス形式は公式ドキュメントを確認してください:
 * https://docs.tldv.io/api
 */

// 本プロジェクトで想定しているAPI型定義
export const API_ASSUMPTIONS = {
  baseUrl: "https://api.tldv.io/v1",
  
  endpoints: {
    meetings: "/meetings",
    meetingById: "/meetings/{id}",
    transcript: "/meetings/{id}/transcript",
    highlights: "/meetings/{id}/highlights",
  },
  
  notes: [
    "実際のtldv APIのエンドポイントとレスポンス形式は公式ドキュメントで確認してください",
    "APIキーはAuthorizationヘッダーでBearer tokenとして送信します",
    "必要に応じてapi.tsファイルのエンドポイントURLを調整してください",
  ],
};
