"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Question } from "@/type";
import { CheckCircle2, XCircle} from "lucide-react";

interface CompletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  questions: Question[];
  onViewExplanations: () => void;
  onWriteReview: () => void;
  onTryAgain: () => void;
}

export function CompletionModal({
  isOpen,
  onClose,
  score,
  correctAnswers,
  totalQuestions,
  questions,
  onViewExplanations,
  onWriteReview,
  onTryAgain
}: CompletionModalProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-foreground";
    if (score >= 60) return "text-foreground";
    return "text-foreground";
  };

  const getScoreIcon = (score: number) => {
    if (score >= 70) return <CheckCircle2 className="w-8 h-8 text-foreground" />;
    return <XCircle className="w-8 h-8 text-foreground" />;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg border-2 ">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-foreground">
            Good Job!
          </DialogTitle>
        </DialogHeader>
        
        <div className="text-center space-y-6">
          {/* Score Display */}
          <div className="flex justify-center items-center">
            <div className="relative w-32 h-32 bg rounded-full border-4  p-4">
              <div className="w-full h-full rounded-full border-4  flex items-center justify-center">
                <span className={`text-2xl font-bold ${getScoreColor(score)}`}>
                  {score}%
                </span>
              </div>
            </div>
          </div>

          {/* Performance Text */}
          <div className="space-y-2">
            <p className="text-lg font-semibold text-foreground">
              Here's how you performed
            </p>
            <p className="text-gray-600">
              You got <span className="font-bold">{correctAnswers}</span> out of{" "}
              <span className="font-bold">{totalQuestions}</span> questions correct
            </p>
          </div>

          {/* Score Breakdown */}
          <div className="bg rounded-lg p-4 border ">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text">Score</span>
              <span className={`text-sm font-bold ${getScoreColor(score)}`}>
                {score}%
              </span>
            </div>
            <Progress value={score} className="h-2 bg" />
            <div className="flex items-center justify-between mt-2 text-xs text-foreground">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <Button
              onClick={onViewExplanations}
              className="bg hover:bg text-foreground font-semibold py-3"
            >
              
              View Explanations
            </Button>
            
            <Button
              onClick={onWriteReview}
              className="bg hover:bg text-foreground font-semibold py-3"
            >
           
              Write Review
            </Button>
            
            <Button
              onClick={onTryAgain}
              variant="outline"
              className="border hover:bg text-foreground font-semibold py-3"
            >
              
              Try Again
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}