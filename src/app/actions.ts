'use server';

import { analyzeOutfitStyle } from "@/ai/flows/analyze-outfit-style";
import { enforceContentSafety } from "@/ai/flows/enforce-content-safety";
import type { AnalysisResult } from "@/types";

export interface FormState {
  success: boolean;
  result?: AnalysisResult;
  error?: string;
  errorType?: 'safety' | 'analysis';
}

export async function analyzeImageAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const photoDataUri = formData.get('photoDataUri') as string;
  const language = formData.get('language') as string || 'en';

  if (!photoDataUri) {
    return { success: false, error: 'No image data provided.' };
  }

  try {
    // 1. Enforce content safety
    const safetyResult = await enforceContentSafety({ photoDataUri });
    if (!safetyResult.isSafe) {
      return {
        success: false,
        error: safetyResult.safetyExplanation,
        errorType: 'safety',
      };
    }

    // 2. Analyze outfit style
    const analysisResult = await analyzeOutfitStyle({ photoDataUri, language });

    if (!analysisResult) {
      return {
        success: false,
        error: 'AI analysis failed to return a result.',
        errorType: 'analysis',
      };
    }
    
    return { success: true, result: analysisResult };
  } catch (e: any) {
    console.error(e);
    return { success: false, error: e.message || 'An unknown error occurred.', errorType: 'analysis' };
  }
}
