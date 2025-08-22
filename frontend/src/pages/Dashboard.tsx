import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  RotateCcw, 
  Clock, 
  BookOpen, 
  Calendar, 
  Flame, 
  Star,
  TrendingUp,
  Heart,
  Timer
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    { label: "Today's Dhikr", value: "127", icon: RotateCcw, color: "text-primary" },
    { label: "Prayers Completed", value: "3/5", icon: Clock, color: "text-gold" },
    { label: "Quran Pages", value: "2", icon: BookOpen, color: "text-teal" },
    { label: "Current Streak", value: "7 days", icon: Flame, color: "text-destructive" }
  ];

  const quickActions = [
    { 
      title: "Start Dhikr", 
      description: "Begin your remembrance session",
      icon: RotateCcw,
      path: "/dhikr",
      className: "btn-sacred"
    },
    { 
      title: "Log Prayer", 
      description: "Mark your prayer as completed",
      icon: Clock,
      path: "/prayers",
      className: "btn-peaceful"
    },
    { 
      title: "Read Quran", 
      description: "Continue your Quran journey",
      icon: BookOpen,
      path: "/quran",
      className: "bg-teal text-teal-foreground hover:bg-teal/90"
    }
  ];

  const upcomingPrayers = [
    { name: "Asr", time: "3:45 PM", timeLeft: "in 2h 15m" },
    { name: "Maghrib", time: "6:22 PM", timeLeft: "in 4h 52m" },
    { name: "Isha", time: "7:45 PM", timeLeft: "in 6h 15m" }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Your Spiritual Dashboard
        </h1>
        <p className="text-muted-foreground">
          Track your daily Islamic practices and strengthen your faith
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="card-spiritual text-center">
              <CardContent className="p-4">
                <Icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={action.title}
                  onClick={() => navigate(action.path)}
                  className={`h-auto p-4 flex-col gap-2 ${action.className}`}
                >
                  <Icon className="h-6 w-6" />
                  <div className="text-center">
                    <div className="font-semibold">{action.title}</div>
                    <div className="text-xs opacity-90">{action.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Today's Progress & Upcoming Prayers */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Today's Progress */}
        <Card className="card-spiritual">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-gold" />
              Today's Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Fajr Prayer</span>
                <span className="text-sm text-primary font-medium">✓ Completed</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Dhuhr Prayer</span>
                <span className="text-sm text-primary font-medium">✓ Completed</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Asr Prayer</span>
                <span className="text-sm text-muted-foreground">Pending</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Quran Reading</span>
                <span className="text-sm text-primary font-medium">2 pages read</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Daily Dhikr</span>
                <span className="text-sm text-primary font-medium">127 counts</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Prayers */}
        <Card className="card-spiritual">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-5 w-5 text-primary" />
              Upcoming Prayers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingPrayers.map((prayer, index) => (
              <div key={prayer.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-medium text-foreground">{prayer.name}</div>
                  <div className="text-sm text-muted-foreground">{prayer.time}</div>
                </div>
                <div className="text-sm text-primary font-medium">
                  {prayer.timeLeft}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Daily Inspiration */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <Heart className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "And whoever relies upon Allah - then He is sufficient for him. 
            Indeed, Allah will accomplish His purpose."
          </p>
          <p className="text-sm text-muted-foreground italic">
            - Quran 65:3
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;