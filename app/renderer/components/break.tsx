import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Settings } from "../../types/settings";
import { Reminder } from "../../types/texts";
import { ReminderCard } from "./reminder-card";

const SHADOW_SPACE = 40; // must match the padding below (p-10)

export default function Break() {
  const [data, setData] = useState<{
    reminder: Reminder;
    settings: Settings;
  } | null>(null);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      const [reminder, settings] = await Promise.all([
        ipcRenderer.invokeGetCard(),
        ipcRenderer.invokeGetSettings(),
        document.fonts.load("46px Rakkas", "الله"),
        document.fonts.load("14px 'IBM Plex Sans Arabic'", "البقرة"),
      ]);
      if (reminder) setData({ reminder, settings });
      else ipcRenderer.invokeCloseCard();
    })();
  }, []);

  useEffect(() => {
    if (!data || !cardRef.current) return;
    const { offsetWidth, offsetHeight } = cardRef.current;
    let timer: NodeJS.Timeout;
    ipcRenderer
      .invokeCardReady(
        offsetWidth + 2 * SHADOW_SPACE,
        offsetHeight + 2 * SHADOW_SPACE,
      )
      .then(() => {
        setVisible(true);
        timer = setTimeout(
          () => setClosing(true),
          data.settings.breakLengthSeconds * 1000,
        );
      });
    return () => clearTimeout(timer);
  }, [data]);

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => ipcRenderer.invokeCloseCard(), 400);
    return () => clearTimeout(timer);
  }, [closing]);

  if (!data) return null;

  const shown = visible && !closing;

  return (
    <div className="flex h-full items-start justify-center p-10">
      <motion.div
        ref={cardRef}
        className="shrink-0 cursor-pointer"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : -16 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        onClick={() => setClosing(true)}
      >
        <ReminderCard reminder={data.reminder} settings={data.settings} />
      </motion.div>
    </div>
  );
}
