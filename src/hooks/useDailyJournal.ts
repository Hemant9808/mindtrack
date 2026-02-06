import { useState, useCallback, useEffect } from "react";
import type { JournalEntry } from "@/types/dailyJournal";
import {
  getAllJournalEntries,
  getJournalByDate,
  saveJournalEntry as saveToStorage,
  getUniqueDates,
} from "@/types/dailyJournal";

export function useDailyJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>(() =>
    getAllJournalEntries()
  );
  const [dates, setDates] = useState<string[]>(() => getUniqueDates());

  const refresh = useCallback(() => {
    setEntries(getAllJournalEntries());
    setDates(getUniqueDates());
  }, []);

  useEffect(() => {
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refresh]);

  const getByDate = useCallback((date: string) => {
    return getJournalByDate(date);
  }, []);

  const saveEntry = useCallback(
    (date: string, text: string, result: { label: string; score: number }[]) => {
      const entry = saveToStorage(date, text, result);
      refresh();
      return entry;
    },
    [refresh]
  );

  return { entries, dates, getByDate, saveEntry, refresh };
}
