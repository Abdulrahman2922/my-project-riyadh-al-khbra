import { FormEvent, useState } from 'react';
import { Pencil, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { LangCode } from '../i18n/translations';
import {
  LandmarkItem,
  NeighborhoodItem,
  NotableFigure,
  TimelineEvent,
  VideoItem,
} from '../types/content';
import { HeroOverrides } from '../utils/siteContentStore';

type ManageSection = 'landmarks' | 'figures' | 'neighborhoods' | 'timeline' | 'videos' | 'hero';

interface AdminContentManagerProps {
  section: ManageSection;
  lang: LangCode;
  landmarks: LandmarkItem[];
  figures: NotableFigure[];
  neighborhoods: NeighborhoodItem[];
  timeline: TimelineEvent[];
  videos: VideoItem[];
  hero: HeroOverrides;
  defaultHero: { kicker: string; title: string; lead: string };
  onSaveLandmarks: (next: LandmarkItem[]) => void;
  onSaveFigures: (next: NotableFigure[]) => void;
  onSaveNeighborhoods: (next: NeighborhoodItem[]) => void;
  onSaveTimeline: (next: TimelineEvent[]) => void;
  onSaveVideos: (next: VideoItem[]) => void;
  onSaveHero: (next: HeroOverrides | null) => void;
  onResetSection: (section: ManageSection) => void;
}

const LABELS = {
  ar: {
    add: 'إضافة',
    save: 'حفظ التعديلات',
    edit: 'تعديل',
    del: 'حذف',
    cancel: 'إلغاء التعديل',
    reset: 'استعادة الافتراضي',
    saved: 'تم الحفظ بنجاح.',
    title: 'العنوان / الاسم',
    subtitle: 'الوصف المختصر / الدور',
    desc: 'التفاصيل',
    extra: 'الموقع / الفترة / القناة',
    image: 'رابط الصورة (اختياري)',
    url: 'الرابط (YouTube / مصدر / استعلام الخريطة)',
    listPoints: 'النقاط (سطر لكل نقطة)',
    heroHeading: 'تعديل نصوص الواجهة الرئيسية',
    heroKicker: 'السطر العلوي (Kicker)',
    heroTitle: 'العنوان الرئيسي',
    heroLead: 'الوصف الترحيبي',
    empty: 'لا توجد عناصر حالياً.',
  },
  en: {
    add: 'Add',
    save: 'Save changes',
    edit: 'Edit',
    del: 'Delete',
    cancel: 'Cancel edit',
    reset: 'Restore default',
    saved: 'Saved successfully.',
    title: 'Title / Name',
    subtitle: 'Subtitle / Role',
    desc: 'Details',
    extra: 'Location / Period / Channel',
    image: 'Image URL (optional)',
    url: 'Link / YouTube URL / Map query',
    listPoints: 'Highlights (one per line)',
    heroHeading: 'Edit Hero Section Texts',
    heroKicker: 'Top kicker line',
    heroTitle: 'Main title',
    heroLead: 'Lead description',
    empty: 'No items yet.',
  },
  ur: {
    add: 'شامل کریں',
    save: 'تبدیلیاں محفوظ کریں',
    edit: 'ترمیم',
    del: 'حذف کریں',
    cancel: 'منسوخ کریں',
    reset: 'ڈیفالٹ بحال کریں',
    saved: 'کامیابی سے محفوظ ہو گیا۔',
    title: 'عنوان / نام',
    subtitle: 'مختصر وضاحت / کردار',
    desc: 'تفصیل',
    extra: 'مقام / دورانیہ / چینل',
    image: 'تصویر کا لنک (اختیاری)',
    url: 'لنک / YouTube / نقشہ تلاش',
    listPoints: 'اہم نکات (فی سطر ایک)',
    heroHeading: 'مرکزی صفحے کا متن تبدیل کریں',
    heroKicker: 'اوپری سطر',
    heroTitle: 'مرکزی عنوان',
    heroLead: 'تعارفی عبارت',
    empty: 'کوئی آئٹم نہیں۔',
  },
  fa: {
    add: 'افزودن',
    save: 'ذخیره تغییرات',
    edit: 'ویرایش',
    del: 'حذف',
    cancel: 'انصراف',
    reset: 'بازنشانی پیش‌فرض',
    saved: 'با موفقیت ذخیره شد.',
    title: 'عنوان / نام',
    subtitle: 'توضیح کوتاه / نقش',
    desc: 'جزئیات',
    extra: 'موقعیت / دوره / کانال',
    image: 'نشانی تصویر (اختیاری)',
    url: 'پیوند / یوتیوب / جستجوی نقشه',
    listPoints: 'نکات (هر خط یک مورد)',
    heroHeading: 'ویرایش متن‌های صفحه اصلی',
    heroKicker: 'خط بالایی',
    heroTitle: 'عنوان اصلی',
    heroLead: 'توضیح معرفی',
    empty: 'موردی وجود ندارد.',
  },
} as const;

function extractYoutubeId(input: string): string {
  const clean = input.trim();
  const match = clean.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : clean;
}

export function AdminContentManager({
  section,
  lang,
  landmarks,
  figures,
  neighborhoods,
  timeline,
  videos,
  hero,
  defaultHero,
  onSaveLandmarks,
  onSaveFigures,
  onSaveNeighborhoods,
  onSaveTimeline,
  onSaveVideos,
  onSaveHero,
  onResetSection,
}: AdminContentManagerProps) {
  const L = LABELS[lang];
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [fTitle, setFTitle] = useState('');
  const [fSub, setFSub] = useState('');
  const [fDesc, setFDesc] = useState('');
  const [fExtra, setFExtra] = useState('');
  const [fImg, setFImg] = useState('');
  const [fUrl, setFUrl] = useState('');
  const [fLines, setFLines] = useState('');
  const [feedback, setFeedback] = useState('');

  const [hKicker, setHKicker] = useState(hero.kicker ?? defaultHero.kicker);
  const [hTitle, setHTitle] = useState(hero.title ?? defaultHero.title);
  const [hLead, setHLead] = useState(hero.lead ?? defaultHero.lead);

  const resetForm = () => {
    setEditIdx(null);
    setFTitle('');
    setFSub('');
    setFDesc('');
    setFExtra('');
    setFImg('');
    setFUrl('');
    setFLines('');
  };

  const flashSaved = () => {
    setFeedback(L.saved);
    window.setTimeout(() => setFeedback(''), 2500);
  };

  if (section === 'hero') {
    const handleHeroSubmit = (e: FormEvent) => {
      e.preventDefault();
      onSaveHero({
        kicker: hKicker.trim(),
        title: hTitle.trim(),
        lead: hLead.trim(),
      });
      flashSaved();
    };

    return (
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-[#1A1816]">{L.heroHeading}</h3>
          <button
            type="button"
            onClick={() => {
              onResetSection('hero');
              setHKicker(defaultHero.kicker);
              setHTitle(defaultHero.title);
              setHLead(defaultHero.lead);
              flashSaved();
            }}
            className="inline-flex items-center gap-1.5 text-xs text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{L.reset}</span>
          </button>
        </div>

        <form
          onSubmit={handleHeroSubmit}
          className="p-5 rounded-lg bg-[#F8F7F4] border border-[#DFDAD0] space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.heroKicker}</label>
            <input
              type="text"
              value={hKicker}
              onChange={(e) => setHKicker(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.heroTitle}</label>
            <input
              type="text"
              value={hTitle}
              onChange={(e) => setHTitle(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.heroLead}</label>
            <textarea
              rows={3}
              value={hLead}
              onChange={(e) => setHLead(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md cursor-pointer"
            >
              {L.save}
            </button>
            {feedback && <span className="text-xs font-medium text-[#1B4332]">{feedback}</span>}
          </div>
        </form>
      </div>
    );
  }

  const startEdit = (idx: number) => {
    setEditIdx(idx);
    setFeedback('');
    if (section === 'landmarks') {
      const it = landmarks[idx];
      setFTitle(it.title);
      setFSub(it.subtitle);
      setFDesc(it.description);
      setFExtra(it.locationNote);
      setFImg(it.imageUrl || '');
      setFUrl(it.creditUrl || '');
      setFLines(it.highlights.join('\n'));
    } else if (section === 'figures') {
      const it = figures[idx];
      setFTitle(it.name);
      setFSub(it.role);
      setFDesc(it.bio);
      setFExtra(it.period);
      setFImg(it.imageUrl || '');
      setFUrl(it.sourceUrl || '');
      setFLines(it.achievements.join('\n'));
    } else if (section === 'neighborhoods') {
      const it = neighborhoods[idx];
      setFTitle(it.name);
      setFSub(it.highlights);
      setFDesc(it.description);
      setFExtra(it.aliases.join(', '));
      setFImg('');
      setFUrl(it.mapQuery);
      setFLines('');
    } else if (section === 'timeline') {
      const it = timeline[idx];
      setFTitle(it.title);
      setFSub('');
      setFDesc(it.description);
      setFExtra(it.period);
      setFImg(it.imageUrl || '');
      setFUrl('');
      setFLines('');
    } else if (section === 'videos') {
      const it = videos[idx];
      setFTitle(it.title);
      setFSub('');
      setFDesc(it.description);
      setFExtra(it.channel);
      setFImg('');
      setFUrl(it.url || it.youtubeId);
      setFLines('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fTitle.trim()) return;

    const lines = fLines
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    if (section === 'landmarks') {
      const item: LandmarkItem = {
        id: editIdx !== null ? landmarks[editIdx].id : `lm-${Date.now()}`,
        index: String(editIdx !== null ? editIdx + 1 : landmarks.length + 1).padStart(2, '0'),
        title: fTitle.trim(),
        subtitle: fSub.trim(),
        description: fDesc.trim(),
        locationNote: fExtra.trim(),
        highlights: lines.length ? lines : [fSub.trim() || fTitle.trim()],
        imageUrl: fImg.trim() || undefined,
        imageAlt: fTitle.trim(),
        creditUrl: fUrl.trim() || undefined,
      };
      const next =
        editIdx !== null
          ? landmarks.map((x, i) => (i === editIdx ? item : x))
          : [...landmarks, item];
      onSaveLandmarks(next);
    } else if (section === 'figures') {
      const item: NotableFigure = {
        id: editIdx !== null ? figures[editIdx].id : `fig-${Date.now()}`,
        index: String(editIdx !== null ? editIdx + 1 : figures.length + 1).padStart(2, '0'),
        name: fTitle.trim(),
        role: fSub.trim(),
        period: fExtra.trim(),
        bio: fDesc.trim(),
        achievements: lines,
        imageUrl: fImg.trim() || undefined,
        imageAlt: fTitle.trim(),
        sourceName: editIdx !== null ? figures[editIdx].sourceName : 'رياض الخبراء',
        sourceUrl: fUrl.trim() || 'https://saudipedia.com/',
      };
      const next =
        editIdx !== null ? figures.map((x, i) => (i === editIdx ? item : x)) : [...figures, item];
      onSaveFigures(next);
    } else if (section === 'neighborhoods') {
      const aliases = fExtra
        .split(/[,،]/)
        .map((s) => s.trim())
        .filter(Boolean);
      const item: NeighborhoodItem = {
        id: editIdx !== null ? neighborhoods[editIdx].id : `nb-${Date.now()}`,
        name: fTitle.trim(),
        highlights: fSub.trim(),
        description: fDesc.trim(),
        aliases: aliases.length ? aliases : [fTitle.trim()],
        mapQuery: fUrl.trim() || `${fTitle.trim()} رياض الخبراء القصيم`,
      };
      const next =
        editIdx !== null
          ? neighborhoods.map((x, i) => (i === editIdx ? item : x))
          : [...neighborhoods, item];
      onSaveNeighborhoods(next);
    } else if (section === 'timeline') {
      const item: TimelineEvent = {
        period: fExtra.trim() || '—',
        title: fTitle.trim(),
        description: fDesc.trim(),
        imageUrl: fImg.trim() || undefined,
        imageAlt: fTitle.trim(),
      };
      const next =
        editIdx !== null
          ? timeline.map((x, i) => (i === editIdx ? item : x))
          : [...timeline, item];
      onSaveTimeline(next);
    } else if (section === 'videos') {
      const ytId = extractYoutubeId(fUrl);
      const item: VideoItem = {
        id: editIdx !== null ? videos[editIdx].id : `vid-${Date.now()}`,
        youtubeId: ytId,
        title: fTitle.trim(),
        channel: fExtra.trim() || 'YouTube',
        description: fDesc.trim(),
        url: fUrl.trim().startsWith('http')
          ? fUrl.trim()
          : `https://www.youtube.com/watch?v=${ytId}`,
      };
      const next =
        editIdx !== null ? videos.map((x, i) => (i === editIdx ? item : x)) : [...videos, item];
      onSaveVideos(next);
    }

    resetForm();
    flashSaved();
  };

  const handleDelete = (idx: number) => {
    if (section === 'landmarks') {
      onSaveLandmarks(landmarks.filter((_, i) => i !== idx));
    } else if (section === 'figures') {
      onSaveFigures(figures.filter((_, i) => i !== idx));
    } else if (section === 'neighborhoods') {
      onSaveNeighborhoods(neighborhoods.filter((_, i) => i !== idx));
    } else if (section === 'timeline') {
      onSaveTimeline(timeline.filter((_, i) => i !== idx));
    } else if (section === 'videos') {
      onSaveVideos(videos.filter((_, i) => i !== idx));
    }
    if (editIdx === idx) resetForm();
    flashSaved();
  };

  const rows: Array<{ title: string; meta: string }> =
    section === 'landmarks'
      ? landmarks.map((x) => ({ title: x.title, meta: x.locationNote || x.subtitle }))
      : section === 'figures'
        ? figures.map((x) => ({ title: x.name, meta: `${x.role} · ${x.period}` }))
        : section === 'neighborhoods'
          ? neighborhoods.map((x) => ({ title: x.name, meta: x.mapQuery }))
          : section === 'timeline'
            ? timeline.map((x) => ({ title: x.title, meta: x.period }))
            : videos.map((x) => ({ title: x.title, meta: `${x.channel} · ${x.youtubeId}` }));

  return (
    <div className="p-6 space-y-6">
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded-lg bg-[#F8F7F4] border border-[#DFDAD0] space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-[#1A1816]">
            {editIdx !== null ? L.save : L.add}
          </h3>
          {editIdx !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#5C574F] hover:text-[#1A1816] underline cursor-pointer"
            >
              {L.cancel}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.title}</label>
            <input
              type="text"
              required
              value={fTitle}
              onChange={(e) => setFTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.extra}</label>
            <input
              type="text"
              value={fExtra}
              onChange={(e) => setFExtra(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
            />
          </div>

          {(section === 'landmarks' || section === 'figures' || section === 'neighborhoods') && (
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.subtitle}</label>
              <input
                type="text"
                value={fSub}
                onChange={(e) => setFSub(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
              />
            </div>
          )}

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.desc}</label>
            <textarea
              rows={3}
              value={fDesc}
              onChange={(e) => setFDesc(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
            />
          </div>

          {(section === 'landmarks' || section === 'figures' || section === 'timeline') && (
            <div>
              <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.image}</label>
              <input
                type="text"
                value={fImg}
                onChange={(e) => setFImg(e.target.value)}
                placeholder="/assets/images/..."
                className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
              />
            </div>
          )}

          {section !== 'timeline' && (
            <div className={section === 'neighborhoods' || section === 'videos' ? 'md:col-span-2' : ''}>
              <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.url}</label>
              <input
                type="text"
                value={fUrl}
                onChange={(e) => setFUrl(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
              />
            </div>
          )}

          {(section === 'landmarks' || section === 'figures') && (
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#1A1816] mb-1">{L.listPoints}</label>
              <textarea
                rows={3}
                value={fLines}
                onChange={(e) => setFLines(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#DFDAD0] rounded-md"
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{editIdx !== null ? L.save : L.add}</span>
          </button>
          {feedback && <span className="text-xs font-medium text-[#1B4332]">{feedback}</span>}
        </div>
      </form>

      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-[#5C574F] tabular-nums">({rows.length})</span>
          <button
            type="button"
            onClick={() => {
              onResetSection(section);
              resetForm();
              flashSaved();
            }}
            className="inline-flex items-center gap-1.5 text-xs text-[#5C574F] hover:text-[#1A1816] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{L.reset}</span>
          </button>
        </div>

        {rows.length === 0 ? (
          <p className="text-sm text-[#5C574F] py-6 text-center border border-[#DFDAD0] rounded-md">
            {L.empty}
          </p>
        ) : (
          <div className="divide-y divide-[#DFDAD0] border-t border-b border-[#DFDAD0]">
            {rows.map((row, idx) => (
              <div
                key={`${row.title}-${idx}`}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1A1816] truncate">{row.title}</p>
                  <p className="text-xs text-[#5C574F] truncate mt-0.5">{row.meta}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(idx)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1A1816] border border-[#DFDAD0] hover:bg-[#EFECE5] rounded-md cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{L.edit}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(idx)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#991B1B] border border-[#FECACA] hover:bg-[#FEF2F2] rounded-md cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{L.del}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
