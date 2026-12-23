import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Lock,
  RefreshCw,
  Search,
  TriangleAlert,
} from 'lucide-react';
import { AdminModal } from './components/AdminModal';
import { ArticleModal } from './components/ArticleModal';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { LiveInfoBar } from './components/LiveInfoBar';
import { NeighborhoodsSection } from './components/NeighborhoodsSection';
import { SafeImage } from './components/SafeImage';
import { ServicesSection } from './components/ServicesSection';
import { TeamModal } from './components/TeamModal';
import { VideoSection } from './components/VideoSection';
import { DEFAULT_ARTICLES } from './data/siteData';
import { ADMIN_EMAIL, auth, googleProvider } from './firebase';
import {
  LOCALIZED_CULTURE_HIGHLIGHTS,
  LOCALIZED_DEFAULT_ARTICLES,
  LOCALIZED_FIGURES,
  LOCALIZED_LANDMARKS,
  LOCALIZED_NEIGHBORHOODS,
  LOCALIZED_OVERVIEW_FACTS,
  LOCALIZED_STUDENT_TEAM,
  LOCALIZED_TIMELINE,
  LOCALIZED_VIDEOS,
} from './i18n/localizedContent';
import { LANGUAGES, LangCode, TRANSLATIONS } from './i18n/translations';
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
} from './types/content';
import {
  createServerSubmission,
  deleteServerSubmission,
  fetchAdminSubmissions,
  updateServerSubmissionStatus,
} from './utils/adminApi';
import {
  CreateSubmissionInput,
  createSubmission,
  deleteSubmission,
  subscribeSubmissions,
  updateSubmissionStatus,
} from './utils/submissionsService';
import {
  markOwnerDevice,
  recordVisitOnce,
  resetVisitorCount,
  subscribeVisitorCount,
} from './utils/visitorStats';
import {
  fetchFromSheetOrFallback,
  loadLocalArticles,
  loadSheetUrl,
  saveLocalArticles,
  saveSheetUrl,
} from './utils/dataSource';
import {
  clearSiteContent,
  HeroOverrides,
  loadSiteContent,
  saveSiteContent,
  SiteContentOverrides,
} from './utils/siteContentStore';

const LANG_STORAGE_KEY = 'rk_lang_v1';

const CATEGORIES: Array<'الكل' | ArticleCategory> = [
  'الكل',
  'أخبار',
  'مقالات',
  'فعاليات',
  'تراث',
];

function loadInitialLang(): LangCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as LangCode | null;
    if (saved && (saved === 'ar' || saved === 'en' || saved === 'ur' || saved === 'fa')) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'ar';
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => loadInitialLang());
  const t = TRANSLATIONS[lang];
  const isRtl = LANGUAGES.find((l) => l.code === lang)?.dir === 'rtl';
  const DirArrow = isRtl ? ArrowLeft : ArrowRight;

  const [siteContent, setSiteContent] = useState<SiteContentOverrides>(() => loadSiteContent());

  const overviewFacts = LOCALIZED_OVERVIEW_FACTS[lang];
  const figures = siteContent.figures ?? LOCALIZED_FIGURES[lang];
  const timeline = siteContent.timeline ?? LOCALIZED_TIMELINE[lang];
  const landmarks = siteContent.landmarks ?? LOCALIZED_LANDMARKS[lang];
  const neighborhoods = siteContent.neighborhoods ?? LOCALIZED_NEIGHBORHOODS[lang];
  const videos = siteContent.videos ?? LOCALIZED_VIDEOS[lang];
  const heroOverrides = siteContent.hero ?? {};
  const highlights = LOCALIZED_CULTURE_HIGHLIGHTS[lang];
  const studentTeam = LOCALIZED_STUDENT_TEAM[lang];

  const updateSiteContent = (patch: Partial<SiteContentOverrides>) => {
    setSiteContent((prev) => {
      const next = { ...prev, ...patch };
      saveSiteContent(next);
      return next;
    });
  };

  const handleResetSection = (
    section: 'landmarks' | 'figures' | 'neighborhoods' | 'timeline' | 'videos' | 'hero'
  ) => {
    updateSiteContent({ [section]: null });
  };

  useEffect(() => {
    const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'rtl';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = t.siteName;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.siteName]);

  const [dataState, setDataState] = useState<DataSourceState>(() => ({
    articles: loadLocalArticles(),
    mode: 'local',
    sheetUrl: loadSheetUrl(),
    lastSyncedAt: null,
    errorMessage: null,
  }));
  const [serverSubmissions, setServerSubmissions] = useState<ServiceSubmission[]>([]);
  const [cloudSubmissions, setCloudSubmissions] = useState<ServiceSubmission[]>([]);
  const [submissionsError, setSubmissionsError] = useState<string | null>(null);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const isFirebaseAdmin = Boolean(
    authUser && authUser.emailVerified && authUser.email === ADMIN_EMAIL
  );
  const hasSubmissionsAccess = Boolean(adminToken || isFirebaseAdmin);
  const [loadingNews, setLoadingNews] = useState<boolean>(false);

  const [selectedCategory, setSelectedCategory] = useState<'الكل' | ArticleCategory>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);

  const isOwnerEmail = Boolean(
    authUser?.email && authUser.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user?.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        markOwnerDevice();
      }
      setAuthUser(user);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = subscribeVisitorCount((count) => setVisitorCount(count));
    return unsub;
  }, []);

  useEffect(() => {
    if (!authReady) return;
    void recordVisitOnce(isOwnerEmail);
  }, [authReady, isOwnerEmail]);

  const loadServerSubmissions = async (token: string) => {
    try {
      const items = await fetchAdminSubmissions(token);
      setServerSubmissions(items);
      setSubmissionsError(null);
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        setAdminToken(null);
        setServerSubmissions([]);
      } else {
        setSubmissionsError(t.adminSubSyncError);
      }
    }
  };

  useEffect(() => {
    if (!adminToken) {
      setServerSubmissions([]);
      return;
    }
    void loadServerSubmissions(adminToken);
    if (!adminOpen) return;
    const id = window.setInterval(() => {
      void loadServerSubmissions(adminToken);
    }, 5000);
    return () => window.clearInterval(id);
  }, [adminToken, adminOpen]);

  useEffect(() => {
    if (!authReady || !isFirebaseAdmin) {
      setCloudSubmissions([]);
      return;
    }
    const unsub = subscribeSubmissions(
      (rows) => {
        setCloudSubmissions(rows);
        setSubmissionsError(null);
      },
      () => {
        if (!adminToken) setSubmissionsError(t.adminSubSyncError);
      }
    );
    return unsub;
  }, [authReady, isFirebaseAdmin, adminToken, t.adminSubSyncError]);

  const submissions = useMemo(() => {
    const merged: ServiceSubmission[] = [];
    const seenIds = new Set<string>();
    const seenFingerprints = new Set<string>();
    for (const item of [...serverSubmissions, ...cloudSubmissions]) {
      const fp = `${item.type}|${item.subject}|${item.details}`;
      if (seenIds.has(item.id) || seenFingerprints.has(fp)) continue;
      seenIds.add(item.id);
      seenFingerprints.add(fp);
      merged.push(item);
    }
    return merged.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [serverSubmissions, cloudSubmissions]);

  useEffect(() => {
    const initialSheetUrl = loadSheetUrl();
    if (!initialSheetUrl) return;
    let active = true;
    setLoadingNews(true);
    fetchFromSheetOrFallback(initialSheetUrl, false)
      .then((result) => {
        if (active) setDataState(result);
      })
      .finally(() => {
        if (active) setLoadingNews(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const localizedArticles = useMemo(() => {
    const localizedMap = new Map(LOCALIZED_DEFAULT_ARTICLES[lang].map((a) => [a.id, a]));
    return dataState.articles.map((article) => {
      const translated = localizedMap.get(article.id);
      if (translated && lang !== 'ar') {
        return {
          ...article,
          title: translated.title,
          summary: translated.summary,
          content: translated.content,
          author: translated.author,
          sourceName: translated.sourceName,
        };
      }
      return article;
    });
  }, [dataState.articles, lang]);

  const formatDate = (iso: string) => {
    try {
      const locale = lang === 'ar' ? 'ar-SA' : lang === 'ur' ? 'ur-PK' : lang === 'fa' ? 'fa-IR' : 'en-US';
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const categoryLabel = (cat: 'الكل' | ArticleCategory) => {
    if (cat === 'الكل') return t.catAll;
    if (cat === 'أخبار') return t.catNews;
    if (cat === 'مقالات') return t.catArticles;
    if (cat === 'فعاليات') return t.catEvents;
    return t.catHeritage;
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedArticles.filter((article) => {
      const catMatch = selectedCategory === 'الكل' || article.category === selectedCategory;
      const qMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [localizedArticles, selectedCategory, searchQuery]);

  const showLeadSplit =
    selectedCategory === 'الكل' && !searchQuery.trim() && filteredArticles.length > 0;
  const leadArticle = showLeadSplit ? filteredArticles[0] : null;
  const secondaryArticles = showLeadSplit ? filteredArticles.slice(1) : filteredArticles;

  const handleSaveArticle = (saved: NewsArticle) => {
    setDataState((prev) => {
      const exists = prev.articles.some((a) => a.id === saved.id);
      const next = exists
        ? prev.articles.map((a) => (a.id === saved.id ? saved : a))
        : [saved, ...prev.articles];
      saveLocalArticles(next);
      return {
        ...prev,
        articles: next,
        mode: prev.mode === 'sheet' ? 'local' : prev.mode,
      };
    });
  };

  const handleDeleteArticle = (id: string) => {
    setDataState((prev) => {
      const next = prev.articles.filter((a) => a.id !== id);
      saveLocalArticles(next);
      return { ...prev, articles: next };
    });
  };

  const handleResetLocal = () => {
    const fresh = [...DEFAULT_ARTICLES];
    saveLocalArticles(fresh);
    saveSheetUrl('');
    clearSiteContent();
    setSiteContent({
      landmarks: null,
      figures: null,
      neighborhoods: null,
      timeline: null,
      videos: null,
      hero: null,
    });
    setDataState({
      articles: fresh,
      mode: 'local',
      sheetUrl: '',
      lastSyncedAt: new Date().toISOString(),
      errorMessage: null,
    });
  };

  const handleImportArticles = (imported: NewsArticle[]) => {
    saveLocalArticles(imported);
    setDataState((prev) => ({
      ...prev,
      articles: imported,
      mode: 'local',
      errorMessage: null,
      lastSyncedAt: new Date().toISOString(),
    }));
  };

  const handleSyncSheet = async (sheetUrl: string, simulateFailure = false) => {
    saveSheetUrl(sheetUrl);
    setLoadingNews(true);
    try {
      const result = await fetchFromSheetOrFallback(sheetUrl, simulateFailure);
      setDataState(result);
    } finally {
      setLoadingNews(false);
    }
  };

  const handleAddSubmission = async (input: CreateSubmissionInput): Promise<ServiceSubmission> => {
    const saved = await createServerSubmission(input);
    // Keep live admin inbox in sync immediately if currently unlocked
    if (adminToken) {
      setServerSubmissions((prev) => [saved, ...prev.filter((item) => item.id !== saved.id)]);
    }
    // Also mirror best-effort to Firestore for permanent cloud backup
    void createSubmission(input).catch(() => {
      // Ignore secondary backup errors so visitor submission still succeeds
    });
    return saved;
  };

  const handleUpdateSubmissionStatus = async (id: string, status: ServiceRequestStatus) => {
    if (id.startsWith('sub-')) {
      if (!adminToken) throw new Error('UNAUTHORIZED');
      const updated = await updateServerSubmissionStatus(adminToken, id, status);
      setServerSubmissions((prev) => prev.map((item) => (item.id === id ? updated : item)));
      return;
    }
    await updateSubmissionStatus(id, status);
  };

  const handleDeleteSubmission = async (id: string) => {
    if (id.startsWith('sub-')) {
      if (!adminToken) throw new Error('UNAUTHORIZED');
      await deleteServerSubmission(adminToken, id);
      setServerSubmissions((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    await deleteSubmission(id);
  };

  const handleRefreshSubmissions = async () => {
    if (adminToken) {
      await loadServerSubmissions(adminToken);
    }
  };

  const handleAdminSignIn = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    if (cred.user?.email && cred.user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      markOwnerDevice();
    }
  };

  const handleAdminSignOut = async () => {
    await signOut(auth);
  };

  const handleResetVisitorCount = async () => {
    await resetVisitorCount();
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#1A1816] flex flex-col">
      <Header
        t={t}
        lang={lang}
        onChangeLang={setLang}
        onOpenTeam={() => setTeamOpen(true)}
      />
      <LiveInfoBar t={t} lang={lang} />

      <main className="flex-1">
        {/* FULL-BLEED AUTO-ROTATING HERO SLIDESHOW (7 real photos, 3s interval) */}
        <HeroSlideshow t={t} lang={lang} isRtl={isRtl} heroOverrides={siteContent.hero} />

        {/* Key Facts Ribbon */}
        <section className="bg-[#FFFFFF] border-b border-[#DFDAD0]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              <div className="py-6 px-4 lg:border-s-0 border-s border-[#DFDAD0] first:border-s-0">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#1A1816] tabular-nums">
                  1,707 km²
                </p>
                <p className="text-xs text-[#5C574F] mt-1">{t.factArea}</p>
              </div>
              <div className="py-6 px-4 border-s border-[#DFDAD0]">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#1A1816] tabular-nums">
                  654 m
                </p>
                <p className="text-xs text-[#5C574F] mt-1">{t.factElev}</p>
              </div>
              <div className="py-6 px-4 border-t lg:border-t-0 lg:border-s border-[#DFDAD0]">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#1A1816] tabular-nums">
                  +400
                </p>
                <p className="text-xs text-[#5C574F] mt-1">{t.factHouses}</p>
              </div>
              <div className="py-6 px-4 border-t lg:border-t-0 border-s border-[#DFDAD0]">
                <p className="font-display text-2xl md:text-3xl font-bold text-[#1A1816] tabular-nums">
                  2019
                </p>
                <p className="text-xs text-[#5C574F] mt-1">{t.factWho}</p>
              </div>
            </div>
          </div>
        </section>

        {/* NEWS & ARTICLES SECTION (FIRST after Key Facts Ribbon) */}
        <section
          id="news"
          aria-labelledby="news-heading"
          className="py-20 border-t border-[#DFDAD0] bg-[#FFFFFF]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[#8A6035] mb-2">{t.newsKicker}</p>
                <h2 id="news-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816]">
                  {t.newsTitle}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C574F]">
                <span>
                  {dataState.mode === 'sheet'
                    ? t.newsModeSheet
                    : dataState.mode === 'fallback-after-error'
                      ? t.newsModeFallback
                      : t.newsModeLocal}
                </span>
                <button
                  type="button"
                  onClick={() => handleSyncSheet(dataState.sheetUrl, false)}
                  disabled={loadingNews}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${loadingNews ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{t.newsRefresh}</span>
                </button>
              </div>
            </div>

            {dataState.errorMessage && (
              <div
                role="status"
                className="mb-6 p-4 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-sm text-[#78350F] flex items-start gap-3"
              >
                <TriangleAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                <div>
                  <strong className="font-semibold block mb-0.5">{t.newsErrHeading}</strong>
                  <span>{t.newsErrFallbackMsg}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
              <div
                role="tablist"
                aria-label={t.newsTitle}
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F7F4] border border-[#DFDAD0] rounded-lg w-fit"
              >
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#FFFFFF] text-[#1A1816] shadow-xs'
                          : 'text-[#5C574F] hover:text-[#1A1816]'
                      }`}
                    >
                      {categoryLabel(cat)}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-[#5C574F] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.newsSearchPlaceholder}
                  aria-label={t.newsSearchPlaceholder}
                  className="w-full ps-9 pe-3 py-2 text-sm bg-[#F8F7F4] border border-[#DFDAD0] rounded-md text-[#1A1816] placeholder:text-[#5C574F]/75 focus:border-[#1B4332]"
                />
              </div>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="py-16 text-center border border-[#DFDAD0] rounded-lg bg-[#F8F7F4]">
                <p className="text-sm text-[#5C574F] mb-3">{t.newsEmpty}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('الكل');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-xs font-medium text-[#1B4332] border border-[#DFDAD0] bg-[#FFFFFF] rounded-md cursor-pointer"
                >
                  {t.newsShowAll}
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {leadArticle && (
                  <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-8 border-b border-[#DFDAD0]">
                    {leadArticle.imageUrl && (
                      <div className="lg:col-span-6">
                        <SafeImage
                          src={leadArticle.imageUrl}
                          alt={leadArticle.title}
                          containerClassName="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] rounded-lg overflow-hidden border border-[#DFDAD0] bg-[#EFECE5]"
                          className="w-full h-full object-cover object-[center_30%]"
                        />
                      </div>
                    )}
                    <div
                      className={`${
                        leadArticle.imageUrl ? 'lg:col-span-6' : 'lg:col-span-12'
                      } flex flex-col justify-center`}
                    >
                      <div className="flex items-center gap-2 text-xs text-[#5C574F] mb-3 tabular-nums">
                        <span className="font-semibold text-[#8A6035]">
                          {categoryLabel(leadArticle.category)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={leadArticle.date}>{formatDate(leadArticle.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.author}</span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold text-[#1A1816] leading-snug mb-3">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(leadArticle)}
                          className="text-start hover:text-[#1B4332] transition-colors cursor-pointer"
                        >
                          {leadArticle.title}
                        </button>
                      </h3>
                      <p className="text-[15px] text-[#5C574F] leading-relaxed mb-6 max-w-prose">
                        {leadArticle.summary}
                      </p>
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveArticle(leadArticle)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>{t.newsReadFull}</span>
                          <DirArrow className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {secondaryArticles.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {secondaryArticles.map((article) => (
                      <article
                        key={article.id}
                        className="flex flex-col border border-[#DFDAD0] rounded-lg overflow-hidden bg-[#F8F7F4]"
                      >
                        {article.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveArticle(article)}
                            className="block w-full text-start cursor-pointer"
                          >
                            <SafeImage
                              src={article.imageUrl}
                              alt={article.title}
                              containerClassName="aspect-[16/10] bg-[#EFECE5] overflow-hidden"
                              className="w-full h-full object-cover object-[center_30%] hover:scale-[1.03] transition-transform duration-300"
                            />
                          </button>
                        )}
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center gap-2 text-xs text-[#5C574F] mb-2 tabular-nums">
                            <span className="font-medium text-[#8A6035]">
                              {categoryLabel(article.category)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <time dateTime={article.date}>{formatDate(article.date)}</time>
                          </div>
                          <h3 className="text-xl font-bold text-[#1A1816] leading-snug mb-2">
                            <button
                              type="button"
                              onClick={() => setActiveArticle(article)}
                              className="text-start hover:text-[#1B4332] transition-colors cursor-pointer"
                            >
                              {article.title}
                            </button>
                          </h3>
                          <p className="text-sm text-[#5C574F] leading-relaxed mb-4 flex-1">
                            {article.summary}
                          </p>
                          <div className="pt-3 border-t border-[#DFDAD0] flex items-center justify-between gap-2 text-xs">
                            <span className="text-[#5C574F] truncate">{article.author}</span>
                            <button
                              type="button"
                              onClick={() => setActiveArticle(article)}
                              className="font-semibold text-[#1B4332] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {t.newsReadMore}
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Tourism, Heritage, Culture & Landmarks Highlight Row (SECOND after News) */}
        <section className="py-16 border-t border-[#DFDAD0] bg-[#F8F7F4]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-medium text-[#8A6035] mb-2">{t.highlightsKicker}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-2">
                {t.highlightsTitle}
              </h2>
              <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.highlightsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="group relative aspect-[3/4] rounded-lg overflow-hidden border border-[#DFDAD0] bg-[#1A1816] flex flex-col justify-end"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(20,18,16,0.9) 0%, rgba(20,18,16,0.35) 55%, rgba(20,18,16,0.08) 100%)',
                    }}
                  />
                  <div className="relative z-10 p-5 text-white">
                    <p className="text-xs font-medium text-[#F5D7A4] mb-1 tabular-nums">
                      {item.index} · {item.label}
                    </p>
                    <h3 className="font-display text-2xl font-bold leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/85 leading-relaxed">{item.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Notable Figures with Real Portraits */}
        <section
          id="figures"
          aria-labelledby="figures-heading"
          className="py-20 border-t border-[#DFDAD0]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#8A6035] mb-2">{t.figuresKicker}</p>
              <h2 id="figures-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-3">
                {t.figuresTitle}
              </h2>
              <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.figuresSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {figures.map((figure) => (
                <article
                  key={figure.id}
                  className="bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {figure.imageUrl && (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFECE5] border-b border-[#DFDAD0]">
                        <img
                          src={figure.imageUrl}
                          alt={figure.imageAlt || figure.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}

                    <div className="p-7 md:p-8">
                      <div className="flex items-center gap-2 text-xs text-[#8A6035] mb-2.5 tabular-nums">
                        <span className="font-semibold">{figure.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5C574F]">{figure.period}</span>
                      </div>
                      <h3 className="text-3xl font-bold text-[#1A1816] mb-1.5">{figure.name}</h3>
                      <p className="text-sm font-medium text-[#1B4332] mb-4">{figure.role}</p>
                      <p className="text-[15px] text-[#5C574F] leading-relaxed mb-6">{figure.bio}</p>

                      <h4 className="text-xs font-semibold text-[#1A1816] mb-3 pt-4 border-t border-[#EFECE5]">
                        {t.figuresAchievements}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-[#1A1816] list-disc ps-5 leading-relaxed">
                        {figure.achievements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-7 md:px-8 py-4 border-t border-[#EFECE5] flex items-center justify-between gap-3 text-xs text-[#5C574F]">
                    <span>{figure.sourceName}</span>
                    <a
                      href={figure.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1B4332] font-medium hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>{t.figuresSource}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Neighborhoods Search & Instant Map */}
        <NeighborhoodsSection t={t} lang={lang} items={neighborhoods} />

        {/* Overview Section */}
        <section
          id="overview"
          aria-labelledby="overview-heading"
          className="py-20 border-t border-[#DFDAD0]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#8A6035] mb-2">{t.overviewKicker}</p>
                <h2 id="overview-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-5">
                  {t.overviewTitle}
                </h2>
                <p className="text-[16px] text-[#5C574F] leading-relaxed max-w-prose mb-8">
                  {t.overviewText}
                </p>

                <dl className="border-t border-[#DFDAD0]">
                  {overviewFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3.5 border-b border-[#DFDAD0] text-sm"
                    >
                      <dt className="sm:col-span-4 font-medium text-[#5C574F]">{fact.label}</dt>
                      <dd className="sm:col-span-8 text-[#1A1816] tabular-nums">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5">
                <figure className="bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg p-6">
                  <SafeImage
                    src="/assets/images/riyad_alkhabra_map.svg"
                    fallbackSrc="https://upload.wikimedia.org/wikipedia/commons/0/08/Al_Qaseem_Region_-_Riyadh_Al_Khabra.svg"
                    alt={t.overviewMapCaption}
                    containerClassName="bg-[#FFFFFF] flex items-center justify-center rounded-md p-2"
                    className="w-full max-h-[380px] object-contain"
                  />
                  <figcaption className="mt-4 pt-3 border-t border-[#DFDAD0] text-xs text-[#5C574F] flex items-center justify-between gap-2">
                    <span>{t.overviewMapCaption}</span>
                    <a
                      href="https://commons.wikimedia.org/wiki/File:Al_Qaseem_Region_-_Riyadh_Al_Khabra.svg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
                    >
                      {t.overviewMapCredit}
                    </a>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* History Timeline with Real Photos */}
        <section
          id="history"
          aria-labelledby="history-heading"
          className="py-20 border-t border-[#DFDAD0] bg-[#FFFFFF]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#8A6035] mb-2">{t.historyKicker}</p>
              <h2 id="history-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-3">
                {t.historyTitle}
              </h2>
              <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.historySubtitle}</p>
            </div>

            <ol className="border-t border-[#DFDAD0]">
              {timeline.map((event) => (
                <li
                  key={event.period}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-[#DFDAD0] items-center"
                >
                  <div className="md:col-span-3">
                    <span className="text-sm font-semibold text-[#8A6035] tabular-nums">
                      {event.period}
                    </span>
                  </div>
                  <div className={event.imageUrl ? 'md:col-span-6' : 'md:col-span-9'}>
                    <h3 className="text-2xl font-bold text-[#1A1816] mb-2">{event.title}</h3>
                    <p className="text-[15px] text-[#5C574F] leading-relaxed max-w-prose">
                      {event.description}
                    </p>
                  </div>
                  {event.imageUrl && (
                    <div className="md:col-span-3">
                      <SafeImage
                        src={event.imageUrl}
                        alt={event.imageAlt || event.title}
                        containerClassName="aspect-[4/3] rounded-lg overflow-hidden border border-[#DFDAD0] bg-[#EFECE5]"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Landmarks, Tourism & Heritage (Gallery removed per user request) */}
        <section
          id="landmarks"
          aria-labelledby="landmarks-heading"
          className="py-20 border-t border-[#DFDAD0]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium text-[#8A6035] mb-2">{t.landmarksKicker}</p>
              <h2 id="landmarks-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816] mb-3">
                {t.landmarksTitle}
              </h2>
              <p className="text-[15px] text-[#5C574F] leading-relaxed">{t.landmarksSubtitle}</p>
            </div>

            <div className="space-y-16">
              {landmarks.map((landmark, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <article
                    key={landmark.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[#DFDAD0] last:border-b-0 last:pb-0"
                  >
                    <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                      <div className="flex items-center gap-2 text-xs text-[#8A6035] mb-2 tabular-nums">
                        <span className="font-semibold">{landmark.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#5C574F]">{landmark.locationNote}</span>
                      </div>
                      <h3 className="text-3xl font-bold text-[#1A1816] mb-2">{landmark.title}</h3>
                      <p className="text-sm font-medium text-[#1B4332] mb-4">{landmark.subtitle}</p>
                      <p className="text-[15px] text-[#5C574F] leading-relaxed max-w-prose mb-5">
                        {landmark.description}
                      </p>
                      <ul className="space-y-2 text-sm text-[#1A1816] list-disc ps-5">
                        {landmark.highlights.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                      {landmark.imageUrl ? (
                        <figure>
                          <SafeImage
                            src={landmark.imageUrl}
                            alt={landmark.imageAlt || landmark.title}
                            containerClassName="aspect-[16/10] rounded-lg overflow-hidden border border-[#DFDAD0] bg-[#EFECE5]"
                            className="w-full h-full object-cover object-[center_35%]"
                          />
                        </figure>
                      ) : (
                        <div className="p-8 rounded-lg bg-[#EFECE5] border border-[#DFDAD0] min-h-[260px] flex flex-col justify-between">
                          <span className="font-mono text-xs text-[#8A6035] tabular-nums">
                            {landmark.index}
                          </span>
                          <div>
                            <h4 className="font-display text-3xl font-bold text-[#1A1816] mb-2">
                              {landmark.title}
                            </h4>
                            <p className="text-sm text-[#5C574F] leading-relaxed">
                              {landmark.subtitle}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Documentary Videos */}
        <VideoSection t={t} lang={lang} items={videos} />

        {/* Services, Complaints & Rating */}
        <ServicesSection onAddSubmission={handleAddSubmission} t={t} />
      </main>

      {/* Footer with Student Team, Teacher Supervision, School, and brief credits */}
      <footer className="border-t border-[#DFDAD0] bg-[#F8F7F4] py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="space-y-2">
            <p className="font-display text-2xl font-bold text-[#1A1816]">{t.siteName}</p>
            <p className="text-xs text-[#5C574F]">
              <strong className="text-[#1A1816]">{t.footerTeamLabel}</strong>{' '}
              {studentTeam.join(' · ')}
            </p>
            <p className="text-xs text-[#5C574F]">
              <strong className="text-[#1A1816]">{t.supervisorLabel}</strong>{' '}
              {t.supervisorName} — {t.schoolName}
            </p>
            <p className="text-xs text-[#5C574F]/90 pt-1">
              <strong className="text-[#1A1816]">{t.briefCreditsLabel}</strong>{' '}
              {t.briefCreditsText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-[#5C574F]">
            <a href="#news" className="hover:text-[#1A1816]">
              {t.navNews}
            </a>
            <a href="#landmarks" className="hover:text-[#1A1816]">
              {t.navLandmarks}
            </a>
            <a href="#figures" className="hover:text-[#1A1816]">
              {t.navFigures}
            </a>
            <a href="#neighborhoods" className="hover:text-[#1A1816]">
              {t.navNeighborhoods}
            </a>
            <a href="#history" className="hover:text-[#1A1816]">
              {t.navHistory}
            </a>
            <button
              type="button"
              onClick={() => setTeamOpen(true)}
              className="hover:text-[#1A1816] cursor-pointer"
            >
              {t.navAbout}
            </button>
          </div>
        </div>

        {/* Discreet bottom icon-only Lock button (no text label) */}
        <div className="max-w-6xl mx-auto px-6 mt-8 pt-4 border-t border-[#E6E2D9] flex justify-end">
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            aria-label={t.navAdmin}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#DFDAD0] bg-[#FFFFFF] text-[#5C574F] hover:text-[#1B4332] hover:border-[#1B4332] transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </footer>

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        t={t}
        lang={lang}
      />
      <TeamModal open={teamOpen} onClose={() => setTeamOpen(false)} t={t} lang={lang} />
      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        t={t}
        lang={lang}
        dataState={dataState}
        visitorCount={visitorCount}
        authUser={authUser}
        isFirebaseAdmin={isFirebaseAdmin}
        hasSubmissionsAccess={hasSubmissionsAccess}
        onAdminTokenChange={setAdminToken}
        onRefreshSubmissions={handleRefreshSubmissions}
        submissionsError={submissionsError}
        onAdminSignIn={handleAdminSignIn}
        onAdminSignOut={handleAdminSignOut}
        onResetVisitorCount={handleResetVisitorCount}
        submissions={submissions}
        landmarks={landmarks}
        figures={figures}
        neighborhoods={neighborhoods}
        timeline={timeline}
        videos={videos}
        heroOverrides={heroOverrides}
        defaultHero={{ kicker: t.heroEyebrow, title: t.heroTitle, lead: t.heroSubtitle }}
        onSaveArticle={handleSaveArticle}
        onDeleteArticle={handleDeleteArticle}
        onResetLocal={handleResetLocal}
        onSyncSheet={handleSyncSheet}
        onImportArticles={handleImportArticles}
        onUpdateSubmissionStatus={handleUpdateSubmissionStatus}
        onDeleteSubmission={handleDeleteSubmission}
        onSaveLandmarks={(next: LandmarkItem[]) => updateSiteContent({ landmarks: next })}
        onSaveFigures={(next: NotableFigure[]) => updateSiteContent({ figures: next })}
        onSaveNeighborhoods={(next: NeighborhoodItem[]) =>
          updateSiteContent({ neighborhoods: next })
        }
        onSaveTimeline={(next: TimelineEvent[]) => updateSiteContent({ timeline: next })}
        onSaveVideos={(next: VideoItem[]) => updateSiteContent({ videos: next })}
        onSaveHero={(next: HeroOverrides | null) => updateSiteContent({ hero: next })}
        onResetSection={handleResetSection}
      />
    </div>
  );
}
