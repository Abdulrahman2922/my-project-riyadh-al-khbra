import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Star,
  Trash2,
  TriangleAlert,
  Upload,
  Users,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { GOOGLE_SHEETS_CSV_TEMPLATE } from '../data/siteData';
import { LangCode, TranslationDict } from '../i18n/translations';
import {
  ArticleCategory,
  DataSourceState,
  LandmarkItem,
  NeighborhoodItem,
  NewsArticle,
  NotableFigure,
  ServiceRequestStatus,
  ServiceSubmission,
  TimelineEvent,
  VideoItem,
} from '../types/content';
import { ADMIN_SESSION_KEY, verifyAdminPasscode } from '../utils/auth';
import { clearAdminToken, unlockAdminServer } from '../utils/adminApi';
import { downloadTextFile, generateStandaloneHtml } from '../utils/htmlExporter';
import { HeroOverrides } from '../utils/siteContentStore';
import { markOwnerDevice } from '../utils/visitorStats';
import { AdminContentManager } from './AdminContentManager';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDict;
  lang: LangCode;
  dataState: DataSourceState;
  visitorCount: number | null;
  authUser: User | null;
  isFirebaseAdmin: boolean;
  hasSubmissionsAccess: boolean;
  onAdminTokenChange: (token: string | null) => void;
  onRefreshSubmissions: () => Promise<void>;
  submissionsError: string | null;
  onAdminSignIn: () => Promise<void>;
  onAdminSignOut: () => Promise<void>;
  onResetVisitorCount: () => Promise<void>;
  submissions: ServiceSubmission[];
  landmarks: LandmarkItem[];
  figures: NotableFigure[];
  neighborhoods: NeighborhoodItem[];
  timeline: TimelineEvent[];
  videos: VideoItem[];
  heroOverrides: HeroOverrides;
  defaultHero: { kicker: string; title: string; lead: string };
  onSaveArticle: (article: NewsArticle) => void;
  onDeleteArticle: (id: string) => void;
  onResetLocal: () => void;
  onSyncSheet: (sheetUrl: string, simulateFailure?: boolean) => Promise<void>;
  onImportArticles: (articles: NewsArticle[]) => void;
  onUpdateSubmissionStatus: (id: string, status: ServiceRequestStatus) => Promise<void>;
  onDeleteSubmission: (id: string) => Promise<void>;
  onSaveLandmarks: (next: LandmarkItem[]) => void;
  onSaveFigures: (next: NotableFigure[]) => void;
  onSaveNeighborhoods: (next: NeighborhoodItem[]) => void;
  onSaveTimeline: (next: TimelineEvent[]) => void;
  onSaveVideos: (next: VideoItem[]) => void;
  onSaveHero: (next: HeroOverrides | null) => void;
  onResetSection: (section: 'landmarks' | 'figures' | 'neighborhoods' | 'timeline' | 'videos' | 'hero') => void;
}

type AdminTab =
  | 'articles'
  | 'landmarks'
  | 'figures'
  | 'neighborhoods'
  | 'timeline'
  | 'videos'
  | 'hero'
  | 'submissions'
  | 'source'
  | 'export';

export function AdminModal({
  open,
  onClose,
  t,
  lang,
  dataState,
  visitorCount,
  authUser,
  isFirebaseAdmin,
  hasSubmissionsAccess,
  onAdminTokenChange,
  onRefreshSubmissions,
  submissionsError,
  onAdminSignIn,
  onAdminSignOut,
  onResetVisitorCount,
  submissions,
  landmarks,
  figures,
  neighborhoods,
  timeline,
  videos,
  heroOverrides,
  defaultHero,
  onSaveArticle,
  onDeleteArticle,
  onResetLocal,
  onSyncSheet,
  onImportArticles,
  onUpdateSubmissionStatus,
  onDeleteSubmission,
  onSaveLandmarks,
  onSaveFigures,
  onSaveNeighborhoods,
  onSaveTimeline,
  onSaveVideos,
  onSaveHero,
  onResetSection,
}: AdminModalProps) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const [tab, setTab] = useState<AdminTab>('articles');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<ArticleCategory>('أخبار');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [author, setAuthor] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sourceName, setSourceName] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [articleFeedback, setArticleFeedback] = useState('');

  const [sheetUrlInput, setSheetUrlInput] = useState(dataState.sheetUrl);
  const [syncing, setSyncing] = useState(false);
  const [sourceFeedback, setSourceFeedback] = useState('');
  const [exportFeedback, setExportFeedback] = useState('');
  const [subFilter, setSubFilter] = useState<'الكل' | ServiceRequestStatus>('الكل');
  const [subActionError, setSubActionError] = useState('');
  const [refreshingSubs, setRefreshingSubs] = useState(false);
  const [resettingVisitors, setResettingVisitors] = useState(false);
  const [visitorsResetMsg, setVisitorsResetMsg] = useState('');
  const [inlinePass, setInlinePass] = useState('');
  const [inlinePassErr, setInlinePassErr] = useState('');
  const [inlineVerifying, setInlineVerifying] = useState(false);

  useEffect(() => {
    setSheetUrlInput(dataState.sheetUrl);
  }, [dataState.sheetUrl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const statusLabel = (s: 'الكل' | ServiceRequestStatus) => {
    if (s === 'الكل') return t.adminStatusAll;
    if (s === 'جديد') return t.adminStatusNew;
    if (s === 'تمت المراجعة') return t.adminStatusReviewed;
    return t.adminStatusDone;
  };

  const reqTypeLabel = (val: string) => {
    if (val === 'شكوى') return t.reqComplaint;
    if (val === 'طلب خدمة') return t.reqService;
    if (val === 'اقتراح') return t.reqSuggestion;
    if (val === 'استفسار') return t.reqInquiry;
    return val;
  };

  const roleLabel = (val: string) => {
    if (val === 'مقيم في المحافظة') return t.roleResident;
    if (val === 'زائر' || val === 'زائر مهتم') return t.roleVisitor;
    if (val === 'طالب') return t.roleStudent;
    if (val === 'معلم') return t.roleTeacher;
    return val;
  };

  const categoryLabel = (c: ArticleCategory) => {
    if (c === 'أخبار') return t.catNews;
    if (c === 'مقالات') return t.catArticles;
    if (c === 'فعاليات') return t.catEvents;
    return t.catHeritage;
  };

  const formatDate = (iso: string) => {
    try {
      const locale = lang === 'ar' ? 'ar-SA' : lang === 'ur' ? 'ur-PK' : lang === 'fa' ? 'fa-IR' : 'en-US';
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const clearForm = () => {
    setEditingId(null);
    setTitle('');
    setSummary('');
    setContent('');
    setCategory('أخبار');
    setDate(new Date().toISOString().slice(0, 10));
    setAuthor('');
    setImageUrl('');
    setSourceName('');
    setSourceUrl('');
  };

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setAuthError('');
    try {
      let token: string | null = null;
      try {
        token = await unlockAdminServer(passcode);
      } catch {
        token = null;
      }
      const ok = Boolean(token) || (await verifyAdminPasscode(passcode));
      if (ok) {
        markOwnerDevice();
        if (token) onAdminTokenChange(token);
        setUnlocked(true);
        setPasscode('');
        try {
          sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
        } catch {
          // ignore
        }
      } else {
        setAuthError(t.adminWrongPass);
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleLock = () => {
    clearAdminToken();
    onAdminTokenChange(null);
    setUnlocked(false);
    setPasscode('');
    setAuthError('');
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const handleStartEdit = (article: NewsArticle) => {
    setEditingId(article.id);
    setTitle(article.title);
    setSummary(article.summary);
    setContent(article.content);
    setCategory(article.category);
    setDate(article.date);
    setAuthor(article.author);
    setImageUrl(article.imageUrl || '');
    setSourceName(article.sourceName || '');
    setSourceUrl(article.sourceUrl || '');
    setArticleFeedback('');
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) {
      setArticleFeedback(t.adminErrRequired);
      return;
    }

    const saved: NewsArticle = {
      id: editingId || `local-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim(),
      content: content.trim(),
      category,
      date: date || new Date().toISOString().slice(0, 10),
      author: author.trim() || t.siteName,
      imageUrl: imageUrl.trim() || undefined,
      sourceName: sourceName.trim() || undefined,
      sourceUrl: sourceUrl.trim() || undefined,
    };

    onSaveArticle(saved);
    setArticleFeedback(editingId ? t.adminSavedMsg : t.adminAddedMsg);
    clearForm();
  };

  const handleSync = async (simulateFailure = false) => {
    setSyncing(true);
    setSourceFeedback('');
    try {
      await onSyncSheet(sheetUrlInput, simulateFailure);
      setSourceFeedback(
        simulateFailure ? t.newsModeFallback : sheetUrlInput.trim() ? t.newsModeSheet : t.newsModeLocal
      );
    } finally {
      setSyncing(false);
    }
  };

  const handleDownloadCsv = () => {
    downloadTextFile('riyad-alkhabra-news-template.csv', GOOGLE_SHEETS_CSV_TEMPLATE, 'text/csv;charset=utf-8');
    setSourceFeedback(t.adminSrcCsvDone);
  };

  const handleExportJson = () => {
    downloadTextFile(
      'riyad-alkhabra-articles.json',
      JSON.stringify(dataState.articles, null, 2),
      'application/json;charset=utf-8'
    );
    setSourceFeedback(t.adminSrcJsonDone);
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        setSourceFeedback(t.adminSrcJsonInvalid);
        return;
      }
      onImportArticles(parsed as NewsArticle[]);
      setSourceFeedback(`${t.adminSrcImportDone} (${parsed.length})`);
    } catch {
      setSourceFeedback(t.adminSrcJsonInvalid);
    }
  };

  const handleDownloadHtml = () => {
    const html = generateStandaloneHtml(dataState.articles, dataState.sheetUrl);
    downloadTextFile('riyad-alkhabra.html', html, 'text/html;charset=utf-8');
    setExportFeedback(t.adminExportDone);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FFFFFF] border-b border-[#DFDAD0]">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            <h2 id="admin-modal-title" className="font-display text-2xl font-bold text-[#1A1816]">
              {t.adminTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {unlocked && (
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8F7F4] border border-[#DFDAD0] text-xs"
                title={t.adminVisitorsOwnerNote}
              >
                <Users className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                <span className="text-[#5C574F]">{t.adminVisitorsLabel}:</span>
                <strong className="font-display text-sm font-bold text-[#1A1816] tabular-nums">
                  {visitorCount === null ? '—' : visitorCount.toLocaleString(lang === 'ar' ? 'ar-SA' : 'en-US')}
                </strong>
              </div>
            )}
            {unlocked && (
              <button
                type="button"
                onClick={handleLock}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5C574F] hover:text-[#1A1816] border border-[#DFDAD0] rounded-md cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.adminLockBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DFDAD0] text-[#1A1816] hover:bg-[#EFECE5] cursor-pointer"
              aria-label={t.footerClose}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!unlocked ? (
          <div className="p-8 md:p-12 max-w-md mx-auto">
            <p className="text-sm text-[#5C574F] leading-relaxed mb-6">{t.adminLockPrompt}</p>
            <form onSubmit={handleUnlock} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-sm font-medium text-[#1A1816] mb-1.5"
                >
                  {t.adminPassLabel}
                </label>
                <div className="relative">
                  <input
                    id="admin-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="off"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={t.adminPassPlaceholder}
                    className="w-full ps-3.5 pe-11 py-2.5 text-sm bg-[#F8F7F4] border border-[#DFDAD0] rounded-md text-[#1A1816] focus:border-[#1B4332]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    className="absolute inset-y-0 end-0 px-3 flex items-center text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
                    aria-label={showPasscode ? 'Hide' : 'Show'}
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {authError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-[#991B1B]">
                    {authError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={verifying}
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
              >
                {verifying ? t.adminVerifying : t.adminUnlockBtn}
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap gap-1 px-6 pt-3 bg-[#F8F7F4] border-b border-[#DFDAD0]">
              {(
                [
                  ['articles', t.adminTabArticles],
                  ['landmarks', t.navLandmarks],
                  ['figures', t.navFigures],
                  ['neighborhoods', t.navNeighborhoods],
                  ['timeline', t.navHistory],
                  ['videos', lang === 'ar' ? 'المرئيات' : lang === 'ur' ? 'ویڈیوز' : lang === 'fa' ? 'ویدیوها' : 'Videos'],
                  ['hero', lang === 'ar' ? 'الواجهة' : lang === 'ur' ? 'مرکزی صفحہ' : lang === 'fa' ? 'صفحه اول' : 'Hero'],
                  ['submissions', hasSubmissionsAccess ? `${t.adminTabSubmissions} (${submissions.length})` : t.adminTabSubmissions],
                  ['source', t.adminTabSource],
                  ['export', t.adminTabExport],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`px-3.5 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    tab === id
                      ? 'border-[#1B4332] text-[#1B4332]'
                      : 'border-transparent text-[#5C574F] hover:text-[#1A1816]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {(tab === 'landmarks' ||
              tab === 'figures' ||
              tab === 'neighborhoods' ||
              tab === 'timeline' ||
              tab === 'videos' ||
              tab === 'hero') && (
              <AdminContentManager
                key={`${tab}-${lang}`}
                section={tab}
                lang={lang}
                landmarks={landmarks}
                figures={figures}
                neighborhoods={neighborhoods}
                timeline={timeline}
                videos={videos}
                hero={heroOverrides}
                defaultHero={defaultHero}
                onSaveLandmarks={onSaveLandmarks}
                onSaveFigures={onSaveFigures}
                onSaveNeighborhoods={onSaveNeighborhoods}
                onSaveTimeline={onSaveTimeline}
                onSaveVideos={onSaveVideos}
                onSaveHero={onSaveHero}
                onResetSection={onResetSection}
              />
            )}

            {tab === 'articles' && (
              <div className="p-6 space-y-8">
                <form
                  onSubmit={handleSave}
                  className="p-5 rounded-lg bg-[#F8F7F4] border border-[#DFDAD0] space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#1A1816]">
                      {editingId ? t.adminEditArticleHeading : t.adminAddArticleHeading}
                    </h3>
                    {editingId && (
                      <button
                        type="button"
                        onClick={clearForm}
                        className="text-xs text-[#5C574F] hover:text-[#1A1816] underline cursor-pointer"
                      >
                        {t.adminCancelEdit}
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label htmlFor="adm-title" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldTitle}
                      </label>
                      <input
                        id="adm-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="adm-cat" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldCategory}
                      </label>
                      <select
                        id="adm-cat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                      >
                        <option value="أخبار">{t.catNews}</option>
                        <option value="مقالات">{t.catArticles}</option>
                        <option value="فعاليات">{t.catEvents}</option>
                        <option value="تراث">{t.catHeritage}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="adm-date" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldDate}
                      </label>
                      <input
                        id="adm-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md tabular-nums"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="adm-author" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldAuthor}
                      </label>
                      <input
                        id="adm-author"
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder={t.siteName}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                      />
                    </div>

                    <div>
                      <label htmlFor="adm-image" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldImage}
                      </label>
                      <input
                        id="adm-image"
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="/assets/images/alkhabra_1.jpg"
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="adm-summary" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldSummary}
                      </label>
                      <input
                        id="adm-summary"
                        type="text"
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="adm-content" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldContent}
                      </label>
                      <textarea
                        id="adm-content"
                        rows={4}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md leading-relaxed"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="adm-src-name" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldSourceName}
                      </label>
                      <input
                        id="adm-src-name"
                        type="text"
                        value={sourceName}
                        onChange={(e) => setSourceName(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                      />
                    </div>

                    <div>
                      <label htmlFor="adm-src-url" className="block text-xs font-medium text-[#1A1816] mb-1">
                        {t.adminFieldSourceUrl}
                      </label>
                      <input
                        id="adm-src-url"
                        type="url"
                        value={sourceUrl}
                        onChange={(e) => setSourceUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>{editingId ? t.adminSaveChangesBtn : t.adminPublishBtn}</span>
                    </button>
                    {articleFeedback && (
                      <span role="status" className="text-xs font-medium text-[#1B4332]">
                        {articleFeedback}
                      </span>
                    )}
                  </div>
                </form>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="font-display text-xl font-bold text-[#1A1816]">
                      {t.adminArticlesListHeading} ({dataState.articles.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onResetLocal();
                        setArticleFeedback(t.adminResetMsg);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.adminRestoreDefault}</span>
                    </button>
                  </div>

                  <div className="divide-y divide-[#DFDAD0] border-t border-b border-[#DFDAD0]">
                    {dataState.articles.map((article) => (
                      <div
                        key={article.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#1A1816] truncate">
                            {article.title}
                          </p>
                          <p className="text-xs text-[#5C574F] mt-0.5 tabular-nums">
                            {categoryLabel(article.category)} · {formatDate(article.date)} ·{' '}
                            {article.author}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(article)}
                            className="px-3 py-1.5 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md cursor-pointer"
                          >
                            {t.adminEdit}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteArticle(article.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#991B1B] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-md cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.adminDelete}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'submissions' && (() => {
              const filteredSubs =
                subFilter === 'الكل'
                  ? submissions
                  : submissions.filter((s) => s.status === subFilter);
              const newCount = submissions.filter((s) => s.status === 'جديد').length;
              const avgRating =
                submissions.length > 0
                  ? (
                      submissions.reduce((sum, s) => sum + s.rating, 0) / submissions.length
                    ).toFixed(1)
                  : '—';

              const handleInlineUnlock = async (e: FormEvent) => {
                e.preventDefault();
                setInlineVerifying(true);
                setInlinePassErr('');
                try {
                  const token = await unlockAdminServer(inlinePass);
                  if (token) {
                    markOwnerDevice();
                    onAdminTokenChange(token);
                    setInlinePass('');
                  } else {
                    setInlinePassErr(t.adminWrongPass);
                  }
                } catch {
                  setInlinePassErr(t.adminSubSyncError);
                } finally {
                  setInlineVerifying(false);
                }
              };

              const handleStatusClick = async (id: string, status: ServiceRequestStatus) => {
                setSubActionError('');
                try {
                  await onUpdateSubmissionStatus(id, status);
                } catch {
                  setSubActionError(t.adminSubSyncError);
                }
              };

              const handleDeleteClick = async (id: string) => {
                setSubActionError('');
                try {
                  await onDeleteSubmission(id);
                } catch {
                  setSubActionError(t.adminSubSyncError);
                }
              };

              return (
                <div className="p-6 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#1A1816] mb-1">
                        {t.adminSubHeading}
                      </h3>
                      <p className="text-sm text-[#5C574F]">{t.adminSubPasscodeHint}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {hasSubmissionsAccess && (
                        <button
                          type="button"
                          disabled={refreshingSubs}
                          onClick={async () => {
                            setRefreshingSubs(true);
                            try {
                              await onRefreshSubmissions();
                            } finally {
                              setRefreshingSubs(false);
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#DFDAD0] bg-[#F8F7F4] rounded-md text-[#1A1816] hover:bg-[#EFECE5] disabled:opacity-50 cursor-pointer"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 text-[#1B4332] ${refreshingSubs ? 'animate-spin' : ''}`}
                            aria-hidden="true"
                          />
                          <span>{t.adminSubRefreshBtn}</span>
                        </button>
                      )}
                      {authUser && (
                        <button
                          type="button"
                          onClick={() => onAdminSignOut()}
                          className="px-2.5 py-1.5 border border-[#DFDAD0] rounded-md text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
                        >
                          {t.adminSubSignOutBtn}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#DFDAD0] rounded-lg bg-[#F8F7F4]">
                    <div className="p-4 border-s border-[#DFDAD0] first:border-s-0 space-y-1">
                      <p className="font-display text-2xl font-bold text-[#1B4332] tabular-nums">
                        {visitorCount === null ? '—' : visitorCount.toLocaleString(lang === 'ar' ? 'ar-SA' : 'en-US')}
                      </p>
                      <p className="text-xs text-[#5C574F]">{t.adminVisitorsLabel}</p>
                      <p className="text-[11px] text-[#8A6035]">{t.adminVisitorsOwnerNote}</p>
                      {isFirebaseAdmin && (
                        <button
                          type="button"
                          disabled={resettingVisitors}
                          onClick={async () => {
                            setResettingVisitors(true);
                            setVisitorsResetMsg('');
                            setSubActionError('');
                            try {
                              await onResetVisitorCount();
                              setVisitorsResetMsg(t.adminVisitorsResetDone);
                            } catch {
                              setSubActionError(t.adminSubSyncError);
                            } finally {
                              setResettingVisitors(false);
                            }
                          }}
                          className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-medium text-[#5C574F] hover:text-[#991B1B] underline underline-offset-2 disabled:opacity-50 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" aria-hidden="true" />
                          <span>{t.adminVisitorsResetBtn}</span>
                        </button>
                      )}
                      {visitorsResetMsg && (
                        <p role="status" className="text-[11px] font-medium text-[#1B4332]">
                          {visitorsResetMsg}
                        </p>
                      )}
                    </div>
                    <div className="p-4 border-s border-[#DFDAD0]">
                      <p className="font-display text-2xl font-bold text-[#1A1816] tabular-nums">
                        {hasSubmissionsAccess ? submissions.length : '—'}
                      </p>
                      <p className="text-xs text-[#5C574F]">{t.adminSubTotal}</p>
                    </div>
                    <div className="p-4 border-t sm:border-t-0 sm:border-s border-[#DFDAD0]">
                      <p className="font-display text-2xl font-bold text-[#991B1B] tabular-nums">
                        {hasSubmissionsAccess ? newCount : '—'}
                      </p>
                      <p className="text-xs text-[#5C574F]">{t.adminSubNew}</p>
                    </div>
                    <div className="p-4 border-t sm:border-t-0 border-s border-[#DFDAD0]">
                      <p className="font-display text-2xl font-bold text-[#1B4332] tabular-nums flex items-center gap-1.5">
                        <span>{hasSubmissionsAccess ? avgRating : '—'}</span>
                        <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                      </p>
                      <p className="text-xs text-[#5C574F]">{t.adminSubAvg}</p>
                    </div>
                  </div>

                  {!hasSubmissionsAccess ? (
                    <form
                      onSubmit={handleInlineUnlock}
                      className="p-6 rounded-lg border border-[#DFDAD0] bg-[#F8F7F4] space-y-3 max-w-md"
                    >
                      <p className="text-sm text-[#1A1816] leading-relaxed">{t.adminLockPrompt}</p>
                      <div className="flex gap-2">
                        <input
                          type="password"
                          inputMode="numeric"
                          autoComplete="off"
                          value={inlinePass}
                          onChange={(e) => setInlinePass(e.target.value)}
                          placeholder={t.adminPassPlaceholder}
                          className="flex-1 px-3 py-2 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md text-[#1A1816]"
                          required
                        />
                        <button
                          type="submit"
                          disabled={inlineVerifying}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-60 rounded-md cursor-pointer"
                        >
                          {inlineVerifying ? t.adminVerifying : t.adminUnlockBtn}
                        </button>
                      </div>
                      {inlinePassErr && (
                        <p role="alert" className="text-xs font-medium text-[#991B1B]">
                          {inlinePassErr}
                        </p>
                      )}
                    </form>
                  ) : (
                    <>
                      {(submissionsError || subActionError) && (
                        <p role="alert" className="text-xs font-medium text-[#991B1B]">
                          {subActionError || submissionsError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F7F4] border border-[#DFDAD0] rounded-lg w-fit">
                        {(['الكل', 'جديد', 'تمت المراجعة', 'مكتمل'] as const).map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setSubFilter(status)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                              subFilter === status
                                ? 'bg-[#FFFFFF] text-[#1A1816] shadow-xs'
                                : 'text-[#5C574F] hover:text-[#1A1816]'
                            }`}
                          >
                            {statusLabel(status)}
                          </button>
                        ))}
                      </div>

                      {filteredSubs.length === 0 ? (
                        <div className="py-12 text-center border border-[#DFDAD0] rounded-lg bg-[#F8F7F4] text-sm text-[#5C574F]">
                          {t.adminSubEmpty}
                        </div>
                      ) : (
                        <div className="divide-y divide-[#DFDAD0] border-t border-b border-[#DFDAD0]">
                          {filteredSubs.map((sub) => (
                            <div key={sub.id} className="py-4 space-y-2.5">
                              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                <div>
                                  <p className="text-xs text-[#5C574F] tabular-nums">
                                    <span className="font-semibold text-[#8A6035]">
                                      {reqTypeLabel(sub.type)}
                                    </span>
                                    <span aria-hidden="true"> · </span>
                                    <span>{roleLabel(sub.senderRole)}</span>
                                    <span aria-hidden="true"> · </span>
                                    <span>{formatDate(sub.createdAt)}</span>
                                    <span aria-hidden="true"> · </span>
                                    <span className="font-medium text-[#1A1816]">
                                      {statusLabel(sub.status)}
                                    </span>
                                  </p>
                                  <h4 className="text-base font-bold text-[#1A1816] mt-1">
                                    {sub.subject}
                                  </h4>
                                </div>

                                <div className="flex items-center gap-0.5 shrink-0">
                                  {[1, 2, 3, 4, 5].map((n) => (
                                    <Star
                                      key={n}
                                      className={`w-4 h-4 ${
                                        n <= sub.rating
                                          ? 'fill-[#D97706] text-[#D97706]'
                                          : 'fill-transparent text-[#D6D3D1]'
                                      }`}
                                      aria-hidden="true"
                                    />
                                  ))}
                                </div>
                              </div>

                              <p className="text-sm text-[#5C574F] leading-relaxed">{sub.details}</p>

                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                {sub.status !== 'تمت المراجعة' && (
                                  <button
                                    type="button"
                                    onClick={() => handleStatusClick(sub.id, 'تمت المراجعة')}
                                    className="px-3 py-1.5 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md cursor-pointer"
                                  >
                                    {t.adminSubMarkReviewed}
                                  </button>
                                )}
                                {sub.status !== 'مكتمل' && (
                                  <button
                                    type="button"
                                    onClick={() => handleStatusClick(sub.id, 'مكتمل')}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1B4332] border border-[#1B4332]/40 hover:bg-[#E8F0EB] rounded-md cursor-pointer"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>{t.adminSubMarkDone}</span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleDeleteClick(sub.id)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#991B1B] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-md cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{t.adminDelete}</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })()}

            {tab === 'source' && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#1A1816] mb-2">
                    {t.adminSrcHeading}
                  </h3>
                  <p className="text-sm text-[#5C574F] leading-relaxed max-w-prose">
                    {t.adminSrcDesc}
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[#F8F7F4] border border-[#DFDAD0] space-y-4">
                  <div>
                    <label htmlFor="sheet-url" className="block text-xs font-medium text-[#1A1816] mb-1.5">
                      {t.adminSrcLabel}
                    </label>
                    <input
                      id="sheet-url"
                      type="url"
                      dir="ltr"
                      value={sheetUrlInput}
                      onChange={(e) => setSheetUrlInput(e.target.value)}
                      placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                      className="w-full px-3 py-2.5 text-sm bg-[#FFFFFF] border border-[#DFDAD0] rounded-md font-mono text-left"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={syncing}
                      onClick={() => handleSync(false)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] disabled:opacity-60 rounded-md cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
                      <span>{t.adminSrcSyncBtn}</span>
                    </button>

                    <button
                      type="button"
                      disabled={syncing}
                      onClick={() => handleSync(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#92400E] bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#FCD34D] rounded-md cursor-pointer"
                    >
                      <TriangleAlert className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.adminSrcTestFailBtn}</span>
                    </button>
                  </div>

                  <div className="pt-3 border-t border-[#DFDAD0] text-xs text-[#5C574F] space-y-1">
                    <p>
                      {t.adminSrcCurrentMode}{' '}
                      <strong className="text-[#1A1816]">
                        {dataState.mode === 'sheet'
                          ? t.newsModeSheet
                          : dataState.mode === 'fallback-after-error'
                            ? t.newsModeFallback
                            : t.newsModeLocal}
                      </strong>
                    </p>
                    {dataState.errorMessage && (
                      <p className="text-[#92400E]">{t.newsErrFallbackMsg}</p>
                    )}
                    {sourceFeedback && <p className="text-[#1B4332] font-medium">{sourceFeedback}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t.adminSrcCsvBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t.adminSrcExportJsonBtn}</span>
                  </button>

                  <label className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md cursor-pointer">
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>{t.adminSrcImportJsonBtn}</span>
                    <input
                      type="file"
                      accept="application/json"
                      className="sr-only"
                      onChange={(e) => {
                        handleImportJson(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
              </div>
            )}

            {tab === 'export' && (
              <div className="p-6 space-y-5">
                <h3 className="font-display text-2xl font-bold text-[#1A1816]">
                  {t.adminExportHeading}
                </h3>
                <p className="text-sm text-[#5C574F] leading-relaxed max-w-prose">
                  {t.adminExportDesc}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadHtml}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>{t.adminExportDownloadBtn}</span>
                  </button>
                  <a
                    href="/riyad-alkhabra-vscode.zip"
                    download="riyad-alkhabra-vscode.zip"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#8A6035] hover:bg-[#734E2A] rounded-md transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'ar'
                        ? 'تحميل المشروع الكامل مع الصور (ZIP)'
                        : lang === 'ur'
                          ? 'مکمل پروجیکٹ تصاویر سمیت ڈاؤن لوڈ کریں (ZIP)'
                          : lang === 'fa'
                            ? 'دانلود پروژه کامل همراه با تصاویر (ZIP)'
                            : 'Download Full Project + Images (ZIP)'}
                    </span>
                  </a>
                  <a
                    href="/riyad-alkhabra.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md"
                  >
                    <span>{t.adminExportPreviewBtn}</span>
                  </a>
                </div>
                {exportFeedback && (
                  <p role="status" className="text-xs font-medium text-[#1B4332]">
                    {exportFeedback}
                  </p>
                )}
                <p className="text-xs text-[#5C574F] border-t border-[#DFDAD0] pt-4 leading-relaxed">
                  {t.adminExportNote}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
