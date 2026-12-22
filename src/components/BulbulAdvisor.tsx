import { FormEvent, useEffect, useRef, useState } from 'react';
import { RotateCcw, Send, Sparkles, TriangleAlert } from 'lucide-react';
import { LangCode, TranslationDict } from '../i18n/translations';
import { PalmMascot } from './PalmMascot';

interface BulbulAdvisorProps {
  t: TranslationDict;
  lang: LangCode;
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export function BulbulAdvisor({ t, lang }: BulbulAdvisorProps) {
  const [messages, setMessages] = useState<ChatItem[]>(() => [
    { id: 'welcome', role: 'assistant', text: t.bulbulWelcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Sync welcome message and clear stale errors whenever the site language changes
  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: t.bulbulWelcome } : m))
    );
    setErrorMsg(null);
  }, [lang, t.bulbulWelcome]);

  // Keep newest reply visible inside the chat scroll area without hijacking window scroll
  useEffect(() => {
    if (listRef.current && messages.length > 1) {
      listRef.current.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, loading]);

  const suggestions = [t.bulbulSug1, t.bulbulSug2, t.bulbulSug3, t.bulbulSug4];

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
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: result.data.reply as string,
        },
      ]);
    } catch (err) {
      const isAbort = err instanceof Error && err.name === 'AbortError';
      const isNetwork = err instanceof TypeError;
      const msg =
        isAbort || isNetwork
          ? t.bulbulErrorFallback
          : err instanceof Error && err.message
            ? err.message
            : t.bulbulErrorFallback;
      setErrorMsg(msg);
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
    inputRef.current?.focus();
  };

  return (
    <section
      id="bulbul"
      aria-labelledby="bulbul-heading"
      className="py-20 border-t border-[#DFDAD0] bg-[#FFFFFF]"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold text-[#8A6035] mb-2">{t.bulbulKicker}</p>
          <h2 id="bulbul-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-3">
            {t.bulbulTitle}
          </h2>
          <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.bulbulSubtitle}</p>
        </div>

        {/* Main Bulbul Card */}
        <div className="rounded-2xl border border-[#DFDAD0] bg-[#F8F7F4] overflow-hidden shadow-sm">
          {/* Rich palm-green mascot header with gentle flying bird motion */}
          <div className="relative bg-[#1B4332] text-white px-6 py-5 overflow-hidden">
            {/* Subtle decorative geometric Najdi accents */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 50%, #F5D7A4 0%, transparent 45%), radial-gradient(circle at 85% 20%, #FFFFFF 0%, transparent 35%)',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* Animated Bulbul Avatar */}
                <div className="relative shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#F8F7F4] border-2 border-[#F5D7A4] overflow-hidden shadow-md flex items-center justify-center">
                    <PalmMascot size={88} thinking={loading} />
                  </div>
                  <span
                    className="absolute bottom-1 end-1 w-4 h-4 rounded-full bg-[#34D399] border-2 border-[#1B4332]"
                    title={t.bulbulStatusReady}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-none">
                      {t.bulbulTitle}
                    </h3>
                    <Sparkles className="w-4 h-4 text-[#F5D7A4]" aria-hidden="true" />
                  </div>
                  <p className="text-sm text-[#F5D7A4] font-medium">{t.bulbulKicker}</p>
                  <p className="text-xs text-white/80 mt-1">
                    {loading ? t.bulbulThinking : t.bulbulStatusReady}
                  </p>
                </div>
              </div>

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white/95 bg-white/15 hover:bg-white/25 border border-white/25 rounded-lg transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.bulbulClear}</span>
                </button>
              )}
            </div>
          </div>

          {/* Messages Stream */}
          <div
            ref={listRef}
            className="p-5 md:p-6 space-y-4 max-h-[420px] min-h-[260px] overflow-y-auto bg-[#F8F7F4]"
          >
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-9 h-9 rounded-full overflow-hidden border border-[#DFDAD0] bg-[#FFFFFF] shrink-0 flex items-center justify-center">
                      <PalmMascot size={36} animated={msg.id === 'welcome'} />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm md:text-[15px] leading-relaxed ${
                      isAssistant
                        ? 'bg-[#FFFFFF] text-[#1A1816] border border-[#DFDAD0] rounded-es-sm shadow-xs space-y-1.5'
                        : 'bg-[#1B4332] text-white rounded-ee-sm shadow-xs whitespace-pre-line'
                    }`}
                  >
                    {isAssistant ? (
                      msg.text.split('\n').map((line, lineIdx) => {
                        const trimmed = line.trim();
                        if (!trimmed) {
                          return <div key={lineIdx} className="h-1" aria-hidden="true" />;
                        }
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
                          <div key={lineIdx} className="flex items-start gap-2 ps-1">
                            <span
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8A6035] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{rendered}</span>
                          </div>
                        ) : (
                          <p key={lineIdx}>{rendered}</p>
                        );
                      })
                    ) : (
                      msg.text
                    )}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-end gap-3 justify-start">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#DFDAD0] bg-[#FFFFFF] shrink-0 flex items-center justify-center">
                  <PalmMascot size={36} thinking />
                </div>
                <div className="rounded-2xl rounded-es-sm px-4 py-3 bg-[#FFFFFF] border border-[#DFDAD0] text-sm text-[#5C574F] flex items-center gap-2">
                  <span>{t.bulbulThinking}</span>
                  <span className="inline-flex gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8A6035] animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8A6035] animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8A6035] animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    />
                  </span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs md:text-sm flex items-start gap-2.5"
              >
                <TriangleAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Suggested Prompts */}
          <div className="px-5 md:px-6 pt-3 pb-2 bg-[#FFFFFF] border-t border-[#EFECE5] flex flex-wrap gap-2">
            {suggestions.map((sug) => (
              <button
                key={sug}
                type="button"
                disabled={loading}
                onClick={() => void sendMessage(sug)}
                className="text-xs font-medium px-3 py-1.5 rounded-md border border-[#DFDAD0] bg-[#F8F7F4] text-[#1A1816] hover:border-[#1B4332] hover:bg-[#EFECE5] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-4 md:px-6 bg-[#FFFFFF] flex items-center gap-2.5"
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
              className="flex-1 px-4 py-3 text-sm bg-[#F8F7F4] border border-[#DFDAD0] rounded-xl text-[#1A1816] placeholder:text-[#5C574F]/75 focus:border-[#1B4332]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-50 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              <span>{t.bulbulSend}</span>
            </button>
          </form>

          <p className="px-6 pb-4 bg-[#FFFFFF] text-[11px] text-[#5C574F] text-center">
            {t.bulbulFootnote}
          </p>
        </div>
      </div>
    </section>
  );
}
