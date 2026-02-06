import { useState, useCallback, useEffect } from "react";
import type { MoodChatEntry, EmotionResult } from "@/types/moodChat";
import {
  getMoodChatHistory,
  addMoodChat as addStorage,
  deleteMoodChat as deleteStorage,
} from "@/types/moodChat";

export function useMoodChatHistory() {
  const [entries, setEntries] = useState<MoodChatEntry[]>(() => getMoodChatHistory());

  const refresh = useCallback(() => {
    setEntries(getMoodChatHistory());
  }, []);

  useEffect(() => {
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refresh]);

  const addChat = useCallback(
    (text: string, result: EmotionResult[]) => {
      const newEntry = addStorage({ text, result });
      setEntries((prev) => [newEntry, ...prev]);
      return newEntry;
    },
    []
  );

  const deleteChat = useCallback((id: string) => {
    deleteStorage(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { entries, addChat, deleteChat, refresh };
}
