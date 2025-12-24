"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useExercise } from "@/hooks/useExercise";
import ExerciseProgress from "@/components/dashboard/studentDashboard/overview/exercises/ExerciseProgress";
import QuestionCard from "@/components/dashboard/studentDashboard/overview/exercises/QuestionCard";
import NavigationButtons from "@/components/dashboard/studentDashboard/overview/exercises/NavigationButtons";

import { useState } from "react";
import { ReviewModal } from "@/components/dashboard/studentDashboard/overview/modal/ReviewModal";
import { ExplanationsModal } from "@/components/dashboard/studentDashboard/overview/modal/ExplanationsModal";
import { CompletionModal } from "@/components/dashboard/studentDashboard/overview/modal/CompletionModal";

export default function ExerciseDetailPage() {
  const {
    exercise,
    currentQuestion,
    currentQuestionIndex,
    questions,
    progress,
    hasAnswered,
    calculateScore,
    getCorrectAnswersCount,
    handleAnswerChange,
    handlePrevious,
    handleNext,
    handleSkip,
    resetExercise
  } = useExercise();

  
  const [showCompletion, setShowCompletion] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const handleExerciseCompletion = () => {
    setShowCompletion(true);
  };

  const handleViewExplanations = () => {
    setShowCompletion(false);
    setShowExplanations(true);
  };

  const handleWriteReview = () => {
    setShowCompletion(false);
    setShowReview(true);
  };

  const handleTryAgain = () => {
    setShowCompletion(false);
    resetExercise();
  };

  const handleReviewSubmit = (review: { reviewText: string; rating: number }) => {
    console.log('Review submitted:', review);
    setShowReview(false);
   
  };

  const handleNextWithCompletion = () => {
    if (exercise && currentQuestionIndex < exercise.totalQuestions - 1) {
      handleNext();
    } else {
      handleExerciseCompletion();
    }
  };

  if (!exercise) {
    return (
      <div className="container mx-auto p-6">
        <Card>
          <CardContent className="p-6">
            <p>Exercise not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto p-6 max-w-4xl">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">{exercise.title}</h1>
            <p className="text-muted-foreground">{exercise.subtitle}</p>
          </div>

          {/* Progress Section */}
          <ExerciseProgress
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={exercise.totalQuestions}
            progress={progress}
          />

          {/* Question Card */}
          <QuestionCard
            question={currentQuestion}
            currentQuestion={currentQuestionIndex + 1}
            onAnswerChange={handleAnswerChange}
          />

          {/* Navigation Buttons */}
          <NavigationButtons
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={exercise.totalQuestions}
            onPrevious={handlePrevious}
            onNext={handleNextWithCompletion}
            onSkip={handleSkip}
            hasAnswered={hasAnswered}
          />
        </div>
      </div>

      {/* Modals */}
      <CompletionModal
        isOpen={showCompletion}
        onClose={() => setShowCompletion(false)}
        score={calculateScore()}
        correctAnswers={getCorrectAnswersCount()}
        totalQuestions={questions.length}
        questions={questions}
        onViewExplanations={handleViewExplanations}
        onWriteReview={handleWriteReview}
        onTryAgain={handleTryAgain}
      />

      <ExplanationsModal
        isOpen={showExplanations}
        onClose={() => setShowExplanations(false)}
        questions={questions}
      />

      <ReviewModal
        isOpen={showReview}
        onClose={() => setShowReview(false)}
        onSubmit={handleReviewSubmit}
      />
    </>
  );
}