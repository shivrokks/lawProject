// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview AI agent to validate evidence admissibility based on the Indian Evidence Act and Supreme Court rulings.
 *
 * - validateEvidenceAdmissibility - A function that handles the evidence admissibility validation process.
 * - ValidateEvidenceAdmissibilityInput - The input type for the validateEvidenceAdmissibility function.
 * - ValidateEvidenceAdmissibilityOutput - The return type for the validateEvidenceAdmissibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateEvidenceAdmissibilityInputSchema = z.object({
  evidenceDetails: z
    .string()
    .describe('Detailed description of the evidence to be validated.'),
});
export type ValidateEvidenceAdmissibilityInput = z.infer<
  typeof ValidateEvidenceAdmissibilityInputSchema
>;

const ValidateEvidenceAdmissibilityOutputSchema = z.object({
  isAdmissible: z
    .boolean()
    .describe('Whether the evidence is likely to be admissible.'),
  reasoning: z
    .string()
    .describe(
      'Explanation of the admissibility, referencing relevant sections of the Indian Evidence Act and Supreme Court rulings.'
    ),
  relevantSections: z
    .array(z.string())
    .describe(
      'List of relevant sections from the Indian Evidence Act applicable to the evidence.'
    ),
  relevantRulings: z
    .array(z.string())
    .describe(
      'List of relevant Supreme Court rulings applicable to the evidence.'
    ),
});
export type ValidateEvidenceAdmissibilityOutput = z.infer<
  typeof ValidateEvidenceAdmissibilityOutputSchema
>;

export async function validateEvidenceAdmissibility(
  input: ValidateEvidenceAdmissibilityInput
): Promise<ValidateEvidenceAdmissibilityOutput> {
  return validateEvidenceAdmissibilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateEvidenceAdmissibilityPrompt',
  input: {schema: ValidateEvidenceAdmissibilityInputSchema},
  output: {schema: ValidateEvidenceAdmissibilityOutputSchema},
  prompt: `You are an expert in Indian Evidence Law.

  Based on the provided evidence details, determine if the evidence is admissible in an Indian court of law.
  Provide a detailed explanation, referencing relevant sections of the Indian Evidence Act and any applicable Supreme Court rulings.

  Evidence Details: {{{evidenceDetails}}}

  Ensure that the output is formatted correctly.
  `,
});

const validateEvidenceAdmissibilityFlow = ai.defineFlow(
  {
    name: 'validateEvidenceAdmissibilityFlow',
    inputSchema: ValidateEvidenceAdmissibilityInputSchema,
    outputSchema: ValidateEvidenceAdmissibilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
