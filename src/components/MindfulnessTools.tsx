
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Wind, Clock, Flame } from 'lucide-react';

interface MindfulnessToolsProps {
  mindfulnessMinutes: number;
  streakDays: number;
}

const MindfulnessTools: React.FC<MindfulnessToolsProps> = ({ mindfulnessMinutes, streakDays }) => {
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [progress, setProgress] = useState(0);

  const startBreathing = () => {
    setIsBreathing(true);
    setBreathPhase('inhale');
    setProgress(0);

    const breatheCycle = () => {
      // Inhale for 4 seconds
      setBreathPhase('inhale');
      const inhaleInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(inhaleInterval);
            holdBreath();
            return 100;
          }
          return prev + 25; // 4 steps to reach 100%
        });
      }, 1000);

      // Hold breath for 4 seconds
      const holdBreath = () => {
        setBreathPhase('hold');
        setTimeout(() => {
          exhaleBreath();
        }, 4000);
      };

      // Exhale for 6 seconds
      const exhaleBreath = () => {
        setBreathPhase('exhale');
        const exhaleInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev <= 0) {
              clearInterval(exhaleInterval);
              setBreathPhase('inhale');
              setProgress(0);
              return 0;
            }
            return prev - 16.7; // 6 steps to reach 0%
          });
        }, 1000);
      };
    };

    breatheCycle();
  };

  const stopBreathing = () => {
    setIsBreathing(false);
    setProgress(0);
  };

  return (
    <Card className="h-full shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">Mindfulness Tools</CardTitle>
        <CardDescription>Take a moment to breathe and reset</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Mindful Minutes</span>
            </div>
            <span className="text-sm font-semibold">{mindfulnessMinutes}</span>
          </div>
          <Progress value={mindfulnessMinutes > 60 ? 100 : (mindfulnessMinutes / 60) * 100} />
          <p className="text-xs text-muted-foreground mt-1.5">Daily goal: 60 minutes</p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-amber-500" />
              <span className="text-sm font-medium">Current Streak</span>
            </div>
            <span className="text-sm font-semibold">{streakDays} days</span>
          </div>
          <div className="flex gap-1 mt-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full flex-1 ${
                  i < streakDays % 7 ? 'bg-amber-500' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-muted/50 rounded-xl p-4 border border-border mt-4">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-medium">Breathing Exercise</h3>
          </div>
          
          {isBreathing ? (
            <>
              <div className="relative h-32 w-32 mx-auto mb-4">
                <div 
                  className={`absolute inset-0 rounded-full border-4 border-primary transition-all duration-1000 ease-in-out flex items-center justify-center
                    ${breathPhase === 'inhale' ? 'scale-100 opacity-100' : breathPhase === 'hold' ? 'scale-100 opacity-100' : 'scale-75 opacity-50'}`}
                >
                  <div 
                    className={`text-xs font-medium text-center transition-all duration-300
                      ${breathPhase === 'inhale' ? 'text-primary' : breathPhase === 'hold' ? 'text-secondary' : 'text-accent'}`}
                  >
                    {breathPhase === 'inhale' ? 'Inhale' : breathPhase === 'hold' ? 'Hold' : 'Exhale'}
                  </div>
                </div>
                <div 
                  className={`absolute inset-0 rounded-full border-4 border-primary/20 transition-all duration-1000 ease-in-out
                    ${breathPhase === 'inhale' ? 'scale-75 opacity-50' : breathPhase === 'hold' ? 'scale-100 opacity-100' : 'scale-100 opacity-100'}`}
                />
              </div>
              <Progress value={breathPhase === 'inhale' ? progress : breathPhase === 'hold' ? 100 : 100 - progress} className="mb-3" />
              <Button 
                variant="outline" 
                className="w-full border-muted-foreground/30 text-sm" 
                onClick={stopBreathing}
              >
                Stop Exercise
              </Button>
            </>
          ) : (
            <>
              <p className="text-xs text-muted-foreground mb-4">
                Take a moment to focus on your breathing with this guided exercise. Follow the 4-4-6 method: 
                inhale for 4 seconds, hold for 4 seconds, exhale for 6 seconds.
              </p>
              <Button 
                variant="default" 
                className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-sm"
                onClick={startBreathing}
              >
                Start Breathing
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MindfulnessTools;
