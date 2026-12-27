import { BrowserWindow, ipcMain } from "electron";
import log from "electron-log";
import { IpcChannel } from "../../types/ipc";
import { Settings } from "../../types/settings";
import { startBreakNow } from "./breaks";
import {
  getAppInitialized,
  getSettings,
  setAppInitialized,
  setSettings,
} from "./store";
import { editTexts, getTexts } from "./texts";
import { buildTray } from "./tray";
import {
  closeBreakWindows,
  getCurrentReminder,
  showBreakWindow,
} from "./windows";

ipcMain.handle(IpcChannel.SettingsGet, () => getSettings());

ipcMain.handle(IpcChannel.SettingsSet, (_event, settings: Settings) => {
  log.info(IpcChannel.SettingsSet);
  setSettings(settings);
  buildTray();
});

ipcMain.handle(IpcChannel.TextsGet, () => getTexts());

ipcMain.handle(IpcChannel.TextsEdit, () => editTexts());

ipcMain.handle(IpcChannel.CardGet, () => getCurrentReminder());

ipcMain.handle(IpcChannel.CardReady, (event, width: number, height: number) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (window) showBreakWindow(window, width, height);
});

ipcMain.handle(IpcChannel.CardClose, () => closeBreakWindows());

ipcMain.handle(IpcChannel.CardShowNow, () => startBreakNow());

ipcMain.handle(IpcChannel.AppInitializedGet, () => getAppInitialized());

ipcMain.handle(IpcChannel.AppInitializedSet, () => setAppInitialized());
