import { useState, useEffect } from "react";
import { Calendar, Flame, Star, LogOut, User } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "./ui/button";

export function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { user, logout } = useAuth();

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

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    if (hour < 20) return "Good Evening";
    return "Good Night";
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Greeting and Time */}
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-foreground">
              {getGreeting()}, {user?.name || "Believer"} ✨
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{formatDate(currentTime)}</span>
              </div>
              <div className="text-lg font-mono">
                {formatTime(currentTime)}
              </div>
            </div>
          </div>

          {/* User Info and Actions */}
          <div className="flex items-center gap-4">
            {/* Streak Cards */}
            <div className="flex gap-4">
              <div className="card-spiritual p-3 min-w-[100px]">
                <div className="flex items-center gap-2 justify-center">
                  <Flame className="h-5 w-5 text-primary" />
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">7</div>
                    <div className="text-xs text-muted-foreground">Prayer Streak</div>
                  </div>
                </div>
              </div>

              <div className="card-spiritual p-3 min-w-[100px]">
                <div className="flex items-center gap-2 justify-center">
                  <Star className="h-5 w-5 text-gold" />
                  <div className="text-center">
                    <div className="text-lg font-bold text-foreground">15</div>
                    <div className="text-xs text-muted-foreground">Quran Days</div>
                  </div>
                </div>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{user?.email}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}