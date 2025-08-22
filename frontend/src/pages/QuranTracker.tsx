import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Check, Calendar, Flame, Target, Trophy } from "lucide-react";

const QuranTracker = () => {
  const [readingProgress, setReadingProgress] = useState({
    currentSurah: 2,
    currentAyah: 45,
    pagesRead: 15,
    totalPages: 604,
    streak: 7
  });

  const [todayReading, setTodayReading] = useState({
    surah: "",
    ayahFrom: "",
    ayahTo: "",
    pages: ""
  });

  const surahs = [
    "Al-Fatihah", "Al-Baqarah", "Aal-E-Imran", "An-Nisa", "Al-Maidah",
    "Al-An'am", "Al-A'raf", "Al-Anfal", "At-Tawbah", "Yunus"
  ];

  const recentReadings = [
    { date: "Today", surah: "Al-Baqarah", ayahs: "40-50", pages: 2 },
    { date: "Yesterday", surah: "Al-Baqarah", ayahs: "30-39", pages: 2 },
    { date: "2 days ago", surah: "Al-Baqarah", ayahs: "20-29", pages: 1 },
  ];

  const handleLogReading = () => {
    if (todayReading.pages) {
      setReadingProgress(prev => ({
        ...prev,
        pagesRead: prev.pagesRead + parseInt(todayReading.pages),
        streak: prev.streak + 1
      }));
      setTodayReading({ surah: "", ayahFrom: "", ayahTo: "", pages: "" });
    }
  };

  const progressPercentage = (readingProgress.pagesRead / readingProgress.totalPages) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Quran Tracker</h1>
        <p className="text-muted-foreground">
          Track your daily Quran reading and build a consistent habit
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold text-foreground">{readingProgress.pagesRead}</div>
            <div className="text-sm text-muted-foreground">Pages Read</div>
          </CardContent>
        </Card>

        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <Flame className="h-8 w-8 mx-auto mb-2 text-destructive" />
            <div className="text-2xl font-bold text-foreground">{readingProgress.streak}</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </CardContent>
        </Card>

        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <Target className="h-8 w-8 mx-auto mb-2 text-gold" />
            <div className="text-2xl font-bold text-foreground">{progressPercentage.toFixed(1)}%</div>
            <div className="text-sm text-muted-foreground">Quran Complete</div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-gold" />
            Overall Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Quran Completion</span>
              <span>{readingProgress.pagesRead} / {readingProgress.totalPages} pages</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Current Surah:</span>
              <span className="ml-2 font-medium">{surahs[readingProgress.currentSurah - 1]}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Current Ayah:</span>
              <span className="ml-2 font-medium">{readingProgress.currentAyah}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Log Today's Reading */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>Log Today's Reading</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">Surah</label>
              <select 
                className="w-full mt-1 p-2 border border-border rounded-lg bg-background"
                value={todayReading.surah}
                onChange={(e) => setTodayReading(prev => ({ ...prev, surah: e.target.value }))}
              >
                <option value="">Select Surah</option>
                {surahs.map((surah, index) => (
                  <option key={index} value={surah}>{surah}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">Pages Read</label>
              <input
                type="number"
                min="1"
                max="10"
                placeholder="2"
                className="w-full mt-1 p-2 border border-border rounded-lg bg-background"
                value={todayReading.pages}
                onChange={(e) => setTodayReading(prev => ({ ...prev, pages: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">From Ayah</label>
              <input
                type="number"
                placeholder="1"
                className="w-full mt-1 p-2 border border-border rounded-lg bg-background"
                value={todayReading.ayahFrom}
                onChange={(e) => setTodayReading(prev => ({ ...prev, ayahFrom: e.target.value }))}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-foreground">To Ayah</label>
              <input
                type="number"
                placeholder="10"
                className="w-full mt-1 p-2 border border-border rounded-lg bg-background"
                value={todayReading.ayahTo}
                onChange={(e) => setTodayReading(prev => ({ ...prev, ayahTo: e.target.value }))}
              />
            </div>
          </div>

          <Button 
            onClick={handleLogReading}
            className="w-full btn-sacred"
            disabled={!todayReading.pages}
          >
            <Check className="h-4 w-4 mr-2" />
            Log Reading
          </Button>
        </CardContent>
      </Card>

      {/* Recent Readings */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Recent Readings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReadings.map((reading, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-medium text-foreground">{reading.surah}</div>
                  <div className="text-sm text-muted-foreground">
                    Ayahs {reading.ayahs} • {reading.pages} pages
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {reading.date}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Motivational Quote */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <BookOpen className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "And We have certainly made the Quran easy for remembrance, 
            so is there any who will remember?"
          </p>
          <p className="text-sm text-muted-foreground italic">
            - Quran 54:17
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuranTracker;