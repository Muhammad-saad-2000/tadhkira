import { Reminder } from "../../types/texts";
import { Settings } from "../../types/settings";

interface ReminderCardProps {
  reminder: Reminder;
  settings: Pick<Settings, "backgroundColor" | "textColor" | "showSource">;
}

const marks = /[\u064b-\u0652\u0670]/g;

/** Short lines are large, long ones smaller, so every card stays small. */
function fontSize(text: string): number {
  const lines = text.replace(marks, "").split("\n");
  if (lines.length > 2) return 36;
  const letters = Math.max(...lines.map((line) => line.length));
  if (letters <= 40) return 46;
  if (letters <= 70) return 40;
  return 34;
}

export function ReminderCard({ reminder, settings }: ReminderCardProps) {
  return (
    <div
      dir="rtl"
      className="flex w-fit min-w-[400px] max-w-[660px] flex-col items-center justify-center rounded-[36px] px-12 pt-9 pb-8 text-center select-none"
      style={{
        backgroundColor: settings.backgroundColor,
        color: settings.textColor,
        boxShadow:
          "0 10px 26px rgb(0 0 0 / 0.22), 0 1px 4px rgb(0 0 0 / 0.14), inset 0 0 0 1px rgb(255 255 255 / 0.18)",
      }}
    >
      <p
        className="text-balance whitespace-pre-line"
        style={{
          color: "inherit",
          fontFamily: "Rakkas",
          fontSize: fontSize(reminder.text),
          // Room for the tashkeel above and below the letters
          lineHeight: 1.75,
        }}
      >
        {reminder.text}
      </p>
      {settings.showSource && (
        <p className="mt-2 text-sm" style={{ color: "inherit", opacity: 0.65 }}>
          {reminder.source}
        </p>
      )}
    </div>
  );
}
