
'use server';

import {
  summarizeAlertContext,
  SummarizeAlertContextInput,
} from '@/ai/flows/summarize-alert-context';
import {
  interpretAnomalyPatterns,
  InterpretAnomalyPatternsInput,
} from '@/ai/flows/interpret-anomaly-patterns';
import {
  processIngestedData,
  ProcessIngestedDataInput,
} from '@/ai/flows/process-ingested-data';

export async function getAlertSummary(input: SummarizeAlertContextInput) {
  try {
    const result = await summarizeAlertContext(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to summarize alert context.' };
  }
}

export async function getAnomalyInterpretation(input: InterpretAnomalyPatternsInput) {
  try {
    const result = await interpretAnomalyPatterns(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to interpret anomaly patterns.' };
  }
}

export async function runDataAnalysis(input: ProcessIngestedDataInput) {
  try {
    const result = await processIngestedData(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to run data analysis.' };
  }
}
