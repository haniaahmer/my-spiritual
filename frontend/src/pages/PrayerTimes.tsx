import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, MapPin, Sun, Moon, Sunrise, Sunset } from "lucide-react";

const PrayerTimes = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location] = useState("New York, USA"); // Mock location

  // Mock prayer times data
  const prayerTimes = [
    { name: "Fajr", time: "5:30 AM", icon: Sunrise, passed: true },
    { name: "Sunrise", time: "6:52 AM", icon: Sun, passed: true, isNext: false },
    { name: "Dhuhr", time: "12:45 PM", icon: Sun, passed: true },
    { name: "Asr", time: "3:45 PM", icon: Sun, passed: false, isNext: true },
    { name: "Maghrib", time: "6:22 PM", icon: Sunset, passed: false },
    { name: "Isha", time: "7:45 PM", icon: Moon, passed: false },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getNextPrayer = () => {
    return prayerTimes.find(prayer => prayer.isNext);
  };

  const nextPrayer = getNextPrayer();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Prayer Times</h1>
        <p className="text-muted-foreground">
          Accurate prayer times for your location
        </p>
      </div>

      {/* Current Time & Location */}
      <Card className="card-spiritual">
        <CardContent className="p-6 text-center">
          <div className="space-y-4">
            <div>
              <div className="text-4xl font-mono font-bold text-foreground">
                {formatTime(currentTime)}
              </div>
              <div className="text-muted-foreground mt-1">
                {formatDate(currentTime)}
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>

            {nextPrayer && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <div className="text-sm text-muted-foreground">Next Prayer</div>
                <div className="text-xl font-semibold text-primary">
                  {nextPrayer.name} at {nextPrayer.time}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Prayer Times Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {prayerTimes.map((prayer, index) => {
          const Icon = prayer.icon;
          return (
            <Card 
              key={prayer.name} 
              className={`card-spiritual ${
                prayer.isNext 
                  ? 'ring-2 ring-primary shadow-elevated' 
                  : prayer.passed 
                    ? 'opacity-60' 
                    : ''
              }`}
            >
              <CardContent className="p-6 text-center">
                <Icon className={`h-8 w-8 mx-auto mb-3 ${
                  prayer.isNext ? 'text-primary' : 'text-muted-foreground'
                }`} />
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {prayer.name}
                </h3>
                <div className="text-2xl font-mono font-bold text-foreground">
                  {prayer.time}
                </div>
                {prayer.passed && (
                  <div className="text-sm text-muted-foreground mt-2">
                    ✓ Completed
                  </div>
                )}
                {prayer.isNext && (
                  <div className="text-sm text-primary mt-2 font-medium">
                    Next Prayer
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Prayer Method Info */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Calculation Method
          </CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-foreground mb-2">Method</h4>
            <p className="text-muted-foreground">Islamic Society of North America (ISNA)</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Adjustments</h4>
            <p className="text-muted-foreground">Fajr: 15°, Isha: 15°</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Timezone</h4>
            <p className="text-muted-foreground">UTC-5 (Eastern Standard Time)</p>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">Last Updated</h4>
            <p className="text-muted-foreground">Today at 12:00 AM</p>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Calendar Preview */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>This Week's Prayer Times</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-2 text-muted-foreground">Day</th>
                  <th className="text-center p-2 text-muted-foreground">Fajr</th>
                  <th className="text-center p-2 text-muted-foreground">Dhuhr</th>
                  <th className="text-center p-2 text-muted-foreground">Asr</th>
                  <th className="text-center p-2 text-muted-foreground">Maghrib</th>
                  <th className="text-center p-2 text-muted-foreground">Isha</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { day: "Monday", fajr: "5:30", dhuhr: "12:45", asr: "3:45", maghrib: "6:22", isha: "7:45" },
                  { day: "Tuesday", fajr: "5:29", dhuhr: "12:45", asr: "3:46", maghrib: "6:23", isha: "7:46" },
                  { day: "Wednesday", fajr: "5:28", dhuhr: "12:45", asr: "3:47", maghrib: "6:24", isha: "7:47" },
                  { day: "Thursday", fajr: "5:27", dhuhr: "12:45", asr: "3:48", maghrib: "6:25", isha: "7:48" },
                  { day: "Friday", fajr: "5:26", dhuhr: "12:45", asr: "3:49", maghrib: "6:26", isha: "7:49" },
                  { day: "Saturday", fajr: "5:25", dhuhr: "12:45", asr: "3:50", maghrib: "6:27", isha: "7:50" },
                  { day: "Sunday", fajr: "5:24", dhuhr: "12:45", asr: "3:51", maghrib: "6:28", isha: "7:51" },
                ].map((row, index) => (
                  <tr key={index} className={index === 0 ? "bg-primary/5" : ""}>
                    <td className="p-2 font-medium text-foreground">{row.day}</td>
                    <td className="p-2 text-center text-muted-foreground">{row.fajr}</td>
                    <td className="p-2 text-center text-muted-foreground">{row.dhuhr}</td>
                    <td className="p-2 text-center text-muted-foreground">{row.asr}</td>
                    <td className="p-2 text-center text-muted-foreground">{row.maghrib}</td>
                    <td className="p-2 text-center text-muted-foreground">{row.isha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quranic Verse */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <Clock className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "So be patient with what they say and exalt [Allah] with praise of your Lord 
            before the rising of the sun and before its setting."
          </p>
          <p className="text-sm text-muted-foreground italic">
            - Quran 50:39
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrayerTimes;