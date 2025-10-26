/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** tldv API Key - tldvのAPIキーを入力してください（https://tldv.io/app/settings/personal-settings/api-keys） */
  "apiKey": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `search-meetings` command */
  export type SearchMeetings = ExtensionPreferences & {}
  /** Preferences accessible in the `get-meeting-notes` command */
  export type GetMeetingNotes = ExtensionPreferences & {}
  /** Preferences accessible in the `list-meetings` command */
  export type ListMeetings = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `search-meetings` command */
  export type SearchMeetings = {}
  /** Arguments passed to the `get-meeting-notes` command */
  export type GetMeetingNotes = {}
  /** Arguments passed to the `list-meetings` command */
  export type ListMeetings = {}
}

