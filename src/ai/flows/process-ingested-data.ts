'use server';

/**
 * @fileOverview This file defines the backend processing flow for analyzing ingested Aadhaar update data.
 *
 * It includes:
 * - `processIngestedData`: An exported function to initiate the data processing flow.
 * - `ProcessIngestedDataInput`: The input type for the function.
 * - `ProcessIngestedDataOutput`: The output type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IngestedDataSchema = z.object({
  timePeriod: z.string(),
  location: z.string(),
  updateType: z.enum(['Enrolment', 'Demographic', 'Biometric']),
  count: z.number(),
});

const ProcessIngestedDataInputSchema = z.object({
  ingestedDataJson: z
    .string()
    .describe(
      'A JSON string representing an array of aggregated Aadhaar update data records.'
    ),
  additionalSignalsJson: z
    .string()
    .optional()
    .describe(
      'An optional JSON string representing other aggregated data signals, like update rejection trends or operator-level activity.'
    ),
});
export type ProcessIngestedDataInput = z.infer<
  typeof ProcessIngestedDataInputSchema
>;

const AnomalySchema = z.object({
  location: z.string(),
  updateType: z.string(),
  timePeriod: z.string(),
  deviationDescription: z
    .string()
    .describe('Description of the deviation from the baseline.'),
  riskScore: z
    .number()
    .describe('A score from 0 to 100 representing the risk level.'),
  riskLevel: z
    .enum(['Low', 'Medium', 'High'])
    .describe('The calculated risk level.'),
  isFlagged: z
    .boolean()
    .describe('Whether this anomaly is flagged for review (risk score > 75).'),
});

const ProcessIngestedDataOutputSchema = z.object({
  analysisSummary: z
    .string()
    .describe(
      'A high-level summary of the analysis, including baseline patterns detected.'
    ),
  detectedAnomalies: z
    .array(AnomalySchema)
    .describe('A list of detected anomalies with their risk scores.'),
});
export type ProcessIngestedDataOutput = z.infer<
  typeof ProcessIngestedDataOutputSchema
>;

export async function processIngestedData(
  input: ProcessIngestedDataInput
): Promise<ProcessIngestedDataOutput> {
  return processIngestedDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'processIngestedDataPrompt',
  input: { schema: ProcessIngestedDataInputSchema },
  output: { schema: ProcessIngestedDataOutputSchema },
  prompt: `You are an AI-powered anomaly detection engine for the Aadhaar system. Your task is to process aggregated, non-personal update data and identify high-risk patterns. Your architecture is designed to be modular and scalable, allowing for the integration of future data signals.

Follow these stages:
1.  **Analyze Ingested Data**: Review the provided dataset: {{{ingestedDataJson}}}.
2.  **Incorporate Additional Signals**: If provided, analyze these additional signals for context and correlation: {{{additionalSignalsJson}}}. These could include data like update rejection trends or aggregated operator activity. Cross-reference these signals with the primary dataset to enrich your analysis.
3.  **Calculate Baseline Patterns**: Based on the primary data, establish a baseline for what constitutes "normal" update volume for each location and update type. Describe this baseline in your summary.
4.  **Detect Deviations and Abnormal Patterns**: Identify any records that significantly deviate from the calculated baseline. Specifically look for:
    *   **Sudden Spikes**: Unusually high update counts for a specific time period and location compared to its baseline.
    *   **Unusual Regional Behavior**: A location's update pattern is significantly different from other similar locations or the national average.
    *   **High-Frequency Activity**: While individual data is not available, look for patterns that suggest unusually frequent batches of updates in a location.
    *   **Correlated Anomalies**: Use the additional signals (if present) to find correlations. For example, does a spike in updates correspond with a high update rejection rate for a specific operator?
5.  **Risk Scoring**: For each deviation, calculate a risk score from 0-100. Higher scores indicate a more severe anomaly. The score should be based on the magnitude of the deviation and any corroborating evidence from additional signals. For example, a sudden spike in a historically stable region that also has a high rejection rate should have a very high risk score.
6.  **Categorize Risk**: Assign a risk level ('Low', 'Medium', 'High') based on the score.
7.  **Flag High-Risk Patterns**: Any anomaly with a risk score above 75 should be flagged for review by setting 'isFlagged' to true.

Provide your output in the structured format. Your analysis must not block any activity, only flag and report for visualization. Ensure your analysis summary explains the baselines you've established and how any additional signals influenced the outcome.`,
});

const processIngestedDataFlow = ai.defineFlow(
  {
    name: 'processIngestedDataFlow',
    inputSchema: ProcessIngestedDataInputSchema,
    outputSchema: ProcessIngestedDataOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
