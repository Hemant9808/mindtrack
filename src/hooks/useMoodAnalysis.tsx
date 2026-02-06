import { useState, useEffect } from 'react';
// --- ADD THIS ---
interface EmotionResult {
  label: string;
  score: number;
}
// --- END ADD ---

// This hook will now call our Python API
export const useMoodAnalysis = (textToAnalyze?: string) => {
  const [data, setData] = useState<EmotionResult[] | null>(null); // It's an array of results
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  useEffect(() => {
    // Only run if we have text to analyze
    if (textToAnalyze === undefined || textToAnalyze === "") {
      return;
    }

    const analyze = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('http://127.0.0.1:8000/analyze-emotion', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          // Send the text in the format our API expects
          body: JSON.stringify({
            text_to_analyze: textToAnalyze
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to get analysis from Python API');
        }

        const result = await response.json(); // e.g., { analysis: [...] }
        setData(result.analysis); // Store just the analysis array

      } catch (err) {
        if (err instanceof Error) {
          setError(err);
        }
        console.error("Error calling Python API:", err);
      } finally {
        setLoading(false);
      }
    };

    analyze();

  }, [textToAnalyze]); // Re-run whenever the text changes

  return { data, loading, error };
};