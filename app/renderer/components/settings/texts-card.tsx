import { Button } from "@/components/ui/button";
import { ReminderType, TextsInfo } from "../../../types/texts";
import SettingsCard from "./settings-card";

const typeNames: Record<ReminderType, string> = {
  quran: "قرآن",
  hadith: "حديث",
  dua: "دعاء",
};

export default function TextsCard({ info }: { info: TextsInfo }) {
  return (
    <SettingsCard
      title={`النصوص (${info.texts.length})`}
      helperText="بيظهر منها نص عشوائي كل مرة، ومفيش نص بيتكرر قبل ما الباقي كله يظهر."
    >
      <Button variant="outline" onClick={() => ipcRenderer.invokeEditTexts()}>
        افتح ملف النصوص للتعديل
      </Button>
      {info.error && (
        <p className="mt-3 text-sm" style={{ color: "var(--destructive)" }}>
          ملف النصوص فيه غلطة، فالنصوص الأصلية هي اللي شغالة:{" "}
          <span dir="ltr">{info.error}</span>
        </p>
      )}
      <ol className="mt-4 divide-y">
        {info.texts.map(({ text, source, type }) => (
          <li key={text} className="py-3">
            <p
              className="text-2xl leading-[1.8]"
              style={{ fontFamily: "Rakkas" }}
            >
              {text}
            </p>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {typeNames[type]} · {source}
            </p>
          </li>
        ))}
      </ol>
      <p
        className="mt-3 border-t pt-3 text-xs"
        style={{ color: "var(--muted-foreground)" }}
      >
        نص القرآن من Tanzil Project (tanzil.net)
      </p>
    </SettingsCard>
  );
}
