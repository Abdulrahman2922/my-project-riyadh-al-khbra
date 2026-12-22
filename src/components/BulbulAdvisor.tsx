import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Compass,
  Copy,
  Landmark,
  MapPin,
  RotateCcw,
  Send,
  TriangleAlert,
  Users,
} from 'lucide-react';
import { LANGUAGES, LangCode, TranslationDict } from '../i18n/translations';
import { MersalSection, SECTION_LINKS, sendMersalMessage } from '../utils/mersalChat';
import { PalmMascot } from './PalmMascot';

interface BulbulAdvisorProps {
  t: TranslationDict;
  lang: LangCode;
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  followUps?: string[];
  section?: MersalSection;
}

interface TopicPreset {
  id: string;
  icon: typeof MapPin;
  labels: Record<LangCode, string>;
  prompts: Record<LangCode, string>;
}

const TOPIC_PRESETS: TopicPreset[] = [
  {
    id: 'neighborhoods',
    icon: MapPin,
    labels: {
      ar: 'الأحياء والخرائط',
      en: 'Districts & Maps',
      ur: 'محلے اور نقشے',
      fa: 'محله‌ها و نقشه',
    },
    prompts: {
      ar: 'اعرض لي جميع أحياء رياض الخبراء التسعة باختصار',
      en: 'Briefly list all nine neighborhoods of Riyad Al-Khabra',
      ur: 'ریاض الخبراء کے تمام نو محلوں کا مختصر تعارف دیں',
      fa: 'فهرست کوتاه نه محله ریاض الخبراء را بگو',
    },
  },
  {
    id: 'landmarks',
    icon: Compass,
    labels: {
      ar: 'المعالم والسياحة',
      en: 'Landmarks & Nature',
      ur: 'مقامات اور سیاحت',
      fa: 'جاذبه‌ها و طبیعت',
    },
    prompts: {
      ar: 'وش أشهر المعالم السياحية والطبيعية في رياض الخبراء؟',
      en: 'What are the top heritage and nature landmarks in Riyad Al-Khabra?',
      ur: 'ریاض الخبراء کے مشہور تاریخی اور قدرتی مقامات کون سے ہیں؟',
      fa: 'مشهورترین جاذبه‌های تاریخی و طبیعی ریاض الخبراء کدام‌اند؟',
    },
  },
  {
    id: 'history',
    icon: Landmark,
    labels: {
      ar: 'تاريخ المحافظة',
      en: 'History & Timeline',
      ur: 'تاریخ اور ورثہ',
      fa: 'تاریخچه شهرستان',
    },
    prompts: {
      ar: 'احك لي بإيجاز عن تاريخ تأسيس رياض الخبراء وسور العقدة',
      en: 'Tell me briefly about the founding of Riyad Al-Khabra and Al-Uqdah wall',
      ur: 'ریاض الخبراء کی تاریخ اور سور العقدة کے بارے میں مختصر بتائیں',
      fa: 'به‌طور کوتاه درباره تاریخچه تأسیس ریاض الخبراء و حصار العقده بگو',
    },
  },
  {
    id: 'figures',
    icon: Users,
    labels: {
      ar: 'الشخصيات والتعليم',
      en: 'Figures & Education',
      ur: 'شخصیات اور تعلیم',
      fa: 'شخصیت‌ها و آموزش',
    },
    prompts: {
      ar: 'من أبرز الشخصيات في رياض الخبراء وما أهم منجزاتهم؟',
      en: 'Who are the notable figures of Riyad Al-Khabra and their achievements?',
      ur: 'ریاض الخبراء کی نمایاں شخصیات اور ان کے کارنامے کیا ہیں؟',
      fa: 'شخصیت‌های برجسته ریاض الخبراء و دستاوردهایشان چیست؟',
    },
  },
  {
    id: 'itinerary',
    icon: CalendarDays,
    labels: {
      ar: 'خطة زيارة ليوم واحد',
      en: 'One-Day Itinerary',
      ur: 'ایک دن کا منصوبہ',
      fa: 'برنامه یک‌روزه',
    },
    prompts: {
      ar: 'رتّب لي خطة زيارة ممتعة ليوم واحد في رياض الخبراء',
      en: 'Plan an enjoyable one-day visit itinerary in Riyad Al-Khabra',
      ur: 'ریاض الخبراء میں ایک دن کی سیر کا بہترین منصوبہ بنائیں',
      fa: 'یک برنامه جذاب یک‌روزه برای بازدید از ریاض الخبراء بچین',
    },
  },
];

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={lineIdx} className="h-1.5" aria-hidden="true" />;
    }
    const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.startsWith('• ');
    const content = isBullet ? trimmed.slice(2).trim() : line;
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((part, pIdx) =>
      part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
        <strong key={pIdx} className="font-semibold text-[#1A1816]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={pIdx}>{part}</span>
      )
    );
    return isBullet ? (
      <div key={lineIdx} className="flex items-start gap-2.5">
        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#8A6035] shrink-0" aria-hidden="true" />
        <span className="leading-relaxed">{rendered}</span>
      </div>
    ) : (
      <p key={lineIdx} className="leading-relaxed">
        {rendered}
      </p>
    );
  });
}

export function BulbulAdvisor({ t, lang }: BulbulAdvisorProps) {
  const isRtl = LANGUAGES.find((l) => l.code === lang)?.dir === 'rtl';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  const [messages, setMessages] = useState<ChatItem[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: t.bulbulWelcome,
      followUps: [t.bulbulSug1, t.bulbulSug3, t.bulbulSug4],
      section: 'none',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedHistory, setLastFailedHistory] = useState<ChatItem[] | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome'
          ? {
              ...m,
              text: t.bulbulWelcome,
              followUps: [t.bulbulSug1, t.bulbulSug3, t.bulbulSug4],
            }
          : m
      )
    );
    setErrorMsg(null);
  }, [lang, t.bulbulWelcome, t.bulbulSug1, t.bulbulSug3, t.bulbulSug4]);

  useEffect(() => {
    if (listRef.current && messages.length > 1) {
      listRef.current.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, loading]);

  const runRequest = async (historyToSend: ChatItem[]) => {
    setErrorMsg(null);
    setLastFailedHistory(null);
    setLoading(true);
    try {
      const apiMessages = historyToSend
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const result = await sendMersalMessage(apiMessages, lang, t.bulbulErrorFallback);
      if (!result.ok || !result.reply) {
        setErrorMsg(result.error || t.bulbulErrorFallback);
        setLastFailedHistory(historyToSend);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: result.reply as string,
          followUps: result.followUps,
          section: result.section,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: ChatItem = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    await runRequest(nextHistory);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: t.bulbulWelcome,
        followUps: [t.bulbulSug1, t.bulbulSug3, t.bulbulSug4],
        section: 'none',
      },
    ]);
    setErrorMsg(null);
    setLastFailedHistory(null);
    setInput('');
    inputRef.current?.focus();
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const retryLabel =
    lang === 'ar'
      ? 'إعادة المحاولة'
      : lang === 'ur'
        ? 'دوبارہ کوشش'
        : lang === 'fa'
          ? 'تلاش مجدد'
          : 'Retry';

  const copyLabel =
    lang === 'ar' ? 'نسخ' : lang === 'ur' ? 'کاپی' : lang === 'fa' ? 'کپی' : 'Copy';
  const copiedLabel =
    lang === 'ar' ? 'تم النسخ' : lang === 'ur' ? 'کاپی ہو گیا' : lang === 'fa' ? 'کپی شد' : 'Copied';
  const topicsHeading =
    lang === 'ar'
      ? 'مواضيع سريعة'
      : lang === 'ur'
        ? 'فوری موضوعات'
        : lang === 'fa'
          ? 'موضوعات سریع'
          : 'Quick topics';

  const lastAssistantId = [...messages].reverse().find((m) => m.role === 'assistant')?.id;

  return (
    <section
      id="bulbul"
      aria-labelledby="bulbul-heading"
      className="py-20 border-t border-[#DFDAD0] bg-[#F8F7F4]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#8A6035] mb-2">{t.bulbulKicker}</p>
          <h2 id="bulbul-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-3">
            {t.bulbulTitle}
          </h2>
          <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.bulbulSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#DFDAD0] bg-[#FFFFFF]">
          {/* Deep Palm Guide Rail */}
          <aside className="lg:col-span-4 bg-[#142F24] text-[#F8F7F4] p-7 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-4 pb-6 border-b border-[#C9A46C]/25">
                <div className="w-16 h-16 rounded-full bg-[#F8F7F4] border-2 border-[#C9A46C] ring-4 ring-[#C9A46C]/15 overflow-hidden shrink-0 flex items-center justify-center">
                  <PalmMascot size={60} thinking={loading} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white leading-tight">
                    {t.bulbulTitle}
                  </h3>
                  <p className="text-xs text-[#E8CFA0] mt-1">
                    {loading ? t.bulbulThinking : t.bulbulStatusReady}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold text-[#E8CFA0]/80 mb-3 tracking-wide">
                  {topicsHeading}
                </p>
                <div className="divide-y divide-white/10 border-t border-b border-white/10">
                  {TOPIC_PRESETS.map((topic) => {
                    const Icon = topic.icon;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        disabled={loading}
                        onClick={() => void sendMessage(topic.prompts[lang])}
                        className="w-full py-3 flex items-center justify-between gap-3 text-start text-sm text-white/90 hover:text-[#E8CFA0] disabled:opacity-50 transition-colors cursor-pointer group"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className="w-4 h-4 text-[#C9A46C] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{topic.labels[lang]}</span>
                        </span>
                        <DirArrow
                          className="w-3.5 h-3.5 text-white/40 group-hover:text-[#E8CFA0] transition-transform group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F8F7F4] border border-[#C9A46C]/45 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.bulbulClear}</span>
                </button>
              )}
              <p className="text-[11px] text-white/65 leading-relaxed">{t.bulbulFootnote}</p>
            </div>
          </aside>

          {/* Editorial Conversation Surface */}
          <div className="lg:col-span-8 flex flex-col min-h-[480px] max-h-[620px]">
            <div ref={listRef} className="flex-1 overflow-y-auto px-6 md:px-8 py-7 space-y-6">
              {messages.map((msg) => {
                const isAssistant = msg.role === 'assistant';
                const sectionMeta =
                  msg.section && msg.section !== 'none' ? SECTION_LINKS[msg.section] : null;
                const isLatestAssistant = isAssistant && msg.id === lastAssistantId && !loading;

                if (!isAssistant) {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] px-4 py-2.5 rounded-lg bg-[#1B4332] text-white text-sm md:text-[15px] leading-relaxed whitespace-pre-line">
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                return (
                  <article
                    key={msg.id}
                    className="border-s-2 border-[#C9A46C] ps-5 space-y-3 max-w-[96%]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-[#1B4332]">
                        {t.bulbulTitle}
                      </span>
                      {msg.id !== 'welcome' && (
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 text-[11px] text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                              <span>{copiedLabel}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{copyLabel}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="text-sm md:text-[15px] text-[#1A1816] space-y-1.5">
                      {renderFormattedText(msg.text)}
                    </div>

                    {sectionMeta && (
                      <div className="pt-1">
                        <a
                          href={sectionMeta.href}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline underline-offset-4"
                        >
                          <span>{sectionMeta.labels[lang]}</span>
                          <DirArrow className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}

                    {isLatestAssistant && msg.followUps && msg.followUps.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {msg.followUps.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => void sendMessage(q)}
                            className="text-xs font-medium px-3 py-1.5 rounded-md border border-[#DFDAD0] bg-[#F8F7F4] text-[#1A1816] hover:border-[#1B4332] hover:bg-[#EFECE5] transition-colors cursor-pointer text-start"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}

              {loading && (
                <div className="border-s-2 border-[#DFDAD0] ps-5 space-y-2.5 max-w-md" role="status">
                  <span className="text-xs font-medium text-[#5C574F]">{t.bulbulThinking}</span>
                  <div className="h-3 w-11/12 bg-[#EFECE5] rounded animate-pulse" />
                  <div className="h-3 w-8/12 bg-[#EFECE5] rounded animate-pulse" />
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                  {lastFailedHistory && (
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => void runRequest(lastFailedHistory)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#991B1B] bg-white border border-[#FECACA] hover:bg-[#FEE2E2] rounded-md cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{retryLabel}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Clean Composer */}
            <form
              onSubmit={handleSubmit}
              className="px-5 md:px-7 py-4 border-t border-[#DFDAD0] bg-[#F8F7F4] flex items-center gap-2.5"
            >
              <label htmlFor="bulbul-input" className="sr-only">
                {t.bulbulPlaceholder}
              </label>
              <input
                ref={inputRef}
                id="bulbul-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.bulbulPlaceholder}
                disabled={loading}
                maxLength={800}
                className="flex-1 px-4 py-3 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg text-[#1A1816] placeholder:text-[#5C574F]/75 focus:border-[#1B4332]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#142F24] disabled:opacity-45 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                <span>{t.bulbulSend}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
