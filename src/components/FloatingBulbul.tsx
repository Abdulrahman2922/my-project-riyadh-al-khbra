import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  RotateCcw,
  Send,
  TriangleAlert,
  X,
} from 'lucide-react';
import { LANGUAGES, LangCode, TranslationDict } from '../i18n/translations';
import { MersalSection, SECTION_LINKS, sendMersalMessage } from '../utils/mersalChat';
import { PalmMascot } from './PalmMascot';

interface FloatingBulbulProps {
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

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={lineIdx} className="h-1" aria-hidden="true" />;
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
      <div key={lineIdx} className="flex items-start gap-2">
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8A6035] shrink-0" aria-hidden="true" />
        <span>{rendered}</span>
      </div>
    ) : (
      <p key={lineIdx}>{rendered}</p>
    );
  });
}

export function FloatingBulbul({ t, lang }: FloatingBulbulProps) {
  const isRtl = LANGUAGES.find((l) => l.code === lang)?.dir === 'rtl';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  const [open, setOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(true);
  const [messages, setMessages] = useState<ChatItem[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: t.bulbulWelcome,
      followUps: [t.bulbulSug1, t.bulbulSug4],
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
          ? { ...m, text: t.bulbulWelcome, followUps: [t.bulbulSug1, t.bulbulSug4] }
          : m
      )
    );
    setErrorMsg(null);
  }, [lang, t.bulbulWelcome, t.bulbulSug1, t.bulbulSug4]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(id);
    }
  }, [open]);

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
          id: `fa-${Date.now()}`,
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
      id: `fu-${Date.now()}`,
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
        followUps: [t.bulbulSug1, t.bulbulSug4],
        section: 'none',
      },
    ]);
    setErrorMsg(null);
    setLastFailedHistory(null);
    setInput('');
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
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

  const lastAssistantId = [...messages].reverse().find((m) => m.role === 'assistant')?.id;

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5 pointer-events-none">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.bulbulTitle}
          className="pointer-events-auto w-[min(calc(100vw-2.5rem),390px)] rounded-xl border border-[#DFDAD0] bg-[#FFFFFF] shadow-2xl overflow-hidden flex flex-col max-h-[min(76vh,560px)]"
        >
          {/* Deep Palm Editorial Header */}
          <div className="bg-[#142F24] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0 border-b border-[#C9A46C]/35">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#C9A46C] bg-[#F8F7F4] overflow-hidden shrink-0 flex items-center justify-center">
                <PalmMascot size={38} thinking={loading} />
              </div>
              <div>
                <strong className="font-display text-lg font-bold leading-none block">
                  {t.bulbulTitle}
                </strong>
                <p className="text-[11px] text-[#E8CFA0] mt-1">
                  {loading ? t.bulbulThinking : t.bulbulStatusReady}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={t.bulbulClear}
                  title={t.bulbulClear}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.footerClose}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Conversation Stream */}
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#FFFFFF]">
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              const sectionMeta =
                msg.section && msg.section !== 'none' ? SECTION_LINKS[msg.section] : null;
              const isLatestAssistant = isAssistant && msg.id === lastAssistantId && !loading;

              if (!isAssistant) {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed bg-[#1B4332] text-white whitespace-pre-line">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="border-s-2 border-[#C9A46C] ps-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#1B4332]">
                      {t.bulbulTitle}
                    </span>
                    {msg.id !== 'welcome' && (
                      <button
                        type="button"
                        onClick={() => void handleCopy(msg.id, msg.text)}
                        className="text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
                        aria-label="Copy"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                  <div className="text-xs leading-relaxed text-[#1A1816] space-y-1">
                    {renderFormattedText(msg.text)}
                  </div>
                  {sectionMeta && (
                    <a
                      href={sectionMeta.href}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B4332] hover:underline underline-offset-4"
                    >
                      <span>{sectionMeta.labels[lang]}</span>
                      <DirArrow className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                  {isLatestAssistant && msg.followUps && msg.followUps.length > 0 && (
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {msg.followUps.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendMessage(q)}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#DFDAD0] bg-[#F8F7F4] text-[#1A1816] hover:border-[#1B4332] cursor-pointer text-start"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="border-s-2 border-[#DFDAD0] ps-3.5 space-y-1.5" role="status">
                <span className="text-[11px] text-[#5C574F]">{t.bulbulThinking}</span>
                <div className="h-2.5 w-4/5 bg-[#EFECE5] rounded animate-pulse" />
                <div className="h-2.5 w-3/5 bg-[#EFECE5] rounded animate-pulse" />
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs flex flex-col gap-2"
              >
                <div className="flex items-start gap-2">
                  <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
                {lastFailedHistory && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => void runRequest(lastFailedHistory)}
                    className="self-start inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#991B1B] bg-white border border-[#FECACA] hover:bg-[#FEE2E2] rounded-md cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>{retryLabel}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#F8F7F4] border-t border-[#DFDAD0] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.bulbulPlaceholder}
              disabled={loading}
              maxLength={800}
              className="flex-1 px-3 py-2 text-xs bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg text-[#1A1816] focus:border-[#1B4332]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.bulbulSend}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1B4332] hover:bg-[#142F24] disabled:opacity-45 text-white cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {!open && showTeaser && (
        <div className="pointer-events-auto relative flex items-center gap-2 bg-[#FFFFFF] border border-[#DFDAD0] shadow-lg rounded-lg px-3 py-2 text-xs font-medium text-[#1A1816] max-w-[230px]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="text-start leading-snug hover:text-[#1B4332] cursor-pointer"
          >
            <span className="font-bold text-[#1B4332]">{t.bulbulTitle}:</span> {t.bulbulStatusReady}
          </button>
          <button
            type="button"
            onClick={() => setShowTeaser(false)}
            aria-label={t.footerClose}
            className="text-[#5C574F] hover:text-[#1A1816] shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setShowTeaser(false);
        }}
        aria-expanded={open}
        aria-label={t.bulbulTitle}
        className="pointer-events-auto group relative inline-flex items-center gap-2.5 ps-2 pe-4 py-2 rounded-full bg-[#142F24] hover:bg-[#1B4332] text-white border border-[#C9A46C]/60 shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
      >
        <span className="relative w-10 h-10 rounded-full bg-[#F8F7F4] border border-[#C9A46C] overflow-hidden shrink-0 flex items-center justify-center">
          <PalmMascot size={38} thinking={loading} />
        </span>

        <span className="flex flex-col items-start text-start leading-tight">
          <span className="font-display text-base font-bold text-white">{t.bulbulTitle}</span>
          <span className="text-[10px] text-[#E8CFA0] whitespace-nowrap">{t.bulbulKicker}</span>
        </span>
      </button>
    </div>
  );
}
