import { Button } from "@/components/ui/button";
import { Settings } from "../../../types/settings";
import NumberInput from "./number-input";
import SettingsCard from "./settings-card";

interface Props {
  settingsDraft: Settings;
  onChange: (changes: Partial<Settings>) => void;
}

export default function ReminderSettingsCard({
  settingsDraft,
  onChange,
}: Props) {
  const disabled = !settingsDraft.breaksEnabled;

  return (
    <SettingsCard
      title="التذكرة"
      toggle={{
        checked: settingsDraft.breaksEnabled,
        onCheckedChange: (breaksEnabled) => onChange({ breaksEnabled }),
      }}
    >
      <div className="space-y-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-24">تظهر كل</span>
          <NumberInput
            label="تظهر كل كام دقيقة"
            min={1}
            max={720}
            value={Math.max(
              1,
              Math.round(settingsDraft.breakFrequencySeconds / 60),
            )}
            onChange={(minutes) =>
              onChange({ breakFrequencySeconds: minutes * 60 })
            }
            disabled={disabled}
          />
          <span>دقيقة</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-24">وتفضل ظاهرة</span>
          <NumberInput
            label="تفضل ظاهرة كام ثانية"
            min={3}
            max={600}
            value={settingsDraft.breakLengthSeconds}
            onChange={(breakLengthSeconds) => onChange({ breakLengthSeconds })}
            disabled={disabled}
          />
          <span>ثانية، أو لحد ما تدوس عليها</span>
        </div>
        <Button
          variant="outline"
          onClick={() => ipcRenderer.invokeShowCardNow()}
        >
          اعرض تذكرة دلوقتي
        </Button>
      </div>
    </SettingsCard>
  );
}
