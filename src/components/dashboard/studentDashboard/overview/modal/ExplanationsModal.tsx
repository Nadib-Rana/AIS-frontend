"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Question } from "@/type";
import { CheckCircle2, XCircle } from "lucide-react";

interface ExplanationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  questions: Question[];
}

export function ExplanationsModal({ isOpen, onClose, questions }: ExplanationsModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-foreground">Explanations</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {questions.map((question, index) => (
            <div
              key={question.id}
              className="p-4 bg rounded-lg space-y-3"
            >
              <div className="flex items-start justify-between">
                <h4 className="font-semibold text-foreground flex-1">
                  Question {index + 1}: {question.question}
                </h4>
                {question.isCorrect !== undefined && (
                  question.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-foreground ml-2  shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-foreground ml-2  shrink-0" />
                  )
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="font-medium text-foreground">Your Answer:</span>
                  <span className="ml-2 text-foreground">
                    {question.userAnswer?.toString() || "Not answered"}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Correct Answer:</span>
                  <span className="ml-2 text-foreground">
                    {question.correctAnswer?.toString()}
                  </span>
                </div>
              </div>

              {question.explanation && (
                <div className="p-3 bg rounded-lg">
                  <p className="text-sm text-foreground">
                    <strong>Explanation:</strong> {question.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4">
          <Button
            onClick={onClose}
            className="w-full bg hover:bg text-foreground font-semibold"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}