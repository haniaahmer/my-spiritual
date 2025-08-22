import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Settings, 
  User, 
  Bell, 
  Moon, 
  Sun, 
  Volume2, 
  Smartphone,
  Mail,
  Shield,
  Download,
  Trash2
} from "lucide-react";

const SettingsPage = () => {
  const [profile, setProfile] = useState({
    name: "Abdullah Rahman",
    email: "abdullah@example.com",
    location: "New York, USA",
    joinDate: "January 2024"
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    darkMode: false,
    soundEffects: true,
    dailyReminders: true,
    weeklyReports: true,
    prayerAlerts: true,
    dhikrGoals: 100,
    quranPages: 2
  });

  const handlePreferenceToggle = (key: string) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleProfileUpdate = (field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const exportData = () => {
    // Mock export functionality
    alert("Your data has been exported successfully!");
  };

  const deleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      alert("Account deletion requested. You will receive a confirmation email.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Customize your Dhikr Diary experience and manage your preferences
        </p>
      </div>

      {/* Profile Settings */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => handleProfileUpdate('name', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => handleProfileUpdate('email', e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={profile.location}
                onChange={(e) => handleProfileUpdate('location', e.target.value)}
                placeholder="City, Country"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Member Since</Label>
              <div className="px-3 py-2 bg-muted rounded-md text-muted-foreground">
                {profile.joinDate}
              </div>
            </div>
          </div>
          
          <Button className="btn-sacred">
            Update Profile
          </Button>
        </CardContent>
      </Card>

      {/* App Preferences */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            App Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sun className="h-4 w-4 text-muted-foreground" />
                <div>
                  <h4 className="font-medium text-foreground">Dark Mode</h4>
                  <p className="text-sm text-muted-foreground">Toggle between light and dark themes</p>
                </div>
              </div>
              <Switch
                checked={preferences.darkMode}
                onCheckedChange={() => handlePreferenceToggle('darkMode')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="h-4 w-4 text-muted-foreground" />
                <div>
                  <h4 className="font-medium text-foreground">Sound Effects</h4>
                  <p className="text-sm text-muted-foreground">Play sounds for interactions and notifications</p>
                </div>
              </div>
              <Switch
                checked={preferences.soundEffects}
                onCheckedChange={() => handlePreferenceToggle('soundEffects')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-4 w-4 text-muted-foreground" />
                <div>
                  <h4 className="font-medium text-foreground">Daily Reminders</h4>
                  <p className="text-sm text-muted-foreground">Get reminders for prayers and dhikr</p>
                </div>
              </div>
              <Switch
                checked={preferences.dailyReminders}
                onCheckedChange={() => handlePreferenceToggle('dailyReminders')}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <div>
                  <h4 className="font-medium text-foreground">Weekly Reports</h4>
                  <p className="text-sm text-muted-foreground">Receive weekly progress summaries</p>
                </div>
              </div>
              <Switch
                checked={preferences.weeklyReports}
                onCheckedChange={() => handlePreferenceToggle('weeklyReports')}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals & Targets */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>Daily Goals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dhikrGoal">Daily Dhikr Target</Label>
              <Input
                id="dhikrGoal"
                type="number"
                value={preferences.dhikrGoals}
                onChange={(e) => setPreferences(prev => ({ ...prev, dhikrGoals: parseInt(e.target.value) || 100 }))}
                min="1"
                max="1000"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="quranGoal">Daily Quran Pages</Label>
              <Input
                id="quranGoal"
                type="number"
                value={preferences.quranPages}
                onChange={(e) => setPreferences(prev => ({ ...prev, quranPages: parseInt(e.target.value) || 2 }))}
                min="1"
                max="20"
              />
            </div>
          </div>
          
          <Button variant="outline">
            Save Goals
          </Button>
        </CardContent>
      </Card>

      {/* Privacy & Security */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Privacy & Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start" onClick={exportData}>
              <Download className="h-4 w-4 mr-2" />
              Export My Data
            </Button>
            
            <Button variant="outline" className="w-full justify-start">
              <Smartphone className="h-4 w-4 mr-2" />
              Backup Settings
            </Button>
            
            <Button variant="outline" className="w-full justify-start">
              <Shield className="h-4 w-4 mr-2" />
              Change Password
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* App Information */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle>App Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Version:</span>
              <span className="ml-2 font-medium text-foreground">1.0.0</span>
            </div>
            <div>
              <span className="text-muted-foreground">Last Updated:</span>
              <span className="ml-2 font-medium text-foreground">January 2024</span>
            </div>
            <div>
              <span className="text-muted-foreground">Storage Used:</span>
              <span className="ml-2 font-medium text-foreground">2.4 MB</span>
            </div>
            <div>
              <span className="text-muted-foreground">Data Sync:</span>
              <span className="ml-2 font-medium text-foreground">Enabled</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline">
              Privacy Policy
            </Button>
            <Button variant="outline">
              Terms of Service
            </Button>
            <Button variant="outline">
              Contact Support
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="card-spiritual border-destructive/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <Trash2 className="h-5 w-5" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              These actions are permanent and cannot be undone. Please proceed with caution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline">
                Reset All Data
              </Button>
              <Button variant="destructive" onClick={deleteAccount}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Islamic Verse */}
      <Card className="card-spiritual bg-gradient-peaceful">
        <CardContent className="p-6 text-center">
          <Settings className="h-8 w-8 mx-auto mb-4 text-primary" />
          <p className="text-verse text-lg text-foreground/80 mb-2">
            "And Allah will reward the grateful."
          </p>
          <p className="text-sm text-muted-foreground italic">
            - Quran 3:144
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;