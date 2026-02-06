import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  MessageSquarePlus,
  Trash2,
  ChevronLeft,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { useMoodAnalysis } from "@/hooks/useMoodAnalysis";
import { useMoodChatHistory } from "@/hooks/useMoodChatHistory";
import { getEmotionPolarity } from "@/lib/utils";
import type { EmotionResult } from "@/types/moodChat";
import { cn } from "@/lib/utils";

// ----- AI Feedback card -----
const AIFeedback = ({ topEmotion }: { topEmotion: EmotionResult | null }) => {
  if (!topEmotion) return null;

  const getFeedback = (label: string) => {
    switch (label) {
      case "sadness":
      case "grief":
        return {
          title: "It's okay to feel down.",
          message:
            "Acknowledging your sadness is a brave first step. Try connecting with a friend or doing a small, gentle activity you enjoy.",
        };
      case "anger":
      case "annoyance":
        return {
          title: "Your feelings are valid.",
          message:
            "Anger is a powerful signal. Try to identify the source. A short walk or a few deep, slow breaths can help you process it clearly.",
        };
      case "fear":
      case "nervousness":
        return {
          title: "This feeling is temporary.",
          message:
            "Anxiety is tough. Try to ground yourself. Notice 5 things you can see, 4 things you can touch, and 3 things you can hear, right now.",
        };
      case "joy":
      case "excitement":
      case "optimism":
        return {
          title: "Savor this moment!",
          message:
            "Positive feelings are wonderful. Take a moment to appreciate what's causing this joy.",
        };
      case "neutral":
        return {
          title: "A moment of calm.",
          message:
            "Feeling neutral or calm is a great time for reflection. What's one small thing you could do right now to make your day 1% better?",
        };
      default:
        return {
          title: "Stay self-aware.",
          message:
            "Keep checking in with your feelings. Noticing your emotions is the first step to managing your mental wellbeing.",
        };
    }
  };

  const { title, message } = getFeedback(topEmotion.label);

  return (
    <div className="animate-scale-in border rounded-xl shadow-sm glassmorphism p-4 flex gap-4 bg-card/50">
      <Lightbulb className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
      <div>
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
};

// ----- Top Emotions list -----
const TopEmotionsList = ({
  data,
  loading,
}: {
  data: EmotionResult[] | null;
  loading: boolean;
}) => {
  if (loading || !data || data.length === 0) return null;

  const top5 = [...data].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <div className="animate-scale-in space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        Top Emotions
      </h3>
      <ul className="space-y-3">
        {top5.map((emotion, i) => (
          <li
            key={emotion.label}
            className="animate-fade-in"
            style={{ animationDelay: `${i * 60}ms`, opacity: 0 }}
          >
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-sm font-medium capitalize">
                {emotion.label}
              </span>
              <span className="text-sm font-semibold tabular-nums">
                {Math.floor(emotion.score * 100)}%
              </span>
            </div>
            <Progress
              value={emotion.score * 100}
              className="h-2.5 rounded-full overflow-hidden bg-muted transition-all duration-500"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

// ----- Main page -----
const MoodChat = () => {
  const [inputText, setInputText] = useState("");
  const [textToAnalyze, setTextToAnalyze] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [viewingResult, setViewingResult] = useState<EmotionResult[] | null>(
    null
  );
  const [viewingText, setViewingText] = useState("");

  const { data: moodAnalysisData, loading: moodAnalysisLoading } =
    useMoodAnalysis(textToAnalyze);
  const { entries, addChat, deleteChat } = useMoodChatHistory();

  const [topEmotion, setTopEmotion] = useState<EmotionResult | null>(null);

  useEffect(() => {
    if (!moodAnalysisData?.length) {
      setTopEmotion(null);
      return;
    }
    const top = [...moodAnalysisData].sort(
      (a, b) => b.score - a.score
    )[0] as EmotionResult;
    setTopEmotion(top);
  }, [moodAnalysisData]);

  // When analysis completes, save to history and show result
  useEffect(() => {
    if (moodAnalysisData && moodAnalysisData.length > 0 && textToAnalyze) {
      addChat(textToAnalyze, moodAnalysisData);
      setViewingResult(moodAnalysisData);
      setViewingText(textToAnalyze);
      setTextToAnalyze("");
      setInputText("");
    }
  }, [moodAnalysisData, textToAnalyze, addChat]);

  const handleAnalyze = () => {
    const trimmed = inputText.trim();
    if (!trimmed || moodAnalysisLoading) return;
    setSelectedId(null);
    setViewingResult(null);
    setViewingText("");
    setTextToAnalyze(trimmed);
  };

  const handleNewChat = () => {
    setSelectedId(null);
    setInputText("");
    setTextToAnalyze("");
    setViewingResult(null);
    setViewingText("");
  };

  const handleSelectChat = (id: string) => {
    const entry = entries.find((e) => e.id === id);
    if (!entry) return;
    setSelectedId(id);
    setInputText(entry.text);
    setViewingText(entry.text);
    setViewingResult(entry.result);
    setTextToAnalyze("");
  };

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      deleteChat(deleteTargetId);
      if (selectedId === deleteTargetId) {
        setSelectedId(null);
        setViewingResult(null);
        setViewingText("");
        setInputText("");
      }
      setDeleteTargetId(null);
    }
  };

  const displayResults = viewingResult ?? moodAnalysisData ?? null;
  const displayText = viewingText || textToAnalyze;
  const isViewingHistory = selectedId != null && viewingResult != null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        {/* ----- Sidebar ----- */}
        <aside
          className={cn(
            "w-64 sm:w-72 border-r border-border bg-card/30 flex flex-col shrink-0",
            "animate-slide-in-left"
          )}
        >
          <div className="p-3 border-b border-border flex items-center gap-2">
            <Link
              to="/"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              title="Back to home"
            >
              <ChevronLeft className="h-5 w-5 text-muted-foreground" />
            </Link>
            <Button
              onClick={handleNewChat}
              className="flex-1 gap-2 bg-primary hover:bg-primary/90"
            >
              <MessageSquarePlus className="h-4 w-4" />
              New chat
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {entries.length === 0 && (
                <p className="text-sm text-muted-foreground px-3 py-6 text-center animate-fade-in">
                  No mood chats yet. Start by typing how you feel and analyzing.
                </p>
              )}
              {entries.map((entry, index) => (
                <div
                  key={entry.id}
                  className={cn(
                    "group flex items-center gap-2 rounded-lg px-3 py-2.5 cursor-pointer transition-all duration-200",
                    "hover:bg-muted/80",
                    "animate-slide-in-left",
                    selectedId === entry.id &&
                      "bg-primary/15 ring-1 ring-primary/30"
                  )}
                  style={{
                    animationDelay: `${index * 40}ms`,
                    opacity: 0,
                  }}
                  onClick={() => handleSelectChat(entry.id)}
                >
                  <span className="flex-1 truncate text-sm font-medium">
                    {entry.title}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTargetId(entry.id);
                    }}
                    title="Delete chat"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </aside>

        {/* ----- Main content ----- */}
        <main className="flex-1 overflow-auto">
          <div className="container max-w-2xl py-8 px-4">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                How are you feeling?
              </h1>
              <p className="text-muted-foreground">
                Share what's on your mind. We'll help you understand your
                emotions.
              </p>

              <div className="space-y-4">
                <textarea
                  className={cn(
                    "w-full min-h-[140px] p-4 rounded-xl border border-border bg-background/80",
                    "placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
                    "transition-all duration-200 resize-none"
                  )}
                  rows={4}
                  placeholder="Tell me what's on your mind..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={moodAnalysisLoading}
                />
                <Button
                  size="lg"
                  onClick={handleAnalyze}
                  disabled={moodAnalysisLoading || !inputText.trim()}
                  className="w-full sm:w-auto gap-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                >
                  {moodAnalysisLoading ? (
                    <>
                      <span className="inline-block h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Analyze Mood
                    </>
                  )}
                </Button>
              </div>

              {displayResults && (
                <div className="space-y-6 pt-4">
                  {displayText && isViewingHistory && (
                    <div className="rounded-xl border border-border bg-muted/30 p-4 animate-fade-in">
                      <p className="text-sm text-muted-foreground mb-1">
                        You wrote
                      </p>
                      <p className="text-sm">{displayText}</p>
                    </div>
                  )}
                  <TopEmotionsList
                    data={displayResults}
                    loading={moodAnalysisLoading}
                  />
                  <AIFeedback
                    topEmotion={
                      displayResults.length
                        ? ([...displayResults].sort(
                            (a, b) => b.score - a.score
                          )[0] as EmotionResult)
                        : null
                    }
                  />
                </div>
              )}

              <p className="text-sm text-muted-foreground pt-4 animate-fade-in">
                Your feelings are valid.
              </p>
            </div>
          </div>
        </main>
      </div>

      <AlertDialog
        open={deleteTargetId != null}
        onOpenChange={(open) => !open && setDeleteTargetId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this chat?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove the mood chat from your history. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default MoodChat;
