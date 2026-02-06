import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
// Add this new function to src/lib/utils.ts

export const getEmotionPolarity = (label: string) => {
  const NEGATIVE_EMOTIONS = [
    'anger', 'annoyance', 'disappointment', 'disapproval', 'disgust',
    'embarrassment', 'fear', 'grief', 'nervousness', 'remorse', 'sadness'
  ];
  
  const POSITIVE_EMOTIONS = [
    'admiration', 'amusement', 'approval', 'caring', 'curiosity', 'desire',
    'excitement', 'gratitude', 'joy', 'love', 'optimism', 'pride', 'relief', 'surprise'
  ];

  // 'confusion', 'realization', 'neutral' will be treated as neutral

  if (NEGATIVE_EMOTIONS.includes(label)) {
    return 0.1; // Represents a "Negative" mood for your orb
  }
  
  if (POSITIVE_EMOTIONS.includes(label)) {
    return 0.9; // Represents a "Positive" mood for your orb
  }
  
  return 0.5; // Default to "Neutral"
};