"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, Edit, Trash, EyeIcon } from "lucide-react";
import Link from "next/link";

interface Lesson {
  id: string;
  title: string;
  tags: string[];
  description: string;
  students: number;
  date: string;
}

export default function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Card className="rounded-lg w-full">
      <CardHeader className="px-4 sm:px-4 pt-4 pb-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base sm:text-lg font-semibold">{lesson.title}</h3>
              <Button className="bg-accecss-for-public text-foreground hover:bg-accecss-for-public/80 px-3 py-1.5 text-xs sm:text-sm">
                Public for all
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {lesson.tags.map((t, index) => (
                <Badge
                  key={t}
                  variant="default"
                  className={`text-xs sm:text-sm
                    ${index === 0
                      ? "bg-chart-4 text-foreground"
                      : index === 1
                      ? t === "Active"
                        ? "bg-chart-2"
                        : t === "Draft"
                        ? "bg-muted-foreground/50"
                        : ""
                      : ""}`}
                >
                  {t}
                </Badge>
              ))}
            </div>
            <p className="text-sm sm:text-base text-muted-foreground mt-4">
              {lesson.description}
            </p>
          </div>
        </div>
        <hr className="mt-4" />
      </CardHeader>

      <CardContent>
        {/* Info + Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-muted-foreground mb-4 -mt-2.5">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>{lesson.students} students</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{lesson.date}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground">
              <Edit className="w-4 h-4" />
            </button>
            <button className="text-destructive hover:text-destructive/80">
              <Trash className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-2">
          <Link href={`/teacher-dashboard/my-classes/${lesson.id}`}>
            <Button className="w-full py-4 sm:py-6 flex items-center justify-center gap-2 bg-today-ring text-for hover:bg-yellow-400">
              <span className="text-sm sm:text-base">View Now</span>
              <EyeIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}