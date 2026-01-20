'use server';

/**
 * @fileOverview This file defines a Genkit flow for interpreting complex anomaly patterns in aggregated Aadhaar data.
 *
 * It includes:
 * - `interpretAnomalyPatterns`: An exported function to initiate the anomaly interpretation flow.
 * - `InterpretAnomalyPatternsInput`: The input type for the `interpretAnomalyPatterns` function.
 * - `InterpretAnomalyPatternsOutput`: The output type for the `interpretAnomalyPatterns` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterpretAnomalyPatternsInputSchema = z.object({
  anomalyData: z.string().describe('Aggregated anomaly data as a JSON string.'),
  contextualInformation: z.string().describe('Any contextual information relevant to the anomaly, such as recent policy changes or events.'),
});
export type InterpretAnomalyPatternsInput = z.infer<typeof InterpretAnomalyPatternsInputSchema>;

const InterpretAnomalyPatternsOutputSchema = z.object({
  interpretation: z.string().describe('A detailed interpretation of the anomaly pattern, including potential causes and implications.'),
  riskAssessment: z.string().describe('An assessment of the risk associated with the anomaly pattern.'),
  recommendations: z.string().describe('Recommendations for further investigation or action.'),
});
export type InterpretAnomalyPatternsOutput = z.infer<typeof InterpretAnomalyPatternsOutputSchema>;

export async function interpretAnomalyPatterns(input: InterpretAnomalyPatternsInput): Promise<InterpretAnomalyPatternsOutput> {
  return interpretAnomalyPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interpretAnomalyPatternsPrompt',
  input: {schema: InterpretAnomalyPatternsInputSchema},
  output: {schema: InterpretAnomalyPatternsOutputSchema},
  prompt: `You are an expert data analyst specializing in interpreting anomaly patterns in aggregated Aadhaar data.

You will receive aggregated anomaly data and any relevant contextual information.

Based on this information, provide a detailed interpretation of the anomaly pattern, including potential causes and implications, assess the risk associated with the anomaly pattern, and provide recommendations for further investigation or action.

Anomaly Data: {{{anomalyData}}}
Contextual Information: {{{contextualInformation}}}

Output your reasoning, risk assessment and recommendations as structured sentences.`,
});

const interpretAnomalyPatternsFlow = ai.defineFlow(
  {
    name: 'interpretAnomalyPatternsFlow',
    inputSchema: InterpretAnomalyPatternsInputSchema,
    outputSchema: InterpretAnomalyPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
