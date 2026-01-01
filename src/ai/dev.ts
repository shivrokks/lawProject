import { config } from 'dotenv';
config();

import '@/ai/flows/validate-evidence-admissibility.ts';
import '@/ai/flows/suggest-objections.ts';
import '@/ai/flows/simulate-witness-behavior.ts';
import '@/ai/flows/summarize-article-flow.ts';
import '@/ai/flows/text-to-speech-flow.ts';
import '@/ai/flows/nyaya-bot-flow.ts';
import '@/ai/flows/analyze-performance-flow.ts';
