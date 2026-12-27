/**
 * This preload script is run when browser windows are created and allows us to
 * safely expose node/electron APIs to the renderer process.
 *
 * See https://www.electronjs.org/docs/tutorial/context-isolation for more
 * information.
 */

const { contextBridge, ipcRenderer } = require("electron");

process.once("loaded", () => {
  contextBridge.exposeInMainWorld("processPlatform", process.platform);
  contextBridge.exposeInMainWorld("ipcRenderer", {
    invokeGetSettings: () => ipcRenderer.invoke("SETTINGS_GET"),
    invokeSetSettings: (settings) =>
      ipcRenderer.invoke("SETTINGS_SET", settings),
    invokeGetTexts: () => ipcRenderer.invoke("TEXTS_GET"),
    invokeEditTexts: () => ipcRenderer.invoke("TEXTS_EDIT"),
    invokeGetCard: () => ipcRenderer.invoke("CARD_GET"),
    invokeCardReady: (width, height) =>
      ipcRenderer.invoke("CARD_READY", width, height),
    invokeCloseCard: () => ipcRenderer.invoke("CARD_CLOSE"),
    invokeShowCardNow: () => ipcRenderer.invoke("CARD_SHOW_NOW"),
    invokeGetAppInitialized: () => ipcRenderer.invoke("APP_INITIALIZED_GET"),
    invokeSetAppInitialized: () => ipcRenderer.invoke("APP_INITIALIZED_SET"),
  });
});
