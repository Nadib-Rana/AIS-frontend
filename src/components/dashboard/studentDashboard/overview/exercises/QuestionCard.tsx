"use client";

import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Question } from "@/type";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface QuestionCardProps {
  question: Question | undefined;
  currentQuestion: number; // 1-based question number
  onAnswerChange: (answer: string | boolean) => void;
}

export default function QuestionCard({
  question,
  currentQuestion,
  onAnswerChange
}: QuestionCardProps) {

  if (!question) {
    return (
      <Card className="w-full shadow-md border border-gray-200">
        <CardContent className="p-6">
          <p className="text-center text-gray-500">Loading question...</p>
        </CardContent>
      </Card>
    );
  }

  const renderQuestionContent = () => {
    switch (question.type) {
      case "multiple-choice":
        if (!question.choices || question.choices.length === 0) {
          return <p className="text-gray-500">No choices available</p>;
        }
        return (
          <RadioGroup
            value={(question.userAnswer as string) || ""}
            onValueChange={onAnswerChange}
            className="flex flex-col space-y-3"
          >
            {question.choices.map((choice) => (
              <Label
                key={choice.id}
                htmlFor={`choice-${choice.id}`}
                className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition"
              >
                <RadioGroupItem value={choice.id} id={`choice-${choice.id}`} className="mr-3" />
                <span className="text-gray-800 font-medium">{choice.text}</span>
              </Label>
            ))}
          </RadioGroup>
        );

      case "true-false":
        return (
          <RadioGroup
            value={question.userAnswer?.toString() || ""}
            onValueChange={(value) => onAnswerChange(value === "true")}
            className="flex flex-col space-y-3"
          >
            {["true", "false"].map((val) => (
              <Label
                key={val}
                htmlFor={val}
                className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition"
              >
                <RadioGroupItem value={val} id={val} className="mr-3" />
                <span className="text-gray-800 font-medium capitalize">{val}</span>
              </Label>
            ))}
          </RadioGroup>
        );

      case "fill-blank":
      case "short-answer":
        return (
          <Textarea
            placeholder="Type your answer here..."
            value={(question.userAnswer as string) || ""}
            onChange={(e) => onAnswerChange(e.target.value)}
            id={`question-${currentQuestion}`}
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
            rows={4}
          />
        );

      default:
        return <p className="text-red-500">Unsupported question type</p>;
    }
  };

  return (
    <Card className="w-full shadow-md border border-gray-200">
      <CardContent className="p-6 space-y-6">
        {/* Question Header */}
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" className="text-gray-700 cursor-default">
            {currentQuestion}
          </Button>
          <h3 className="text-lg font-semibold text-gray-900">{question.question || "No question text"}</h3>
        </div>

        {/* Question Content */}
        <div>{renderQuestionContent()}</div>

        {/* Explanation */}
        {question.explanation && question.userAnswer !== undefined && (
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
