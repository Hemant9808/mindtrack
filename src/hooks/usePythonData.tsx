import { useState, useEffect } from 'react';
import moodDataJson from '@/data/mood_data.json';

interface MoodEntry {
  date: string;
  score: number;
}

interface GroupMoodData {
  region: string;
  score: number;
  users: number;
}

interface MoodData {
  currentMood: number;
  moodHistory: MoodEntry[];
  groupMoodData: GroupMoodData[];
  resilience: number;
}

export const usePythonData = () => {
  const [moodData, setMoodData] = useState<MoodData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadMoodData = () => {
      try {
        setMoodData(moodDataJson as MoodData);
      } catch (err) {
        console.error('Error loading mood data:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    loadMoodData();
  }, []);

  return { moodData, loading, error };
};
