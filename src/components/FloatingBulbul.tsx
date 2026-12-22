import { FormEvent, useEffect, useRef, useState } from 'react';
import { RotateCcw, Send, Sparkles, TriangleAlert, X } from 'lucide-react';
import { LangCode, TranslationDict } from '../i18n/translations';
import { PalmMascot } from './PalmMascot';

interface FloatingBulbulProps {
  t: TranslationDict;
  lang: LangCode;
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

function renderBulbulFormatted(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={lineIdx} className="h-1" aria-hidden="true" />;
    const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
    const content = isBullet ? trimmed.slice(2) : line;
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
      <div key={lineIdx} className="flex items-start gap-1.5 ps-0.5">
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8A6035] shrink-0" aria-hidden="true" />
        <span>{rendered}</span>
      </div>
    ) : (
      <p key={lineIdx}>{rendered}</p>
    );
  });
}

export function FloatingBulbul({ t, lang }: FloatingBulbulProps) {
  const [open, setOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(true);
  const [messages, setMessages] = useState<ChatItem[]>(() => [
    { id: 'welcome', role: 'assistant', text: t.bulbulWelcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: t.bulbulWelcome } : m))
    );
    setErrorMsg(null);
  }, [lang, t.bulbulWelcome]);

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
    setErrorMsg(null);
    setLoading(true);

    const callApi = async () => {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 25000);
      try {
        const apiMessages = nextHistory
          .filter((m) => m.id !== 'welcome')
          .map((m) => ({ role: m.role, text: m.text }));

        const res = await fetch('/api/bulbul/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: apiMessages, lang }),
          signal: controller.signal,
        });

        const contentType = res.headers.get('content-type') || '';
        const data = contentType.includes('application/json')
          ? ((await res.json().catch(() => ({}))) as { reply?: string; error?: string })
          : {};

        return { ok: res.ok && Boolean(data.reply), status: res.status, data };
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    try {
      let result = await callApi();
      if (!result.ok && (result.status === 0 || result.status >= 500 || result.status === 429)) {
        await new Promise((r) => window.setTimeout(r, 450));
        result = await callApi();
      }

      if (!result.ok || !result.data.reply) {
        throw new Error(result.data.error || t.bulbulErrorFallback);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `fa-${Date.now()}`,
          role: 'assistant',
          text: result.data.reply as string,
        },
      ]);
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      const isNetwork = err instanceof TypeError;
      setErrorMsg(
        isAbort || isNetwork
          ? t.bulbulErrorFallback
          : err instanceof Error && err.message
            ? err.message
            : t.bulbulErrorFallback
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([{ id: 'welcome', role: 'assistant', text: t.bulbulWelcome }]);
    setErrorMsg(null);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5 pointer-events-none">
      {/* Compact Floating Chat Window */}
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.bulbulTitle}
          className="pointer-events-auto w-[min(calc(100vw-2.5rem),370px)] rounded-2xl border border-[#DFDAD0] bg-[#F8F7F4] shadow-2xl overflow-hidden flex flex-col max-h-[min(74vh,540px)]"
        >
          {/* Header */}
          <div className="bg-[#1B4332] text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-full border-2 border-[#F5D7A4] overflow-hidden bg-[#F8F7F4] shrink-0 flex items-center justify-center">
                <PalmMascot size={42} thinking={loading} />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <strong className="font-display text-lg font-bold leading-none">
                    {t.bulbulTitle}
                  </strong>
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D7A4]" aria-hidden="true" />
                </div>
                <p className="text-[11px] text-[#F5D7A4] mt-0.5">
                  {loading ? t.bulbulThinking : t.bulbulKicker}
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
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.footerClose}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#F8F7F4]">
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-7 h-7 rounded-full overflow-hidden border border-[#DFDAD0] bg-white shrink-0 flex items-center justify-center">
                      <PalmMascot size={28} animated={false} />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                      isAssistant
                        ? 'bg-white text-[#1A1816] border border-[#DFDAD0] rounded-es-sm space-y-1'
                        : 'bg-[#1B4332] text-white rounded-ee-sm whitespace-pre-line'
                    }`}
                  >
                    {isAssistant ? renderBulbulFormatted(msg.text) : msg.text}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#5C574F] ps-9">
                <span>{t.bulbulThinking}</span>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs flex items-start gap-2"
              >
                <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && (
            <div className="px-3 pt-2 pb-1 bg-white border-t border-[#EFECE5] flex flex-wrap gap-1.5 shrink-0">
              {[t.bulbulSug1, t.bulbulSug3, t.bulbulSug4].map((sug) => (
                <button
                  key={sug}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendMessage(sug)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-md border border-[#DFDAD0] bg-[#F8F7F4] text-[#1A1816] hover:border-[#1B4332] cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-[#EFECE5] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.bulbulPlaceholder}
              disabled={loading}
              maxLength={800}
              className="flex-1 px-3 py-2 text-xs bg-[#F8F7F4] border border-[#DFDAD0] rounded-lg text-[#1A1816] focus:border-[#1B4332]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.bulbulSend}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1B4332] hover:bg-[#143325] disabled:opacity-50 text-white cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Subtle greeting bubble above button when closed */}
      {!open && showTeaser && (
        <div className="pointer-events-auto relative flex items-center gap-2 bg-white border border-[#DFDAD0] shadow-lg rounded-xl px-3 py-2 text-xs font-medium text-[#1A1816] max-w-[230px]">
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

      {/* Persistent Floating Trigger Button at Bottom-Left with Animated Swaying Palm Tree */}
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setShowTeaser(false);
        }}
        aria-expanded={open}
        aria-label={t.bulbulTitle}
        className="pointer-events-auto group relative inline-flex items-center gap-2.5 ps-2 pe-4 py-2 rounded-full bg-[#1B4332] hover:bg-[#143325] text-white border border-[#F5D7A4]/50 shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
      >
        {/* Subtle pulsing aura behind button */}
        {!open && (
          <span
            aria-hidden="true"
            className="palm-ring absolute inset-0 rounded-full border-2 border-[#1B4332] pointer-events-none"
          />
        )}

        {/* Animated swaying palm tree mascot */}
        <span className="relative w-11 h-11 rounded-full bg-[#F8F7F4] border-2 border-[#F5D7A4] overflow-hidden shrink-0 flex items-center justify-center">
          <PalmMascot size={42} thinking={loading} />
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#34D399] border-2 border-[#1B4332]"
          />
        </span>

        <span className="flex flex-col items-start text-start leading-tight">
          <span className="font-display text-base font-bold text-white flex items-center gap-1">
            {t.bulbulTitle}
            <Sparkles className="w-3 h-3 text-[#F5D7A4]" aria-hidden="true" />
          </span>
          <span className="text-[10px] text-[#F5D7A4] whitespace-nowrap">{t.bulbulKicker}</span>
        </span>
      </button>
    </div>
  );
}
