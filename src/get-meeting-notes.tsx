/**
 * 会議議事録を取得するコマンド
 */

import {
  ActionPanel,
  Action,
  Form,
  showToast,
  Toast,
  Detail,
  getPreferenceValues,
  Icon,
  Color,
} from "@raycast/api";
import { useState } from "react";
import { getMeetingById, getMeetingTranscript, getMeetingHighlights, extractMeetingId, formatTimestamp } from "./api";
import { TldvMeeting, TldvTranscriptLine, TldvHighlight } from "./types";

interface Preferences {
  apiKey: string;
}

export default function GetMeetingNotes() {
  const [meetingId, setMeetingId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(values: { meetingInput: string }) {
    const preferences = getPreferenceValues<Preferences>();
    
    if (!preferences.apiKey) {
      await showToast({
        style: Toast.Style.Failure,
        title: "APIキーが設定されていません",
        message: "拡張機能の設定からtldv APIキーを入力してください",
      });
      return;
    }

    const id = extractMeetingId(values.meetingInput);
    setMeetingId(id);
    setIsLoading(true);

    try {
      await showToast({
        style: Toast.Style.Animated,
        title: "議事録を取得中...",
      });

      const meetingDetail = await getMeetingById(id);
      const transcript = await getMeetingTranscript(id);
      const highlights = await getMeetingHighlights(id);

      await showToast({
        style: Toast.Style.Success,
        title: "議事録を取得しました",
      });

      // 結果を表示
      showMeetingDetail(meetingDetail, transcript, highlights);
    } catch (error) {
      await showToast({
        style: Toast.Style.Failure,
        title: "エラーが発生しました",
        message: error instanceof Error ? error.message : "不明なエラー",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form
      isLoading={isLoading}
      actions={
        <ActionPanel>
          <Action.SubmitForm
            title="議事録を取得"
            icon={Icon.Download}
            onSubmit={handleSubmit}
          />
        </ActionPanel>
      }
    >
      <Form.Description text="tldv APIを使って会議の議事録とハイライトを取得します" />
      <Form.TextField
        id="meetingInput"
        title="会議ID / URL"
        placeholder="例: https://app.tldv.io/meetings/abc123 または abc123"
        info="tldvの会議URLまたは会議IDを入力してください"
      />
    </Form>
  );
}

/**
 * 会議詳細を表示
 */
function showMeetingDetail(
  meeting: TldvMeeting,
  transcript: TldvTranscriptLine[],
  highlights: TldvHighlight[]
) {
  const markdown = generateMarkdown(meeting, transcript, highlights);

  const participants = [
    meeting.organizer.name,
    ...meeting.invitees.map((inv) => inv.name || inv.email),
  ].filter(Boolean);

  return (
    <Detail
      markdown={markdown}
      actions={
        <ActionPanel>
          <Action.CopyToClipboard
            title="議事録をコピー"
            content={markdown}
            shortcut={{ modifiers: ["cmd"], key: "c" }}
          />
          <Action.OpenInBrowser
            title="tldvで開く"
            url={meeting.url}
            shortcut={{ modifiers: ["cmd"], key: "o" }}
          />
        </ActionPanel>
      }
      metadata={<Detail.Metadata>
          <Detail.Metadata.Label title="タイトル" text={meeting.name} />
          <Detail.Metadata.Label title="日時" text={new Date(meeting.happenedAt).toLocaleString("ja-JP")} />
          <Detail.Metadata.Label
            title="時間"
            text={`${Math.floor(meeting.duration / 60)}分`}
          />
          <Detail.Metadata.Label title="主催者" text={`${meeting.organizer.name} (${meeting.organizer.email})`} />
          <Detail.Metadata.Separator />
          <Detail.Metadata.TagList title="参加者">
            {participants.map((participant, index) => (
              <Detail.Metadata.TagList.Item
                key={index}
                text={participant}
                color={Color.Blue}
              />
            ))}
          </Detail.Metadata.TagList>
        </Detail.Metadata>
      }
    />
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
  const participants = [
    meeting.organizer.name,
    ...meeting.invitees.map((inv) => inv.name || inv.email),
  ].filter(Boolean);

  let markdown = `# ${meeting.name}\n\n`;
  markdown += `📅 **日時**: ${new Date(meeting.happenedAt).toLocaleString("ja-JP")}\n`;
  markdown += `⏱️ **時間**: ${Math.floor(meeting.duration / 60)}分\n`;
  markdown += `👥 **参加者**: ${participants.join(", ")}\n\n`;

  // ハイライト
  if (highlights.length > 0) {
    markdown += `## ⭐ ハイライト\n\n`;
    highlights.forEach((highlight, index) => {
      markdown += `### ${index + 1}. ${highlight.topic?.title || "ハイライト"}\n`;
      if (highlight.topic?.summary) {
        markdown += `${highlight.topic.summary}\n\n`;
      }
      markdown += `> ${highlight.text}\n`;
      markdown += `*${highlight.source === "manual" ? "手動" : "自動"} - ${formatTimestamp(highlight.startTime)}*\n\n`;
    });
  }

  // トランスクリプト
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
