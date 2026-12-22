export type ArticleCategory = 'أخبار' | 'مقالات' | 'فعاليات' | 'تراث';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: ArticleCategory;
  date: string; // YYYY-MM-DD
  author: string;
  imageUrl?: string;
  imageCaption?: string;
  sourceName?: string;
  sourceUrl?: string;
  featured?: boolean;
}

export interface TimelineEvent {
  period: string;
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface NotableFigure {
  id: string;
  index: string;
  name: string;
  role: string;
  period: string;
  bio: string;
  achievements: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  sourceName: string;
  sourceUrl: string;
}

export interface NeighborhoodItem {
  id: string;
  name: string;
  aliases: string[];
  description: string;
  highlights: string;
  mapQuery: string;
}

export interface MarketItem {
  id: string;
  index: string;
  name: string;
  type: string;
  location: string;
  description: string;
  mapQuery: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface LandmarkItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imageUrl?: string;
  imageAlt?: string;
  credit?: string;
  creditUrl?: string;
  locationNote: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  description: string;
  url: string;
}

export interface SourceEntry {
  index: number;
  title: string;
  type: 'معلومة تاريخية وجغرافية' | 'تغطية صحفية' | 'صورة فوتوغرافية' | 'خريطة' | 'مقطع مرئي';
  provider: string;
  licenseOrNote: string;
  url: string;
}

export interface FactPair {
  label: string;
  value: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface DataSourceState {
  articles: NewsArticle[];
  mode: 'local' | 'sheet' | 'fallback-after-error';
  sheetUrl: string;
  lastSyncedAt: string | null;
  errorMessage: string | null;
}

export type ServiceRequestType = 'شكوى' | 'طلب خدمة' | 'اقتراح' | 'استفسار';
export type ServiceRequestStatus = 'جديد' | 'تمت المراجعة' | 'مكتمل';

export interface ServiceSubmission {
  id: string;
  type: ServiceRequestType;
  subject: string;
  details: string;
  senderRole: string;
  rating: number; // 1-5
  createdAt: string; // ISO string
  status: ServiceRequestStatus;
}
