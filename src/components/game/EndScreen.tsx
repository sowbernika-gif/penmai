
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getPersonalizedTopics } from '@/app/actions';
import type { PlayerPerformance } from '@/lib/types';
import { motion } from 'framer-motion';

type EndScreenProps = {
  score: number;
  totalScore: number;
  onRestart: () => void;
  playerPerformance: PlayerPerformance;
};

export default function EndScreen({ score, totalScore, onRestart, playerPerformance }: EndScreenProps) {
  const [suggestedTopics, setSuggestedTopics] = useState<string[]>([]);
  const [loadingTopics, setLoadingTopics] = useState(true);

  const percentage = totalScore > 0 ? Math.round((score / totalScore) * 100) : 0;
  const correctAnswers = playerPerformance.filter(p => p.correct).length;
  const incorrectAnswers = playerPerformance.length - correctAnswers;

  useEffect(() => {
    const fetchTopics = async () => {
      setLoadingTopics(true);
      const topics = await getPersonalizedTopics(playerPerformance);
      setSuggestedTopics(topics);
      setLoadingTopics(false);
    };

    fetchTopics();
  }, [playerPerformance]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <h2 className="text-3xl text-primary font-bold mb-2 font-headline">SIMULATION COMPLETE</h2>
      <p className="text-muted-foreground mb-6">Your final score:</p>
      
      <div className="text-6xl font-bold text-foreground mb-8">{score} <span className="text-2xl text-muted-foreground">/ {totalScore} ({percentage}%)</span></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>How you measured up.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
             <p>Correct Answers: <span className="font-bold text-success">{correctAnswers}</span></p>
             <p>Incorrect Answers: <span className="font-bold text-destructive">{incorrectAnswers}</span></p>
          </CardContent>
        </Card>
        <Card>
           <CardHeader>
            <CardTitle>Areas for Improvement</CardTitle>
            <CardDescription>Our AI suggests focusing on these topics.</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingTopics ? (
                <p className="text-muted-foreground">Analyzing performance...</p>
            ) : (
              <div className="flex flex-wrap gap-2 justify-center">
                {suggestedTopics.length > 0 ? (
                  suggestedTopics.map((topic, index) => (
                    <Badge key={index} variant="secondary">{topic}</Badge>
                  ))
                ) : (
                  <p className="text-muted-foreground">Great job! No specific weaknesses detected.</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Button
        onClick={onRestart}
        className="px-8 py-3 h-auto bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:bg-primary/80 transition-colors duration-300 transform hover:scale-105"
      >
        [RESTART SIMULATION]
      </Button>
    </motion.div>
  );
}
