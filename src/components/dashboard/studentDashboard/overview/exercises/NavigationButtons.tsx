"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, SkipForward } from "lucide-react";

interface NavigationButtonsProps {
  currentQuestion: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onSkip: () => void;
  hasAnswered: boolean;
}

export default function NavigationButtons({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
  onSkip,
  hasAnswered
}: NavigationButtonsProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={currentQuestion === 1}
        className="flex items-center gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </Button>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          onClick={onSkip}
          className="flex items-center gap-2"
        >
          <SkipForward className="w-4 h-4" />
          Skip
        </Button>
        
        <Button
          onClick={onNext}
          disabled={!hasAnswered && currentQuestion < totalQuestions}
          className="flex items-center gap-2"
        >
          {currentQuestion === totalQuestions ? 'Submit Exercise' : 'Next'}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}