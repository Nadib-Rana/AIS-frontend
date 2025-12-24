"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

interface Exercise {
  id: number;
  title: string;
  questions: number;
}

export default function ExerciseGrid() {
  // Dummy data (replace with API call later)
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: 1, title: "Parts of Speech Exercise", questions: 12 },
    { id: 2, title: "Parts of Speech Exercise", questions: 12 },
    { id: 3, title: "Parts of Speech Exercise", questions: 12 },
    { id: 4, title: "Parts of Speech Exercise", questions: 12 },
    { id: 5, title: "Parts of Speech Exercise", questions: 12 },
    { id: 6, title: "Parts of Speech Exercise", questions: 12 },
  ]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {exercises.map((exercise) => (
        <Card
          key={exercise.id}
          className="rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
        >
          <CardHeader className="flex flex-row items-start gap-2 pb-2">
            <FileText className="w-5 h-5 mt-1 text-gray-600" />
            <div className="flex flex-col justify-start items-start">
              <CardTitle className="text-[16px] font-semibold text-gray-900">
                {exercise.title}
              </CardTitle>
              <p className="text-sm text-gray-500">{exercise.questions} questions</p>
            </div>
          </CardHeader>
          <CardContent>
            <Button
              variant="default"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium"
              onClick={() => console.log("Start Task", exercise.id)}
            >
              Start Task
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
