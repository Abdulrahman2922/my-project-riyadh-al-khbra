import { LangCode } from '../i18n/translations';

export type MersalSection =
  | 'none'
  | 'news'
  | 'landmarks'
  | 'figures'
  | 'neighborhoods'
  | 'history'
  | 'overview'
  | 'video'
  | 'services';

export interface MersalApiMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface MersalChatResult {
  ok: boolean;
  reply?: string;
  followUps?: string[];
  section?: MersalSection;
  modelUsed?: string;
  error?: string;
  status: number;
}

const VALID_SECTIONS: readonly MersalSection[] = [
  'none',
  'news',
  'landmarks',
  'figures',
  'neighborhoods',
  'history',
  'overview',
  'video',
  'services',
];

export const SECTION_LINKS: Record<
  Exclude<MersalSection, 'none'>,
  { href: string; labels: Record<LangCode, string> }
> = {
  news: {
    href: '#news',
    labels: {
      ar: 'الانتقال إلى الأخبار والمقالات',
      en: 'Open News & Articles',
      ur: 'خبریں اور مضامین دیکھیں',
      fa: 'رفتن به اخبار و مقالات',
    },
  },
  landmarks: {
    href: '#landmarks',
    labels: {
      ar: 'استكشف المعالم والتراث',
      en: 'Explore Landmarks & Heritage',
      ur: 'مقامات اور ورثہ دیکھیں',
      fa: 'مشاهده جاذبه‌ها و میراث',
    },
  },
  figures: {
    href: '#figures',
    labels: {
      ar: 'الانتقال إلى أبرز الشخصيات',
      en: 'View Notable Figures',
      ur: 'نمایاں شخصیات دیکھیں',
      fa: 'مشاهده شخصیت‌های برجسته',
    },
  },
  neighborhoods: {
    href: '#neighborhoods',
    labels: {
      ar: 'افتح خريطة الأحياء التسعة',
      en: 'Open Neighborhoods Map',
      ur: 'محلوں کا نقشہ کھولیں',
      fa: 'باز کردن نقشه محله‌ها',
    },
  },
  history: {
    href: '#history',
    labels: {
      ar: 'تصفح تاريخ رياض الخبراء',
      en: 'Browse Historical Timeline',
      ur: 'ریاض الخبراء کی تاریخ دیکھیں',
      fa: 'مشاهده تاریخچه ریاض الخبراء',
    },
  },
  overview: {
    href: '#overview',
    labels: {
      ar: 'عرض نبذة المحافظة والموقع',
      en: 'View Governorate Overview',
      ur: 'تعارف اور محل وقوع دیکھیں',
      fa: 'مشاهده معرفی شهرستان',
    },
  },
  video: {
    href: '#video',
    labels: {
      ar: 'مشاهدة المقاطع الوثائقية',
      en: 'Watch Documentaries',
      ur: 'دستاویزی ویڈیوز دیکھیں',
      fa: 'تماشای مستندها',
    },
  },
  services: {
    href: '#services',
    labels: {
      ar: 'الانتقال إلى نموذج الخدمات والشكاوى',
      en: 'Open Services & Feedback Form',
      ur: 'خدمات اور شکایت فارم کھولیں',
      fa: 'باز کردن فرم خدمات و شکایات',
    },
  },
};

const SPECIFIC_ERRORS: Record<
  LangCode,
  {
    notFound: string;
    sessionExpired: string;
    timeout: string;
    offline: string;
  }
> = {
  ar: {
    notFound:
      'خادم مرسال الخبراء غير متاح على هذا الرابط. افتح رابط الموقع المنشور الكامل ثم جرّب مرة أخرى.',
    sessionExpired: 'انتهت جلسة المتصفح مؤقتاً. أعد تحميل الصفحة ثم جرّب مرة أخرى.',
    timeout: 'استغرق الرد وقتاً أطول من المعتاد. اضغط «إعادة المحاولة».',
    offline: 'تعذّر الاتصال بالخادم. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.',
  },
  en: {
    notFound:
      'The Mersal Al-Khabra server endpoint is unavailable on this URL. Open the full published site URL and try again.',
    sessionExpired: 'Your browser session expired. Please refresh the page and try again.',
    timeout: 'The reply took longer than expected. Please tap Retry.',
    offline: 'Could not reach the server. Check your internet connection and try again.',
  },
  ur: {
    notFound:
      'اس لنک پر مرسال الخبراء کا سرور دستیاب نہیں۔ براہ کرم مکمل شائع شدہ ویب سائٹ کھولیں۔',
    sessionExpired: 'براؤزر سیشن ختم ہو گیا ہے۔ صفحہ ریفریش کریں اور دوبارہ کوشش کریں۔',
    timeout: 'جواب میں زیادہ وقت لگ گیا۔ دوبارہ کوشش کریں۔',
    offline: 'سرور سے رابطہ نہیں ہو سکا۔ انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔',
  },
  fa: {
    notFound:
      'سرور مرسال الخبراء در این نشانی در دسترس نیست. لطفاً نشانی کامل سایت منتشرشده را باز کنید.',
    sessionExpired: 'نشست مرورگر منقضی شده است. صفحه را تازه‌سازی کنید و دوباره تلاش کنید.',
    timeout: 'پاسخ‌دهی بیش از حد معمول طول کشید. لطفاً دوباره تلاش کنید.',
    offline: 'ارتباط با سرور برقرار نشد. اینترنت خود را بررسی کنید و دوباره تلاش کنید.',
  },
};

function tryParseJson(raw: string): {
  reply?: string;
  followUps?: unknown;
  section?: unknown;
  modelUsed?: string;
  error?: string;
} | null {
  const trimmed = raw.trim();
  if (!trimmed || (!trimmed.startsWith('{') && !trimmed.startsWith('['))) {
    return null;
  }
  try {
    return JSON.parse(trimmed) as {
      reply?: string;
      followUps?: unknown;
      section?: unknown;
      modelUsed?: string;
      error?: string;
    };
  } catch {
    return null;
  }
}

export async function sendMersalMessage(
  messages: MersalApiMessage[],
  lang: LangCode,
  fallbackError: string
): Promise<MersalChatResult> {
  const spec = SPECIFIC_ERRORS[lang] || SPECIFIC_ERRORS.ar;

  const attemptOnce = async (): Promise<MersalChatResult> => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch('/api/bulbul/chat', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ messages, lang }),
        signal: controller.signal,
      });

      const rawText = await res.text().catch(() => '');
      const parsed = tryParseJson(rawText);

      if (res.ok && parsed?.reply) {
        const followUps = Array.isArray(parsed.followUps)
          ? parsed.followUps
              .filter((x): x is string => typeof x === 'string' && x.trim().length > 1)
              .slice(0, 3)
          : [];
        const section: MersalSection =
          typeof parsed.section === 'string' &&
          VALID_SECTIONS.includes(parsed.section as MersalSection)
            ? (parsed.section as MersalSection)
            : 'none';

        return {
          ok: true,
          reply: parsed.reply,
          followUps,
          section,
          modelUsed: parsed.modelUsed,
          status: res.status,
        };
      }

      if (parsed?.error) {
        return { ok: false, error: parsed.error, status: res.status };
      }

      if (res.status === 404 || res.status === 405) {
        return { ok: false, error: spec.notFound, status: res.status };
      }

      if (res.redirected || res.status === 401 || res.status === 403) {
        return { ok: false, error: spec.sessionExpired, status: res.status };
      }

      return { ok: false, error: fallbackError, status: res.status };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return { ok: false, error: spec.timeout, status: 408 };
      }
      return { ok: false, error: spec.offline, status: 0 };
    } finally {
      window.clearTimeout(timer);
    }
  };

  let result = await attemptOnce();
  if (
    !result.ok &&
    (result.status === 0 ||
      result.status === 408 ||
      result.status === 429 ||
      result.status >= 500)
  ) {
    await new Promise((r) => window.setTimeout(r, 400));
    result = await attemptOnce();
  }

  if (!result.ok) {
    console.error('[Mersal]', { status: result.status, error: result.error });
  }

  return result;
}
