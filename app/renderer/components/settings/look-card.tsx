import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { CardColors, colorPresets, Settings } from "../../../types/settings";
import { Reminder } from "../../../types/texts";
import { ReminderCard } from "../reminder-card";
import SettingsCard from "./settings-card";

interface LookCardProps {
  settingsDraft: Settings;
  onChange: (changes: Partial<Settings>) => void;
  saveNow: (changes: Partial<Settings>, message: string) => void;
  sample: Reminder;
}

export default function LookCard({
  settingsDraft,
  onChange,
  saveNow,
  sample,
}: LookCardProps) {
  const { backgroundColor, textColor, customThemes } = settingsDraft;
  const current: CardColors = { backgroundColor, textColor };
  const isCurrent = (colors: CardColors) => sameColors(colors, current);
  const alreadySaved =
    colorPresets.some(({ colors }) => isCurrent(colors)) ||
    customThemes.some(isCurrent);

  return (
    <SettingsCard title="شكل الكارت">
      <div className="flex justify-center rounded-md bg-muted py-6">
        <ReminderCard reminder={sample} settings={settingsDraft} />
      </div>

      <div className="mt-5 grid grid-cols-5 gap-3">
        {colorPresets.map(({ name, colors }) => (
          <ThemeButton
            key={name}
            label={name}
            colors={colors}
            selected={isCurrent(colors)}
            onClick={() => onChange(colors)}
          />
        ))}
      </div>

      <h4 className="mt-6 text-sm font-medium">ألوانك</h4>
      <div className="mt-3 flex items-end gap-4">
        <ColorInput
          label="لون الكارت"
          value={backgroundColor}
          onChange={(backgroundColor) => onChange({ backgroundColor })}
        />
        <ColorInput
          label="لون الخط"
          value={textColor}
          onChange={(textColor) => onChange({ textColor })}
        />
        <Button
          variant="outline"
          size="sm"
          disabled={alreadySaved}
          onClick={() =>
            saveNow(
              { ...current, customThemes: [...customThemes, current] },
              "ألوانك اتحفظت",
            )
          }
        >
          احفظ الألوان دي
        </Button>
      </div>
      {customThemes.length > 0 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {customThemes.map((colors, index) => (
            <div
              key={colors.backgroundColor + colors.textColor}
              className="relative"
            >
              <ThemeButton
                label={`لوني ${index + 1}`}
                colors={colors}
                selected={isCurrent(colors)}
                onClick={() => onChange(colors)}
              />
              <button
                type="button"
                aria-label={`امسح لوني ${index + 1}`}
                title="امسح"
                className="absolute -top-2 -left-2 flex size-5 cursor-pointer items-center justify-center rounded-full border bg-card text-foreground shadow-sm"
                onClick={() =>
                  saveNow(
                    {
                      customThemes: customThemes.filter(
                        (theme) => !sameColors(theme, colors),
                      ),
                    },
                    "اتمسح",
                  )
                }
              >
                <X className="size-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <label className="mt-5 flex items-center gap-2 text-sm">
        <Switch
          checked={settingsDraft.showSource}
          onCheckedChange={(showSource) => onChange({ showSource })}
        />
        اكتب المصدر تحت النص
      </label>
    </SettingsCard>
  );
}

function sameColors(a: CardColors, b: CardColors): boolean {
  return a.backgroundColor === b.backgroundColor && a.textColor === b.textColor;
}

function ThemeButton({
  label,
  colors,
  selected,
  onClick,
}: {
  label: string;
  colors: CardColors;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "h-11 w-full cursor-pointer rounded-lg border text-sm font-medium",
        selected && "ring-ring ring-2 ring-offset-2 ring-offset-card",
      )}
      style={{
        backgroundColor: colors.backgroundColor,
        color: colors.textColor,
      }}
    >
      {label}
    </button>
  );
}

function ColorInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs">
      {label}
      <input
        className="h-7 w-20 cursor-pointer appearance-none rounded border [&::-webkit-color-swatch]:rounded [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
