import { PowerMonitor } from "electron";
import log from "electron-log";
import moment from "moment";
import { BreakTime } from "../../types/breaks";
import { DayConfig, Settings } from "../../types/settings";
import { getSettings } from "./store";
import { buildTray } from "./tray";
import { createBreakWindows } from "./windows";

// A "break" from the original BreakTimer is one reminder card here.

type LockMonitor = Pick<PowerMonitor, "getSystemIdleState">;

let powerMonitor: LockMonitor;
let breakTime: BreakTime = null;
let havingBreak = false;

export function getBreakTime(): BreakTime {
  return breakTime;
}

export function isHavingBreak(): boolean {
  return havingBreak;
}

export function scheduleNextBreak(): void {
  const seconds = getSettings().breakFrequencySeconds || 1; // can't be 0
  breakTime = moment().add(seconds, "seconds");
  log.info(`Next card at ${breakTime.format("HH:mm:ss")} [every=${seconds}s]`);
}

export function startBreakNow(): void {
  if (havingBreak) return;
  havingBreak = true;
  // Count from the moment the card appears, so the interval stays regular.
  scheduleNextBreak();
  try {
    createBreakWindows();
  } catch (error) {
    havingBreak = false;
    log.error(`Could not show the card: ${error}`);
  }
  buildTray();
}

export function endPopupBreak(): void {
  havingBreak = false;
  buildTray();
}

export function checkInWorkingHours(): boolean {
  const settings: Settings = getSettings();
  if (!settings.workingHoursEnabled) {
    return true;
  }

  const now = moment();
  const currentMinutes = now.hours() * 60 + now.minutes();
  const days: DayConfig["key"][] = [
    "workingHoursSunday",
    "workingHoursMonday",
    "workingHoursTuesday",
    "workingHoursWednesday",
    "workingHoursThursday",
    "workingHoursFriday",
    "workingHoursSaturday",
  ];
  const today = settings[days[now.day()]];

  return (
    today.enabled &&
    today.ranges.some(
      (range) =>
        currentMinutes >= range.fromMinutes &&
        currentMinutes <= range.toMinutes,
    )
  );
}

function tick(): void {
  if (!getSettings().breaksEnabled || !checkInWorkingHours()) {
    if (breakTime) {
      breakTime = null;
      buildTray();
    }
    return;
  }

  if (!breakTime) {
    scheduleNextBreak();
    buildTray();
    return;
  }

  if (havingBreak || moment() <= breakTime) return;

  // Nobody would see it on a locked screen: wait, and show it after unlock.
  if (powerMonitor.getSystemIdleState(60) === "locked") return;

  startBreakNow();
}

let tickInterval: NodeJS.Timeout;

export function initBreaks(lockMonitor?: LockMonitor): void {
  powerMonitor = lockMonitor ?? require("electron").powerMonitor;

  breakTime = null;
  if (getSettings().breaksEnabled) {
    scheduleNextBreak();
  }

  clearInterval(tickInterval);
  tickInterval = setInterval(tick, 1000);
}
