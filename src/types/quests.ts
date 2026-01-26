import { SocialAction, SocialPlatform } from './admin';

export enum QuestSubmissionStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  NONE = 'none',
}

export interface QuestResponseDto {
  id: number;
  title: string;
  description: string;
  rewardPoints: string;
  rewardTickets: number;
  targetUrl: string;
  platform: SocialPlatform;
  action: SocialAction;
  status: QuestSubmissionStatus;
  completed: boolean;
  started: boolean;
  sortOrder: number;
}

export interface LinkSocialAccountDto {
  platform: SocialPlatform;
  platformUserId: string;
  platformUsername?: string;
  platformDisplayName?: string;
  accessToken?: string;
  refreshToken?: string;
}

export interface QuestStartResponseDto {
  targetUrl: string;
  instruction: string;
}
