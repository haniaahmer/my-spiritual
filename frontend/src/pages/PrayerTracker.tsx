import React from "react";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Check, X, Flame, RotateCcw, Loader2 } from "lucide-react";
import { usePrayer } from "@/hooks/usePrayer";
import { useToast } from "@/hooks/use-toast";
import MonthlyPrayerTracker from '@/components/MonthlyPrayerTracker';

const PrayerTracker = () => {
  const { toast } = useToast();
  const {
    todayLog,
    stats,
    qadhaLogs,
    loading,
    error,
    fetchToday,
    fetchStats,
    fetchQadha,
    logPrayer,
    markAsQadha,
  } = usePrayer();

  const [updatingPrayer, setUpdatingPrayer] = useState<string | null>(null);

  const prayerTimes = useMemo(() => [
    { name: "Fajr", time: "5:30 AM", key: "fajr" },
    { name: "Dhuhr", time: "12:45 PM", key: "dhuhr" },
    { name: "Asr", time: "3:45 PM", key: "asr" },
    { name: "Maghrib", time: "6:22 PM", key: "maghrib" },
    { name: "Isha", time: "7:45 PM", key: "isha" },
  ], []);

  const weeklyData = useMemo(() => {
    return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => ({
      day,
      completed: Math.floor(Math.random() * 6), // Replace with real data when ready
    }));
  }, []);

  useEffect(() => {
    const loadInitialData = () => {
      if (!todayLog) fetchToday();
      if (!stats) fetchStats();
      if (!qadhaLogs?.length) fetchQadha();
    };
    loadInitialData();
  }, [todayLog, stats, qadhaLogs?.length, fetchToday, fetchStats, fetchQadha]);

  useEffect(() => {
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      });
    }
  }, [error, toast]);

  const handleGenerateReport = async () => {
    try {
      const month = new Date().toISOString().slice(0, 7);
      const token = localStorage.getItem("token");

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/prayers/report?month=${month}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to generate report");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `PrayerReport-${month}.pdf`;
      link.click();
      link.remove();

      toast({ title: "Report Ready", description: "Your monthly report has been downloaded." });
    } catch (err) {
      console.error("Download error:", err);
      toast({
        title: "Error",
        description: "Failed to generate report.",
        variant: "destructive",
      });
    }
  };

  const handlePrayerToggle = async (prayerKey: string, type: 'completed' | 'qadha') => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const prayerNameFormatted = prayerKey.charAt(0).toUpperCase() + prayerKey.slice(1);
      setUpdatingPrayer(prayerKey);

      if (type === 'completed') {
        await logPrayer(today, prayerKey, new Date().toLocaleTimeString());
        toast({ title: "Success", description: `${prayerNameFormatted} prayer logged successfully` });
      } else {
        await markAsQadha(today, prayerKey, "Missed prayer");
        toast({ title: "Qadha Marked", description: `${prayerNameFormatted} marked as qadha` });
      }

      fetchToday();
      fetchStats();
      fetchQadha();
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to update prayer status",
        variant: "destructive",
      });
      console.error("Error toggling prayer:", err);
    } finally {
      setUpdatingPrayer(null);
    }
  };

  const getPrayerStatus = (prayerKey: string) => {
    if (!todayLog || !todayLog.prayers) return 'pending';
    const prayer = todayLog.prayers[prayerKey as keyof typeof todayLog.prayers];
    if (prayer?.completed) return 'completed';
    if (prayer?.qadha) return 'qadha';
    return 'pending';
  };

  const completedToday = todayLog?.completedToday || 0;
  const totalPrayers = prayerTimes.length;
  const completionPercentage = (completedToday / totalPrayers) * 100;

  if (loading && !todayLog) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Prayer Tracker</h1>
        <p className="text-muted-foreground">Track your daily prayers and maintain your spiritual discipline</p>
      </div>

      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Today's Prayers ({completedToday}/{totalPrayers})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className="bg-gradient-primary h-3 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>

          <div className="space-y-3">
            {prayerTimes.map((prayer) => {
              const status = getPrayerStatus(prayer.key);
              return (
                <div key={prayer.name} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="text-center min-w-[60px]">
                    <div className="font-semibold text-foreground">{prayer.name}</div>
                    <div className="text-sm text-muted-foreground">{prayer.time}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant={status === 'completed' ? "default" : "outline"}
                      size="sm"
                      onClick={() => handlePrayerToggle(prayer.key, 'completed')}
                      disabled={!!updatingPrayer}
                      className={status === 'completed' ? "bg-primary text-primary-foreground" : ""}
                    >
                      {updatingPrayer === prayer.key ? (
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                      ) : (
                        <Check className="h-4 w-4 mr-1" />
                      )}
                      Completed
                    </Button>

                    <Button
                      variant={status === 'qadha' ? "destructive" : "outline"}
                      size="sm"
                      onClick={() => handlePrayerToggle(prayer.key, 'qadha')}
                      disabled={!!updatingPrayer}
                    >
                      {updatingPrayer === prayer.key ? (
                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                      ) : (
                        <X className="h-4 w-4 mr-1" />
                      )}
                      Qadha
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard icon={<Flame className="h-8 w-8 mx-auto mb-2 text-destructive" />} value={stats?.currentStreak || 0} label="Day Streak" />
        <StatCard icon={<Check className="h-8 w-8 mx-auto mb-2 text-primary" />} value={stats?.totalCompleted || 0} label="Total Completed" />
        <StatCard icon={<Clock className="h-8 w-8 mx-auto mb-2 text-gold" />} value={stats?.weeklyAverage || 0} label="Weekly Average" />
        <StatCard icon={<RotateCcw className="h-8 w-8 mx-auto mb-2 text-teal" />} value={stats?.totalQadha || 0} label="Qadha to Make Up" />
      </div>

      <div className="text-right">
        <Button onClick={handleGenerateReport} className="btn-peaceful mt-2">
          <Flame className="h-4 w-4 mr-2" />
          Generate Monthly Report
        </Button>
      </div>

      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>This Week's Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {weeklyData.map(({ day, completed }) => (
              <div key={day} className="text-center">
                <div className="text-sm text-muted-foreground mb-2">{day}</div>
                <div className="h-20 bg-muted rounded-lg flex flex-col justify-end p-2">
                  <div className="bg-gradient-primary rounded" style={{ height: `${(completed / 5) * 100}%`, minHeight: '4px' }} />
                  <div className="text-xs text-foreground mt-1">{completed}/5</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <MonthlyPrayerTracker />

      {qadhaLogs?.length > 0 && (
        <Card className="card-spiritual">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RotateCcw className="h-5 w-5 text-teal" />
              Qadha to Make Up
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {qadhaLogs.slice(0, 5).map((log, index) => {
                const prayerList = Object.entries(log.prayers)
                  .filter(([_, prayer]) => prayer.qadha)
                  .map(([name]) => name.charAt(0).toUpperCase() + name.slice(1))
                  .join(', ');
                const dateStr = new Date(log.date).toLocaleDateString();

                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <div className="font-medium text-foreground">{dateStr}</div>
                      <div className="text-sm text-muted-foreground">{prayerList} Prayer(s)</div>
                    </div>
                    <div className="text-sm text-muted-foreground">{dateStr}</div>
                  </div>
                );
              })}
            </div>
            <Button className="w-full mt-4 btn-peaceful">
              <Check className="h-4 w-4 mr-2" />
              Mark Qadha as Completed
            </Button>
          </CardContent>
        </Card>
      )}

      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <Clock className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "And establish prayer at the two ends of the day and at the approach of the night.
            Indeed, good deeds do away with misdeeds."
          </p>
          <p className="text-sm text-muted-foreground italic">- Quran 11:114</p>
        </CardContent>
      </Card>
    </div>
  );
};

const StatCard = React.memo(({ icon, value, label }: { icon: React.ReactNode, value: number, label: string }) => (
  <Card className="card-spiritual text-center">
    <CardContent className="p-4">
      {icon}
      <div className="text-2xl font-bold text-foreground">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </CardContent>
  </Card>
));

export default PrayerTracker;
