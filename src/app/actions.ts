'use server';

import { personalizeLearningTopics } from '@/ai/flows/personalized-learning-topics';
import { questions } from '@/lib/questions';
import type { PlayerPerformance } from '@/lib/types';

export async function getPersonalizedTopics(performance: PlayerPerformance) {
  try {
    const availableTopics = [...new Set(questions.map((q) => q.topic))];
    if (performance.length === 0) {
      return [];
    }
    
    const result = await personalizeLearningTopics({
      pastPerformance: performance,
      availableTopics: availableTopics,
    });
    return result.suggestedTopics;
  } catch (error) {
    console.error('Error getting personalized topics:', error);
    // In case of an error with the AI flow, return an empty array.
    // The client will handle displaying an appropriate message.
    return [];
  }
}