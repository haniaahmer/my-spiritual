import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CalendarDays, Check, X } from "lucide-react";
import { usePrayer } from "@/hooks/usePrayer";
import moment from "moment";

const MonthlyPrayerTracker = () => {
 const { fetchMonthlyLogs, monthlyLogs } = usePrayer(); // ⬅️ pulled from your Redux state
  const [loading, setLoading] = useState(false);

  const today = moment();
  const year = today.year();
  const month = today.month(); // 0-indexed
  const daysInMonth = today.daysInMonth();
  const currentMonth = new Date(`${year}-${String(month + 1).padStart(2, "0")}-01`);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        await fetchMonthlyLogs(currentMonth); // ⬅️ this dispatches thunk
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [fetchMonthlyLogs, currentMonth]);

  const getStatus = (date: string) => {
    const log = monthlyLogs?.find((l) => moment(l.date).format("YYYY-MM-DD") === date);
    if (!log) return "none";

    const prayers = Object.values(log.prayers);
    const completed = prayers.filter((p: any) => p.completed).length;

    if (completed === prayers.length) return "completed";
    if (completed > 0) return "partial";
    return "missed";
  };

  return (
    <Card className="card-spiritual">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="h-5 w-5 text-primary" />
          Monthly Tracker ({today.format("MMMM YYYY")})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-6">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-2 text-center">
            {Array.from({ length: daysInMonth }, (_, i) => {
              const dateStr = moment([year, month, i + 1]).format("YYYY-MM-DD");
              const status = getStatus(dateStr);

              return (
                <div key={i} className="flex flex-col items-center p-2 rounded-md text-xs font-medium
                  border border-muted bg-background
                  hover:shadow transition cursor-default"
                >
                  <div className="text-muted-foreground">{i + 1}</div>
                  {status === "completed" && <Check className="text-green-600 w-4 h-4 mt-1" />}
                  {status === "partial" && <Check className="text-yellow-500 w-4 h-4 mt-1" />}
                  {status === "missed" && <X className="text-red-500 w-4 h-4 mt-1" />}
                  {status === "none" && <div className="w-4 h-4 mt-1" />}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MonthlyPrayerTracker;
