
import { useState, useEffect } from 'react';

interface MoodEntry {
  timestamp: string;
  value: number;
  note: string;
}

interface BrowsingPattern {
  category: string;
  percentage: number;
  impact: 'positive' | 'neutral' | 'negative';
}

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'meditation' | 'exercise' | 'podcast';
  url: string;
  tags: string[];
}

interface MockData {
  wellbeingScore: number;
  dailyMoodEntries: MoodEntry[];
  weeklyMoodTrend: number[];
  browsingPatterns: BrowsingPattern[];
  recommendedResources: ResourceItem[];
  mindfulnessMinutes: number;
  streakDays: number;
}

export const useMockData = () => {
  const [data, setData] = useState<MockData>({
    wellbeingScore: 0,
    dailyMoodEntries: [],
    weeklyMoodTrend: [],
    browsingPatterns: [],
    recommendedResources: [],
    mindfulnessMinutes: 0,
    streakDays: 0
  });

  useEffect(() => {
    // Generate random wellbeing score between 65-85
    const wellbeingScore = Math.floor(Math.random() * 20) + 65;
    
    // Generate daily mood entries for the past 5 days
    const dailyMoodEntries: MoodEntry[] = Array.from({ length: 5 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      return {
        timestamp: date.toISOString(),
        value: Math.floor(Math.random() * 5) + 3, // Values between 3-7
        note: [
          "Feeling pretty good today!",
          "Bit stressed but managing",
          "Great day, accomplished a lot",
          "Feeling tired but optimistic",
          "Mixed feelings today"
        ][Math.floor(Math.random() * 5)]
      };
    });
    
    // Generate weekly mood trend (values between 3-8)
    const weeklyMoodTrend = Array.from({ length: 7 }, () => Math.floor(Math.random() * 5) + 3);
    
    // Generate browsing patterns
    const browsingPatterns: BrowsingPattern[] = [
      {
        category: "Educational",
        percentage: Math.floor(Math.random() * 30) + 20,
        impact: "positive"
      },
      {
        category: "Social Media",
        percentage: Math.floor(Math.random() * 20) + 15,
        impact: "neutral"
      },
      {
        category: "News",
        percentage: Math.floor(Math.random() * 15) + 5,
        impact: "negative"
      },
      {
        category: "Entertainment",
        percentage: Math.floor(Math.random() * 20) + 10,
        impact: "positive"
      },
      {
        category: "Work",
        percentage: Math.floor(Math.random() * 25) + 15,
        impact: "neutral"
      }
    ];
    
    // Generate recommended resources
    const recommendedResources: ResourceItem[] = [
      {
        id: "1",
        title: "Understanding Burnout",
        description: "Learn about the signs of burnout and how to prevent it",
        type: "article",
        url: "#",
        tags: ["burnout", "stress", "work-life-balance"]
      },
      {
        id: "2",
        title: "5-Minute Breathing Meditation",
        description: "Quick meditation exercise for stress relief",
        type: "meditation",
        url: "#",
        tags: ["meditation", "breathing", "quick"]
      },
      {
        id: "3",
        title: "Digital Wellbeing Practices",
        description: "Tips for maintaining a healthy relationship with technology",
        type: "article",
        url: "#",
        tags: ["digital", "wellbeing", "screen-time"]
      },
      {
        id: "4",
        title: "Mental Health Myths Debunked",
        description: "Common misconceptions about mental health explained",
        type: "video",
        url: "#",
        tags: ["myths", "education", "stigma"]
      },
      {
        id: "5",
        title: "Progressive Muscle Relaxation",
        description: "Guided exercise to release physical tension",
        type: "exercise",
        url: "#",
        tags: ["relaxation", "physical", "tension"]
      }
    ];
    
    // Generate mindfulness minutes and streak
    const mindfulnessMinutes = Math.floor(Math.random() * 45) + 15;
    const streakDays = Math.floor(Math.random() * 12) + 3;
    
    setData({
      wellbeingScore,
      dailyMoodEntries,
      weeklyMoodTrend,
      browsingPatterns,
      recommendedResources,
      mindfulnessMinutes,
      streakDays
    });
  }, []);
  
  return data;
};
