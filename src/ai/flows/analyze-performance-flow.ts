'use server';
/**
 * @fileOverview Analyzes user performance data from courtroom simulations.
 *
 * - analyzePerformance - A function that analyzes user performance metrics.
 * - AnalyzePerformanceInput - The input type for the analyzePerformance function.
 * - AnalyzePerformanceOutput - The return type for the analyzePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePerformanceInputSchema = z.object({
  sessionCount: z.number().describe('Total number of simulation sessions completed.'),
  averageObjectionRate: z
    .number()
    .min(0)
    .max(1)
    .describe('The user\'s average objection success rate (0 to 1).'),
  proceduralErrors: z.number().describe('Total number of procedural errors made.'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('Average confidence score based on voice and posture analysis (0 to 1).'),
  clarityScore: z
    .number()
    .min(0)
    .max(1)
    .describe('Average speech clarity score (0 to 1).'),
});
export type AnalyzePerformanceInput = z.infer<
  typeof AnalyzePerformanceInputSchema
>;

const AnalyzePerformanceOutputSchema = z.object({
  overallScore: z
    .number()
    .min(0)
    .max(100)
    .describe('A holistic performance score from 0 to 100.'),
  strengths: z
    .array(z.string())
    .describe('A list of key strengths identified from the performance data.'),
  areasForImprovement: z
    .array(z.string())
    .describe('A list of actionable areas for improvement.'),
  suggestedFocus: z
    .string()
    .describe(
      'A single, primary area the user should focus on in their next session.'
    ),
});
export type AnalyzePerformanceOutput = z.infer<
  typeof AnalyzePerformanceOutputSchema
>;

export async function analyzePerformance(
  input: AnalyzePerformanceInput
): Promise<AnalyzePerformanceOutput> {
  return analyzePerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePerformancePrompt',
  input: {schema: AnalyzePerformanceInputSchema},
  output: {schema: AnalyzePerformanceOutputSchema},
  prompt: `You are an expert legal training coach analyzing a law student's performance in a virtual courtroom simulator. Based on the following metrics, provide a concise and constructive analysis.

Performance Data:
- Total Sessions: {{sessionCount}}
- Objection Success Rate: {{averageObjectionRate}}
- Total Procedural Errors: {{proceduralErrors}}
- Average Confidence (Voice/Posture): {{confidenceScore}}
- Average Speech Clarity: {{clarityScore}}

Your analysis should be formatted according to the AnalyzePerformanceOutputSchema. The feedback should be encouraging but direct, helping the user understand where they can grow. Calculate an overall score that reflects these metrics. For strengths and improvements, provide 2-3 bullet points. The suggested focus should be the most critical next step.`,
});

const analyzePerformanceFlow = ai.defineFlow(
  {
    name: 'analyzePerformanceFlow',
    inputSchema: AnalyzePerformanceInputSchema,
    outputSchema: AnalyzePerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
