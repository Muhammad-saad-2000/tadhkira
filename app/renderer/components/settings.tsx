import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useEffect, useMemo, useState } from "react";
import { Settings } from "../../types/settings";
import { TextsInfo } from "../../types/texts";
import { toast } from "../toaster";
import LookCard from "./settings/look-card";
import ReminderSettingsCard from "./settings/reminder-settings-card";
import SettingsCard from "./settings/settings-card";
import SettingsHeader from "./settings/settings-header";
import StartupCard from "./settings/startup-card";
import TextsCard from "./settings/texts-card";
import TrayCard from "./settings/tray-card";
import WorkingHoursSettings from "./settings/working-hours";
import WelcomeModal from "./welcome-modal";

export default function SettingsEl() {
  const [settingsDraft, setSettingsDraft] = useState<Settings | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [texts, setTexts] = useState<TextsInfo | null>(null);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  useEffect(() => {
    const loadTexts = async () => setTexts(await ipcRenderer.invokeGetTexts());

    (async () => {
      const settings = await ipcRenderer.invokeGetSettings();
      setSettingsDraft(settings);
      setSettings(settings);
      await loadTexts();

      // Check if this is the first time running the app
      const appInitialized = await ipcRenderer.invokeGetAppInitialized();
      setShowWelcomeModal(!appInitialized);
    })();

    // Coming back from editing the texts file
    window.addEventListener("focus", loadTexts);
    return () => window.removeEventListener("focus", loadTexts);
  }, []);

  const dirty = useMemo(() => {
    return JSON.stringify(settingsDraft) !== JSON.stringify(settings);
  }, [settings, settingsDraft]);

  if (settings === null || settingsDraft === null || texts === null) {
    return null;
  }

  const handleChange = (changes: Partial<Settings>): void => {
    setSettingsDraft({ ...settingsDraft, ...changes });
  };

  /** Themes are kept at once, without waiting for the save button. */
  const saveNow = async (
    changes: Partial<Settings>,
    message: string,
  ): Promise<void> => {
    const saved = { ...settings, ...changes };
    await ipcRenderer.invokeSetSettings(saved);
    setSettings(saved);
    setSettingsDraft({ ...settingsDraft, ...changes });
    toast(message);
  };

  const handleSave = async () => {
    await ipcRenderer.invokeSetSettings(settingsDraft);
    toast("اتحفظت");
    setSettings(settingsDraft);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-background">
      <Tabs
        dir="rtl"
        defaultValue="general"
        className="w-full h-full flex flex-col"
      >
        <SettingsHeader handleSave={handleSave} showSave={dirty} />
        <div className="flex-1 overflow-auto p-6 min-h-0">
          <TabsContent value="general" className="m-0 space-y-6">
            <ReminderSettingsCard
              settingsDraft={settingsDraft}
              onChange={handleChange}
            />
            <StartupCard
              settingsDraft={settingsDraft}
              onChange={handleChange}
            />
            {processPlatform === "darwin" && (
              <TrayCard settingsDraft={settingsDraft} onChange={handleChange} />
            )}
          </TabsContent>

          <TabsContent value="look" className="m-0">
            <LookCard
              settingsDraft={settingsDraft}
              onChange={handleChange}
              saveNow={saveNow}
              sample={texts.texts[0]}
            />
          </TabsContent>

          <TabsContent value="texts" className="m-0">
            <TextsCard info={texts} />
          </TabsContent>

          <TabsContent value="hours" className="m-0">
            <SettingsCard
              title="مواعيد محددة"
              helperText="لو شغّلتها، التذكرة هتظهر في المواعيد دي بس."
              toggle={{
                checked: settingsDraft.workingHoursEnabled,
                onCheckedChange: (workingHoursEnabled) =>
                  handleChange({ workingHoursEnabled }),
              }}
            >
              <WorkingHoursSettings
                settingsDraft={settingsDraft}
                setSettingsDraft={setSettingsDraft}
              />
            </SettingsCard>
          </TabsContent>
        </div>
      </Tabs>
      <WelcomeModal
        open={showWelcomeModal}
        onClose={() => setShowWelcomeModal(false)}
      />
    </div>
  );
}
