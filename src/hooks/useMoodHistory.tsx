import { useState, useEffect } from 'react';

// Define the shape of our data from the DB
export interface MoodEntry {
  id: string;
  text: string;
  timestamp: string;
  top_emotion: string;
  score: number;
  polarity: number;
  full_analysis: { label: string, score: number }[];
}

export const useMoodHistory = () => {
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('http://127.0.0.1:8000/get-mood-history');
        if (!response.ok) {
          throw new Error('Failed to fetch mood history from API');
        }
        const data: MoodEntry[] = await response.json();
        setHistory(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err);
        }
        console.error("Error fetching mood history:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();

    // We can also poll for new data every 10 seconds
    const interval = setInterval(fetchHistory, 10000);

    // Clean up the interval on unmount
    return () => clearInterval(interval);
  }, []);

  return { history, loading, error };
};
