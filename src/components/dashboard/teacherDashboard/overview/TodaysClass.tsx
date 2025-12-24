"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Play } from "lucide-react";

interface ClassSession {
  id: string;
  title: string;
  category: string;
  duration: string;
}

interface TodaysClassProps {
  classes?: ClassSession[];
}

export default function TodaysClass({ classes }: TodaysClassProps) {
  const defaultClasses: ClassSession[] = [
    {
      id: "1",
      title: "Grammar Basics",
      category: "Grammar",
      duration: "1.00",
    },
    {
      id: "2",
      title: "Reading Practice",
      category: "Reading",
      duration: "2.00",
    },
    {
      id: "3",
      title: "Speaking Session",
      category: "Speaking",
      duration: "3.00",
    },
  ];

  const classData = classes || defaultClasses;

  return (
    <div className="w-full">
        <Card>
         <CardHeader >
            <h2 className="text-2xl font-SemiBold">Today&apos;s class</h2>
        </CardHeader>

      <div className="space-y-3">
        {classData.map((classItem) => (
          <Card
            key={classItem.id}
            className="border py-0 ml-4 mr-4 border-muted-foreground/20 hover:shadow-md transition-shadow"
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-4">
                {/* Left Content */}
                <div className="flex-1">
                    <div className="flex gap-6">
                      <h3 className="text-lg font-semibold mb-2">{classItem.title}</h3>
                         <Badge variant="outline" className="text-xs bg-today-ring border-sm rounded-md px- py-1 ">
                           {classItem.category}
                         </Badge>
                    </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{classItem.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Right Button */}
                <Button className="bg-primary hover:bg-primary/40 gap-2 .flex-shrink-0 { flex-shrink: 0;}">
                  <Play className="w-4 h-4" />
                  Go Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
   </Card>
 </div>
  );
}
