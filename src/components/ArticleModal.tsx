import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { LangCode, TranslationDict } from '../i18n/translations';
import { ArticleCategory, NewsArticle } from '../types/content';
import { SafeImage } from './SafeImage';

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
  t: TranslationDict;
  lang: LangCode;
}

export function ArticleModal({ article, onClose, t, lang }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  const categoryLabel = (c: ArticleCategory) => {
    if (c === 'أخبار') return t.catNews;
    if (c === 'مقالات') return t.catArticles;
    if (c === 'فعاليات') return t.catEvents;
    return t.catHeritage;
  };

  const formattedDate = (() => {
    try {
      const locale = lang === 'ar' ? 'ar-SA' : lang === 'ur' ? 'ur-PK' : lang === 'fa' ? 'fa-IR' : 'en-US';
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(new Date(article.date));
    } catch {
      return article.date;
    }
  })();

  const paragraphs = article.content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <article
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF]/95 border-b border-[#DFDAD0]">
          <div className="flex items-center gap-2 text-xs text-[#5C574F] truncate">
            <span className="font-medium text-[#8A6035]">{categoryLabel(article.category)}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date} className="tabular-nums">
              {formattedDate}
            </time>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DFDAD0] text-[#1A1816] hover:bg-[#EFECE5] transition-colors cursor-pointer shrink-0"
            aria-label={t.footerClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-10">
          <h2
            id="article-modal-title"
            className="text-3xl md:text-4xl font-bold text-[#1A1816] leading-snug mb-3"
          >
            {article.title}
          </h2>
          <p className="text-sm text-[#5C574F] mb-6">
            <span className="text-[#1A1816] font-medium">{article.author}</span>
          </p>

          {article.imageUrl && (
            <figure className="mb-8">
              <SafeImage
                src={article.imageUrl}
                alt={article.title}
                containerClassName="aspect-[16/9] rounded-lg overflow-hidden bg-[#EFECE5] border border-[#DFDAD0]"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </figure>
          )}

          <p className="text-lg font-medium text-[#1A1816] leading-relaxed mb-6 pb-6 border-b border-[#EFECE5]">
            {article.summary}
          </p>

          <div className="space-y-4 text-[16px] text-[#1A1816]/90 leading-loose max-w-prose">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {article.sourceName && (
            <div className="mt-10 pt-5 border-t border-[#DFDAD0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C574F]">
              <span>
                {t.articleSourceLabel} {article.sourceName}
              </span>
              {article.sourceUrl && (
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1B4332] font-medium hover:underline underline-offset-4"
                >
                  <span>{t.figuresSource}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
