// Centralised types for the booking flow

export type ActivityType =
  | 'salon'        // 沙龙
  | 'share'        // 分享会
  | 'workshop'     // Workshop
  | 'business'     // 企业交流
  | 'other';       // 其他

export interface ActivityTypeMeta {
  id: ActivityType;
  label: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  ratio: 'wide' | 'tall' | 'square';
}

export interface SpaceFeature {
  icon: 'Sparkles' | 'Wrench' | 'Briefcase' | 'Users';
  title: string;
  subtitle: string;
  description: string;
}

export interface BookingFormValues {
  date: string;          // ISO date YYYY-MM-DD
  type: ActivityType;
  people: number;
  name: string;
  organisation: string;
  contact: string;
  eventName: string;
  eventIntro: string;
}

export interface BookingSubmission extends BookingFormValues {
  id: string;            // GEEK1903-YYYYMMDD-XXX
  submittedAt: string;   // ISO datetime
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
}
