"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp } from "lucide-react";

// Dummy data - replace with API calls later
const DUMMY_EXERCISES = [
  {
    id: 1,
    title: "Grammar Practice Test 3",
    subtitle: "Present Perfect Tense",
    difficulty: "Medium",
    difficultyColor: "bg-yellow-400",
  },
  {
    id: 2,
    title: "Advanced English Grammar",
    subtitle: "Present Perfect Tense",
    difficulty: "Medium",
    difficultyColor: "bg-yellow-400",
  },
  {
    id: 3,
    title: "Business Communication",
    subtitle: "Present Perfect Tense",
    difficulty: "Medium",
    difficultyColor: "bg-yellow-400",
  },
];

const DUMMY_RESULTS = [
  {
    id: 1,
    topic: "Grammar Test 2",
    score: "92%",
    date: "Today",
  },
  {
    id: 2,
    topic: "Grammar Test 2",
    score: "92%",
    date: "Today",
  },
  {
    id: 3,
    topic: "Grammar Test 2",
    score: "92%",
    date: "Today",
  },
];

const ExerciseDashboard = () => {
  const [exercises] = useState(DUMMY_EXERCISES);
  const [results] = useState(DUMMY_RESULTS);

  // Functions to integrate with API later
  const fetchExercises = async () => {
    // TODO: Replace with actual API call
    // const response = await fetch('/api/exercises');
    // const data = await response.json();
    // setExercises(data);
  };

  const fetchResults = async () => {
    // TODO: Replace with actual API call
    // const response = await fetch('/api/results');
    // const data = await response.json();
    // setResults(data);
  };

  const handleStartExercise = (exerciseId: unknown) => {
    // TODO: Add navigation or API call to start exercise
    console.log("Starting exercise:", exerciseId);
  };

  return (
    <div className="space-y-4">
      {/* Recommended Exercises Section */}
      <div className="mb-6 bg-background p-4 rounded-2xl">
        <h2 className="text-lg font-semibold mb-3 text-foreground">
          Recommended Exercises
        </h2>

        <div className="space-y-3">
          {exercises.map((exercise) => (
            <Card key={exercise.id} className="bg-background">
              <CardContent>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-foreground text-sm">
                        {exercise.title}
                      </h3>
                      <span
                        className={`${exercise.difficultyColor} text-xs px-2 py-0.5 rounded text-foreground font-medium`}
                      >
                        {exercise.difficulty}
                      </span>
                    </div>
                    <p className="text-xs text-foreground">{exercise.subtitle}</p>
                  </div>
                  <Button
                    onClick={() => handleStartExercise(exercise.id)}
                    className="bg-background border text-foreground hover:bg text-sm px-4 py-2 h-auto font-normal"
                  >
                    Start Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Results Section */}
      <div className="bg-background p-4 rounded-2xl">
        <h2 className="text-lg font-semibold mb-3 text-foreground">
          Recent Results
        </h2>

        <Card className="bg-background border">
          <CardContent className="p-0">
            {/* Table Header */}
            <div className="grid grid-cols-3 gap-4 px-4 py-3">
              <div className="text-xs font-medium text-foreground">Topic</div>
              <div className="text-xs font-medium text-foreground">Topic</div>
              <div className="text-xs font-medium text-foreground">Date</div>
            </div>

            {/* Table Rows */}
            {results.map((result, index) => (
              <div
                key={result.id}
                className={`grid grid-cols-3 gap-4 px-4 py-3 items-center ${
                  index !== results.length - 1 ? "border-b border-muted" : ""
                }`}
              >
                <div className="text-sm text-foreground">{result.topic}</div>
                <div className="flex items-center gap-2">
                  <span className="bg-background text-chart-2 text-xs px-2 py-1 rounded font-medium">
                    {result.score}
                  </span>
                  <TrendingUp className="w-3 h-3 text-chart-2" />
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {result.date}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ExerciseDashboard;
