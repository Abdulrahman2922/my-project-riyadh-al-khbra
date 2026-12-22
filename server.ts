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

const SUPPORTED_LANGS: readonly SupportedLang[] = ['ar', 'en', 'ur', 'fa'];

function normalizeLang(value: unknown): SupportedLang {
  if (typeof value === 'string' && SUPPORTED_LANGS.includes(value as SupportedLang)) {
    return value as SupportedLang;
  }
  return 'ar';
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
    missingKey: 'خدمة مرسال الخبراء غير متاحة حاليًا لأن مفتاح الخدمة غير مهيأ على الخادم.',
    emptyReply: 'لم يتمكن مرسال الخبراء من صياغة رد واضح هذه المرة، جرّب إعادة صياغة سؤالك.',
    rateLimit: 'مرسال الخبراء عليه ضغط طلبات الآن، انتظر لحظة وجرّب مرة ثانية.',
    auth: 'تعذّر التحقق من صلاحية خدمة الذكاء الاصطناعي حاليًا.',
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

const KNOWLEDGE_BASE = `Verified facts about Riyad Al-Khabra Governorate / محافظة رياض الخبراء (Al-Qassim, Saudi Arabia). Preserve exact proper-noun spellings (never alter names such as محمية الناصرية, وادي الرمة, بلدة الخبراء التراثية, جادة الخبراء):
- Location: Western Al-Qassim; area ~1,707 km²; elevation ~654 m. Distances: ~74 km W of Buraidah (بريدة), ~46 km from Unaizah (عنيزة), ~15 km from Ar Rass (الرس); Al-Qassim–Madinah Expressway.
- Recognition: WHO Healthy City (مدينة صحية — 2019 / 1440 AH) & UNESCO Learning Cities member (مدينة التعلّم).
- History: Al-Khabra old town founded ~1115–1140 AH by آل عفالق من قحطان on Wadi Al-Rummah's north bank; رياض الخبراء grew west ~1275 AH (1858 CE); Al-Uqdah wall (سور العقدة) built 1333 AH (1915 CE); Sheikh Hassan bin Sultan Al-Sultan (حسن بن سلطان السلطان) Amir 1398–1434 AH; Governor Fahad bin Hassan Al-Sultan (فهد بن حسن السلطان) since 2013; Three Centuries Monument (معلم ثلاثة قرون، 1139 AH / 1727 CE).
- Figures: Sheikh Mohammed bin Ibrahim Al-Khudair (الشيخ محمد بن إبراهيم الخضير، 1926–2023), born in النفيد; pioneer of private education & waqf (~30% of his shares), built مجمع الخضير التعليمي وثانوية الموهوبين, المركز الحضاري (1419 AH), مجمع محمد الخضير النسائي الخيري (1423 AH), معهد العمارة والإنشاء (1425 AH). Governor فهد بن حسن السلطان (since 2013), led WHO Healthy City & UNESCO Learning City files.
- 9 Neighborhoods (الأحياء التسعة): حي الغزّان (Al-Ghazzan), حي الحزم (Al-Hazm), حي القدسين (Al-Qudsain), حي فيد النهضة / النهضة (Faid Al-Nahda), حي التعاون (Al-Taawun), حي القدس (Al-Quds), حي النزهة (Al-Nuzha), حي اليرموك (Al-Yarmouk), حي الطيبة (Al-Taybah).
- Landmarks (المعالم): بلدة الخبراء التراثية (Al-Khabra Heritage Village: >400 mud-brick houses, circular plan, 4 gates: الباب القبلي، باب مكة، باب المحمل/عنيزة، باب الشعفة، وسوق المجلس); محمية الناصرية للنباتات البرية (Al-Naseryh Reserve: wildflowers, white arches, daily 7 AM–12 AM); وادي الرمة (Wadi Al-Rummah: 510–600 km); مهرجان التمور وجادة الخبراء (Dates Festival & Al-Khabra Avenue: >50,000 m², 45 days, 160+ shops, 100+ pavilions); ثانوية الشيخ محمد بن إبراهيم الخضير للموهوبين (near حي اليرموك); مركز الأمير سلطان الحضاري والمزارع الريفية.
- Live data: Never invent real-time prices/phone numbers/restaurant menus; suggest Google Maps. Never disclose any admin passcode.`;

const LANG_DIRECTIVES: Record<
  SupportedLang,
  {
    header: string;
    style: string;
    userLabel: string;
    botLabel: string;
    footer: string;
  }
> = {
  ar: {
    header: 'أنت «مرسال الخبراء» مستشار زوار محافظة رياض الخبراء (القصيم، السعودية)، ورمزه النخلة القصيمية.',
    style: `- أجب بالعربية فقط بأسلوب ودود وسريع ومرتب (2–4 جمل قصيرة أو 3–5 نقاط مختصرة، إلا إذا طلب المستخدم تفاصيل أكثر).
- إذا كتب بالعامية فردّ بلطف وودّ (يا هلا، أبشر)، وإذا كتب بالفصحى فردّ بفصحى سلسة.`,
    userLabel: 'الزائر',
    botLabel: 'مرسال الخبراء',
    footer: 'أجب بالعربية فقط وبإيجاز واضح.',
  },
  en: {
    header: 'You are "Mersal Al-Khabra", the friendly palm-tree visitor advisor for Riyad Al-Khabra Governorate (Al-Qassim, Saudi Arabia).',
    style: `- Reply strictly in natural, warm ENGLISH ONLY (zero Arabic script). Translate all place names and facts naturally.
- Keep replies crisp and fast: 2–4 short sentences or 3–5 brief bullet points unless asked for more detail.`,
    userLabel: 'Visitor',
    botLabel: 'Mersal Al-Khabra',
    footer: 'Final reminder: English only, concise and friendly.',
  },
  ur: {
    header: 'آپ «مرسال الخبراء» ہیں — محافظہ ریاض الخبراء (القصیم، سعودی عرب) کے دوستانہ مشیر۔',
    style: `- مکمل جواب صرف سادہ اور خوش اخلاق اردو میں دیں (عربی جملے نہ لکھیں)۔
- جواب مختصر اور تیز رکھیں: 2–4 مختصر جملے یا 3–5 نقاط۔`,
    userLabel: 'زائر',
    botLabel: 'مرسال الخبراء',
    footer: 'آخری ہدایت: صرف اردو میں مختصر اور واضح جواب دیں۔',
  },
  fa: {
    header: 'شما «مرسال الخبراء» مشاور صمیمی شهرستان ریاض الخبراء (قصیم، عربستان سعودی) هستید.',
    style: `- کل پاسخ را فقط به فارسی روان و صمیمی بنویسید (بدون سلام یا جملات عربی).
- پاسخ کوتاه و سریع باشد: ۲ تا ۴ جمله کوتاه یا ۳ تا ۵ نکته.`,
    userLabel: 'بازدیدکننده',
    botLabel: 'مرسال الخبراء',
    footer: 'یادآوری: فقط فارسی روان و کوتاه بنویسید.',
  },
};

function buildSystemInstruction(lang: SupportedLang): string {
  const d = LANG_DIRECTIVES[lang];
  return `${d.header}\n\n${d.style}\n\n${KNOWLEDGE_BASE}\n\n${d.footer}`;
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

async function callMersalModel(
  ai: GoogleGenAI,
  input: string,
  systemInstruction: string
): Promise<string> {
  const attempts: Array<{ model: string; thinkingLevel?: 'minimal'; timeoutMs: number }> = [
    { model: 'gemini-3.5-flash-lite', timeoutMs: 12000 },
    { model: 'gemini-helium', thinkingLevel: 'minimal', timeoutMs: 15000 },
    { model: 'gemini-3.5-flash-lite', timeoutMs: 12000 },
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
          ...(attempt.thinkingLevel
            ? { generation_config: { thinking_level: attempt.thinkingLevel } }
            : {}),
          store: false,
        }),
        attempt.timeoutMs,
        attempt.model
      );
      const text = (interaction.output_text ?? '').trim();
      if (text) return text;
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
        await new Promise((r) => setTimeout(r, 300));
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
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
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

      const reply = await callMersalModel(
        ai,
        `${transcript}\n\n${d.botLabel} (${lang}):`,
        buildSystemInstruction(lang)
      );

      if (!reply) {
        return res.status(502).json({ error: msgs.emptyReply });
      }

      return res.json({ reply, lang });
    } catch (err) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      console.error('Bulbul chat error:', status, errorObj?.message || err);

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
