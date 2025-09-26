'use server';

/**
 * @fileOverview A Genkit flow for adapting the difficulty of cybersecurity scenarios based on player performance.
 *
 * - adaptScenarioDifficulty - A function that adjusts the difficulty of a scenario.
 * - AdaptScenarioDifficultyInput - The input type for the adaptScenarioDifficulty function.
 * - AdaptScenarioDifficultyOutput - The return type for the adaptScenarioDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptScenarioDifficultyInputSchema = z.object({
  playerScore: z
    .number()
    .describe('The current score of the player.'),
  scenarioTopic: z.string().describe('The topic of the current cybersecurity scenario.'),
  scenarioDifficulty: z
    .string()
    .describe('The current difficulty level of the scenario (e.g., easy, medium, hard).'),
});
export type AdaptScenarioDifficultyInput = z.infer<typeof AdaptScenarioDifficultyInputSchema>;

const AdaptScenarioDifficultyOutputSchema = z.object({
  adjustedDifficulty: z
    .string()
    .describe('The adjusted difficulty level of the next scenario.'),
  newScenarioTopic: z
    .string()
    .describe('The new topic for the next scenario, if the player is struggling.'),
});
export type AdaptScenarioDifficultyOutput = z.infer<typeof AdaptScenarioDifficultyOutputSchema>;

export async function adaptScenarioDifficulty(
  input: AdaptScenarioDifficultyInput
): Promise<AdaptScenarioDifficultyOutput> {
  return adaptScenarioDifficultyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptScenarioDifficultyPrompt',
  input: {schema: AdaptScenarioDifficultyInputSchema},
  output: {schema: AdaptScenarioDifficultyOutputSchema},
  prompt: `You are an AI that adapts the difficulty of cybersecurity scenarios in a game based on the player's performance.

  The player's current score is {{{playerScore}}}.
  The current scenario topic is {{{scenarioTopic}}} and the difficulty is {{{scenarioDifficulty}}}.

  Based on the player's score and the current scenario, determine whether to increase, decrease, or maintain the difficulty for the next scenario. Also, suggest a new scenario topic if the player seems to be struggling with the current topic.

  Consider these factors:
  - If the player's score is high, increase the difficulty.
  - If the player's score is low, decrease the difficulty or change the topic.
  - If the player's score is moderate, maintain the difficulty and topic.

  Provide the adjusted difficulty level and a new scenario topic if necessary. Return the response in JSON format.`,
});

const adaptScenarioDifficultyFlow = ai.defineFlow(
  {
    name: 'adaptScenarioDifficultyFlow',
    inputSchema: AdaptScenarioDifficultyInputSchema,
    outputSchema: AdaptScenarioDifficultyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
