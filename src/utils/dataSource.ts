import { DEFAULT_ARTICLES } from '../data/siteData';
import { ArticleCategory, DataSourceState, NewsArticle } from '../types/content';

export const STORAGE_ARTICLES_KEY = 'rk_articles_store_v1';
export const STORAGE_SHEET_URL_KEY = 'rk_sheet_csv_url_v1';

const VALID_CATEGORIES: ArticleCategory[] = ['أخبار', 'مقالات', 'فعاليات', 'تراث'];

function normalizeCategory(raw: string): ArticleCategory {
  const trimmed = raw.trim();
  if (VALID_CATEGORIES.includes(trimmed as ArticleCategory)) {
    return trimmed as ArticleCategory;
  }
  return 'أخبار';
}

export function loadLocalArticles(): NewsArticle[] {
  try {
    const raw = localStorage.getItem(STORAGE_ARTICLES_KEY);
    if (!raw) return [...DEFAULT_ARTICLES];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return [...DEFAULT_ARTICLES];
    return parsed as NewsArticle[];
  } catch {
    return [...DEFAULT_ARTICLES];
  }
}

export function saveLocalArticles(articles: NewsArticle[]): void {
  try {
    localStorage.setItem(STORAGE_ARTICLES_KEY, JSON.stringify(articles));
  } catch {
    // Storage quota or privacy mode fallback: ignore silently
  }
}

export function loadSheetUrl(): string {
  try {
    return localStorage.getItem(STORAGE_SHEET_URL_KEY) || '';
  } catch {
    return '';
  }
}

export function saveSheetUrl(url: string): void {
  try {
    localStorage.setItem(STORAGE_SHEET_URL_KEY, url.trim());
  } catch {
    // Ignore storage restriction
  }
}

/**
 * RFC-4180 compatible CSV parser supporting quoted fields, commas, and newlines.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(field);
        field = '';
      } else if (char === '\r' && next === '\n') {
        row.push(field);
        if (row.some((cell) => cell.trim() !== '')) rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (char === '\n' || char === '\r') {
        row.push(field);
        if (row.some((cell) => cell.trim() !== '')) rows.push(row);
        row = [];
        field = '';
      } else {
        field += char;
      }
    }
  }

  row.push(field);
  if (row.some((cell) => cell.trim() !== '')) rows.push(row);
  return rows;
}

export function convertCsvToArticles(csvText: string): NewsArticle[] {
  const rows = parseCsv(csvText);
  if (rows.length < 2) {
    throw new Error('ملف البيانات لا يحتوي على صفوف أخبار صالحة.');
  }

  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const idx = (name: string) => headers.indexOf(name.toLowerCase());

  const titleIdx = idx('title') >= 0 ? idx('title') : idx('العنوان');
  const summaryIdx = idx('summary') >= 0 ? idx('summary') : idx('الملخص');
  const contentIdx = idx('content') >= 0 ? idx('content') : idx('المحتوى');
  const categoryIdx = idx('category') >= 0 ? idx('category') : idx('التصنيف');
  const dateIdx = idx('date') >= 0 ? idx('date') : idx('التاريخ');
  const authorIdx = idx('author') >= 0 ? idx('author') : idx('الكاتب');
  const imageIdx = idx('imageurl') >= 0 ? idx('imageurl') : idx('الصورة');
  const sourceNameIdx = idx('sourcename') >= 0 ? idx('sourcename') : idx('المصدر');
  const sourceUrlIdx = idx('sourceurl') >= 0 ? idx('sourceurl') : idx('الرابط');
  const idIdx = idx('id');

  if (titleIdx < 0) {
    throw new Error('يجب أن يتضمن جدول Google Sheets عموداً باسم title أو العنوان.');
  }

  const articles: NewsArticle[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const title = (r[titleIdx] || '').trim();
    if (!title) continue;
    const summary = (summaryIdx >= 0 ? r[summaryIdx] : '').trim() || title;
    const content = (contentIdx >= 0 ? r[contentIdx] : '').trim() || summary;
    const rawCat = (categoryIdx >= 0 ? r[categoryIdx] : '').trim();
    const rawDate = (dateIdx >= 0 ? r[dateIdx] : '').trim();

    articles.push({
      id: (idIdx >= 0 ? r[idIdx] : '').trim() || `sheet-${i}-${Date.now()}`,
      title,
      summary,
      content,
      category: normalizeCategory(rawCat),
      date: /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
        ? rawDate
        : new Date().toISOString().slice(0, 10),
      author: (authorIdx >= 0 ? r[authorIdx] : '').trim() || 'هيئة التحرير',
      imageUrl: (imageIdx >= 0 ? r[imageIdx] : '').trim() || undefined,
      sourceName: (sourceNameIdx >= 0 ? r[sourceNameIdx] : '').trim() || 'Google Sheets',
      sourceUrl: (sourceUrlIdx >= 0 ? r[sourceUrlIdx] : '').trim() || undefined,
      featured: i === 1,
    });
  }

  if (articles.length === 0) {
    throw new Error('تعذر العثور على أي أخبار مكتملة داخل الملف الخارجي.');
  }

  return articles;
}

export async function fetchFromSheetOrFallback(
  sheetUrl: string,
  simulateFailure = false
): Promise<DataSourceState> {
  const localArticles = loadLocalArticles();
  const cleanUrl = sheetUrl.trim();

  if (!cleanUrl && !simulateFailure) {
    return {
      articles: localArticles,
      mode: 'local',
      sheetUrl: '',
      lastSyncedAt: new Date().toISOString(),
      errorMessage: null,
    };
  }

  try {
    if (simulateFailure) {
      throw new Error('تعذّر الوصول إلى مصدر البيانات الخارجي (محاكاة انقطاع الاتصال).');
    }

    const parsedUrl = new URL(cleanUrl);
    if (!['https:', 'http:'].includes(parsedUrl.protocol)) {
      throw new Error('الرابط المستخدم يجب أن يبدأ بـ https:// أو http://.');
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const response = await fetch(cleanUrl, { signal: controller.signal });
    window.clearTimeout(timer);

    if (!response.ok) {
      throw new Error(`فشل الاتصال بمصدر البيانات الخارجي (رمز الحالة: ${response.status}).`);
    }

    const contentType = response.headers.get('content-type') || '';
    const rawText = await response.text();

    let remoteArticles: NewsArticle[];
    if (contentType.includes('application/json') || rawText.trim().startsWith('[')) {
      const json = JSON.parse(rawText);
      if (!Array.isArray(json) || json.length === 0) {
        throw new Error('تنسيق JSON غير صالح أو فارغ.');
      }
      remoteArticles = json.map((item, idx) => ({
        id: String(item.id || `remote-${idx}`),
        title: String(item.title || '').trim(),
        summary: String(item.summary || item.title || '').trim(),
        content: String(item.content || item.summary || '').trim(),
        category: normalizeCategory(String(item.category || 'أخبار')),
        date: String(item.date || new Date().toISOString().slice(0, 10)),
        author: String(item.author || 'هيئة التحرير'),
        imageUrl: item.imageUrl ? String(item.imageUrl) : undefined,
        sourceName: item.sourceName ? String(item.sourceName) : 'Google Sheets',
        sourceUrl: item.sourceUrl ? String(item.sourceUrl) : undefined,
        featured: idx === 0,
      })).filter((a) => a.title.length > 0);
    } else {
      remoteArticles = convertCsvToArticles(rawText);
    }

    if (remoteArticles.length === 0) {
      throw new Error('المصدر الخارجي لا يحتوي على سجلات صالحة.');
    }

    return {
      articles: remoteArticles,
      mode: 'sheet',
      sheetUrl: cleanUrl,
      lastSyncedAt: new Date().toISOString(),
      errorMessage: null,
    };
  } catch (err) {
    const reason =
      err instanceof Error && err.name === 'AbortError'
        ? 'انتهت مهلة الاتصال بمصدر البيانات الخارجي.'
        : err instanceof Error
          ? err.message
          : 'حدث خطأ غير متوقع أثناء قراءة البيانات.';

    return {
      articles: localArticles,
      mode: 'fallback-after-error',
      sheetUrl: cleanUrl,
      lastSyncedAt: new Date().toISOString(),
      errorMessage: `${reason} تم تفعيل البديل المحلي تلقائياً لضمان استمرار عرض الأخبار.`,
    };
  }
}

export function formatArabicDate(isoDate: string): string {
  try {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(parsed);
  } catch {
    return isoDate;
  }
}
