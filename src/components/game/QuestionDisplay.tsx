'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { Question, Option } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type QuestionDisplayProps = {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  questionNumber: number;
  totalQuestions: number;
};

export default function QuestionDisplay({
  question,
  onAnswer,
  onNext,
  questionNumber,
  totalQuestions,
}: QuestionDisplayProps) {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; explanation: string } | null>(null);

  useEffect(() => {
    setSelectedOptionIndex(null);
    setFeedback(null);
  }, [question]);

  const handleOptionClick = (option: Option, index: number) => {
    if (selectedOptionIndex !== null) return;

    setSelectedOptionIndex(index);
    const isCorrect = option.isCorrect;
    
    let explanationText = option.explanation;
    if (!isCorrect) {
        const correctOption = question.options.find(opt => opt.isCorrect);
        explanationText = `The correct concept was: ${correctOption?.explanation || ''}`;
    }

    setFeedback({ correct: isCorrect, explanation: explanationText });
    onAnswer(isCorrect);
  };

  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-6 p-4 rounded-lg bg-background border border-primary/40">
        <p className="text-primary font-mono text-sm mb-2">SCENARIO {questionNumber}/{totalQuestions}:</p>
        <p className="text-foreground text-lg font-semibold mb-4">{question.scenario}</p>
        <p className="text-foreground/80 font-bold">{question.question}</p>
      </div>
      <div className="space-y-4">
        {question.options.map((option, index) => {
          const isSelected = selectedOptionIndex === index;
          const isCorrect = option.isCorrect;

          return (
            <Button
              key={index}
              variant="outline"
              className={cn(
                'h-auto w-full justify-start whitespace-normal p-4 text-left font-normal text-foreground/90 border-border hover:bg-accent hover:border-primary/60 transition-colors duration-200',
                selectedOptionIndex !== null && isCorrect && 'bg-success/20 border-success text-success-foreground',
                isSelected && !isCorrect && 'bg-destructive/20 border-destructive text-destructive-foreground'
              )}
              onClick={() => handleOptionClick(option, index)}
              disabled={selectedOptionIndex !== null}
            >
              <span className="mr-2 font-bold">{index + 1}.</span> {option.text}
            </Button>
          );
        })}
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mt-6"
          >
            <Alert variant={feedback.correct ? 'default' : 'destructive'} className={cn(
              feedback.correct ? 'bg-success/20 border-success text-success-foreground' : 'bg-destructive/20'
            )}>
              <AlertTitle className="font-bold">
                {feedback.correct ? 'ACCESS GRANTED! (+10 pts)' : 'wrong answer'}
              </AlertTitle>
              <AlertDescription>{feedback.explanation}</AlertDescription>
            </Alert>
             <div className="mt-4 text-center">
              <Button onClick={onNext} className="mt-4">NEXT</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
