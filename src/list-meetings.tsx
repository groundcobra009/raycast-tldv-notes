/**
 * 会議一覧を表示するコマンド
 */

import {
  List,
  ActionPanel,
  Action,
  showToast,
  Toast,
  getPreferenceValues,
  Icon,
  Color,
} from "@raycast/api";
import { useEffect, useState } from "react";
import { listMeetings, getMeetingById, getMeetingTranscript, getMeetingHighlights, formatTimestamp } from "./api";
import { TldvMeeting, TldvTranscriptLine, TldvHighlight } from "./types";

interface Preferences {
  apiKey: string;
}

export default function ListMeetings() {
  const [meetings, setMeetings] = useState<TldvMeeting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    loadMeetings();
  }, []);

  async function loadMeetings(query?: string) {
    const preferences = getPreferenceValues<Preferences>();
    
    if (!preferences.apiKey) {
      await showToast({
        style: Toast.Style.Failure,
        title: "APIキーが設定されていません",
        message: "拡張機能の設定からtldv APIキーを入力してください",
      });
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const result = await listMeetings({
        query,
        limit: 50,
      });
      setMeetings(result);
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "会議一覧の取得に失敗しました",
        message: error instanceof Error ? error.message : "不明なエラー",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSearchTextChange(text: string) {
    setSearchText(text);
    if (text.length > 2) {
      await loadMeetings(text);
    } else if (text.length === 0) {
      await loadMeetings();
    }
  }

  return (
    <List
      isLoading={isLoading}
      searchText={searchText}
      onSearchTextChange={handleSearchTextChange}
      searchBarPlaceholder="会議を検索..."
      throttle
    >
      {meetings.length === 0 && !isLoading ? (
        <List.EmptyView
          icon={Icon.MagnifyingGlass}
          title="会議が見つかりません"
          description="検索条件を変更してください"
        />
      ) : (
        meetings.map((meeting) => (
          <List.Item
            key={meeting.id}
            icon={Icon.Video}
            title={meeting.name}
            subtitle={new Date(meeting.happenedAt).toLocaleDateString("ja-JP")}
            accessories={[
              {
                text: `${Math.floor(meeting.duration / 60)}分`,
                icon: Icon.Clock,
              },
              {
                text: meeting.organizer.name,
                icon: Icon.Person,
              },
            ]}
            actions={
              <ActionPanel>
                <Action.Push
                  title="詳細を表示"
                  icon={Icon.Eye}
                  target={<MeetingDetail meetingId={meeting.id} />}
                />
                <Action.OpenInBrowser
                  title="tldvで開く"
                  url={meeting.url}
                  shortcut={{ modifiers: ["cmd"], key: "o" }}
                />
                <Action.CopyToClipboard
                  title="URLをコピー"
                  content={meeting.url}
                  shortcut={{ modifiers: ["cmd"], key: "c" }}
                />
              </ActionPanel>
            }
          />
        ))
      )}
    </List>
  );
}

/**
 * 会議詳細コンポーネント
 */
function MeetingDetail({ meetingId }: { meetingId: string }) {
  const [isLoading, setIsLoading] = useState(true);
  const [meeting, setMeeting] = useState<TldvMeeting | null>(null);
  const [transcript, setTranscript] = useState<TldvTranscriptLine[]>([]);
  const [highlights, setHighlights] = useState<TldvHighlight[]>([]);

  useEffect(() => {
    loadMeetingDetail();
  }, [meetingId]);

  async function loadMeetingDetail() {
    try {
      setIsLoading(true);
      const [meetingData, transcriptData, highlightsData] = await Promise.all([
        listMeetings({ limit: 1 }).then(meetings => meetings.find(m => m.id === meetingId) || null),
        getMeetingTranscript(meetingId),
        getMeetingHighlights(meetingId),
      ]);

      setMeeting(meetingData);
      setTranscript(transcriptData);
      setHighlights(highlightsData);
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "会議詳細の取得に失敗しました",
        message: error instanceof Error ? error.message : "不明なエラー",
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading || !meeting) {
    return <List isLoading={true} />;
  }

  const markdown = generateMarkdown(meeting, transcript, highlights);

  return (
    <List>
      <List.Item
        title={meeting.name}
        subtitle="議事録"
        actions={
          <ActionPanel>
            <Action.CopyToClipboard
              title="議事録をコピー"
              content={markdown}
            />
            <Action.OpenInBrowser
              title="tldvで開く"
              url={meeting.url}
            />
          </ActionPanel>
        }
        detail={
          <List.Item.Detail
            markdown={markdown}
            metadata={
              <List.Item.Detail.Metadata>
                <List.Item.Detail.Metadata.Label
                  title="タイトル"
                  text={meeting.name}
                />
                <List.Item.Detail.Metadata.Label
                  title="日時"
                  text={new Date(meeting.happenedAt).toLocaleString("ja-JP")}
                />
                <List.Item.Detail.Metadata.Label
                  title="時間"
                  text={`${Math.floor(meeting.duration / 60)}分`}
                />
                <List.Item.Detail.Metadata.Label
                  title="主催者"
                  text={meeting.organizer.name}
                />
              </List.Item.Detail.Metadata>
            }
          />
        }
      />
    </List>
  );
}

/**
 * Markdown形式で議事録を生成
 */
function generateMarkdown(
  meeting: TldvMeeting,
  transcript: TldvTranscriptLine[],
  highlights: TldvHighlight[]
): string {
  let markdown = `# ${meeting.name}\n\n`;
  markdown += `📅 **日時**: ${new Date(meeting.happenedAt).toLocaleString("ja-JP")}\n`;
  markdown += `⏱️ **時間**: ${Math.floor(meeting.duration / 60)}分\n`;
  markdown += `👥 **主催者**: ${meeting.organizer.name}\n\n`;

  if (highlights.length > 0) {
    markdown += `## ⭐ ハイライト\n\n`;
    highlights.forEach((highlight, index) => {
      const topic = highlight.topic?.title || "ハイライト";
      markdown += `### ${index + 1}. ${topic}\n`;
      markdown += `(${formatTimestamp(highlight.startTime)})\n`;
      markdown += `> ${highlight.text}\n\n`;
    });
  }

  if (transcript.length > 0) {
    markdown += `## 📄 トランスクリプト\n\n`;
    transcript.forEach((entry) => {
      markdown += `**${entry.speaker}** (${formatTimestamp(entry.startTime)})\n`;
      markdown += `${entry.text}\n\n`;
    });
  }

  markdown += `\n---\n`;
  markdown += `[tldvで開く](${meeting.url})`;

  return markdown;
}
