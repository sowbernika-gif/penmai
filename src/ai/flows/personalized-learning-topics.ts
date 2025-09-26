'use server';

/**
 * @fileOverview An AI agent that tailors cybersecurity topics based on player performance.
 *
 * - personalizeLearningTopics - A function that personalizes learning topics based on the player's past performance.
 * - PersonalizeLearningTopicsInput - The input type for the personalizeLearningTopics function.
 * - PersonalizeLearningTopicsOutput - The return type for the personalizeLearningTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeLearningTopicsInputSchema = z.object({
  pastPerformance: z
    .array(z.object({
      topic: z.string().describe('The cybersecurity topic of the question.'),
      correct: z.boolean().describe('Whether the player answered correctly.'),
    }))
    .describe('An array of the player past performance data.'),
  availableTopics: z.array(z.string()).describe('An array of available cybersecurity topics to choose from.'),
});
export type PersonalizeLearningTopicsInput = z.infer<typeof PersonalizeLearningTopicsInputSchema>;

const PersonalizeLearningTopicsOutputSchema = z.object({
  suggestedTopics: z
    .array(z.string())
    .describe('An array of suggested cybersecurity topics tailored to the player weaknesses.'),
});
export type PersonalizeLearningTopicsOutput = z.infer<typeof PersonalizeLearningTopicsOutputSchema>;

export async function personalizeLearningTopics(input: PersonalizeLearningTopicsInput): Promise<PersonalizeLearningTopicsOutput> {
  return personalizeLearningTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeLearningTopicsPrompt',
  input: {schema: PersonalizeLearningTopicsInputSchema},
  output: {schema: PersonalizeLearningTopicsOutputSchema},
  prompt: `You are an expert cybersecurity learning facilitator. Based on a player past performance in a cybersecurity game, you will suggest topics for the player to focus on to improve their understanding.

Here is the player past performance:
{{#each pastPerformance}}
  - Topic: {{this.topic}}, Correct: {{this.correct}}
{{/each}}

Here are the available cybersecurity topics:
{{#each availableTopics}}
  - {{this}}
{{/each}}

Based on the player's past performance, suggest topics they should focus on to improve their understanding. Only return topics from the list of available topics. Limit the number of topics suggested to 3.
`, // Modified prompt
});

const personalizeLearningTopicsFlow = ai.defineFlow(
  {
    name: 'personalizeLearningTopicsFlow',
    inputSchema: PersonalizeLearningTopicsInputSchema,
    outputSchema: PersonalizeLearningTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
