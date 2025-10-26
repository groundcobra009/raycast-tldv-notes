/**
 * tldv API クライアント
 */

import { getPreferenceValues } from "@raycast/api";
import {
  TldvMeeting,
  TldvMeetingsListResponse,
  TldvTranscriptLine,
  TldvTranscriptResponse,
  TldvHighlight,
  TldvHighlightsResponse,
} from "./types";

interface Preferences {
  apiKey: string;
}

const TLDV_API_BASE_URL = "https://pasta.tldv.io/v1alpha1";

/**
 * APIリクエストを送信
 */
async function fetchFromTldv<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const { apiKey } = getPreferenceValues<Preferences>();

  const fullUrl = `${TLDV_API_BASE_URL}${endpoint}`;
  console.log(`Fetching: ${fullUrl}`);
  console.log(`API Key (first 10 chars): ${apiKey.substring(0, 10)}...`);

  const response = await fetch(fullUrl, {
    ...options,
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`API Error: ${response.status} ${response.statusText}`);
    console.error(`Error details: ${errorText}`);
    throw new Error(`APIエラー: ${response.status} ${response.statusText}\n詳細: ${errorText}`);
  }

  const data = await response.json();
  console.log(`API Response from ${endpoint}:`, data);
  return data as T;
}

/**
 * 会議一覧を取得
 */
export async function listMeetings(params?: {
  query?: string;
  page?: number;
  limit?: number;
  from?: string;
  to?: string;
  onlyParticipated?: boolean;
  meetingType?: "internal" | "external";
}): Promise<TldvMeeting[]> {
  const queryParams = new URLSearchParams();
  
  if (params?.query) queryParams.append("query", params.query);
  if (params?.page) queryParams.append("page", params.page.toString());
  if (params?.limit) queryParams.append("limit", params.limit.toString());
  if (params?.from) queryParams.append("from", params.from);
  if (params?.to) queryParams.append("to", params.to);
  if (params?.onlyParticipated !== undefined) queryParams.append("onlyParticipated", params.onlyParticipated.toString());
  if (params?.meetingType) queryParams.append("meetingType", params.meetingType);

  const queryString = queryParams.toString();
  const endpoint = `/meetings${queryString ? `?${queryString}` : ""}`;

  const response = await fetchFromTldv<TldvMeetingsListResponse>(endpoint);
  return response.results || [];
}

/**
 * 会議の詳細情報を取得
 */
export async function getMeetingById(meetingId: string): Promise<TldvMeeting> {
  return fetchFromTldv<TldvMeeting>(`/meetings/${meetingId}`);
}

/**
 * 会議のトランスクリプトを取得
 */
export async function getMeetingTranscript(meetingId: string): Promise<TldvTranscriptLine[]> {
  const response = await fetchFromTldv<TldvTranscriptResponse>(`/meetings/${meetingId}/transcript`);
  return response.data || [];
}

/**
 * 会議のハイライトを取得
 */
export async function getMeetingHighlights(meetingId: string): Promise<TldvHighlight[]> {
  const response = await fetchFromTldv<TldvHighlightsResponse>(`/meetings/${meetingId}/highlights`);
  return response.data || [];
}

/**
 * URLから会議IDを抽出
 */
export function extractMeetingId(input: string): string {
  // tldv URLからIDを抽出: https://tldv.io/app/meetings/xxxxx または https://app.tldv.io/meetings/xxxxx
  const urlMatch = input.match(/meetings\/([a-zA-Z0-9_-]+)/);
  if (urlMatch) {
    const meetingId = urlMatch[1];
    console.log(`Extracted meeting ID from URL: ${meetingId}`);
    return meetingId;
  }

  // 直接IDが入力された場合
  const trimmedId = input.trim();
  console.log(`Using meeting ID directly: ${trimmedId}`);
  return trimmedId;
}

/**
 * タイムスタンプをフォーマット（秒 → MM:SS）
 */
export function formatTimestamp(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}
