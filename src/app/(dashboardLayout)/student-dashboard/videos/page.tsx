// components/Videos.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Clock } from "lucide-react";

interface Video {
  id: number;
  title: string;
  teacher: string;
  duration: string;
  category: "all" | "grammar" | "vocabulary" | "writing" | "reading";
  thumbnail: string;
}

const videosData: Video[] = [
  {
    id: 1,
    title: "Introduction to Present Perfect",
    teacher: "Ms. Johnson",
    duration: "12:30",
    category: "grammar",
    thumbnail: "https://placehold.co/400x225/2563eb/ffffff?text=Present+Perfect",
  },
  {
    id: 2,
    title: "Advanced Vocabulary for IELTS",
    teacher: "Mr. Ahmed",
    duration: "18:45",
    category: "vocabulary",
    thumbnail: "https://placehold.co/400x225/10b981/ffffff?text=Vocabulary",
  },
  {
    id: 3,
    title: "How to Write a Perfect Essay",
    teacher: "Ms. Sarah Lee",
    duration: "22:10",
    category: "writing",
    thumbnail: "https://placehold.co/400x225/f59e0b/ffffff?text=Essay+Writing",
  },
  {
    id: 4,
    title: "Past Simple vs Past Continuous",
    teacher: "Ms. Johnson",
    duration: "15:20",
    category: "grammar",
    thumbnail: "https://placehold.co/400x225/8b5cf6/ffffff?text=Past+Tenses",
  },
  {
    id: 5,
    title: "Reading Strategies for TOEFL",
    teacher: "Prof. Davis",
    duration: "25:00",
    category: "reading",
    thumbnail: "https://placehold.co/400x225/ef4444/ffffff?text=Reading",
  },
  {
    id: 6,
    title: "100 Most Common Phrasal Verbs",
    teacher: "Mr. Ahmed",
    duration: "19:30",
    category: "vocabulary",
    thumbnail: "https://placehold.co/400x225/06b6d4/ffffff?text=Phrasal+Verbs",
  },
];

const categoryLabels: Record<string, string> = {
  all: "All Videos",
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  writing: "Writing",
  reading: "Reading",
};

export default function Videos() {
  const categories = ["all", "grammar", "vocabulary", "writing", "reading"] as const;

  return (
    <div className="w-full mx-auto p-6 space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold text-foreground">Learning Videos</h1>
        <p className="text-base text-foreground">Watch lessons from your teachers</p>
      </div>

      <Tabs defaultValue="all" className="">
        <TabsList className="grid  grid-cols-5 bg">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="data-[state=active]:bg">
              {categoryLabels[cat]}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videosData
                .filter((v) => category === "all" || v.category === category)
                .map((video) => (
                  <Card
                    key={video.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  >
                    <div className="relative aspect-video bg">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Play className="w-12 h-12 text-foreground" fill="white" />
                      </div>
                      <Badge className="absolute bottom-2 right-2 bg-foreground bg border-none">
                        <Clock className="w-3 h-3 mr-1" />
                        {video.duration}
                      </Badge>
                    </div>

                    <CardContent className="p-5 space-y-4">
                      <div className="space-y-2">
                        <Badge variant="secondary" className="capitalize">
                          {video.category}
                        </Badge>
                        <h3 className="font-medium text-base text-foreground line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="text-sm text-foreground">{video.teacher}</p>
                      </div>

                      <Button className="w-full bg hover:bg text-foreground font-medium">
                        <Play className="w-4 h-4 mr-2" fill="currentColor" />
                        Watch Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>

            {/* Empty state */}
            {videosData.filter((v) => category === "all" || v.category === category).length === 0 && (
              <div className="text-center py-12 text-foreground">
                No videos available in this category yet.
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}