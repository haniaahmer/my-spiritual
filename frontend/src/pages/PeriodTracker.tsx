import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Check, X, Info, Heart } from "lucide-react";

const PeriodTracker = () => {
  const [currentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [periodDates] = useState([
    new Date(2024, 0, 5), // January 5
    new Date(2024, 0, 6), // January 6
    new Date(2024, 0, 7), // January 7
    new Date(2024, 0, 8), // January 8
    new Date(2024, 0, 9), // January 9
  ]);

  const [isCurrentlyOnPeriod] = useState(false);

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days = [];
    const currentDay = new Date(startDate);

    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDay));
      currentDay.setDate(currentDay.getDate() + 1);
    }

    return days;
  };

  const calendarDays = generateCalendarDays();

  const isPeriodDate = (date: Date) => {
    return periodDates.some(pDate => 
      pDate.getDate() === date.getDate() && 
      pDate.getMonth() === date.getMonth() && 
      pDate.getFullYear() === date.getFullYear()
    );
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() && 
           date.getMonth() === today.getMonth() && 
           date.getFullYear() === today.getFullYear();
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const restrictions = [
    {
      title: "Prayer Restrictions",
      description: "During menstruation, you are excused from performing the five daily prayers.",
      icon: "🤲",
      status: isCurrentlyOnPeriod ? "restricted" : "allowed"
    },
    {
      title: "Quran Reading",
      description: "Reading the Quran is not recommended during this time, but dhikr is encouraged.",
      icon: "📖",
      status: isCurrentlyOnPeriod ? "restricted" : "allowed"
    },
    {
      title: "Fasting",
      description: "Fasting is not required during menstruation and should be made up later.",
      icon: "🌙",
      status: isCurrentlyOnPeriod ? "restricted" : "allowed"
    },
    {
      title: "Mosque Visits",
      description: "Staying in the mosque is not recommended, but passing through is permissible.",
      icon: "🕌",
      status: isCurrentlyOnPeriod ? "restricted" : "allowed"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Period Tracker</h1>
        <p className="text-muted-foreground">
          Track your cycle with Islamic guidance and automatic worship adjustments
        </p>
      </div>

      {/* Current Status */}
      <Card className={`card-spiritual ${isCurrentlyOnPeriod ? 'bg-destructive/5 border-destructive/20' : 'bg-primary/5 border-primary/20'}`}>
        <CardContent className="p-6 text-center">
          <div className="space-y-4">
            <div className="text-4xl">
              {isCurrentlyOnPeriod ? "🌸" : "✨"}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                {isCurrentlyOnPeriod ? "Currently on Period" : "Not on Period"}
              </h3>
              <p className="text-muted-foreground mt-1">
                {isCurrentlyOnPeriod 
                  ? "Worship restrictions are automatically applied" 
                  : "All worship activities are available"
                }
              </p>
            </div>
            {isCurrentlyOnPeriod && (
              <div className="bg-background rounded-lg p-3">
                <p className="text-sm text-muted-foreground">
                  Day 3 of your cycle • Estimated 4 days remaining
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Calendar */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1">
            {/* Day headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {calendarDays.map((date, index) => (
              <button
                key={index}
                onClick={() => setSelectedDate(date)}
                className={`
                  p-2 text-sm text-center rounded-lg transition-all duration-200
                  ${!isCurrentMonth(date) ? 'text-muted-foreground/50' : 'text-foreground'}
                  ${isToday(date) ? 'ring-2 ring-primary' : ''}
                  ${isPeriodDate(date) ? 'bg-destructive/20 text-destructive-foreground' : 'hover:bg-muted'}
                  ${selectedDate && date.getTime() === selectedDate.getTime() ? 'bg-primary text-primary-foreground' : ''}
                `}
              >
                {date.getDate()}
                {isPeriodDate(date) && (
                  <div className="w-1 h-1 bg-destructive rounded-full mx-auto mt-1" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-destructive/20 rounded" />
              <span className="text-muted-foreground">Period days</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-primary rounded" />
              <span className="text-muted-foreground">Today</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Worship Restrictions */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            Islamic Guidance During Menstruation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {restrictions.map((restriction, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                <div className="text-2xl">{restriction.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-foreground">{restriction.title}</h4>
                    {restriction.status === "allowed" ? (
                      <Check className="h-4 w-4 text-primary" />
                    ) : (
                      <X className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {restriction.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Cycle Statistics */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold text-foreground">28</div>
            <div className="text-sm text-muted-foreground">Average Cycle</div>
          </CardContent>
        </Card>

        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <Heart className="h-8 w-8 mx-auto mb-2 text-destructive" />
            <div className="text-2xl font-bold text-foreground">5</div>
            <div className="text-sm text-muted-foreground">Average Duration</div>
          </CardContent>
        </Card>

        <Card className="card-spiritual text-center">
          <CardContent className="p-4">
            <Calendar className="h-8 w-8 mx-auto mb-2 text-gold" />
            <div className="text-2xl font-bold text-foreground">12</div>
            <div className="text-sm text-muted-foreground">Days Until Next</div>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Activities */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>Recommended During This Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Spiritual Activities</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Dhikr and remembrance of Allah</li>
                <li>• Making du'a and seeking forgiveness</li>
                <li>• Learning about Islam through lectures</li>
                <li>• Reflecting on Islamic teachings</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Self-Care</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Extra rest and gentle exercise</li>
                <li>• Healthy nutrition and hydration</li>
                <li>• Journaling and reflection</li>
                <li>• Connecting with family and friends</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Islamic Wisdom */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <Heart className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "Allah does not burden a soul beyond that it can bear."
          </p>
          <p className="text-sm text-muted-foreground italic mb-4">
            - Quran 2:286
          </p>
          <p className="text-sm text-muted-foreground">
            Remember that this is a natural part of Allah's creation, and there is wisdom in the temporary adjustments to worship during this time.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PeriodTracker;