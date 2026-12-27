import { Settings } from "../../../types/settings";
import SettingsCard from "./settings-card";

interface StartupCardProps {
  settingsDraft: Settings;
  onChange: (changes: Partial<Settings>) => void;
}

export default function StartupCard({
  settingsDraft,
  onChange,
}: StartupCardProps) {
  return (
    <SettingsCard
      title="افتحها مع الجهاز"
      helperText="التذكرة تشتغل لوحدها أول ما تفتح الـ Mac."
      toggle={{
        checked: settingsDraft.autoLaunch,
        onCheckedChange: (autoLaunch) => onChange({ autoLaunch }),
      }}
    />
  );
}
