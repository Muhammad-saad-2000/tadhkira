import { app, BrowserWindow, screen } from "electron";
import path from "path";
import { Reminder } from "../../types/texts";
import { endPopupBreak } from "./breaks";
import { nextReminder } from "./texts";

let settingsWindow: BrowserWindow | null = null;
let breakWindows: BrowserWindow[] = [];
let currentReminder: Reminder | null = null;

const getBrowserWindowUrl = (page: "settings" | "break"): string => {
  if (process.env.NODE_ENV === "development") {
    return `http://localhost:1212/?page=${page}`;
  } else {
    return `file://${path.join(
      __dirname,
      "../../../dist/renderer/index.html",
    )}?page=${page}`;
  }
};

export function getCurrentReminder(): Reminder | null {
  return currentReminder;
}

export function createSettingsWindow(): void {
  if (settingsWindow) {
    settingsWindow.show();
    return;
  }

  settingsWindow = new BrowserWindow({
    title: "تذكرة",
    show: false,
    width: 580,
    minWidth: 580,
    height: 625 + (process.platform === "win32" ? 40 : 0),
    minHeight: 625 + (process.platform === "win32" ? 40 : 0),
    autoHideMenuBar: true,
    icon:
      process.env.NODE_ENV === "development"
        ? path.join(__dirname, "../../../resources/tray/icon.png")
        : path.join(process.resourcesPath, "app/resources/tray/icon.png"),
    webPreferences: {
      devTools: true,
      preload: path.join(__dirname, "../../renderer/preload.js"),
    },
  });

  settingsWindow.loadURL(getBrowserWindowUrl("settings"));

  // Force enable devtools keyboard shortcuts
  settingsWindow.webContents.on("before-input-event", (event, input) => {
    if (
      input.key === "F12" ||
      (input.control && input.shift && input.key === "I")
    ) {
      settingsWindow?.webContents.toggleDevTools();
    }
  });

  settingsWindow.on("ready-to-show", () => {
    if (!settingsWindow) {
      throw new Error('"settingsWindow" is not defined');
    }
    settingsWindow.show();
    settingsWindow.focus();
  });

  settingsWindow.on("closed", () => {
    settingsWindow = null;
  });
}

export function createBreakWindows(): void {
  // One text for all displays.
  currentReminder = nextReminder();

  for (const display of screen.getAllDisplays()) {
    const breakWindow = new BrowserWindow({
      show: false,
      frame: false,
      // The card reports its real size once the text is laid out.
      x: display.workArea.x,
      y: display.workArea.y,
      width: Math.min(760, display.workArea.width),
      height: 400,
      resizable: false,
      focusable: false,
      acceptFirstMouse: true,
      transparent: true,
      hasShadow: false,
      webPreferences: {
        devTools: true,
        // The window is hidden until the text is measured.
        backgroundThrottling: false,
        preload: path.join(__dirname, "../../renderer/preload.js"),
      },
    });

    breakWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    breakWindow.setAlwaysOnTop(true);
    breakWindow.setFullScreenable(false);

    if (process.platform === "darwin") {
      // setVisibleOnAllWorkspaces seems to have a bug that causes the dock to
      // unhide when called.
      app.dock?.hide();
    }

    breakWindow.loadURL(getBrowserWindowUrl("break"));
    breakWindow.on("closed", () => {
      breakWindows = breakWindows.filter((win) => win !== breakWindow);
      if (breakWindows.length === 0) endPopupBreak();
    });

    breakWindows.push(breakWindow);
  }
}

/** Fits the window to its card and shows it, without taking the focus. */
export function showBreakWindow(
  window: BrowserWindow,
  width: number,
  height: number,
): void {
  const { workArea } = screen.getDisplayMatching(window.getBounds());
  window.setBounds({
    x: Math.round(workArea.x + (workArea.width - width) / 2),
    y: workArea.y + 24,
    width: Math.ceil(width),
    height: Math.ceil(height),
  });
  window.showInactive();
}

export function closeBreakWindows(): void {
  for (const window of [...breakWindows]) {
    if (!window.isDestroyed()) window.close();
  }
}
