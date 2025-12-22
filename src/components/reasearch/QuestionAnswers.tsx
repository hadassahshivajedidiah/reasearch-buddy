"use client";

import React from "react";

import { useDeepResearchStore } from "@/store/deepResearch";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const QuestionAnswers = () => {
  const {
    questions,
    currentQuestionIndex,
    answers,
    setAnswer,
    nextQuestion,
    prevQuestion,
  } = useDeepResearchStore();

  // Don't render if no questions
  if (questions.length === 0) return null;

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex] || "";
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const answeredCount = Object.keys(answers).filter((key) =>
    answers[Number(key)]?.trim()
  ).length;
  const allAnswered = answeredCount === questions.length;

  const handleAnswerChange = (value: string) => {
    setAnswer(currentQuestionIndex, value);
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      nextQuestion();
    }
  };

  const handlePrev = () => {
    if (!isFirstQuestion) {
      prevQuestion();
    }
  };

  const handleGenerateReport = () => {
    console.log("Generating report with answers:", answers);
    // TODO: Implement report generation
  };

  return (
    <div className="mt-2 flex w-[90vw] flex-col items-center gap-6 sm:w-[80vw] xl:w-[50vw]">
      {/* Progress indicator */}
      <div className="flex w-full items-center justify-between">
        <span className="text-muted-foreground text-sm">
          Question {currentQuestionIndex + 1} of {questions.length}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm">
            {answeredCount}/{questions.length} answered
          </span>
          {allAnswered && <CheckCircle2 className="h-4 w-4 text-green-500" />}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/5">
        <div
          className="from-primary to-primary/80 h-full rounded-full bg-linear-to-r transition-all duration-300"
          style={{
            width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Question card */}
      <div className="w-full rounded-2xl border border-black/10 bg-white/60 p-6 backdrop-blur-sm">
        <p className="text-foreground mb-4 text-lg font-medium">
          {typeof currentQuestion === "string"
            ? currentQuestion
            : currentQuestion.question}
        </p>
        <Textarea
          value={currentAnswer}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            handleAnswerChange(e.target.value)
          }
          placeholder="Type your answer here..."
          className="placeholder:text-muted-foreground/60 min-h-[120px] resize-none border-black/10 bg-white/40"
        />
      </div>

      {/* Navigation buttons */}
      <div className="flex w-full items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={isFirstQuestion}
          className="gap-2 rounded-full"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Button>

        {isLastQuestion ? (
          <Button
            onClick={handleGenerateReport}
            disabled={!allAnswered}
            className="from-primary to-primary/80 gap-2 rounded-full bg-linear-to-r"
          >
            Generate Report
            <CheckCircle2 className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleNext} className="gap-2 rounded-full">
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Question dots navigation */}
      <div className="flex gap-2">
        {questions.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              const store = useDeepResearchStore.getState();
              if (index < currentQuestionIndex) {
                for (let i = currentQuestionIndex; i > index; i--) {
                  store.prevQuestion();
                }
              } else {
                for (let i = currentQuestionIndex; i < index; i++) {
                  store.nextQuestion();
                }
              }
            }}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              index === currentQuestionIndex
                ? "bg-primary scale-125"
                : answers[index]?.trim()
                  ? "bg-primary/50"
                  : "bg-black/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionAnswers;
