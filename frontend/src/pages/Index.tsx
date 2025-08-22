import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, Clock, RotateCcw, Star, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import islamicHero from "@/assets/islamic-hero.jpg";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      title: "Dhikr Counter",
      description: "Track your daily remembrance of Allah with our beautiful digital counter",
      icon: RotateCcw,
      path: "/dhikr",
      color: "text-primary"
    },
    {
      title: "Prayer Tracker",
      description: "Never miss a prayer with intelligent tracking and streak counting",
      icon: Clock,
      path: "/prayers",
      color: "text-gold"
    },
    {
      title: "Quran Reading",
      description: "Track your daily Quran reading progress and build consistent habits",
      icon: BookOpen,
      path: "/quran",
      color: "text-teal"
    },
    {
      title: "Mood-Based Duas",
      description: "Find comfort in beautiful duas tailored to your current emotions",
      icon: Heart,
      path: "/mood-duas",
      color: "text-lilac"
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl">
        <div 
          className="relative h-96 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${islamicHero})` }}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
            <div className="max-w-2xl px-6">
              <h1 className="text-5xl font-bold mb-4 fade-in">
                Welcome to Dhikr Diary
              </h1>
              <p className="text-xl mb-8 text-white/90 slide-up">
                Your spiritual companion for daily Islamic practices. Track prayers, dhikr, 
                Quran reading, and strengthen your connection with Allah.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => navigate("/dashboard")}
                  className="btn-sacred text-lg px-8 py-3"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate("/dhikr")}
                  className="text-white border-white hover:bg-white hover:text-foreground"
                >
                  Try Dhikr Counter
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quranic Verse */}
      <section className="text-center py-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-verse text-2xl text-foreground/80 mb-4">
            "And it is He who created the heavens and earth in truth. 
            And the day He says, 'Be,' and it is, His word is the truth."
          </p>
          <p className="text-muted-foreground italic">
            - Quran 6:73
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Strengthen Your Faith Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover tools designed to help you maintain consistent Islamic practices 
            and deepen your spiritual connection.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={feature.title}
                className="card-spiritual cursor-pointer group hover:scale-105 transition-all duration-300"
                onClick={() => navigate(feature.path)}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className={`h-8 w-8 text-primary-foreground`} />
                  </div>
                  <CardTitle className="text-lg text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Daily Motivation */}
      <section className="bg-gradient-spiritual rounded-2xl p-8 text-center">
        <div className="max-w-2xl mx-auto">
          <Star className="h-12 w-12 text-gold mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Make Every Day Count
          </h3>
          <p className="text-foreground/80 mb-6 leading-relaxed">
            Small, consistent acts of worship compound into tremendous spiritual growth. 
            Start your journey today with just one dhikr, one page of Quran, or one timely prayer.
          </p>
          <Button 
            onClick={() => navigate("/dashboard")}
            variant="outline"
            className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
          >
            View Dashboard
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
