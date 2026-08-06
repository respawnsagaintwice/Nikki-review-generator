export interface SentimentData {
  score: number; // 0 to 100
  category: 'Positive' | 'Neutral' | 'Negative';
  keywords: string[];
  urgency?: 'Low' | 'Normal' | 'High';
  summary?: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  relativeTime: string;
  timestamp: string;
  text: string;
  sentiment: SentimentData;
  status: 'pending_approval' | 'scheduled' | 'responded';
  ownerResponse?: string;
  respondedAt?: string;
  scheduledTime?: string;
  suggestedResponses?: string[];
  viaDinerQR?: boolean;
}

export interface MascotConfig {
  welcomeUrl?: string;
  pointingUrl?: string;
  wavingUrl?: string;
}

export interface BusinessConfig {
  id: string;
  name: string;
  category: string;
  address: string;
  googlePlaceId?: string;
  googlePlaceUrl: string;
  logoUrl: string;
  bannerUrl: string;
  targetKeywords: string[];
  dinerPresetTags: string[];
  mascotConfig?: MascotConfig;
  autoResponseRules: {
    enabled: boolean;
    autoApprove5Star: boolean;
    delayHours: number;
    tonePreference: string;
    requireApprovalForLowRating: boolean;
  };
}

export interface DinerGeneratedReview {
  id: string;
  styleTitle: string;
  badge: string;
  text: string;
  tone: string;
  wordCount?: number;
}
