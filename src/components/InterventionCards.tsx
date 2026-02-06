
import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Wind, Heart, Check, X } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';

const BreathingExercise = () => {
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [totalProgress, setTotalProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const { toast } = useToast();

  React.useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          // Move to next phase
          switch (breathingPhase) {
            case 'inhale':
              setBreathingPhase('hold');
              return 7; // Hold for 7 seconds
            case 'hold':
              setBreathingPhase('exhale');
              return 8; // Exhale for 8 seconds
            case 'exhale':
              setBreathingPhase('rest');
              return 4; // Rest for 4 seconds
            case 'rest':
              setBreathingPhase('inhale');
              return 4; // Inhale for 4 seconds
          }
        }
        return prev - 1;
      });

      setTotalProgress(prev => {
        const newProgress = prev + 1;
        // Exercise complete at 92 seconds (4+7+8+4) * 4 cycles
        if (newProgress >= 92) {
          clearInterval(interval);
          setIsActive(false);
          
          // Call the Python script to trigger confetti (simulated here)
          triggerConfetti();
          
          toast({
            title: "Exercise Complete!",
            description: "Great job completing your breathing exercise. Take a moment to notice how you feel.",
          });
          return 0;
        }
        return newProgress;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, breathingPhase, secondsLeft]);

  const startExercise = () => {
    setBreathingPhase('inhale');
    setSecondsLeft(4);
    setTotalProgress(0);
    setIsActive(true);
  };

  const stopExercise = () => {
    setIsActive(false);
    setTotalProgress(0);
  };

  const triggerConfetti = async () => {
    try {
      // In a real application, this would be an API call to trigger the Python script
      console.log("Triggering confetti via Python script");
      // For demo purposes, we'll directly modify the confetti trigger file
      const trigger = {
        timestamp: new Date().toISOString(),
        reason: "breathing_completed",
        triggered: true
      };
      
      // Log the trigger data (in a real app, this would be sent to the server)
      console.log("Confetti trigger:", trigger);
    } catch (error) {
      console.error("Error triggering confetti:", error);
    }
  };

  const getPhaseMessage = () => {
    switch (breathingPhase) {
      case 'inhale': return 'Breathe in slowly...';
      case 'hold': return 'Hold your breath...';
      case 'exhale': return 'Breathe out slowly...';
      case 'rest': return 'Rest...';
    }
  };

  const totalSeconds = 92; // Total seconds in the exercise
  const progressPercentage = (totalProgress / totalSeconds) * 100;

  return (
    <div className="flex flex-col items-center text-center">
      <div 
        className={`w-48 h-48 rounded-full mb-6 flex items-center justify-center border-4 transition-all duration-1000 ${
          isActive 
            ? breathingPhase === 'inhale' 
              ? 'border-blue-400 scale-100 animate-pulse' 
              : breathingPhase === 'hold'
                ? 'border-teal-400 scale-110'
                : breathingPhase === 'exhale'
                  ? 'border-purple-400 scale-90'
                  : 'border-gray-400 scale-100'
            : 'border-gray-300'
        }`}
      >
        <div 
          className={`text-2xl font-bold transition-all duration-700 ${
            isActive ? 'opacity-100' : 'opacity-40'
          }`}
        >
          {isActive ? secondsLeft : 'Ready?'}
        </div>
      </div>
      
      {isActive && (
        <>
          <h3 className="text-xl font-medium mb-2">{getPhaseMessage()}</h3>
          <Progress value={progressPercentage} className="w-full h-2 mb-6" />
        </>
      )}
      
      <div className="flex gap-4">
        {!isActive ? (
          <Button onClick={startExercise} className="gap-2">
            <Wind className="h-4 w-4" />
            Start Breathing
          </Button>
        ) : (
          <Button onClick={stopExercise} variant="destructive" className="gap-2">
            <X className="h-4 w-4" />
            Stop Exercise
          </Button>
        )}
      </div>
    </div>
  );
};

const GratitudePractice = () => {
  const [gratitudeItems, setGratitudeItems] = useState<string[]>([]);
  const [newItem, setNewItem] = useState('');
  const { toast } = useToast();

  const addGratitudeItem = () => {
    if (!newItem.trim()) return;
    
    setGratitudeItems(prev => [...prev, newItem]);
    setNewItem('');
    
    if (gratitudeItems.length === 2) { // This will be the third item
      setTimeout(() => {
        toast({
          title: "Gratitude Practice Complete!",
          description: "Excellent job noting three things you're grateful for today.",
        });
        
        // Trigger confetti via Python (simulated)
        triggerConfetti();
      }, 500);
    }
  };

  const triggerConfetti = async () => {
    try {
      // In a real application, this would be an API call to trigger the Python script
      console.log("Triggering confetti via Python script");
      // For demo purposes, we'll directly modify the confetti trigger file
      const trigger = {
        timestamp: new Date().toISOString(),
        reason: "gratitude_completed",
        triggered: true
      };
      
      // Log the trigger data (in a real app, this would be sent to the server)
      console.log("Confetti trigger:", trigger);
    } catch (error) {
      console.error("Error triggering confetti:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">What are you grateful for today?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Taking time to appreciate the positive aspects of your life can shift your focus and improve your mood.
        </p>
      </div>
      
      <div className="space-y-3">
        {gratitudeItems.map((item, index) => (
          <div 
            key={index} 
            className="p-3 bg-primary/10 rounded-md border border-primary/20 flex items-center"
          >
            <Check className="h-4 w-4 text-primary mr-2" />
            <p className="text-sm">{item}</p>
          </div>
        ))}
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="I'm grateful for..."
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          onKeyDown={(e) => e.key === 'Enter' && addGratitudeItem()}
        />
        <Button onClick={addGratitudeItem}>Add</Button>
      </div>
      
      <div className="text-xs text-muted-foreground text-center pt-4">
        Aim to list at least three items for a complete practice
      </div>
    </div>
  );
};

const ContentDetox = () => {
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const { toast } = useToast();

  const timeOptions = [
    { minutes: 15, label: '15 minutes' },
    { minutes: 30, label: '30 minutes' },
    { minutes: 60, label: '1 hour' },
    { minutes: 120, label: '2 hours' }
  ];

  const startDetox = () => {
    if (!selectedTime) return;
    
    toast({
      title: "Content Detox Started",
      description: `You've committed to ${timeOptions.find(o => o.minutes === selectedTime)?.label} away from negative content. We'll check in later!`,
    });
    
    // In a real application, this would set a timer or reminder
    console.log(`Starting content detox for ${selectedTime} minutes`);
    
    // Trigger confetti via Python (simulated)
    triggerConfetti();
  };

  const triggerConfetti = async () => {
    try {
      // In a real application, this would be an API call to trigger the Python script
      console.log("Triggering confetti via Python script");
      // For demo purposes, we'll directly modify the confetti trigger file
      const trigger = {
        timestamp: new Date().toISOString(),
        reason: "detox_started",
        triggered: true
      };
      
      // Log the trigger data (in a real app, this would be sent to the server)
      console.log("Confetti trigger:", trigger);
    } catch (error) {
      console.error("Error triggering confetti:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium mb-2">Take a Break from Digital Noise</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Consuming negative content can impact your mental state. Schedule a detox period to reset.
        </p>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {timeOptions.map(option => (
          <button
            key={option.minutes}
            className={`p-3 rounded-md border text-center transition-colors ${
              selectedTime === option.minutes 
                ? 'bg-primary text-primary-foreground border-primary' 
                : 'bg-background border-border hover:bg-muted'
            }`}
            onClick={() => setSelectedTime(option.minutes)}
          >
            {option.label}
          </button>
        ))}
      </div>
      
      <div className="pt-4">
        <Button 
          onClick={startDetox} 
          disabled={!selectedTime}
          className="w-full"
        >
          Start Detox
        </Button>
      </div>
      
      <div className="text-xs text-muted-foreground text-center">
        During your detox, we recommend engaging in offline activities like reading, walking, or meditation.
      </div>
    </div>
  );
};

const InterventionCards = () => {
  const [activeIntervention, setActiveIntervention] = useState<string | null>(null);

  const interventions = [
    {
      id: 'breathing',
      title: 'Breathing Exercise',
      description: 'A guided breathing exercise to reduce stress and anxiety.',
      icon: Wind,
      color: 'from-blue-500 to-cyan-500',
      component: <BreathingExercise />
    },
    {
      id: 'gratitude',
      title: 'Gratitude Practice',
      description: 'Focus on positive aspects of your life to improve mood.',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      component: <GratitudePractice />
    },
    {
      id: 'detox',
      title: 'Content Detox',
      description: 'Take a break from negative content for mental clarity.',
      icon: Sparkles,
      color: 'from-amber-500 to-yellow-500',
      component: <ContentDetox />
    }
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {interventions.map(intervention => (
          <Card key={intervention.id} className="shadow-md hover:shadow-lg transition-all">
            <CardHeader className={`bg-gradient-to-r ${intervention.color} text-white rounded-t-lg`}>
              <CardTitle className="flex items-center gap-2 text-base">
                <intervention.icon className="h-5 w-5" />
                {intervention.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">{intervention.description}</p>
            </CardContent>
            <CardFooter>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setActiveIntervention(intervention.id)}
              >
                Start
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Sheet open={!!activeIntervention} onOpenChange={() => setActiveIntervention(null)}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>
              {interventions.find(i => i.id === activeIntervention)?.title}
            </SheetTitle>
          </SheetHeader>
          <div className="py-6">
            {interventions.find(i => i.id === activeIntervention)?.component}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default InterventionCards;
