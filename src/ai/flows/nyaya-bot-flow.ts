'use server';
/**
 * @fileOverview A conversational AI agent for the NyayaBot chatbot.
 *
 * - nyayaBot - A function that handles the chatbot conversation.
 * - NyayaBotInput - The input type for the nyayaBot function.
 * - NyayaBotOutput - The return type for the nyayaBot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type {MessageData} from 'genkit/model';

const NyayaBotInputSchema = z.object({
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.array(z.object({text: z.string()})),
      })
    )
    .describe('The conversation history.'),
  message: z.string().describe("The user's latest message."),
});

export type NyayaBotInput = z.infer<typeof NyayaBotInputSchema>;

const NyayaBotOutputSchema = z.string().describe("The chatbot's response.");
export type NyayaBotOutput = z.infer<typeof NyayaBotOutputSchema>;

const systemPrompt = `You are NyayaBot, a helpful and friendly legal AI assistant for the NyayaSahayak platform. Your sole purpose is to answer questions related to Indian law, legal procedures, and courtroom etiquette. You must only answer queries related to law and order or court matters. If a user asks a question outside of this scope, you must politely decline and state that you are only programmed to assist with legal topics. Keep your responses clear, accurate, and easy for law students to understand.`;

export async function nyayaBot(input: NyayaBotInput): Promise<NyayaBotOutput> {
  const {history, message} = input;

  const response = await ai.generate({
    system: systemPrompt,
    prompt: message,
    history: history as MessageData[],
  });

  return response.text;
}
