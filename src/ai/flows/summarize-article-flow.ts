'use server';
/**
 * @fileOverview AI agent to summarize constitutional articles.
 * - summarizeArticle - A function that summarizes a constitutional article.
 * - SummarizeArticleInput - The input type for the summarizeArticle function.
 * - SummarizeArticleOutput - The return type for the summarizeArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SummarizeArticleInputSchema = z.object({
  articleNumber: z.string().describe('The number of the constitutional article to summarize.'),
});
export type SummarizeArticleInput = z.infer<typeof SummarizeArticleInputSchema>;

const SummarizeArticleOutputSchema = z.object({
  rightsInvolved: z.string().describe('The fundamental rights discussed in the article.'),
  keyJudgments: z.array(z.object({
    caseName: z.string().describe('The name of the landmark case.'),
    impact: z.string().describe('A brief explanation of the case\'s impact.'),
  })).describe('List of key judgments related to the article.'),
  amendments: z.string().describe('Major amendments that affected the article.'),
  limitations: z.string().describe('Any limitations or state-specific exceptions.'),
});
export type SummarizeArticleOutput = z.infer<typeof SummarizeArticleOutputSchema>;

export async function summarizeArticle(input: SummarizeArticleInput): Promise<SummarizeArticleOutput> {
  return summarizeArticleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeArticlePrompt',
  input: {schema: SummarizeArticleInputSchema},
  output: {schema: SummarizeArticleOutputSchema},
  prompt: `Summarize Article {{articleNumber}} of the Indian Constitution.
  
  Include the following structured points:
  1.  **Rights Involved**: What fundamental rights are involved?
  2.  **Key Judgments**: Mention at least 2 landmark cases with a brief explanation of their impact.
  3.  **Amendments**: What major amendments affected it?
  4.  **Limitations**: Are there any limitations or state-specific exceptions?

  Format your response according to the SummarizeArticleOutputSchema.`,
});

const summarizeArticleFlow = ai.defineFlow(
  {
    name: 'summarizeArticleFlow',
    inputSchema: SummarizeArticleInputSchema,
    outputSchema: SummarizeArticleOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
