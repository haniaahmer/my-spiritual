import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  LayoutDashboard,
  RotateCcw,
  BookOpen,
  Clock,
  Calendar,
  PenTool,
  Heart,
  Timer,
  Bell,
  Settings,
  Menu,
  X,
  Sparkles,
  LogOut,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { auth } from "@/utils/auth";
import { useToast } from "@/hooks/use-toast";

interface NavigationItem {
  title: string;
  url: string;
  icon: React.ElementType;
}

const navigationItems: NavigationItem[] = [
  { title: "Home", url: "/", icon: Home },
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Dhikr Counter", url: "/dhikr", icon: RotateCcw },
  { title: "Quran Tracker", url: "/quran", icon: BookOpen },
  { title: "Prayer Tracker", url: "/prayers", icon: Clock },
  { title: "Prayer Times", url: "/prayer-times", icon: Timer },
  { title: "Daily Diary", url: "/diary", icon: PenTool },
  { title: "Mood Duas", url: "/mood-duas", icon: Heart },
  { title: "Period Tracker", url: "/period", icon: Calendar },
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    auth.logout();
    toast?.({
      title: "Logged out",
      description: "May peace be with you. See you again soon.",
    });
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:static md:z-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Header */}
          <div className="p-6 border-b border-border flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Dhikr Diary</h1>
              <p className="text-sm text-muted-foreground">Islamic Companion</p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-4 py-6">
            <ul className="space-y-2">
              {navigationItems.map(({ title, url, icon: Icon }) => (
                <li key={url}>
                  <NavLink
                    to={url}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                      isActive(url)
                        ? "bg-primary text-primary-foreground shadow-gentle"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 transition-transform duration-200 ${
                        isActive(url) ? "scale-110" : "group-hover:scale-105"
                      }`}
                    />
                    <span className="font-medium">{title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom Footer */}
          <div className="p-4 border-t border-border space-y-2">
            <div className="text-center mb-3 text-xs text-muted-foreground">
              <p>
                "And remember your Lord much, and exalt [Him with praise] in the evening and the morning."
              </p>
              <p className="mt-1 italic">- Quran 3:41</p>
            </div>

            

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition w-full"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
