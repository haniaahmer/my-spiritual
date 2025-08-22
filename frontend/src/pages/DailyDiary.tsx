import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { PenTool, Save, Calendar, Heart, BookOpen } from "lucide-react";

const DailyDiary = () => {
  const [currentEntry, setCurrentEntry] = useState("");
  const [entries] = useState([
    {
      date: "2024-01-15",
      content: "Today I felt particularly grateful during my morning prayers. The recitation of Surah Al-Fatiha brought me peace and clarity. I managed to complete all five prayers on time and read two pages of the Quran. Alhamdulillah for another blessed day.",
      mood: "Peaceful",
      wordsCount: 45
    },
    {
      date: "2024-01-14",
      content: "Had a challenging day at work, but found solace in my evening dhikr session. Repeated 'La hawla wa la quwwata illa billah' 100 times and felt my anxiety diminish. Sometimes Allah tests us to bring us closer to Him.",
      mood: "Reflective",
      wordsCount: 38
    },
    {
      date: "2024-01-13",
      content: "Attended Jummah prayers today. The imam's khutbah about patience really resonated with me. I'm trying to apply the lessons from Surah Ash-Sharh in my daily life - 'with every difficulty comes ease.'",
      mood: "Inspired",
      wordsCount: 32
    }
  ]);

  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD format
  const todayEntry = entries.find(entry => entry.date === today);
  const wordsCount = currentEntry.trim().split(/\s+/).filter(word => word.length > 0).length;

  const handleSave = () => {
    if (currentEntry.trim()) {
      // Save logic would go here
      setCurrentEntry("");
      alert("Entry saved successfully!");
    }
  };

  const prompts = [
    "What duas made you feel closest to Allah today?",
    "How did your prayers impact your mood and mindset?",
    "What Quranic verses spoke to your heart today?",
    "What are you most grateful for in your faith journey?",
    "How did you see Allah's blessings manifest in your day?",
    "What spiritual lesson did you learn today?",
    "How did you practice patience and gratitude today?",
    "What made you feel connected to your community of believers?"
  ];

  const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Daily Diary</h1>
        <p className="text-muted-foreground">
          Reflect on your spiritual journey and record your thoughts
        </p>
      </div>

      {/* Today's Entry */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PenTool className="h-5 w-5 text-primary" />
            Today's Entry
            <span className="text-sm text-muted-foreground ml-auto">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Writing Prompt */}
          <div className="bg-muted/50 border border-border rounded-lg p-4">
            <div className="text-sm font-medium text-foreground mb-2">💭 Reflection Prompt:</div>
            <p className="text-muted-foreground italic">{randomPrompt}</p>
          </div>

          <Textarea
            placeholder="Share your thoughts, reflections, and spiritual insights from today..."
            value={currentEntry}
            onChange={(e) => setCurrentEntry(e.target.value)}
            className="min-h-[200px] resize-none"
          />

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {wordsCount} words
            </div>
            
            <Button 
              onClick={handleSave}
              disabled={!currentEntry.trim()}
              className="btn-sacred"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Entry
            </Button>
          </div>

          {todayEntry && (
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="text-sm text-primary font-medium mb-2">
                ✓ You've already written an entry today
              </div>
              <p className="text-sm text-muted-foreground">
                Feel free to add more thoughts or start planning tomorrow's reflections.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Previous Entries */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Previous Entries
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {entries.map((entry, index) => (
            <div key={entry.date} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-foreground">
                  {new Date(entry.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {entry.mood}
                  </span>
                  <span>{entry.wordsCount} words</span>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                {entry.content}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Writing Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <PenTool className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold text-foreground">15</div>
            <div className="text-sm text-muted-foreground">Days Written</div>
          </CardContent>
        </Card>

        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-gold" />
            <div className="text-2xl font-bold text-foreground">1,247</div>
            <div className="text-sm text-muted-foreground">Total Words</div>
          </CardContent>
        </Card>

        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <Heart className="h-8 w-8 mx-auto mb-2 text-teal" />
            <div className="text-2xl font-bold text-foreground">7</div>
            <div className="text-sm text-muted-foreground">Writing Streak</div>
          </CardContent>
        </Card>
      </div>

      {/* Inspirational Quote */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <BookOpen className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "And it is He who sends down rain from heaven, and We produce thereby 
            the vegetation of every kind; We produce from it greenery from which We produce grains arranged in layers."
          </p>
          <p className="text-sm text-muted-foreground italic">
            - Quran 6:99
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Just as Allah brings life to the earth with rain, let your reflections bring life to your spiritual growth.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DailyDiary;