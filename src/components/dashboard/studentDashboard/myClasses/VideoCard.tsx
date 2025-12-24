import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";
import { JSX } from "react";

interface VideoCardProps {
  video: {
    thumbnail: string;
    duration: string;
    category: string;
    title: string;
  };
  onClick: () => void;
}

export default function VideoCard({
  video,
  onClick,
}: VideoCardProps): JSX.Element {
  return (
    <Card
      className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer pt-0"
      onClick={onClick}
    >
      <div className="relative">
        <div
          className="w-full h-48 bg-cover bg-center relative"
          style={{
            backgroundImage: `url(${video.thumbnail})`,
          }}
        >
          {/* <div className="absolute inset-0 bg-linear-to-br from-cyan-400/80 via-orange-400/70 to-blue-500/80 mix-blend-multiply"></div> */}
          {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IndoaXRlIiBmaWxsLW9wYWNpdHk9IjAuMyIvPjwvc3ZnPg==')] opacity-50"></div> */}

          {/* <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            <div
              className="text-background font-bold text-2xl italic"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
            >
              SPOKEN
            </div>
            <div
              className="text-orange-400 font-bold text-2xl italic"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
            >
              -ENGLISH
            </div>
            <div
              className="text-blue-600 font-bold text-2xl italic"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
            >
              EVERYDAY
            </div>
          </div> */}

          {/* <div className="absolute top-4 right-4 w-24 h-24 z-10">
            <Image
              src="/photo-1494790108377-be9c29b29330"
              alt="Teacher"
              className="w-full h-full object-cover rounded-lg"
              width={1000}
              height={1000}
            />
          </div> */}

          {/* <div className="absolute bottom-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded font-medium z-10">
            #WithBestingCourses
          </div> */}

          <div className="absolute bottom-2 right-2 bg-foreground/70 text-background text-xs px-2 py-1 rounded z-10">
            {video.duration}
          </div>
        </div>
      </div>

      <CardContent>
        <div className="mb-2">
          <Badge variant="outline">{video.category}</Badge>
        </div>
        <h3 className="font-semibold text-foreground mb-1">{video.title}</h3>
        <p className="text-sm text-muted-foreground mb-3">Ms. Johnson</p>
        <Button className="w-full bg-primary text-foreground font-semibold">
          <Play className="w-4 h-4 mr-2" />
          Watch Now
        </Button>
      </CardContent>
    </Card>
  );
}
