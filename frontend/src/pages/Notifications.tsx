import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Bell, Clock, BookOpen, RotateCcw, Volume2, VolumeX, Settings } from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState({
    prayerReminders: true,
    dhikrReminders: true,
    quranReminders: true,
    diaryReminders: false,
    weeklyReports: true,
    sounds: true,
    vibration: true
  });

  const [prayerTimes] = useState([
    { name: "Fajr", time: "5:30 AM", enabled: true },
    { name: "Dhuhr", time: "12:45 PM", enabled: true },
    { name: "Asr", time: "3:45 PM", enabled: true },
    { name: "Maghrib", time: "6:22 PM", enabled: true },
    { name: "Isha", time: "7:45 PM", enabled: true },
  ]);

  const [recentNotifications] = useState([
    {
      title: "Asr Prayer Time",
      message: "It's time for Asr prayer",
      time: "15 minutes ago",
      type: "prayer",
      read: false
    },
    {
      title: "Daily Dhikr Reminder",
      message: "Don't forget your evening dhikr session",
      time: "2 hours ago",
      type: "dhikr",
      read: true
    },
    {
      title: "Quran Reading",
      message: "Continue your Quran reading streak",
      time: "Yesterday",
      type: "quran",
      read: true
    },
    {
      title: "Weekly Report",
      message: "Your spiritual progress report is ready",
      time: "2 days ago",
      type: "report",
      read: true
    }
  ]);

  const handleToggle = (key: string) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const requestNotificationPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        new Notification("Dhikr Diary", {
          body: "Notifications enabled successfully!",
          icon: "/favicon.ico"
        });
      }
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "prayer": return <Clock className="h-4 w-4 text-primary" />;
      case "dhikr": return <RotateCcw className="h-4 w-4 text-gold" />;
      case "quran": return <BookOpen className="h-4 w-4 text-teal" />;
      case "report": return <Settings className="h-4 w-4 text-lilac" />;
      default: return <Bell className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
        <p className="text-muted-foreground">
          Manage your spiritual reminders and notification preferences
        </p>
      </div>

      {/* Permission Request */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Notification Permissions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-foreground mb-1">Browser Notifications</h4>
              <p className="text-sm text-muted-foreground">
                Allow Dhikr Diary to send you prayer reminders and spiritual notifications
              </p>
            </div>
            <Button onClick={requestNotificationPermission} className="btn-sacred">
              Enable Notifications
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* General Settings */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Prayer Reminders</h4>
                <p className="text-sm text-muted-foreground">Get notified before each prayer time</p>
              </div>
              <Switch
                checked={notifications.prayerReminders}
                onCheckedChange={() => handleToggle('prayerReminders')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Dhikr Reminders</h4>
                <p className="text-sm text-muted-foreground">Daily reminders for dhikr sessions</p>
              </div>
              <Switch
                checked={notifications.dhikrReminders}
                onCheckedChange={() => handleToggle('dhikrReminders')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Quran Reading</h4>
                <p className="text-sm text-muted-foreground">Reminders to maintain your reading streak</p>
              </div>
              <Switch
                checked={notifications.quranReminders}
                onCheckedChange={() => handleToggle('quranReminders')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Diary Reminders</h4>
                <p className="text-sm text-muted-foreground">Evening reminders to write in your diary</p>
              </div>
              <Switch
                checked={notifications.diaryReminders}
                onCheckedChange={() => handleToggle('diaryReminders')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground">Weekly Reports</h4>
                <p className="text-sm text-muted-foreground">Summary of your spiritual progress</p>
              </div>
              <Switch
                checked={notifications.weeklyReports}
                onCheckedChange={() => handleToggle('weeklyReports')}
              />
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="font-medium text-foreground mb-4">Notification Style</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Sound Notifications</span>
                </div>
                <Switch
                  checked={notifications.sounds}
                  onCheckedChange={() => handleToggle('sounds')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <VolumeX className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">Vibration (Mobile)</span>
                </div>
                <Switch
                  checked={notifications.vibration}
                  onCheckedChange={() => handleToggle('vibration')}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prayer Time Notifications */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Prayer Time Reminders
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {prayerTimes.map((prayer, index) => (
              <div key={prayer.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-medium text-foreground">{prayer.name}</div>
                  <div className="text-sm text-muted-foreground">{prayer.time}</div>
                </div>
                <div className="flex items-center gap-3">
                  <select className="text-sm p-1 border border-border rounded bg-background">
                    <option>5 min before</option>
                    <option>10 min before</option>
                    <option>15 min before</option>
                    <option>At prayer time</option>
                  </select>
                  <Switch defaultChecked={prayer.enabled} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Notifications */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentNotifications.map((notification, index) => (
              <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${
                notification.read ? 'bg-muted/50' : 'bg-primary/5 border border-primary/20'
              }`}>
                <div className="mt-1">
                  {getTypeIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-foreground text-sm">{notification.title}</h4>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{notification.message}</p>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Button variant="outline" className="h-auto p-4 flex-col gap-2">
          <Bell className="h-5 w-5" />
          <span>Test Notification</span>
        </Button>
        
        <Button variant="outline" className="h-auto p-4 flex-col gap-2">
          <Settings className="h-5 w-5" />
          <span>Advanced Settings</span>
        </Button>
      </div>

      {/* Islamic Reminder */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <Bell className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "And remember your Lord much, and exalt [Him with praise] in the evening and the morning."
          </p>
          <p className="text-sm text-muted-foreground italic">
            - Quran 3:41
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;