import type { PowerMonitor } from "electron";
import moment from "moment";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defaultSettings, Settings } from "../../types/settings";

const harness = vi.hoisted(() => ({
  createBreakWindows: vi.fn(),
  getSystemIdleState: vi.fn<PowerMonitor["getSystemIdleState"]>(() => "active"),
  settings: {} as Settings,
}));

vi.mock("electron", () => ({}));
vi.mock("electron-log", () => ({ default: { info: vi.fn(), error: vi.fn() } }));
vi.mock("./store", () => ({ getSettings: () => harness.settings }));
vi.mock("./tray", () => ({ buildTray: vi.fn() }));
vi.mock("./windows", () => ({
  createBreakWindows: harness.createBreakWindows,
}));

describe("card timer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-27T09:00:00"));
    vi.resetModules();
    vi.clearAllMocks();
    harness.getSystemIdleState.mockReturnValue("active");
    harness.settings = { ...defaultSettings, breakFrequencySeconds: 60 };
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function start() {
    const breaks = await import("./breaks.js");
    breaks.initBreaks({ getSystemIdleState: harness.getSystemIdleState });
    return breaks;
  }

  it("defaults to every 20 minutes", () => {
    expect(defaultSettings.breakFrequencySeconds).toBe(20 * 60);
  });

  it("shows a card every interval, counted from when the card appears", async () => {
    const breaks = await start();
    vi.advanceTimersByTime(61_000);
    expect(harness.createBreakWindows).toHaveBeenCalledTimes(1);
    expect(breaks.getBreakTime()?.diff(moment(), "seconds")).toBe(60);

    vi.advanceTimersByTime(15_000);
    breaks.endPopupBreak();
    vi.advanceTimersByTime(46_000);
    expect(harness.createBreakWindows).toHaveBeenCalledTimes(2);
  });

  it("never opens a second card over an open one", async () => {
    const breaks = await start();
    vi.advanceTimersByTime(300_000);
    breaks.startBreakNow();
    expect(harness.createBreakWindows).toHaveBeenCalledTimes(1);
  });

  it("keeps working when showing a card fails", async () => {
    const breaks = await start();
    harness.createBreakWindows.mockImplementationOnce(() => {
      throw new Error("test");
    });
    vi.advanceTimersByTime(61_000);
    expect(breaks.isHavingBreak()).toBe(false);
    vi.advanceTimersByTime(61_000);
    expect(harness.createBreakWindows).toHaveBeenCalledTimes(2);
  });

  it("waits while the screen is locked and shows the card after unlock", async () => {
    harness.getSystemIdleState.mockReturnValue("locked");
    await start();
    vi.advanceTimersByTime(300_000);
    expect(harness.createBreakWindows).not.toHaveBeenCalled();
    harness.getSystemIdleState.mockReturnValue("active");
    vi.advanceTimersByTime(1000);
    expect(harness.createBreakWindows).toHaveBeenCalledTimes(1);
  });

  it("shows nothing when paused or outside the chosen hours", async () => {
    harness.settings.breaksEnabled = false;
    await start();
    vi.advanceTimersByTime(300_000);
    harness.settings.breaksEnabled = true;
    harness.settings.workingHoursEnabled = true;
    harness.settings.workingHoursSunday = {
      enabled: true,
      ranges: [{ fromMinutes: 10 * 60, toMinutes: 11 * 60 }],
    };
    vi.advanceTimersByTime(300_000);
    expect(harness.createBreakWindows).not.toHaveBeenCalled();
    vi.setSystemTime(new Date("2026-12-27T10:00:00"));
    vi.advanceTimersByTime(62_000);
    expect(harness.createBreakWindows).toHaveBeenCalledTimes(1);
  });
});
