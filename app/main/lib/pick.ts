import { Reminder, ReminderType } from "../../types/texts";

const types: ReminderType[] = ["quran", "hadith", "dua"];

/** Reads the content of a texts file. Throws when nothing in it can be shown. */
export function parseTexts(json: string): Reminder[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error("The texts file must be a non-empty list");
  }
  return data.map((item, index) => {
    const { text, source, type } = (item ?? {}) as Partial<Reminder>;
    if (
      typeof text !== "string" ||
      !text.trim() ||
      typeof source !== "string" ||
      !source.trim() ||
      !type ||
      !types.includes(type)
    ) {
      throw new Error(`Text number ${index + 1} needs text, source and type`);
    }
    return { text, source, type };
  });
}

/**
 * Picks a random text that was not shown yet. When all were shown it starts a
 * new round, without repeating the last text right away.
 */
export function pickText(
  texts: Reminder[],
  shown: string[],
  random: () => number = Math.random,
): { reminder: Reminder; shown: string[] } {
  let seen = shown;
  let pool = texts.filter((t) => !seen.includes(t.text));
  if (pool.length === 0) {
    seen = shown.slice(-1);
    pool = texts.filter((t) => !seen.includes(t.text));
    if (pool.length === 0) pool = texts;
  }
  const reminder = pool[Math.floor(random() * pool.length)];
  return { reminder, shown: [...seen, reminder.text] };
}
