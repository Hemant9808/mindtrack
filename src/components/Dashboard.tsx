
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BrainCircuit, Brain, Activity, AlertTriangle } from 'lucide-react';
import MoodTracker from './MoodTracker';
import BrowsingAnalytics from './BrowsingAnalytics';
import MindfulnessTools from './MindfulnessTools';
import ResourceHub from './ResourceHub';
import MoodChart from './MoodChart';
import GroupPulseMap from './GroupPulseMap';
import InterventionCards from './InterventionCards';
import { usePythonData } from '@/hooks/usePythonData';
import { useMockData } from '@/hooks/useMockData';

const Dashboard = () => {
  const mockData = useMockData();
  const { moodData: chartData, loading: chartLoading } = usePythonData();
  
  const getWellbeingColor = (score: number) => {
    if (score < 50) return 'from-red-500 to-orange-500';
    if (score < 70) return 'from-orange-500 to-yellow-500';
    if (score < 85) return 'from-green-400 to-emerald-500';
    return 'from-emerald-500 to-teal-500';
  };

  const getWellbeingText = (score: number) => {
    if (score < 50) return 'Attention Needed';
    if (score < 70) return 'Doing Okay';
    if (score < 85) return 'Doing Well';
    return 'Thriving';
  };

  const getInsights = (score: number) => {
    if (score < 50) {
      return [
        "Your digital habits may be impacting your wellbeing",
        "Consider adding more mindfulness breaks to your day",
        "Reaching out for support is a sign of strength"
      ];
    }
    if (score < 70) {
      return [
        "Your browsing balance is improving",
        "Regular breathing exercises can help maintain stability",
        "Small daily improvements lead to significant change"
      ];
    }
    if (score < 85) {
      return [
        "Great job maintaining a healthy digital balance",
        "Your consistent mindfulness practice is showing results",
        "Keep tracking your mood to maintain awareness"
      ];
    }
    return [
      "Your digital wellbeing practices are excellent",
      "You're making great use of mindfulness tools",
      "Your browsing patterns support positive mental health"
    ];
  };

  return (
    <div className="container py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="col-span-full md:col-span-2 shadow-md glassmorphism">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-semibold mb-2">Welcome to MindSphere</h2>
                <p className="text-muted-foreground mb-4">
                  Your personal mental health guardian, monitoring and supporting your digital wellbeing.
                </p>
                
                <div className="space-y-4 mt-4">
                  <div className="border-l-4 border-primary pl-4 py-1">
                    <h3 className="font-medium text-sm mb-1">Today's Insights</h3>
                    <ul className="space-y-2">
                      {getInsights(mockData.wellbeingScore).map((insight, index) => (
                        <li key={index} className="text-xs text-muted-foreground flex items-start gap-2">
                          <AlertTriangle className="h-3 w-3 mt-0.5 text-secondary" />
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-48 p-4 rounded-xl bg-gradient-to-br from-background to-muted border border-border">
                <div className="text-center mb-3">
                  <h3 className="text-sm font-medium mb-1">Wellbeing Score</h3>
                  <div className="relative w-28 h-28 mx-auto">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {mockData.wellbeingScore}
                      </div>
                    </div>
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="hsl(var(--muted))"
                        strokeWidth="10"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke={`url(#gradient-${mockData.wellbeingScore})`}
                        strokeWidth="10"
                        strokeDasharray={`${(mockData.wellbeingScore / 100) * 283} 283`}
                        strokeDashoffset="0"
                        transform="rotate(-90 50 50)"
                      />
                      <defs>
                        <linearGradient id={`gradient-${mockData.wellbeingScore}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" className={`stop-color-start ${getWellbeingColor(mockData.wellbeingScore)}`} />
                          <stop offset="100%" className={`stop-color-end ${getWellbeingColor(mockData.wellbeingScore)}`} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <p className="text-sm font-medium mt-1">{getWellbeingText(mockData.wellbeingScore)}</p>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-1.5">
                        <Brain className="h-3.5 w-3.5 text-primary" />
                        <span className="text-xs">Mental</span>
                      </div>
                      <span className="text-xs font-medium">{Math.floor(mockData.wellbeingScore * 0.9)}%</span>
                    </div>
                    <Progress value={mockData.wellbeingScore * 0.9} className="h-1.5" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-1.5">
                        <Activity className="h-3.5 w-3.5 text-secondary" />
                        <span className="text-xs">Digital</span>
                      </div>
                      <span className="text-xs font-medium">{Math.floor(mockData.wellbeingScore * 0.8)}%</span>
                    </div>
                    <Progress value={mockData.wellbeingScore * 0.8} className="h-1.5" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-1.5">
                        <BrainCircuit className="h-3.5 w-3.5 text-accent" />
                        <span className="text-xs">Focus</span>
                      </div>
                      <span className="text-xs font-medium">{Math.floor(mockData.wellbeingScore * 1.1 > 100 ? 100 : mockData.wellbeingScore * 1.1)}%</span>
                    </div>
                    <Progress value={mockData.wellbeingScore * 1.1 > 100 ? 100 : mockData.wellbeingScore * 1.1} className="h-1.5" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* New section for MoodChart and GroupPulseMap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          {chartLoading || !chartData ? (
            <Card className="w-full h-[300px] flex items-center justify-center">
              <div className="animate-pulse">Loading mood data...</div>
            </Card>
          ) : (
            <MoodChart moodHistory={chartData.moodHistory} />
          )}
        </div>
        <div>
          {chartLoading || !chartData ? (
            <Card className="w-full h-[300px] flex items-center justify-center">
              <div className="animate-pulse">Loading group data...</div>
            </Card>
          ) : (
            <GroupPulseMap groupData={chartData.groupMoodData} />
          )}
        </div>
      </div>

      {/* Interventions Section */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Mental Health Interventions</h2>
        <InterventionCards />
      </div>

      {/* Original Dashboard Components */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-2">
          <MoodTracker 
            dailyMoodEntries={mockData.dailyMoodEntries} 
            weeklyMoodTrend={mockData.weeklyMoodTrend} 
          />
        </div>
        <div>
          <BrowsingAnalytics browsingPatterns={mockData.browsingPatterns} />
        </div>
        <div>
          <MindfulnessTools 
            mindfulnessMinutes={mockData.mindfulnessMinutes} 
            streakDays={mockData.streakDays} 
          />
        </div>
        <div className="lg:col-span-2">
          <ResourceHub recommendedResources={mockData.recommendedResources} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
