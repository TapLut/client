export enum SocialPlatform {
  TWITTER = 'twitter',
  YOUTUBE = 'youtube',
  INSTAGRAM = 'instagram',
}

export enum SocialAction {
  // Twitter actions
  FOLLOW = 'follow',
  LIKE = 'like',
  RETWEET = 'retweet',
  // YouTube actions
  SUBSCRIBE = 'subscribe',
  LIKE_VIDEO = 'like_video',
  // Instagram actions
  FOLLOW_IG = 'follow_ig',
  LIKE_POST = 'like_post',
}

export enum VerificationMethod {
  OAUTH_API = 'oauth_api',
  SCREENSHOT_OCR = 'screenshot_ocr',
  MANUAL_REVIEW = 'manual_review',
}

export enum CampaignType {
  AWARENESS = 'awareness',
  ENGAGEMENT = 'engagement',
  LEAD = 'lead',
}

export enum CampaignStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface CreateCampaignDto {
  name: string;
  companyName: string;
  description?: string;
  companyLogoUrl?: string;
  companyWebsite?: string;
  campaignType: CampaignType;
  platform: SocialPlatform;
  targetAccounts: any[];
  totalBudget: number;
  costPerAction: number;
  rewardPointsPerAction: string;
}

export interface SponsorCampaign {
  id: number;
  name: string;
  description: string | null;
  companyName: string;
  companyLogoUrl: string | null;
  companyWebsite: string | null;
  campaignType: CampaignType;
  platform: SocialPlatform;
  totalBudget: number;
  spentBudget: number;
  costPerAction: number;
  rewardPointsPerAction: string;
  maxTotalActions: number | null;
  completedActions: number;
  status: CampaignStatus;
  startsAt: string | null;
  endsAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateQuestDto {
  campaignId: number;
  platform: SocialPlatform;
  action: SocialAction;
  title: string;
  description?: string;
  targetAccount: string;
  targetContentId?: string;
  targetUrl: string;
  rewardPoints: string;
  rewardTickets: number;
  verificationMethod: VerificationMethod;
  sortOrder: number;
}

export interface SocialQuest {
  id: number;
  title: string;
  description: string | null;
  platform: SocialPlatform;
  action: SocialAction;
  targetAccount: string;
  targetUrl: string;
  targetContentId: string | null;
  verificationMethod: VerificationMethod;
  allowScreenshotFallback: boolean;
  rewardPoints: string;
  rewardTickets: number;
  dailyLimit: number | null;
  totalLimit: number | null;
  currentCompletions: number;
  isActive: boolean;
  startsAt: string | null;
  expiresAt: string | null;
  campaignId: number | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}
