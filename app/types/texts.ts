export type ReminderType = "quran" | "hadith" | "dua";

export interface Reminder {
  text: string;
  source: string;
  type: ReminderType;
}

export interface TextsInfo {
  texts: Reminder[];
  /** Set when his edited file could not be read and the built-in texts are used. */
  error: string | null;
}
