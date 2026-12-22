import { ServiceSubmission } from '../types/content';

export const STORAGE_COMPLAINTS_KEY = 'rk_service_submissions_v1';

export function loadSubmissions(): ServiceSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_COMPLAINTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ServiceSubmission[]) : [];
  } catch {
    return [];
  }
}

export function saveSubmissions(items: ServiceSubmission[]): void {
  try {
    localStorage.setItem(STORAGE_COMPLAINTS_KEY, JSON.stringify(items));
  } catch {
    // Storage restriction fallback
  }
}

export function formatSubmissionDate(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return iso;
  }
}
