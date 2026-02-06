import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";
import {
  ChevronLeft,
  Calendar as CalendarIcon,
  BarChart3,
  Sparkles,
  Lightbulb,
  BookOpen,
} from "lucide-react";
import { useMoodAnalysis } from "@/hooks/useMoodAnalysis";
import { useDailyJournal } from "@/hooks/useDailyJournal";
import { getEmotionPolarity } from "@/lib/utils";
import type { EmotionResult } from "@/types/dailyJournal";
import { cn } from "@/lib/utils";

function formatDateLabel(dateStr: string) {
  const d = new Date(dateStr + "T12:00:00");
  const today = new Date();
  if (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  ) {
    return "Today";
  }
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function getTodayDateString(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

// Last 7 days (including today), ascending
function getLast7Days(): string[] {
  const out: string[] = [];
  const d = new Date();
  for (let i = 6; i >= 0; i--) {
    const day = new Date(d);
    day.setDate(d.getDate() - i);
    out.push(day.toISOString().slice(0, 10));
  }
  return out;
}

// Deterministic dummy mood score from date string (0.35–0.85) so graph always has 7 points
function getDummyMoodForDate(dateStr: string): number {
  let n = 0;
  for (let i = 0; i < dateStr.length; i++) n += dateStr.charCodeAt(i);
  return 0.35 + (n % 51) / 100;
}

// ----- Mood graph modal content -----
function MoodGraphModal({
  open,
  onOpenChange,
  entries,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: { date: string; text: string; result: EmotionResult[]; createdAt: number }[];
}) {
  const last7Days = getLast7Days();
  const realScoresByDate: Record<string, { score: number }> = {};
  entries
    .filter((e) => e.result?.length > 0)
    .forEach((e) => {
      const top = [...e.result].sort((a, b) => b.score - a.score)[0];
      if (top) realScoresByDate[e.date] = { score: getEmotionPolarity(top.label) };
    });

  const chartData = last7Days.map((fullDate) => {
    const real = realScoresByDate[fullDate];
    const score = real ? real.score : getDummyMoodForDate(fullDate);
    return {
      date: new Date(fullDate + "T12:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      fullDate,
      score,
      fromJournal: !!real,
    };
  });

  const average =
    chartData.length > 0
      ? chartData.reduce((s, d) => s + d.score, 0) / chartData.length
      : 0.5;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload?.length) {
      const { score, fromJournal } = payload[0].payload;
      let text = "Neutral";
      if (score < 0.3) text = "Low";
      else if (score < 0.5) text = "Somewhat Low";
      else if (score < 0.7) text = "Somewhat Good";
      else text = "Good";
      return (
        <div className="bg-background border border-border px-3 py-2 rounded-lg shadow-lg text-sm">
          <p className="font-medium">{payload[0].payload.date}</p>
          <p className="text-primary">{text} ({(score * 100).toFixed(0)}%)</p>
          <p className="text-xs text-muted-foreground mt-1">
            {fromJournal ? "From your journal" : "Estimated (no journal)"}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-scale-in">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Mood over time
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 min-h-[280px] pr-2">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="moodGradientJournal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                stroke="hsl(var(--muted-foreground))"
              />
              <YAxis
                domain={[0, 1]}
                ticks={[0, 0.25, 0.5, 0.75, 1]}
                tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine
                y={average}
                stroke="hsl(var(--primary))"
                strokeDasharray="4 4"
                strokeOpacity={0.8}
              />
              <Area
                type="monotone"
                dataKey="score"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#moodGradientJournal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-muted-foreground text-center pt-2">
          Dashed line = average mood. Days with a journal use your analysis; others show estimated trend.
        </p>
      </DialogContent>
    </Dialog>
  );
}

// ----- AI Feedback -----
const AIFeedback = ({ topEmotion }: { topEmotion: EmotionResult | null }) => {
  if (!topEmotion) return null;
  const getFeedback = (label: string) => {
    switch (label) {
      case "sadness":
      case "grief":
        return { title: "It's okay to feel down.", message: "Acknowledging your sadness is a brave first step." };
      case "anger":
      case "annoyance":
        return { title: "Your feelings are valid.", message: "A short walk or deep breaths can help you process." };
      case "fear":
      case "nervousness":
        return { title: "This feeling is temporary.", message: "Ground yourself: notice 5 things you can see, 4 you can touch." };
      case "joy":
      case "excitement":
      case "optimism":
        return { title: "Savor this moment!", message: "Take a moment to appreciate what's causing this joy." };
      case "neutral":
        return { title: "A moment of calm.", message: "Great time for reflection. What could make your day 1% better?" };
      default:
        return { title: "Stay self-aware.", message: "Noticing your emotions is the first step to wellbeing." };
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

// ----- Top Emotions -----
const TopEmotionsList = ({
  data,
  loading,
}: {
  data: EmotionResult[] | null;
  loading: boolean;
}) => {
  if (loading || !data?.length) return null;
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
              <span className="text-sm font-medium capitalize">{emotion.label}</span>
              <span className="text-sm font-semibold tabular-nums">
                {Math.floor(emotion.score * 100)}%
              </span>
            </div>
            <Progress value={emotion.score * 100} className="h-2.5 rounded-full bg-muted transition-all duration-500" />
          </li>
        ))}
      </ul>
    </div>
  );
};

const DailyJournal = () => {
  const today = getTodayDateString();
  const [selectedDate, setSelectedDate] = useState(today);
  const [inputText, setInputText] = useState("");
  const [textToAnalyze, setTextToAnalyze] = useState("");
  const [graphModalOpen, setGraphModalOpen] = useState(false);

  const { entries, dates, getByDate, saveEntry } = useDailyJournal();
  const { data: moodAnalysisData, loading: analysisLoading } = useMoodAnalysis(textToAnalyze);

  const selectedEntry = getByDate(selectedDate);
  const isToday = selectedDate === today;

  // Load selected entry into local state when user switches date
  useEffect(() => {
    const entry = getByDate(selectedDate);
    setInputText(entry?.text ?? "");
    setTextToAnalyze("");
  }, [selectedDate, getByDate]);

  // When analysis completes, save for selected date
  useEffect(() => {
    if (moodAnalysisData?.length && textToAnalyze) {
      saveEntry(selectedDate, textToAnalyze, moodAnalysisData);
      setTextToAnalyze("");
    }
  }, [moodAnalysisData, textToAnalyze, selectedDate, saveEntry]);

  const handleAnalyze = () => {
    const trimmed = inputText.trim();
    if (!trimmed || analysisLoading) return;
    setTextToAnalyze(trimmed);
  };

  const displayResult = selectedEntry?.result ?? moodAnalysisData ?? null;
  const topEmotion =
    displayResult?.length
      ? ([...displayResult].sort((a, b) => b.score - a.score)[0] as EmotionResult)
      : null;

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
            <span className="text-sm font-semibold">Daily Journal</span>
          </div>

          <div className="p-3 space-y-3 border-b border-border">
            <label className="text-xs font-medium text-muted-foreground flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              Select date
            </label>
            <input
              type="date"
              value={selectedDate}
              max={today}
              onChange={(e) => setSelectedDate(e.target.value)}
              className={cn(
                "w-full px-3 py-2 rounded-lg border border-border bg-background text-sm",
                "focus:outline-none focus:ring-2 focus:ring-primary/50"
              )}
            />
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={() => setGraphModalOpen(true)}
            >
              <BarChart3 className="h-4 w-4" />
              View mood graph
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2">
              <p className="text-xs font-medium text-muted-foreground px-2 mb-2">Journal history</p>
              {dates.length === 0 ? (
                <p className="text-sm text-muted-foreground px-3 py-4 text-center animate-fade-in">
                  No entries yet. Write your first journal for today.
                </p>
              ) : (
                <div className="space-y-1">
                  {dates.map((dateStr, index) => (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => setSelectedDate(dateStr)}
                      className={cn(
                        "w-full text-left rounded-lg px-3 py-2.5 text-sm transition-all duration-200",
                        "hover:bg-muted/80 animate-slide-in-left",
                        selectedDate === dateStr && "bg-primary/15 ring-1 ring-primary/30 font-medium"
                      )}
                      style={{ animationDelay: `${index * 40}ms`, opacity: 0 }}
                    >
                      {formatDateLabel(dateStr)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        </aside>

        {/* ----- Main content ----- */}
        <main className="flex-1 overflow-auto">
          <div className="container max-w-2xl py-8 px-4 animate-slide-in-right">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {formatDateLabel(selectedDate)}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {isToday
                      ? "Write and analyze your day. One journal per day is saved."
                      : "Viewing past journal entry."}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <textarea
                  className={cn(
                    "w-full min-h-[180px] p-4 rounded-xl border border-border bg-background/80",
                    "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50",
                    "transition-all duration-200 resize-none",
                    !isToday && "bg-muted/30 cursor-not-allowed"
                  )}
                  rows={6}
                  placeholder="What happened today? How do you feel?"
                  value={inputText}
                  onChange={(e) => isToday && setInputText(e.target.value)}
                  readOnly={!isToday}
                  disabled={analysisLoading}
                />
                {isToday && (
                  <Button
                    size="lg"
                    onClick={handleAnalyze}
                    disabled={analysisLoading || !inputText.trim()}
                    className="w-full sm:w-auto gap-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
                  >
                    {analysisLoading ? (
                      <>
                        <span className="inline-block h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Analyze journal
                      </>
                    )}
                  </Button>
                )}
              </div>

              {displayResult && (
                <div className="space-y-6 pt-4">
                  <TopEmotionsList data={displayResult} loading={analysisLoading} />
                  <AIFeedback topEmotion={topEmotion} />
                </div>
              )}

              <p className="text-sm text-muted-foreground pt-4">
                Your reflections matter.
              </p>
            </div>
          </div>
        </main>
      </div>

      <MoodGraphModal
        open={graphModalOpen}
        onOpenChange={setGraphModalOpen}
        entries={entries}
      />
    </div>
  );
};

export default DailyJournal;
