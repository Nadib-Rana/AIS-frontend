"use client";

import { Progress } from "@/components/ui/progress";

interface ExerciseProgressProps {
  currentQuestion: number;
  totalQuestions: number;
  progress: number;
}

export default function ExerciseProgress({ 
  currentQuestion, 
  totalQuestions, 
  progress 
}: ExerciseProgressProps) {
  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Question {currentQuestion} of {totalQuestions}
        </h2>
        <span className="text-sm text-muted-foreground">
          {progress}% Completed
        </span>
      </div>
      <Progress value={progress} className="h-3" />
    </div>
  );
}