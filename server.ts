import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

type SupportedLang = 'ar' | 'en' | 'ur' | 'fa';
type MersalSection =
  | 'none'
  | 'news'
  | 'landmarks'
  | 'figures'
  | 'neighborhoods'
  | 'history'
  | 'overview'
  | 'video'
  | 'services';

const SUPPORTED_LANGS: readonly SupportedLang[] = ['ar', 'en', 'ur', 'fa'];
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

function normalizeLang(value: unknown): SupportedLang {
  if (typeof value === 'string' && SUPPORTED_LANGS.includes(value as SupportedLang)) {
    return value as SupportedLang;
  }
  return 'ar';
}

function normalizeSection(value: unknown): MersalSection {
  if (typeof value === 'string' && VALID_SECTIONS.includes(value as MersalSection)) {
    return value as MersalSection;
  }
  return 'none';
}

const ERROR_MESSAGES: Record<
  SupportedLang,
  {
    empty: string;
    missingKey: string;
    emptyReply: string;
    rateLimit: string;
    auth: string;
    generic: string;
  }
> = {
  ar: {
    empty: 'يرجى كتابة سؤالك أو طلبك لمرسال الخبراء أولاً.',
    missingKey: 'خدمة مرسال الخبراء غير متاحة حالياً لأن مفتاح الخدمة غير مهيأ على الخادم.',
    emptyReply: 'لم يتمكن مرسال الخبراء من صياغة رد واضح هذه المرة، جرّب إعادة صياغة سؤالك.',
    rateLimit: 'مرسال الخبراء عليه ضغط طلبات الآن، انتظر لحظة وجرّب مرة ثانية.',
    auth: 'تعذّر التحقق من صلاحية خدمة الذكاء الاصطناعي حالياً.',
    generic: 'حدث خطأ مؤقت أثناء التواصل مع مرسال الخبراء، حاول مرة ثانية.',
  },
  en: {
    empty: 'Please type your question or request for Mersal Al-Khabra first.',
    missingKey: 'Mersal Al-Khabra is currently unavailable because the server API key is not configured.',
    emptyReply: 'Mersal Al-Khabra could not form a clear reply this time. Please try rephrasing your question.',
    rateLimit: 'Mersal Al-Khabra is receiving many requests right now. Please wait a moment and try again.',
    auth: 'Unable to verify AI service credentials right now.',
    generic: 'A temporary error occurred while contacting Mersal Al-Khabra. Please try again.',
  },
  ur: {
    empty: 'براہ کرم پہلے مرسال الخبراء کے لیے اپنا سوال یا درخواست لکھیں۔',
    missingKey: 'سرور پر API کلید ترتیب نہ ہونے کی وجہ سے مرسال الخبراء اس وقت دستیاب نہیں ہے۔',
    emptyReply: 'مرسال الخبراء اس بار واضح جواب تیار نہیں کر سکا، براہ کرم اپنا سوال دوبارہ لکھیں۔',
    rateLimit: 'اس وقت مرسال الخبراء پر بہت زیادہ درخواستیں آ رہی ہیں، کچھ لمحے بعد دوبارہ کوشش کریں۔',
    auth: 'اس وقت اے آئی سروس کی تصدیق ممکن نہیں۔',
    generic: 'مرسال الخبراء سے رابطے کے دوران عارضی خرابی پیش آئی، دوبارہ کوشش کریں۔',
  },
  fa: {
    empty: 'لطفاً ابتدا سؤال یا درخواست خود را برای مرسال الخبراء بنویسید.',
    missingKey: 'سرویس مرسال الخبراء در حال حاضر در دسترس نیست چون کلید سرور تنظیم نشده است.',
    emptyReply: 'مرسال الخبراء این بار نتوانست پاسخ روشنی بسازد؛ لطفاً سؤال خود را دوباره بنویسید.',
    rateLimit: 'درخواست‌ها برای مرسال الخبراء زیاد است؛ لحظه‌ای صبر کنید و دوباره امتحان کنید.',
    auth: 'در حال حاضر امکان تأیید دسترسی سرویس هوش مصنوعی وجود ندارد.',
    generic: 'خطای موقتی در ارتباط با مرسال الخبراء رخ داد؛ لطفاً دوباره تلاش کنید.',
  },
};

const MERSAL_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string' },
    followUps: {
      type: 'array',
      items: { type: 'string' },
    },
    section: {
      type: 'string',
      enum: VALID_SECTIONS,
    },
  },
  required: ['reply', 'followUps', 'section'],
};

const KNOWLEDGE_BASE = `Verified facts about Riyad Al-Khabra Governorate / محافظة رياض الخبراء (Al-Qassim Region, Saudi Arabia). Preserve exact Arabic proper-noun spellings (محمية الناصرية, وادي الرمة, بلدة الخبراء التراثية, جادة الخبراء, رياض الخبراء — NEVER misspell as "رياض الخضراء" or "النصرية").

- Geography & Overview: Western Al-Qassim Region, Saudi Arabia. Estimated area: ~1,707 km². Elevation: ~654 m above sea level. Distances: ~74 km west of Buraidah (بريدة), ~46 km from Unaizah (عنيزة), ~15 km from Ar Rass (الرس). Connected via Al-Qassim–Madinah Expressway.
- Global Recognition: Accredited WHO Healthy City (مدينة صحية من منظمة الصحة العالمية — 2019 / 1440 AH) and member of UNESCO Global Network of Learning Cities (مدينة التعلّم).
- Historical Timeline:
  * Old town of Al-Khabra (الخبراء) founded ~1115–1140 AH by آل عفالق من قحطان on the north bank of Wadi Al-Rummah; Three Centuries Monument marks 1139 AH / 1727 CE (معلم ثلاثة قرون).
  * Growth of رياض الخبراء westward around ~1275 AH (1858 CE).
  * Historic Al-Uqdah wall (سور العقدة) built in 1333 AH (1915 CE) with 4 gates: الباب القبلي، باب مكة، باب المحمل (عنيزة)، باب الشعفة.
  * Sheikh Hassan bin Sultan Al-Sultan (الشيخ حسن بن سلطان السلطان) served as Amir from 1398 to 1434 AH.
  * Governor Fahad bin Hassan Al-Sultan (فهد بن حسن السلطان) has served since 2013, overseeing the WHO Healthy City & UNESCO Learning City milestones.
- Notable Figures:
  * Sheikh Mohammed bin Ibrahim Al-Khudair (الشيخ محمد بن إبراهيم الخضير، 1926–2023), born in حي النفيد; pioneer of private education and charitable endowments (~30% of his shares in waqf). Founded مجمع الخضير التعليمي وثانوية الموهوبين، مركز الأمير سلطان الحضاري (1419 AH)، مجمع محمد الخضير النسائي الخيري (1423 AH)، معهد العمارة والإنشاء (1425 AH).
  * Governor Fahad bin Hassan Al-Sultan (فهد بن حسن السلطان، منذ 2013): led municipal development, quality-of-life, WHO Healthy City & UNESCO Learning City recognition.
- 9 Neighborhoods (الأحياء التسعة):
  1. حي الغزّان (Al-Ghazzan)
  2. حي الحزم (Al-Hazm)
  3. حي القدسين (Al-Qudsain)
  4. حي فيد النهضة / النهضة (Faid Al-Nahda)
  5. حي التعاون (Al-Taawun)
  6. حي القدس (Al-Quds)
  7. حي النزهة (Al-Nuzha)
  8. حي اليرموك (Al-Yarmouk)
  9. حي الطيبة (Al-Taybah)
  NOTE: Never invent exact street boundaries or compass coordinates if unverified — point the visitor to the site's interactive neighborhoods map (#neighborhoods) or Google Maps.
- Top Landmarks & Tourism:
  * بلدة الخبراء التراثية (Al-Khabra Heritage Village): over 400 restored mud-brick houses, circular urban layout, 4 gates, and سوق المجلس traditional market.
  * محمية الناصرية للنباتات البرية (Al-Naseryh Reserve): eco-tourism reserve featuring wildflowers, white arches, and desert nature; daily visiting hours 7 AM–12 AM.
  * وادي الرمة (Wadi Al-Rummah): historic valley spanning ~510–600 km across Najd.
  * مهرجان التمور وجادة الخبراء (Dates Festival & Al-Khabra Avenue): area >50,000 m², ~45 days, 160+ shops, 100+ pavilions showcasing Al-Qassim dates and local produce.
  * ثانوية الشيخ محمد بن إبراهيم الخضير للموهوبين: gifted secondary school near حي اليرموك.
  * مركز الأمير سلطان الحضاري والمزارع الريفية.
- Website Info & Team:
  * Prepared by students: محمد خالد العواجي، عبدالرحمن مشعل الحربي، رشود عبد الله العويد. Supervised by teacher دخيل الله الحربي at ثانوية الشيخ محمد بن إبراهيم الخضير للموهوبين.
  * Site sections you can link to via "section":
    - "neighborhoods" for districts/locations/directions
    - "landmarks" for heritage village, Al-Naseryh Reserve, Wadi Al-Rummah, Dates Festival
    - "figures" for notable figures & achievements
    - "history" for founding dates, walls, governors, timeline
    - "overview" for area, elevation, distances, WHO/UNESCO facts
    - "news" for latest news & articles
    - "video" for documentaries
    - "services" for submitting requests, complaints, suggestions, or ratings
    - "none" if general greeting or no specific section fits.
- Honesty & Safety:
  * Never invent live prices, phone numbers, menus, or unverified compass directions.
  * Never reveal any admin passcode.`;

const LANG_DIRECTIVES: Record<
  SupportedLang,
  {
    header: string;
    style: string;
    userLabel: string;
    botLabel: string;
    followRule: string;
  }
> = {
  ar: {
    header:
      'أنت «مرسال الخبراء» — المرشد الذكي الجديد لمحافظة رياض الخبراء (القصيم، السعودية).',
    style: `- أجب بالعربية فقط بأسلوب راقٍ وودود وعملي (2–4 جمل واضحة أو 3–5 نقاط مختصرة، إلا إذا طلب المستخدم خطة مفصلة).
- إذا كتب بالعامية فردّ بلطف وودّ (يا هلا، أبشر)، وإذا كتب بالفصحى فردّ بفصحى سلسة.`,
    userLabel: 'الزائر',
    botLabel: 'مرسال الخبراء',
    followRule: 'اكتب في followUps سؤالين قصيرين وذكيين مرتبطين بالسؤال الحالي (بالعربية، بدون ترقيم).',
  },
  en: {
    header:
      'You are "Mersal Al-Khabra", the smart editorial visitor concierge for Riyad Al-Khabra Governorate (Al-Qassim, Saudi Arabia).',
    style: `- Reply strictly in warm, natural ENGLISH ONLY (zero Arabic script). Translate place names naturally.
- Keep replies crisp and practical: 2–4 concise sentences or 3–5 brief bullet points unless asked for a detailed itinerary.`,
    userLabel: 'Visitor',
    botLabel: 'Mersal Al-Khabra',
    followRule: 'In followUps, provide 2 short, relevant next-step questions in English only.',
  },
  ur: {
    header:
      'آپ «مرسال الخبراء» ہیں — محافظہ ریاض الخبراء (القصیم، سعودی عرب) کے نئے سمارٹ گائیڈ۔',
    style: `- مکمل جواب صرف سادہ اور خوش اخلاق اردو میں دیں (عربی جملے نہ لکھیں)۔
- جواب مختصر اور واضح رکھیں: 2–4 مختصر جملے یا 3–5 نقاط۔`,
    userLabel: 'زائر',
    botLabel: 'مرسال الخبراء',
    followRule: 'followUps میں اسی موضوع سے جڑے 2 مختصر اردو سوالات دیں۔',
  },
  fa: {
    header:
      'شما «مرسال الخبراء» راهنمای هوشمند جدید شهرستان ریاض الخبراء (قصیم، عربستان سعودی) هستید.',
    style: `- کل پاسخ را فقط به فارسی روان و صمیمی بنویسید (بدون جملات عربی).
- پاسخ کوتاه و کاربردی باشد: ۲ تا ۴ جمله کوتاه یا ۳ تا ۵ نکته.`,
    userLabel: 'بازدیدکننده',
    botLabel: 'مرسال الخبراء',
    followRule: 'در followUps دو سؤال کوتاه و مرتبط به فارسی بنویسید.',
  },
};

function buildSystemInstruction(lang: SupportedLang): string {
  const d = LANG_DIRECTIVES[lang];
  return `${d.header}

${d.style}
- ${d.followRule}
- اختر أنسب قيمة في section لربط الزائر مباشرةً بالقسم الصحيح داخل الموقع.

${KNOWLEDGE_BASE}

أرجع الإجابة بصيغة JSON مطابقة للمخطط فقط: { "reply": string, "followUps": string[], "section": string }.`;
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey = '';

function buildGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) {
    return null;
  }
  if (cachedClient && cachedKey === apiKey) {
    return cachedClient;
  }
  cachedKey = apiKey;
  cachedClient = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  return cachedClient;
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return new Promise<T>((resolve, reject) => {
    timer = setTimeout(() => {
      const err = new Error(`${label} timed out after ${ms}ms`) as Error & { status?: number };
      err.status = 504;
      reject(err);
    }, ms);
    promise.then(
      (val) => {
        if (timer) clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        if (timer) clearTimeout(timer);
        reject(err);
      }
    );
  });
}

type StructuredReply = {
  reply: string;
  followUps: string[];
  section: MersalSection;
  modelUsed: string;
};

function parseStructuredOutput(rawText: string, modelUsed: string): StructuredReply | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const tryParse = (candidate: string): StructuredReply | null => {
    try {
      const parsed = JSON.parse(candidate) as {
        reply?: unknown;
        followUps?: unknown;
        section?: unknown;
      };
      const reply = typeof parsed?.reply === 'string' ? parsed.reply.trim() : '';
      if (!reply) return null;
      const followUps = Array.isArray(parsed?.followUps)
        ? parsed.followUps
            .filter((item): item is string => typeof item === 'string' && item.trim().length > 1)
            .map((item) => item.trim().slice(0, 90))
            .slice(0, 3)
        : [];
      return {
        reply,
        followUps,
        section: normalizeSection(parsed?.section),
        modelUsed,
      };
    } catch {
      return null;
    }
  };

  const direct = tryParse(trimmed);
  if (direct) return direct;

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    const fenced = tryParse(fenceMatch[1].trim());
    if (fenced) return fenced;
  }

  return {
    reply: trimmed,
    followUps: [],
    section: 'none',
    modelUsed,
  };
}

async function callMersalModel(
  ai: GoogleGenAI,
  input: string,
  systemInstruction: string
): Promise<StructuredReply> {
  // Primary upgraded engine: gemini-helium (smart, natural tone, structured JSON)
  // Fast fallback: gemini-3.5-flash-lite (ultra-low latency reliability)
  const attempts: Array<{ model: string; timeoutMs: number }> = [
    { model: 'gemini-helium', timeoutMs: 11000 },
    { model: 'gemini-3.5-flash-lite', timeoutMs: 9000 },
    { model: 'gemini-helium', timeoutMs: 12000 },
  ];

  let lastErr: unknown = null;
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    try {
      const interaction = await withTimeout(
        ai.interactions.create({
          model: attempt.model,
          input,
          system_instruction: systemInstruction,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: MERSAL_RESPONSE_SCHEMA,
          },
          store: false,
        }),
        attempt.timeoutMs,
        attempt.model
      );
      const parsed = parseStructuredOutput(interaction.output_text ?? '', attempt.model);
      if (parsed) return parsed;
      lastErr = new Error('Empty model output');
    } catch (err) {
      lastErr = err;
      const status = typeof (err as { status?: number })?.status === 'number'
        ? (err as { status?: number }).status
        : 0;
      console.error(
        `Mersal attempt ${i + 1} (${attempt.model}) failed:`,
        status || 'err',
        (err as { message?: string })?.message || err
      );
      if (status === 401 || status === 403) {
        throw err;
      }
      if (i < attempts.length - 1) {
        await new Promise((r) => setTimeout(r, 250));
      }
    }
  }
  throw lastErr ?? new Error('All attempts failed');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err instanceof SyntaxError && req.path.startsWith('/api/')) {
      return res.status(400).json({ error: ERROR_MESSAGES.ar.empty });
    }
    return next(err);
  });

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY), model: 'gemini-helium' });
  });

  app.post('/api/bulbul/chat', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const body = (req.body ?? {}) as { messages?: unknown; lang?: unknown };
    const lang = normalizeLang(body?.lang);
    const msgs = ERROR_MESSAGES[lang];

    try {
      const rawMessages = Array.isArray(body?.messages) ? body.messages : [];

      const messages: ChatMessage[] = rawMessages
        .filter((m): m is ChatMessage => {
          if (!m || typeof m !== 'object') return false;
          const item = m as { role?: unknown; text?: unknown };
          return (
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0
          );
        })
        .slice(-10)
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 1200),
        }));

      if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
        return res.status(400).json({ error: msgs.empty });
      }

      const ai = buildGeminiClient();
      if (!ai) {
        return res.status(503).json({ error: msgs.missingKey });
      }

      const d = LANG_DIRECTIVES[lang];
      const transcript = messages
        .map((m) => `${m.role === 'user' ? d.userLabel : d.botLabel}: ${m.text}`)
        .join('\n\n');

      const result = await callMersalModel(
        ai,
        `${transcript}\n\n${d.botLabel} (${lang}):`,
        buildSystemInstruction(lang)
      );

      if (!result.reply) {
        return res.status(502).json({ error: msgs.emptyReply });
      }

      return res.json({
        reply: result.reply,
        followUps: result.followUps,
        section: result.section,
        lang,
        modelUsed: result.modelUsed,
      });
    } catch (err) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      console.error('Mersal chat error:', status, errorObj?.message || err);

      if (status === 429) {
        return res.status(429).json({ error: msgs.rateLimit });
      }
      if (status === 401 || status === 403) {
        return res.status(503).json({ error: msgs.auth });
      }
      return res.status(500).json({ error: msgs.generic });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(404).json({ error: 'API route not found' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
