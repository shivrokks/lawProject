'use server';
/**
 * @fileOverview Simulates witness behavior based on a 5-dimensional personality matrix.
 *
 * - simulateWitnessBehavior - A function that simulates witness behavior.
 * - SimulateWitnessBehaviorInput - The input type for the simulateWitnessBehavior function.
 * - SimulateWitnessBehaviorOutput - The return type for the simulateWitnessBehavior function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateWitnessBehaviorInputSchema = z.object({
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('A value between 0 and 1 indicating how confident the witness is (0 = not confident, 1 = very confident).'),
  aggression: z
    .number()
    .min(0)
    .max(1)
    .describe('A value between 0 and 1 indicating how aggressive the witness is (0 = passive, 1 = very aggressive).'),
  nervousness: z
    .number()
    .min(0)
    .max(1)
    .describe('A value between 0 and 1 indicating how nervous the witness is (0 = calm, 1 = highly nervous).'),
  truthfulness: z
    .number()
    .min(0)
    .max(1)
    .describe('A value between 0 and 1 indicating how truthful the witness is (0 = not truthful, 1 = very truthful).'),
  expertise: z
    .string()
    .describe('A description of the witnesss subject matter expertise.'),
  culturalContext: z.string().describe('The cultural background of the witness.'),
  question: z.string().describe('The question being asked to the witness.'),
});
export type SimulateWitnessBehaviorInput = z.infer<
  typeof SimulateWitnessBehaviorInputSchema
>;

const SimulateWitnessBehaviorOutputSchema = z.object({
  witnessResponse: z.string().describe('The simulated response of the witness.'),
});
export type SimulateWitnessBehaviorOutput = z.infer<
  typeof SimulateWitnessBehaviorOutputSchema
>;

export async function simulateWitnessBehavior(
  input: SimulateWitnessBehaviorInput
): Promise<SimulateWitnessBehaviorOutput> {
  return simulateWitnessBehaviorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateWitnessBehaviorPrompt',
  input: {schema: SimulateWitnessBehaviorInputSchema},
  output: {schema: SimulateWitnessBehaviorOutputSchema},
  prompt: `You are simulating the behavior of a witness in a courtroom setting.

The witness has the following emotional state and characteristics:
- Confidence: {{confidence}} (a value from 0 for anxious/unsure to 1 for highly confident).
- Aggression: {{aggression}} (a value from 0 for passive/cooperative to 1 for assertive/hostile).
- Nervousness: {{nervousness}} (a value from 0 for calm to 1 for highly anxious/fidgety).
- Truthfulness: {{truthfulness}} (a value from 0 for deceptive to 1 for completely truthful).
- Expertise: {{expertise}}
- Cultural Context: {{culturalContext}}

Use these traits to influence the tone, word choice, length of response, and non-verbal cues (like pausing or stammering) in the witness's answer. Given these characteristics, respond to the following question as the witness would:

Question: {{question}}`,
});

const simulateWitnessBehaviorFlow = ai.defineFlow(
  {
    name: 'simulateWitnessBehaviorFlow',
    inputSchema: SimulateWitnessBehaviorInputSchema,
    outputSchema: SimulateWitnessBehaviorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
