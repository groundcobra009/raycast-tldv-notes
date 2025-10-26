/**
 * 会議を検索するコマンド（よりゆるい感じで）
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
  Detail,
} from "@raycast/api";
import { useEffect, useState } from "react";
import { listMeetings, getMeetingTranscript, getMeetingHighlights, formatTimestamp } from "./api";
import { TldvMeeting, TldvTranscriptLine, TldvHighlight } from "./types";

interface Preferences {
  apiKey: string;
}

// 日付フィルターのプリセット
const DATE_PRESETS = [
  { label: "今日の会議", days: 1 },
  { label: "昨日の会議", days: 2, offset: 1 },
  { label: "今週の会議", days: 7 },
  { label: "今月の会議", days: 30 },
  { label: "過去3ヶ月", days: 90 },
  { label: "すべての会議", days: 0 }, // 0は期間指定なし
];

export default function SearchMeetings() {
  const [meetings, setMeetings] = useState<TldvMeeting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPreset, setSelectedPreset] = useState(0); // デフォルトは「すべての会議」

  useEffect(() => {
    loadMeetings();
  }, [selectedPreset]);

  async function loadMeetings() {
    const preferences = getPreferenceValues<Preferences>();
    
    console.log("=== loadMeetings called ===");
    console.log("Selected preset (days):", selectedPreset);
    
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
      
      // 日付範囲を計算
      const to = new Date();
      let params: any = {
        limit: 100, // ページあたり100件
        to: to.toISOString(),
      };

      // selectedPreset が 0 の場合は2年前から取得（すべての会議）
      if (selectedPreset === 0) {
        const from = new Date();
        from.setFullYear(from.getFullYear() - 2); // 2年前から
        params.from = from.toISOString();
        console.log("Fetching all meetings from:", from.toISOString());
      } else if (selectedPreset > 0) {
        const from = new Date();
        from.setDate(from.getDate() - selectedPreset);
        params.from = from.toISOString();
        console.log("Date range:", from.toISOString(), "to", to.toISOString());
      }

      // ページネーションで全件取得
      let allMeetings: TldvMeeting[] = [];
      let currentPage = 1;
      let totalPages = 1;

      do {
        console.log(`Fetching page ${currentPage}...`);
        const result = await listMeetings({
          ...params,
          page: currentPage,
        });
        
        allMeetings = [...allMeetings, ...result];
        
        // 次ページがあるか確認（100件未満なら最後のページ）
        if (result.length < 100) {
          break;
        }
        
        currentPage++;
        
        // 安全装置: 10ページまで
        if (currentPage > 10) {
          console.log("Reached max pages (10), stopping...");
          break;
        }
      } while (true);
      
      console.log(`Total fetched: ${allMeetings.length} meetings across ${currentPage} pages`);
      if (allMeetings.length > 0) {
        console.log("First meeting:", allMeetings[0].name, allMeetings[0].happenedAt);
        console.log("Last meeting:", allMeetings[allMeetings.length - 1].name, allMeetings[allMeetings.length - 1].happenedAt);
      }
      setMeetings(allMeetings);
    } catch (error) {
      console.error("Error loading meetings:", error);
      await showToast({
        style: Toast.Style.Failure,
        title: "会議一覧の取得に失敗しました",
        message: error instanceof Error ? error.message : "不明なエラー",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <List
      isLoading={isLoading}
      searchBarPlaceholder="会議を検索... (例: プロジェクト、お客様名)"
      searchBarAccessory={
        <List.Dropdown
          tooltip="期間を選択"
          value={selectedPreset.toString()}
          onChange={(newValue) => {
            setSelectedPreset(parseInt(newValue));
          }}
        >
          {DATE_PRESETS.map((preset) => (
            <List.Dropdown.Item
              key={preset.days}
              title={preset.label}
              value={preset.days.toString()}
            />
          ))}
        </List.Dropdown>
      }
    >
      {meetings.length === 0 && !isLoading ? (
        <List.EmptyView
          icon={Icon.Calendar}
          title="会議が見つかりません"
          description="期間を変更するか、検索キーワードを入力してください"
        />
      ) : (
        meetings.map((meeting) => (
          <List.Item
            key={meeting.id}
            icon={Icon.Video}
            title={meeting.name}
            subtitle={formatDate(meeting.happenedAt)}
            accessories={[
              {
                text: formatDuration(meeting.duration),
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
                  title="議事録を見る"
                  icon={Icon.Eye}
                  target={<MeetingDetail meetingId={meeting.id} meetingName={meeting.name} />}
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
 * 会議詳細表示
 */
function MeetingDetail({ meetingId, meetingName }: { meetingId: string; meetingName: string }) {
  const [isLoading, setIsLoading] = useState(true);
  const [transcript, setTranscript] = useState<TldvTranscriptLine[]>([]);
  const [highlights, setHighlights] = useState<TldvHighlight[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMeetingDetail();
  }, [meetingId]);

  async function loadMeetingDetail() {
    try {
      setIsLoading(true);
      const [transcriptData, highlightsData] = await Promise.all([
        getMeetingTranscript(meetingId),
        getMeetingHighlights(meetingId),
      ]);

      setTranscript(transcriptData);
      setHighlights(highlightsData);
    } catch (error) {
      setError(error instanceof Error ? error.message : "不明なエラー");
      await showToast({
        style: Toast.Style.Failure,
        title: "議事録の取得に失敗しました",
        message: error instanceof Error ? error.message : "不明なエラー",
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <Detail isLoading={true} markdown="議事録を読み込み中..." />;
  }

  if (error) {
    return <Detail markdown={`# エラー\n\n${error}`} />;
  }

  const markdown = generateMarkdown(meetingName, transcript, highlights);

  return (
    <Detail
      markdown={markdown}
      actions={
        <ActionPanel>
          <Action.CopyToClipboard
            title="議事録をコピー"
            content={markdown}
            icon={Icon.Clipboard}
          />
        </ActionPanel>
      }
    />
  );
}

/**
 * 日付を読みやすくフォーマット
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return `今日 ${date.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}`;
  } else if (diffDays === 1) {
    return `昨日 ${date.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}`;
  } else if (diffDays < 7) {
    return `${diffDays}日前 ${date.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}`;
  } else {
    return date.toLocaleString("ja-JP", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}

/**
 * 会議時間をフォーマット
 */
function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes}分`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}時間${remainingMinutes}分`;
}

/**
 * Markdown形式で議事録を生成
 */
function generateMarkdown(
  meetingName: string,
  transcript: TldvTranscriptLine[],
  highlights: TldvHighlight[]
): string {
  let markdown = `# ${meetingName}\n\n`;

  // ハイライト
  if (highlights.length > 0) {
    markdown += `## ⭐ 重要なポイント\n\n`;
    highlights.forEach((highlight, index) => {
      markdown += `### ${index + 1}. ${highlight.topic?.title || "ハイライト"}\n`;
      if (highlight.topic?.summary) {
        markdown += `${highlight.topic.summary}\n\n`;
      }
      markdown += `> ${highlight.text}\n`;
      markdown += `*${highlight.source === "manual" ? "手動" : "自動"} - ${formatTimestamp(highlight.startTime)}*\n\n`;
    });
  } else {
    markdown += `## ⭐ 重要なポイント

*ハイライトはありません*

`;
  }

  // トランスクリプト
  if (transcript.length > 0) {
    markdown += `## 📄 会話の内容\n\n`;
    transcript.forEach((entry) => {
      markdown += `**${entry.speaker}** (${formatTimestamp(entry.startTime)})\n`;
      markdown += `${entry.text}\n\n`;
    });
  } else {
    markdown += `## 📄 会話の内容

*トランスクリプトはまだ準備できていません*

`;
  }

  return markdown;
}
