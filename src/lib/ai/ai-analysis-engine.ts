import type {
  AIAccountAnalysisResult,
  AIInfluencerRiskInput,
  AIProvider,
  AIReviewModerationInput,
} from "@/lib/ai/ai-types";
import { mockAIProvider } from "@/lib/ai/mock-ai-provider";
import { createScoreExplanation } from "@/lib/ai/risk-explainer";

export function createAIAnalysisEngine(provider: AIProvider = mockAIProvider) {
  return {
    provider,

    async analyzeAccount(input: AIInfluencerRiskInput): Promise<AIAccountAnalysisResult> {
      const [analysis, advertiserSummary] = await Promise.all([
        provider.analyzeInfluencerRisk(input),
        provider.generateAdvertiserSummary(input),
      ]);

      return {
        analysis,
        advertiserSummary,
        scoreExplanation: createScoreExplanation(input),
      };
    },

    analyzeReview(input: AIReviewModerationInput) {
      return provider.analyzeReviewText(input);
    },

    generateAdminModerationSuggestion(input: AIReviewModerationInput) {
      return provider.generateAdminModerationSuggestion(input);
    },
  };
}

export const aiAnalysisEngine = createAIAnalysisEngine();
