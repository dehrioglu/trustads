import type { AdAccount, AudienceMetricSnapshot, Dispute, Review } from "@/lib/types";

export type AIOverallRiskLevel = "low" | "medium" | "high" | "unknown";

export type AIConfidenceLevel = "low" | "medium" | "high";

export type AIReviewModerationStatus = "safe" | "needs_review" | "risky";

export interface AIInfluencerRiskInput {
  account: AdAccount;
  reviews: Review[];
  disputes: Dispute[];
  metrics?: AudienceMetricSnapshot;
}

export interface AIInfluencerRiskAnalysis {
  overallRiskLevel: AIOverallRiskLevel;
  confidenceLevel: AIConfidenceLevel;
  trustSummary: string;
  audienceQualitySummary: string;
  performanceSummary: string;
  riskSignals: string[];
  positiveSignals: string[];
  missingDataWarnings: string[];
  recommendedActions: string[];
  legalDisclaimer: string;
}

export interface AIReviewModerationInput {
  text: string;
  hasEvidence?: boolean;
  accountUsername?: string;
}

export interface AIReviewModerationResult {
  moderationStatus: AIReviewModerationStatus;
  detectedIssues: string[];
  suggestedRewrite: string;
  explanation: string;
}

export interface AIScoreExplanation {
  scoreSummary: string;
  influentialSignals: string[];
  missingDataRequests: string[];
  advertiserWatchouts: string[];
}

export interface AIAccountAnalysisResult {
  analysis: AIInfluencerRiskAnalysis;
  scoreExplanation: AIScoreExplanation;
  advertiserSummary: string;
}

export interface AIProvider {
  analyzeInfluencerRisk(input: AIInfluencerRiskInput): Promise<AIInfluencerRiskAnalysis>;
  analyzeReviewText(input: AIReviewModerationInput): Promise<AIReviewModerationResult>;
  generateAdvertiserSummary(input: AIInfluencerRiskInput): Promise<string>;
  generateAdminModerationSuggestion(input: AIReviewModerationInput): Promise<string>;
}
