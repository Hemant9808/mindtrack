
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

interface MoodEntry {
  date: string;
  score: number;
}

interface MoodChartProps {
  moodHistory: MoodEntry[];
}

const MoodChart = ({ moodHistory }: MoodChartProps) => {
  // Only show data for the current year, up to and including today (no future dates)
  const today = new Date();
  const currentYear = today.getFullYear();
  today.setHours(23, 59, 59, 999);

  const filtered = (moodHistory || []).filter(entry => {
    const d = new Date(entry.date);
    return d.getFullYear() === currentYear && d <= today;
  });

  // Format data for the chart, sorted by date
  const chartData = [...filtered]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
      date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: entry.score
    }));

  // Calculate average mood (guard against empty array)
  const averageMood = chartData.length > 0
    ? chartData.reduce((sum, entry) => sum + entry.score, 0) / chartData.length
    : 0.5;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const moodValue = payload[0].value;
      let moodText = "Neutral";
      
      if (moodValue < 0.3) moodText = "Low";
      else if (moodValue < 0.5) moodText = "Somewhat Low";
      else if (moodValue < 0.7) moodText = "Somewhat Good";
      else if (moodValue >= 0.7) moodText = "Good";
      
      return (
        <div className="custom-tooltip bg-background border border-border p-2 rounded-md shadow-md">
          <p className="text-xs font-medium">{label}</p>
          <p className="text-xs text-primary">{`Mood: ${moodText} (${(moodValue * 100).toFixed(0)}%)`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="w-full shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Mood History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                stroke="hsl(var(--muted-foreground))"
              />
              <YAxis 
                domain={[0, 1]} 
                ticks={[0, 0.25, 0.5, 0.75, 1]} 
                tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={averageMood} stroke="hsl(var(--primary))" strokeDasharray="3 3" />
              <Line
                type="monotone"
                dataKey="score"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ r: 3, fill: "hsl(var(--primary))" }}
                activeDot={{ r: 5, stroke: "hsl(var(--primary))", strokeWidth: 1 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-xs text-muted-foreground text-center">
          <p>Dashed line indicates your average mood level</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MoodChart;
