export type RiskLevel = "low" | "medium" | "high" | "insufficient";

export type ClaimStatus = "unclaimed" | "pending" | "verified" | "rejected";

export type CampaignType =
  | "Story"
  | "Post"
  | "Reels"
  | "Çekiliş"
  | "Link paylaşımı"
  | "Diğer";

export type PaymentRange =
  | "0-1000 TL"
  | "1000-5000 TL"
  | "5000-15000 TL"
  | "15000+ TL";

export type EvidenceStatus = "none" | "uploaded" | "admin_verified";

export type ModerationStatus =
  | "pending"
  | "approved"
  | "moderation_required"
  | "rejected";

export type DisputeStatus =
  | "reviewing"
  | "insufficient_evidence"
  | "resolved"
  | "partially_verified"
  | "waiting_for_response";

export type AdminActionType =
  | "approve_review"
  | "reject_review"
  | "request_edit"
  | "verify_evidence"
  | "update_dispute_status"
  | "approve_claim"
  | "reject_claim"
  | "add_manual_note"
  | "update_score_weights";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "advertiser" | "account_owner" | "admin";
  createdAt: string;
}

export interface TrustScore {
  trustScore: number;
  audienceQualityScore: number;
  performanceScore: number;
  riskLevel: RiskLevel;
  reviewCount: number;
  verifiedReviewCount: number;
  disputeCount: number;
}

export interface AdAccount {
  id: string;
  username: string;
  displayName: string;
  category: string;
  followerCount: number;
  isClaimed: boolean;
  claimStatus: ClaimStatus;
  trustScore: number;
  audienceQualityScore: number;
  performanceScore: number;
  riskLevel: RiskLevel;
  verifiedExperienceCount: number;
  disputeCount: number;
  lastUpdatedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Review {
  id: string;
  accountId: string;
  advertiserName: string;
  campaignType: CampaignType;
  paymentRange: PaymentRange;
  campaignDate: string;
  wasPublished: boolean;
  wasOnTime: boolean;
  reportShared: boolean;
  dmCount?: number;
  saleCount?: number;
  satisfactionRating: 1 | 2 | 3 | 4 | 5;
  wouldWorkAgain: boolean;
  text: string;
  evidenceStatus: EvidenceStatus;
  moderationStatus: ModerationStatus;
  createdAt: string;
}

export interface ReviewEvidence {
  id: string;
  reviewId: string;
  fileName: string;
  fileType: string;
  status: EvidenceStatus;
  uploadedAt: string;
  verifiedAt?: string;
}

export interface Dispute {
  id: string;
  accountId: string;
  reviewId?: string;
  title: string;
  status: DisputeStatus;
  openedAt: string;
  updatedAt: string;
  summary: string;
}

export interface AccountClaim {
  id: string;
  accountId: string;
  requesterName: string;
  requesterEmail: string;
  status: ClaimStatus;
  createdAt: string;
  reviewedAt?: string;
}

export interface AudienceMetricSnapshot {
  id: string;
  accountId: string;
  followerCount: number;
  avgLikesLast12Posts: number;
  avgCommentsLast12Posts: number;
  storyViews?: number;
  last30DayGrowth?: number;
  turkeyAudienceRate?: number;
  hasInsightScreenshot: boolean;
  advertiserConversionSignal: "weak" | "limited" | "healthy";
  createdAt: string;
}

export interface AdminAction {
  id: string;
  adminId: string;
  actionType: AdminActionType;
  targetId: string;
  note: string;
  createdAt: string;
}
