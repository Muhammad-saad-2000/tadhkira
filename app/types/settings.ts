export interface WorkingHoursRange {
  fromMinutes: number;
  toMinutes: number;
}

export interface WorkingHours {
  enabled: boolean;
  ranges: WorkingHoursRange[];
}

export interface Settings {
  autoLaunch: boolean;
  breaksEnabled: boolean;
  trayTextEnabled: boolean;
  breakFrequencySeconds: number;
  breakLengthSeconds: number;
  workingHoursEnabled: boolean;
  workingHoursMonday: WorkingHours;
  workingHoursTuesday: WorkingHours;
  workingHoursWednesday: WorkingHours;
  workingHoursThursday: WorkingHours;
  workingHoursFriday: WorkingHours;
  workingHoursSaturday: WorkingHours;
  workingHoursSunday: WorkingHours;
  backgroundColor: string;
  textColor: string;
  showSource: boolean;
}

export const defaultWorkingRange: WorkingHoursRange = {
  fromMinutes: 9 * 60, // 09:00
  toMinutes: 23 * 60, // 23:00
};

export interface ColorPreset {
  name: string;
  colors: Pick<Settings, "backgroundColor" | "textColor">;
}

export const colorPresets: ColorPreset[] = [
  {
    name: "كريمي",
    colors: { backgroundColor: "#f8f1e4", textColor: "#000000" },
  },
  {
    name: "أخضر",
    colors: { backgroundColor: "#16a085", textColor: "#000000" },
  },
];

export const defaultSettings: Settings = {
  autoLaunch: false,
  breaksEnabled: true,
  trayTextEnabled: false,
  breakFrequencySeconds: 20 * 60,
  breakLengthSeconds: 15,
  workingHoursEnabled: false,
  workingHoursMonday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  workingHoursTuesday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  workingHoursWednesday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  workingHoursThursday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  workingHoursFriday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  workingHoursSaturday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  workingHoursSunday: {
    enabled: true,
    ranges: [defaultWorkingRange],
  },
  ...colorPresets[0].colors,
  showSource: true,
};

export interface DayConfig {
  key:
    | "workingHoursMonday"
    | "workingHoursTuesday"
    | "workingHoursWednesday"
    | "workingHoursThursday"
    | "workingHoursFriday"
    | "workingHoursSaturday"
    | "workingHoursSunday";
  label: string;
}

export const daysConfig: DayConfig[] = [
  { key: "workingHoursSunday", label: "الأحد" },
  { key: "workingHoursMonday", label: "الاثنين" },
  { key: "workingHoursTuesday", label: "الثلاثاء" },
  { key: "workingHoursWednesday", label: "الأربعاء" },
  { key: "workingHoursThursday", label: "الخميس" },
  { key: "workingHoursFriday", label: "الجمعة" },
  { key: "workingHoursSaturday", label: "السبت" },
];
