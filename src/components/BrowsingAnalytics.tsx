
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface BrowsingAnalyticsProps {
  browsingPatterns: {
    category: string;
    percentage: number;
    impact: 'positive' | 'neutral' | 'negative';
  }[];
}

const BrowsingAnalytics: React.FC<BrowsingAnalyticsProps> = ({ browsingPatterns }) => {
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe'];
  
  const getImpactIcon = (impact: 'positive' | 'neutral' | 'negative') => {
    switch (impact) {
      case 'positive':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'neutral':
        return <AlertCircle className="h-4 w-4 text-amber-500" />;
      case 'negative':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <Card className="h-full shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">Browsing Patterns</CardTitle>
        <CardDescription>Analysis of your digital activity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[180px] mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={browsingPatterns}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                fill="#8884d8"
                paddingAngle={2}
                dataKey="percentage"
                nameKey="category"
              >
                {browsingPatterns.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number) => [`${value}%`, 'Usage']}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  fontSize: '12px',
                  padding: '8px'
                }} 
              />
              <Legend 
                layout="horizontal" 
                verticalAlign="bottom" 
                align="center"
                formatter={(value) => <span className="text-xs">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-3">
          <h3 className="text-sm font-medium">Impact Analysis</h3>
          <div className="space-y-2">
            {browsingPatterns.map((pattern, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-2 rounded-md border border-border bg-muted/30"
              >
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-xs font-medium">{pattern.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs">{pattern.percentage}%</span>
                  {getImpactIcon(pattern.impact)}
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-xs text-muted-foreground mt-3">
            Your browsing patterns may impact your mental wellbeing. MindSphere analyzes 
            these patterns to provide personalized insights.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default BrowsingAnalytics;
