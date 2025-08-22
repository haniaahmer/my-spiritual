import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Smile, Frown, Zap, Cloud, Star, ArrowLeft } from "lucide-react";

const MoodDuas = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [showDua, setShowDua] = useState(false);

  const moods = [
    {
      id: "happy",
      name: "Happy & Grateful",
      icon: Smile,
      color: "text-gold",
      bgColor: "bg-gold/10 hover:bg-gold/20",
      borderColor: "border-gold/30"
    },
    {
      id: "anxious",
      name: "Anxious & Worried",
      icon: Cloud,
      color: "text-teal",
      bgColor: "bg-teal/10 hover:bg-teal/20",
      borderColor: "border-teal/30"
    },
    {
      id: "sad",
      name: "Sad & Overwhelmed",
      icon: Frown,
      color: "text-primary",
      bgColor: "bg-primary/10 hover:bg-primary/20",
      borderColor: "border-primary/30"
    },
    {
      id: "energetic",
      name: "Energetic & Motivated",
      icon: Zap,
      color: "text-destructive",
      bgColor: "bg-destructive/10 hover:bg-destructive/20",
      borderColor: "border-destructive/30"
    },
    {
      id: "peaceful",
      name: "Peaceful & Content",
      icon: Heart,
      color: "text-lilac",
      bgColor: "bg-secondary/50 hover:bg-secondary/70",
      borderColor: "border-secondary"
    },
    {
      id: "hopeful",
      name: "Hopeful & Optimistic",
      icon: Star,
      color: "text-accent",
      bgColor: "bg-accent/10 hover:bg-accent/20",
      borderColor: "border-accent/30"
    }
  ];

  const duas = {
    happy: {
      title: "Duas for Gratitude & Joy",
      content: [
        {
          arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          transliteration: "Alhamdulillahi rabbil alameen",
          translation: "All praise is due to Allah, Lord of all the worlds.",
          reference: "Quran 1:2"
        },
        {
          arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
          transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik",
          translation: "O Allah, help me to remember You, thank You, and worship You well.",
          reference: "Abu Dawud"
        }
      ]
    },
    anxious: {
      title: "Duas for Anxiety & Worry",
      content: [
        {
          arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
          transliteration: "La hawla wa la quwwata illa billah",
          translation: "There is no power except with Allah.",
          reference: "Bukhari & Muslim"
        },
        {
          arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
          transliteration: "Hasbunallahu wa ni'mal wakeel",
          translation: "Allah is sufficient for us, and He is the best disposer of affairs.",
          reference: "Quran 3:173"
        }
      ]
    },
    sad: {
      title: "Duas for Sadness & Comfort",
      content: [
        {
          arabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
          transliteration: "Inna lillahi wa inna ilayhi raji'un",
          translation: "Indeed we belong to Allah, and indeed to Him we will return.",
          reference: "Quran 2:156"
        },
        {
          arabic: "اللَّهُمَّ آجِرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا",
          transliteration: "Allahumma ajirni fi museebati wa akhlif li khayran minha",
          translation: "O Allah, reward me in my affliction and replace it with something better.",
          reference: "Muslim"
        }
      ]
    },
    energetic: {
      title: "Duas for Energy & Motivation",
      content: [
        {
          arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
          transliteration: "Rabbi ishrah li sadri wa yassir li amri",
          translation: "My Lord, expand for me my breast and ease for me my task.",
          reference: "Quran 20:25-26"
        },
        {
          arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا أَعْطَيْتَنَا",
          transliteration: "Allahumma barik lana feema a'taytana",
          translation: "O Allah, bless us in what You have given us.",
          reference: "Tirmidhi"
        }
      ]
    },
    peaceful: {
      title: "Duas for Peace & Contentment",
      content: [
        {
          arabic: "اللَّهُمَّ أَصْلِحْ لِي دِينِي وَدُنْيَايَ وَآخِرَتِي",
          transliteration: "Allahumma aslih li deeni wa dunyaya wa akhirati",
          translation: "O Allah, make righteous for me my religion, my worldly affairs, and my hereafter.",
          reference: "Muslim"
        },
        {
          arabic: "رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ رَسُولًا",
          transliteration: "Radeetu billahi rabban wa bil-islami deenan wa bi muhammadin rasulan",
          translation: "I am pleased with Allah as my Lord, Islam as my religion, and Muhammad as my messenger.",
          reference: "Muslim"
        }
      ]
    },
    hopeful: {
      title: "Duas for Hope & Optimism",
      content: [
        {
          arabic: "وَعَسَى أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ",
          transliteration: "Wa 'asa an takrahu shay'an wa huwa khayrun lakum",
          translation: "Perhaps you dislike a thing and it is good for you.",
          reference: "Quran 2:216"
        },
        {
          arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا إِنَّ مَعَ الْعُسْرِ يُسْرًا",
          transliteration: "Fa inna ma'al 'usri yusra, inna ma'al 'usri yusra",
          translation: "For indeed, with hardship comes ease. Indeed, with hardship comes ease.",
          reference: "Quran 94:5-6"
        }
      ]
    }
  };

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    setShowDua(true);
  };

  const handleBack = () => {
    setShowDua(false);
    setSelectedMood(null);
  };

  if (showDua && selectedMood) {
    const currentDua = duas[selectedMood as keyof typeof duas];
    const selectedMoodData = moods.find(m => m.id === selectedMood);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{currentDua.title}</h1>
            <p className="text-muted-foreground">Comfort for your heart through divine words</p>
          </div>
        </div>

        <div className="space-y-6">
          {currentDua.content.map((dua, index) => (
            <Card key={index} className="card-spiritual">
              <CardContent className="p-6 space-y-4">
                {/* Arabic Text */}
                <div className="text-center">
                  <p className="text-2xl text-arabic text-foreground leading-loose mb-4" dir="rtl">
                    {dua.arabic}
                  </p>
                </div>

                {/* Transliteration */}
                <div className="text-center">
                  <p className="text-lg text-muted-foreground italic">
                    {dua.transliteration}
                  </p>
                </div>

                {/* Translation */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-foreground leading-relaxed">
                    "{dua.translation}"
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    - {dua.reference}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Reflection Section */}
        <Card className="card-spiritual bg-gradient-peaceful">
          <CardContent className="p-6 text-center">
            {selectedMoodData && (
              <selectedMoodData.icon className={`h-8 w-8 mx-auto mb-4 ${selectedMoodData.color}`} />
            )}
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
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">Mood-Based Duas</h1>
        <p className="text-muted-foreground">
          Find comfort and guidance through duas tailored to your current emotions
        </p>
      </div>

      {/* Mood Selection */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="text-center">How are you feeling today?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {moods.map((mood) => {
              const Icon = mood.icon;
              return (
                <Button
                  key={mood.id}
                  variant="outline"
                  onClick={() => handleMoodSelect(mood.id)}
                  className={`h-auto p-6 flex-col gap-3 transition-all duration-300 ${mood.bgColor} ${mood.borderColor} hover:scale-105`}
                >
                  <Icon className={`h-8 w-8 ${mood.color}`} />
                  <span className="text-sm font-medium text-foreground text-center">
                    {mood.name}
                  </span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Benefits Section */}
      <Card className="card-spiritual">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Benefits of Dhikr & Duas
          </CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Spiritual Benefits</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Brings peace to the heart and mind</li>
              <li>• Strengthens connection with Allah</li>
              <li>• Provides comfort during difficult times</li>
              <li>• Increases gratitude and contentment</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Mental Benefits</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Reduces anxiety and stress</li>
              <li>• Improves emotional regulation</li>
              <li>• Enhances mindfulness and presence</li>
              <li>• Builds resilience and hope</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Featured Verses */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="card-spiritual bg-gradient-spiritual">
          <CardContent className="p-6 text-center">
            <Heart className="h-8 w-8 mx-auto mb-4 text-primary" />
            <p className="text-verse text-foreground/80 mb-2">
              "Those who believe and whose hearts are assured by the remembrance of Allah. 
              Unquestionably, by the remembrance of Allah hearts are assured."
            </p>
            <p className="text-sm text-muted-foreground italic">
              - Quran 13:28
            </p>
          </CardContent>
        </Card>

        <Card className="card-spiritual bg-gradient-peaceful">
          <CardContent className="p-6 text-center">
            <Star className="h-8 w-8 mx-auto mb-4 text-gold" />
            <p className="text-verse text-foreground/80 mb-2">
              "And when My servants ask you concerning Me, indeed I am near. 
              I respond to the invocation of the supplicant when he calls upon Me."
            </p>
            <p className="text-sm text-muted-foreground italic">
              - Quran 2:186
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MoodDuas;