import { Settings } from "../../../types/settings";
import SettingsCard from "./settings-card";

interface TrayCardProps {
  settingsDraft: Settings;
  onChange: (changes: Partial<Settings>) => void;
}

export default function TrayCard({ settingsDraft, onChange }: TrayCardProps) {
  return (
    <SettingsCard
      title="الوقت جنب الأيكون"
      helperText="يظهر في الـ menu bar فاضل كام دقيقة على التذكرة الجاية."
      toggle={{
        checked: settingsDraft.trayTextEnabled,
        onCheckedChange: (trayTextEnabled) => onChange({ trayTextEnabled }),
      }}
    />
  );
}
