export interface EmotionResult {
  label: string;
  score: number;
}

export interface MoodChatEntry {
  id: string;
  title: string;
  text: string;
  result: EmotionResult[];
  createdAt: number;
}

const STORAGE_KEY = "mindsphere-mood-chats";

function loadFromStorage(): MoodChatEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(entries: MoodChatEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getMoodChatHistory(): MoodChatEntry[] {
  return loadFromStorage();
}

export function addMoodChat(entry: Omit<MoodChatEntry, "id" | "createdAt" | "title">): MoodChatEntry {
  const entries = loadFromStorage();
  const id = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const title = entry.text.trim().slice(0, 40) || "New chat";
  const newEntry: MoodChatEntry = {
    ...entry,
    id,
    title: title + (entry.text.length > 40 ? "…" : ""),
    createdAt: Date.now(),
  };
  entries.unshift(newEntry);
  saveToStorage(entries);
  return newEntry;
}

export function deleteMoodChat(id: string): void {
  const entries = loadFromStorage().filter((e) => e.id !== id);
  saveToStorage(entries);
}

export function getMoodChatById(id: string): MoodChatEntry | undefined {
  return loadFromStorage().find((e) => e.id === id);
}
