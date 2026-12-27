import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { colorPresets, Settings } from "../../../types/settings";
import { Reminder } from "../../../types/texts";
import { ReminderCard } from "../reminder-card";
import SettingsCard from "./settings-card";

interface LookCardProps {
  settingsDraft: Settings;
  onChange: (changes: Partial<Settings>) => void;
  sample: Reminder;
}

export default function LookCard({
  settingsDraft,
  onChange,
  sample,
}: LookCardProps) {
  return (
    <SettingsCard title="شكل الكارت">
      <div className="flex justify-center rounded-md bg-muted py-8">
        <ReminderCard reminder={sample} settings={settingsDraft} />
      </div>

      <div className="mt-5 flex items-end gap-3">
        {colorPresets.map(({ name, colors }) => (
          <button
            key={name}
            type="button"
            onClick={() => onChange(colors)}
            className={cn(
              "h-11 cursor-pointer rounded-lg border px-6 text-sm font-medium",
              colors.backgroundColor === settingsDraft.backgroundColor &&
                colors.textColor === settingsDraft.textColor &&
                "ring-ring ring-2 ring-offset-2 ring-offset-card",
            )}
            style={{
              backgroundColor: colors.backgroundColor,
              color: colors.textColor,
            }}
          >
            {name}
          </button>
        ))}
        <div className="ms-auto flex gap-4">
          <ColorInput
            label="لون الكارت"
            value={settingsDraft.backgroundColor}
            onChange={(backgroundColor) => onChange({ backgroundColor })}
          />
          <ColorInput
            label="لون الخط"
            value={settingsDraft.textColor}
            onChange={(textColor) => onChange({ textColor })}
          />
        </div>
      </div>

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
