import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';
import MoodOrb from '../components/MoodOrb';
import { usePythonData } from '../hooks/usePythonData';
import { useToast } from '../components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { MessageSquare, Sparkles, BookOpen, Calendar as CalendarIcon } from 'lucide-react';

const Index = () => {
  const { moodData, loading: pythonDataLoading } = usePythonData();
  const [showDashboard, setShowDashboard] = useState(true);
  const [mood, setMood] = useState(0.5);
  const { toast } = useToast();

  useEffect(() => {
    if (moodData?.currentMood != null) {
      setMood(moodData.currentMood);
    }
  }, [moodData]);

  useEffect(() => {
    const checkPythonIntegration = async () => {
      try {
        const response = await fetch('/src/data/mood_data.json');
        if (!response.ok) {
          toast({
            title: "Python Data Not Found",
            description: "The Python backend data file wasn't detected. Some features may be limited.",
            variant: "destructive"
          });
        } else {
          toast({
            title: "Python Integration Active",
            description: "MindSphere is running with integrated Python backend services.",
          });
        }
      } catch (error) {
        console.error("Error checking Python integration:", error);
      }
    };
    checkPythonIntegration();
  }, [toast]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* CTA to Mood Chat page */}
        <div className=" flex flex-row mx-auto p-4 w-[90%] gap-[3rem] items-center mt-8">
          <Link to="/mood-chat">
            <div className="rounded-xl border border-border bg-card/50 p-6 flex items-center gap-4 hover:bg-card/80 transition-all duration-200 hover:shadow-md group">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  How are you feeling?
                  <Sparkles className="h-4 w-4 text-primary opacity-80" />
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Share what's on your mind and explore your emotions — with chat history.
                </p>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                Open Mood Chat →
              </Button>
            </div>
          </Link>
          <Link to="/journal" className="block ">
            <div className="rounded-xl border border-border bg-card/50 p-6 flex items-center gap-4 hover:bg-card/80 transition-all duration-200 hover:shadow-md group">
              <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors">
                <BookOpen className="h-6 w-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  Daily Journal
                  <CalendarIcon className="h-4 w-4 text-secondary opacity-80" />
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  One entry per day, analyze your mood, and see your mood trend over time.
                </p>
              </div>
              <Button variant="ghost" size="sm" className="text-secondary">
                Open Journal →
              </Button>
            </div>
          </Link>
        </div>

        {!pythonDataLoading && (
          <>
            <MoodOrb mood={mood} onClick={() => setShowDashboard(true)} />
            {showDashboard && <Dashboard />}
          </>
        )}

        {pythonDataLoading && (
          <div className="flex justify-center items-center h-[20vh]">
            <div className="animate-pulse text-primary">Loading dashboard data...</div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;

