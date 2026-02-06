export interface EmotionResult {
  label: string;
  score: number;
}

export interface JournalEntry {
  date: string; // YYYY-MM-DD
  text: string;
  result: EmotionResult[];
  createdAt: number;
}

const STORAGE_KEY = "mindsphere-daily-journal";

function loadFromStorage(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(entries: JournalEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getAllJournalEntries(): JournalEntry[] {
  return loadFromStorage().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getJournalByDate(date: string): JournalEntry | undefined {
  return loadFromStorage().find((e) => e.date === date);
}

export function saveJournalEntry(
  date: string,
  text: string,
  result: EmotionResult[]
): JournalEntry {
  const entries = loadFromStorage();
  const existing = entries.findIndex((e) => e.date === date);
  const entry: JournalEntry = {
    date,
    text,
    result,
    createdAt: existing >= 0 ? entries[existing].createdAt : Date.now(),
  };
  if (existing >= 0) {
    entries[existing] = entry;
  } else {
    entries.push(entry);
  }
  entries.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  saveToStorage(entries);
  return entry;
}

export function getUniqueDates(): string[] {
  return [...new Set(loadFromStorage().map((e) => e.date))].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );
}
