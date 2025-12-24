"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookCheck, MailQuestionMark } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { Exercise } from "@/type";
interface ExerciseCardProps {
  exerciseDataIteam: Exercise;
}

export default function ExerciseCard({ exerciseDataIteam }: ExerciseCardProps) {
  const item = exerciseDataIteam;

  return (
    <Card className="h-full flex flex-col">
      <CardContent className="p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <BookCheck className="w-6 h-6 text-foreground" />
          </div>
          <Badge variant="secondary" className="bg-primary/40">
            {item.status}
          </Badge>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>

        {/* Subtitle */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm text-muted-foreground">{item.subtitle}</span>
        </div>

        {/* Total Questions & Type */}
        <div className="flex items-center justify-between gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <MailQuestionMark className="w-4 h-4" />
            <span>{item.totalQuestions} Questions</span>
          </div>
          <Badge variant="secondary" className="bg-primary/40">
            {item.type}
          </Badge>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <Progress value={item.progress} className="h-3 rounded-full" />
          <p className="text-sm text-muted-foreground mt-1">{item.progress}% Completed</p>
        </div>

        {/* Button */}
        <div className="mt-auto">
          <Link href={`/student-dashboard/maurita/exercises/${item.id}`}>
            <Button className="w-full bg-primary text-foreground font-medium">
              Open Class
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
