'use client';

import { useState } from 'react';
import { questions } from '@/lib/questions';
import type { PlayerPerformance } from '@/lib/types';
import GameHeader from './GameHeader';
import StartScreen from './StartScreen';
import QuestionDisplay from './QuestionDisplay';
import EndScreen from './EndScreen';

type GameState = 'start' | 'playing' | 'end';

export default function GameContainer() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [score, setScore] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [playerPerformance, setPlayerPerformance] = useState<PlayerPerformance>([]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setCurrentQuestionIndex(0);
    setPlayerPerformance([]);
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 10);
    }
    
    setPlayerPerformance((prev) => [
      ...prev,
      { topic: questions[currentQuestionIndex].topic, correct: isCorrect },
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setGameState('end');
    }
  }

  const renderGameState = () => {
    switch (gameState) {
      case 'start':
        return <StartScreen onStart={startGame} totalQuestions={questions.length} />;
      case 'playing':
        return (
          <QuestionDisplay
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        );
      case 'end':
        return (
          <EndScreen
            score={score}
            totalScore={questions.length * 10}
            onRestart={startGame}
            playerPerformance={playerPerformance}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-3xl bg-card rounded-2xl shadow-2xl p-6 md:p-10 border border-primary/20">
      <GameHeader score={score} />
      <div id="game-content-area" className="mt-8">
        {renderGameState()}
      </div>
    </div>
  );
}
