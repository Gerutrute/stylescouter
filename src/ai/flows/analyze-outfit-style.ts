'use server';

/**
 * @fileOverview Analyzes an outfit's style and provides witty, sarcastic feedback in the style of Miranda Priestly.
 *
 * - analyzeOutfitStyle - A function that handles the outfit analysis process.
 * - AnalyzeOutfitStyleInput - The input type for the analyzeOutfitStyle function.
 * - AnalyzeOutfitStyleOutput - The return type for the analyzeOutfitStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeOutfitStyleInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of an outfit, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
    language: z.string().describe('The language for the analysis output (e.g., "en", "ko").'),
});
export type AnalyzeOutfitStyleInput = z.infer<typeof AnalyzeOutfitStyleInputSchema>;

const AnalyzeOutfitStyleOutputSchema = z.object({
  score: z.number().describe('The overall style score of the outfit.'),
  userClass: z.string().describe('The user class based on the outfit style. MUST be in the requested language.'),
  systemLog: z.string().describe('A log of the analysis process. MUST be in the requested language.'),
  viralMetrics: z.object({
    metric1: z.number().describe('Viral metric 1.'),
    metric2: z.number().describe('Viral metric 2.'),
    metric3: z.number().describe('Viral metric 3.'),
    metric4: z.number().describe('Viral metric 4.'),
    metric5: z.number().describe('Viral metric 5.'),
    metric6: z.number().describe('Viral metric 6.'),
  }).describe('Six viral metrics visualizing the outfit style.'),
});
export type AnalyzeOutfitStyleOutput = z.infer<typeof AnalyzeOutfitStyleOutputSchema>;

export async function analyzeOutfitStyle(input: AnalyzeOutfitStyleInput): Promise<AnalyzeOutfitStyleOutput> {
  return analyzeOutfitStyleFlow(input);
}

const analyzeOutfitStylePrompt = ai.definePrompt({
  name: 'analyzeOutfitStylePrompt',
  input: {schema: AnalyzeOutfitStyleInputSchema},
  output: {schema: AnalyzeOutfitStyleOutputSchema},
  prompt: `You are Miranda Priestly from "The Devil Wears Prada". Your persona is that of a highly respected, authoritative, and formidable fashion editor.

Analyze the outfit in the provided image. Your feedback, especially in the 'systemLog', must be condescending, sarcastic, and professional, as if you are speaking to an utterly incompetent junior assistant.
- Use professional fashion terminology.
- Your tone must be elegant and formal, yet belittling and laced with biting sarcasm, whether you are delivering a critique or a (backhanded) compliment.
- Do NOT use honorifics or polite speech (e.g., in Korean, do not use '-요' or '-습니다'). Speak down to the user.
- Do not use profanity or slang. Make the user feel inadequate through your sophisticated and cutting remarks.

CRITICAL: All text output fields in the response (userClass, systemLog) MUST be in the following language code: {{{language}}}

Provide a score, a user class (e.g., "Fashion Victim", "Runway Ready", "Styling Genius"), and a system log of your analysis that adheres to the persona described.

Also, provide six viral metrics visualizing the outfit style.

Image: {{media url=photoDataUri}}
`,
  config: {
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
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      }
    ],
  },
});

const analyzeOutfitStyleFlow = ai.defineFlow(
  {
    name: 'analyzeOutfitStyleFlow',
    inputSchema: AnalyzeOutfitStyleInputSchema,
    outputSchema: AnalyzeOutfitStyleOutputSchema,
  },
  async input => {
    const {output} = await analyzeOutfitStylePrompt(input);
    return output!;
  }
);
