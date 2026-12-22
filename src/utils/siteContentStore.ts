import {
  LandmarkItem,
  NeighborhoodItem,
  NotableFigure,
  TimelineEvent,
  VideoItem,
} from '../types/content';

export interface HeroOverrides {
  kicker?: string;
  title?: string;
  lead?: string;
}

export interface SiteContentOverrides {
  landmarks: LandmarkItem[] | null;
  figures: NotableFigure[] | null;
  neighborhoods: NeighborhoodItem[] | null;
  timeline: TimelineEvent[] | null;
  videos: VideoItem[] | null;
  hero: HeroOverrides | null;
}

export const SITE_CONTENT_KEY = 'rk_site_content_v1';

export const EMPTY_SITE_CONTENT: SiteContentOverrides = {
  landmarks: null,
  figures: null,
  neighborhoods: null,
  timeline: null,
  videos: null,
  hero: null,
};

export function loadSiteContent(): SiteContentOverrides {
  try {
    const raw = localStorage.getItem(SITE_CONTENT_KEY);
    if (!raw) return { ...EMPTY_SITE_CONTENT };
    const parsed = JSON.parse(raw) as Partial<SiteContentOverrides>;
    return {
      landmarks: Array.isArray(parsed.landmarks) ? parsed.landmarks : null,
      figures: Array.isArray(parsed.figures) ? parsed.figures : null,
      neighborhoods: Array.isArray(parsed.neighborhoods) ? parsed.neighborhoods : null,
      timeline: Array.isArray(parsed.timeline) ? parsed.timeline : null,
      videos: Array.isArray(parsed.videos) ? parsed.videos : null,
      hero: parsed.hero && typeof parsed.hero === 'object' ? parsed.hero : null,
    };
  } catch {
    return { ...EMPTY_SITE_CONTENT };
  }
}

export function saveSiteContent(content: SiteContentOverrides): void {
  try {
    localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
  } catch {
    // ignore quota errors
  }
}

export function clearSiteContent(): void {
  try {
    localStorage.removeItem(SITE_CONTENT_KEY);
  } catch {
    // ignore storage errors
  }
}
