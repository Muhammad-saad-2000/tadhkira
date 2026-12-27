import Store from "electron-store";
import { defaultSettings, Settings } from "../../types/settings";
import { setAutoLauch } from "./auto-launch";
import { initBreaks } from "./breaks";

const store = new Store({
  defaults: {
    settings: defaultSettings,
    appInitialized: false,
    disableEndTime: null as number | null,
    shownTexts: [] as string[],
  },
});

export function getSettings(): Settings {
  return { ...defaultSettings, ...store.get("settings") };
}

export function setSettings(settings: Settings): void {
  const currentSettings = getSettings();

  if (currentSettings.autoLaunch !== settings.autoLaunch) {
    setAutoLauch(settings.autoLaunch);
  }

  store.set({ settings });

  // Changing only the look must not restart the countdown.
  if (
    currentSettings.breaksEnabled !== settings.breaksEnabled ||
    currentSettings.breakFrequencySeconds !== settings.breakFrequencySeconds
  ) {
    initBreaks();
  }
}

export function getAppInitialized(): boolean {
  return store.get("appInitialized") as boolean;
}

export function setAppInitialized(): void {
  store.set({ appInitialized: true });
}

export function setDisableEndTime(endTime: number | null): void {
  store.set("disableEndTime", endTime);
}

export function getDisableEndTime(): number | null {
  return store.get("disableEndTime");
}

export function getShownTexts(): string[] {
  return store.get("shownTexts");
}

export function setShownTexts(shownTexts: string[]): void {
  store.set("shownTexts", shownTexts);
}
