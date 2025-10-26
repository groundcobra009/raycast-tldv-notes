/**
 * tldv API型定義
 */

export interface TldvMeeting {
  id: string;
  name: string;
  happenedAt: string;
  duration: number;
  invitees: Array<{
    name: string;
    email: string;
  }>;
  organizer: {
    name: string;
    email: string;
  };
  url: string;
  template?: {
    id: string;
    label: string;
  };
  extraProperties?: {
    conferenceId: string;
  };
}

export interface TldvMeetingsListResponse {
  page: number;
  pageSize: number;
  pages: number;
  total: number;
  results: TldvMeeting[];
}

export interface TldvTranscriptLine {
  text: string;
  speaker: string;
  startTime: number;
  endTime: number;
}

export interface TldvTranscriptResponse {
  id: string;
  meetingId: string;
  data: TldvTranscriptLine[];
}

export interface TldvHighlightTopic {
  title: string;
  summary: string;
}

export interface TldvHighlight {
  text: string;
  startTime: number;
  source: "manual" | "auto";
  topic: TldvHighlightTopic;
}

export interface TldvHighlightsResponse {
  meetingId: string;
  data: TldvHighlight[];
}

export interface TldvApiResponse<T> {
  data?: T;
  error?: string;
}
