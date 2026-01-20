import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-alert-context.ts';
import '@/ai/flows/interpret-anomaly-patterns.ts';
import '@/ai/flows/process-ingested-data.ts';
