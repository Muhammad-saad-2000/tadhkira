import { execFile } from "child_process";
import { app, shell } from "electron";
import log from "electron-log";
import fs from "fs";
import path from "path";
import { Reminder, TextsInfo } from "../../types/texts";
import { parseTexts, pickText } from "./pick";
import { getShownTexts, setShownTexts } from "./store";

const builtInFile = app.isPackaged
  ? path.join(process.resourcesPath, "texts", "texts.json")
  : path.join(__dirname, "../../../resources/texts/texts.json");

// Only exists once the user chooses to edit the texts.
const userFile = path.join(app.getPath("userData"), "texts.json");

export function getTexts(): TextsInfo {
  let error: string | null = null;
  if (fs.existsSync(userFile)) {
    try {
      return { texts: parseTexts(fs.readFileSync(userFile, "utf8")), error };
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
      log.error(`Cannot read ${userFile}: ${error}`);
    }
  }
  return { texts: parseTexts(fs.readFileSync(builtInFile, "utf8")), error };
}

export async function editTexts(): Promise<void> {
  if (!fs.existsSync(userFile)) {
    fs.writeFileSync(userFile, fs.readFileSync(builtInFile, "utf8"));
  }
  if (process.platform === "darwin") {
    // .json often belongs to a heavy code editor, so ask for TextEdit.
    execFile("open", ["-a", "TextEdit", userFile]);
  } else if (await shell.openPath(userFile)) {
    // A non-empty answer means no app could open it.
    shell.showItemInFolder(userFile);
  }
}

export function nextReminder(): Reminder {
  const { reminder, shown } = pickText(getTexts().texts, getShownTexts());
  setShownTexts(shown);
  return reminder;
}
