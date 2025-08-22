import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import DhikrPage from "./pages/DhikrPage";
import QuranTracker from "./pages/QuranTracker";
import PrayerTracker from "./pages/PrayerTracker";
import PrayerTimes from "./pages/PrayerTimes";
import DailyDiary from "./pages/DailyDiary";
import MoodDuas from "./pages/MoodDuas";
import PeriodTracker from "./pages/PeriodTracker";
import Notifications from "./pages/Notifications";
import SettingsPage from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
           <Route path="/" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout><Dashboard /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/dhikr"
              element={
                <ProtectedRoute>
                  <Layout><DhikrPage /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/quran"
              element={
                <ProtectedRoute>
                  <Layout><QuranTracker /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/prayers"
              element={
                <ProtectedRoute>
                  <Layout><PrayerTracker /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/prayer-times"
              element={
                <ProtectedRoute>
                  <Layout><PrayerTimes /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/diary"
              element={
                <ProtectedRoute>
                  <Layout><DailyDiary /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/mood-duas"
              element={
                <ProtectedRoute>
                  <Layout><MoodDuas /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/period"
              element={
                <ProtectedRoute>
                  <Layout><PeriodTracker /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/notifications"
              element={
                <ProtectedRoute>
                  <Layout><Notifications /></Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Layout><SettingsPage /></Layout>
                </ProtectedRoute>
              }
            />

            {/* Catch-All */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;