
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smile, Frown, Meh, Plus, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface MoodTrackerProps {
  dailyMoodEntries: {
    timestamp: string;
    value: number;
    note: string;
  }[];
  weeklyMoodTrend: number[];
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ dailyMoodEntries, weeklyMoodTrend }) => {
  const moodScale = ['Very Low', 'Low', 'Neutral', 'Good', 'Very Good', 'Excellent'];
  
  const chartData = weeklyMoodTrend.map((value, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      value: value
    };
  });

  const getMoodIcon = (value: number) => {
    if (value <= 3) return <Frown className="h-5 w-5 text-destructive" />;
    if (value <= 6) return <Meh className="h-5 w-5 text-secondary" />;
    return <Smile className="h-5 w-5 text-accent" />;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <Card className="h-full shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-medium">Mood Tracker</CardTitle>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Calendar className="h-4 w-4" />
          </Button>
        </div>
        <CardDescription>Track your daily mood patterns</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-36 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
            >
              <defs>
                <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="day" 
                tick={{ fontSize: 12 }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  fontSize: '12px',
                  padding: '8px'
                }} 
                formatter={(value: number) => [moodScale[value - 1], 'Mood']}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(var(--primary))" 
                fillOpacity={1} 
                fill="url(#moodGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3 mt-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium">Recent Entries</h3>
            <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs">
              <Plus className="h-3 w-3" />
              Add Mood
            </Button>
          </div>
          
          <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
            {dailyMoodEntries.map((entry, index) => (
              <div 
                key={index} 
                className="p-3 rounded-lg border border-border bg-muted/30 flex items-start gap-3"
              >
                <div className="mt-0.5">{getMoodIcon(entry.value)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{formatDate(entry.timestamp)}</p>
                  <p className="text-sm font-medium truncate">{moodScale[entry.value - 1]}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{entry.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MoodTracker;
