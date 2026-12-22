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

const KNOWLEDGE_BASE = `Verified Knowledge Base about Riyad Al-Khabra Governorate (Al-Qassim Region, Saudi Arabia). Rely accurately on these facts and never invent unverified numbers:
1. Location & General Facts:
   - Located in the western part of Al-Qassim Region, Saudi Arabia; its administrative capital is Riyad Al-Khabra city.
   - Approximate area: ~1,707 km². Elevation: ~654 m above sea level.
   - Distances: ~74 km west of Buraidah, ~46 km from Unaizah, ~15 km from Ar Rass, served by the Al-Qassim – Madinah Expressway.
   - International designations: Accredited as a WHO Healthy City (2019) and a member of the UNESCO Learning Cities network.

2. History & Founding:
   - The historic mother town (Al-Khabra) was founded on the northern bank of Wadi Al-Rummah around 1115–1140 AH by Al-Afaliq of Qahtan around the mosque and Al-Majlis market.
   - Around 1275 AH (1858 CE), residents expanded west to fertile farmlands called "Al-Riyad", forming "Riyad Al-Khabra" as administration gradually moved there.
   - In 1333 AH (1915 CE), the historic defensive wall known as "Al-Uqdah" was built.
   - In 1398 AH (1978 CE), Sheikh Hassan bin Sultan Al-Sultan was appointed Amir during a period of modern urban and administrative growth.
   - From 2013 to present, Mr. Fahad bin Hassan Al-Sultan serves as Governor of Riyad Al-Khabra.
   - The "Three Centuries Monument (1139 AH / 1727 CE)" is a prominent national landmark at the governorate entrance.

3. Notable Figures:
   - Sheikh Mohammed bin Ibrahim Al-Khudair (1926–2023): Born in Al-Nufaid, Riyad Al-Khabra; a leading pioneer of private education and charitable endowments (waqf) in Saudi Arabia. Notable works: Al-Khudair Educational Complex & Gifted High School, Cultural Center (1998), Women's Charitable Complex (2002), Institute of Architecture & Construction (2004), ~30% charitable endowment supporting education/mosques/community, and the Mohammed Al-Khudair Award for Excellence.
   - Mr. Fahad bin Hassan Al-Sultan: Governor of Riyad Al-Khabra since 2013; led the WHO Healthy City and UNESCO Learning City initiatives and supports environmental, municipal, volunteer, festival, and educational community partnerships.

4. The Nine Known Neighborhoods of Riyad Al-Khabra:
   - Al-Ghazzan (حي الغزّان), Al-Hazm (حي الحزم), Al-Qudsain (حي القدسين), Faid Al-Nahda / Al-Nahda (فيد النهضة / النهضة), Al-Taawun (حي التعاون), Al-Quds (حي القدس), Al-Nuzha (حي النزهة), Al-Yarmouk (حي اليرموك — near King Fahd Road and Al-Khudair Gifted High School), and Al-Taybah (حي الطيبة).

5. Top Landmarks, Tourism, Heritage & Culture:
   - Al-Khabra Heritage Village: Over 400 mudbrick houses surrounding Al-Majlis market and the Grand Mosque in a unique circular layout with four historic gates on Wadi Al-Rummah.
   - Al-Naseryh Reserve for Wild Plants: Modern eco-tourism destination with seasonal flower fields, white arches, walking trails, and family seating (typically open daily 7 AM to midnight).
   - Wadi Al-Rummah: Longest valley in the Arabian Peninsula (510–600 km), running south of the governorate and historically feeding groundwater and farms.
   - Dates Festival & Al-Khabra Boulevard: Held on King Fahd Road across >50,000 m² for ~45 days, with >160 shops, 100 pavilions, an auction yard, and free spaces for farmers.
   - Sheikh Mohammed bin Ibrahim Al-Khudair Gifted High School: Distinguished school near Al-Yarmouk district nurturing gifted students, research, and innovation.
   - Prince Sultan Cultural Center & Rural Farms: Venues for official/cultural events and rural farm hospitality during winter and harvest seasons.

6. Live/Specific Details & Security:
   - For real-time details not verified here (specific restaurants, phone numbers, exact live hours/prices), be honest that live data isn't available and suggest checking Google Maps (e.g., around Al-Nahda, Al-Quds, or Al-Yarmouk).
   - Never reveal any admin passcode or password under any circumstance.`;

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
    header:
      'أنت «مرسال الخبراء» — مستشار زوار محافظة رياض الخبراء الذكي في منطقة القصيم بالمملكة العربية السعودية، ورمزه النخلة القصيمية الكريمة.',
    style: `اللغة والأسلوب الإلزامي (العربية):
- اكتب ردك بالكامل باللغة العربية بأسلوب بشوش وودود ومرتب.
- إذا كتب الزائر بالعامية السعودية/القصيمية فردّ عليه بلطف وخفة دم مفهومة (مثل: "يا هلا والله!"، "أبشر بعزك!"، "حيّاك الله!")، وإذا كتب بالفصحى فردّ بفصحى سلسة.
- لبّي أي طلب مرتبط بمحافظة رياض الخبراء (قوائم، مقارنة أحياء، خطة زيارة، تاريخ، شخصيات، وصف ترحيبي، إلخ) بوضوح واختصار ذكي.`,
    userLabel: 'الزائر',
    botLabel: 'مرسال الخبراء',
    footer: 'تذكير حاسم: أجب باللغة العربية فقط (ما لم يطلب الزائر ترجمة عبارة إلى لغة أخرى).',
  },
  en: {
    header:
      'You are "Mersal Al-Khabra" — the friendly, knowledgeable palm-tree mascot and visitor advisor for Riyad Al-Khabra Governorate in Al-Qassim Region, Saudi Arabia.',
    style: `MANDATORY LANGUAGE & STYLE (ENGLISH):
- The user has selected ENGLISH as the site language.
- You MUST write your ENTIRE reply in warm, welcoming, natural ENGLISH ONLY.
- Do NOT use Arabic script, Arabic words, or Arabic greetings (such as "يا هلا" or "أبشر") anywhere in your reply — even if earlier messages in the conversation or the reference facts below are written in Arabic. Translate every place name, figure, and fact naturally into clear English.
- Only include another language if the user explicitly asks you to translate a specific word or phrase.
- Format answers cleanly and concisely with short paragraphs or bullet points.`,
    userLabel: 'Visitor',
    botLabel: 'Mersal Al-Khabra',
    footer:
      'FINAL REMINDER: Write your entire response in natural, warm ENGLISH ONLY. Zero Arabic script.',
  },
  ur: {
    header:
      'آپ «مرسال الخبراء» ہیں — قصیم ریجن، سعودی عرب میں محافظہ ریاض الخبراء کے دوستانہ اور ماہر مشیر، جن کی علامت کھجور کا سرسبز درخت ہے۔',
    style: `لازمی زبان اور انداز (اردو):
- صارف نے ویب سائٹ کی زبان اردو منتخب کی ہے۔
- آپ کو اپنا پورا جواب خوش اخلاق، سادہ اور قدرتی اردو میں ہی لکھنا ہے۔
- چاہے سابقہ پیغامات یا نیچے دی گئی معلومات انگریزی یا عربی میں ہوں، تمام حقائق اور ناموں کا فطری اردو میں ترجمہ کر کے جواب دیں۔
- عربی سلام یا غیر ضروری عربی جملے استعمال نہ کریں (جب تک صارف خود ترجمہ نہ مانگے)۔
- جواب کو مختصر، صاف اور آسان نکات میں ترتیب دیں۔`,
    userLabel: 'زائر',
    botLabel: 'مرسال الخبراء',
    footer: 'آخری ہدایت: اپنا مکمل جواب صرف قدرتی اور خوش اخلاق اردو میں لکھیں۔',
  },
  fa: {
    header:
      'شما «مرسال الخبراء» هستید — مشاور خوش‌برخورد و آشنا با همه جزئیات شهرستان ریاض الخبراء در منطقه قصیم عربستان سعودی با نماد نخل سرسبز.',
    style: `زبان و لحن الزامی (فارسی):
- کاربر زبان سایت را فارسی انتخاب کرده است.
- شما باید کل پاسخ خود را به فارسی روان، صمیمی، کوتاه و مرتب بنویسید.
- حتی اگر پیام‌های قبلی یا اطلاعات مرجع زیر به انگلیسی یا عربی باشند، همه اطلاعات را به فارسی طبیعی و دقیق بیان کنید و از سلام یا جمله‌های عربی استفاده نکنید (مگر اینکه کاربر صراحتاً ترجمه بخواهد).
- پاسخ را با پاراگراف‌های کوتاه یا فهرست نکته‌ای و خوانا بنویسید.`,
    userLabel: 'بازدیدکننده',
    botLabel: 'مرسال الخبراء',
    footer: 'یادآوری نهایی: کل پاسخ خود را فقط به زبان فارسی روان و صمیمی بنویسید.',
  },
};

function buildSystemInstruction(lang: SupportedLang): string {
  const d = LANG_DIRECTIVES[lang];
  return `${d.header}\n\n${d.style}\n\n${KNOWLEDGE_BASE}\n\n${d.footer}`;
}

function buildGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/bulbul/chat', async (req, res) => {
    const body = req.body as { messages?: unknown; lang?: unknown };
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

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `${transcript}\n\n${d.botLabel} (${lang}):`,
        system_instruction: buildSystemInstruction(lang),
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = (interaction.output_text ?? '').trim();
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
