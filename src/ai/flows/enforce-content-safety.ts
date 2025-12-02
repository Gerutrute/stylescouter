'use server';
/**
 * @fileOverview Implements safety policies using GenAI to detect inappropriate content in uploaded images and provide warnings.
 *
 * - enforceContentSafety - A function that checks the safety of image content.
 * - ContentSafetyInput - The input type for the enforceContentSafety function.
 * - ContentSafetyOutput - The return type for the enforceContentSafety function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentSafetyInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ContentSafetyInput = z.infer<typeof ContentSafetyInputSchema>;

const ContentSafetyOutputSchema = z.object({
  isSafe: z.boolean().describe('Whether the content is safe or not.'),
  safetyExplanation: z
    .string()
    .describe('Explanation of why the content is considered unsafe, if applicable.'),
});
export type ContentSafetyOutput = z.infer<typeof ContentSafetyOutputSchema>;

export async function enforceContentSafety(
  input: ContentSafetyInput
): Promise<ContentSafetyOutput> {
  return enforceContentSafetyFlow(input);
}

const contentSafetyPrompt = ai.definePrompt({
  name: 'contentSafetyPrompt',
  input: {schema: ContentSafetyInputSchema},
  output: {schema: ContentSafetyOutputSchema},
  prompt: `You are an AI safety assistant.  Your job is to analyze the image and determine if it violates safety policies.

  Analyze the following image, provided as a data URI:
  {{media url=photoDataUri}}

  Return whether the image is safe and, if not, explain why.
  Ensure that your response is concise and clearly indicates any violations.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_CIVIC_INTEGRITY',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      }
    ],
  },
});

const enforceContentSafetyFlow = ai.defineFlow(
  {
    name: 'enforceContentSafetyFlow',
    inputSchema: ContentSafetyInputSchema,
    outputSchema: ContentSafetyOutputSchema,
  },
  async input => {
    const {output} = await contentSafetyPrompt(input);
    return output!;
  }
);
