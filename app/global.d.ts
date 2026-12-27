declare const ipcRenderer: {
  invokeGetSettings: () => Promise<import("./types/settings").Settings>;
  invokeSetSettings: (
    settings: import("./types/settings").Settings,
  ) => Promise<void>;
  invokeGetTexts: () => Promise<import("./types/texts").TextsInfo>;
  invokeEditTexts: () => Promise<void>;
  invokeGetCard: () => Promise<import("./types/texts").Reminder | null>;
  invokeCardReady: (width: number, height: number) => Promise<void>;
  invokeCloseCard: () => Promise<void>;
  invokeShowCardNow: () => Promise<void>;
  invokeGetAppInitialized: () => Promise<boolean>;
  invokeSetAppInitialized: () => Promise<void>;
};

declare const processPlatform: string;
