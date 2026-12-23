import { useEffect } from 'react';
import { GraduationCap, Users, X } from 'lucide-react';
import { LOCALIZED_STUDENT_TEAM } from '../i18n/localizedContent';
import { LangCode, TranslationDict } from '../i18n/translations';

interface TeamModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDict;
  lang: LangCode;
}

const STUDENT_PHOTOS: Array<string | null> = [
  '/assets/aistudio/image_8ac81379.png',
  '/assets/aistudio/image_3bd59dab.png',
  '/assets/aistudio/image_4bfb8567.png',
];

export function TeamModal({ open, onClose, t, lang }: TeamModalProps) {
  const students = LOCALIZED_STUDENT_TEAM[lang];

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="team-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#DFDAD0]">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-[#1B4332]" aria-hidden="true" />
            <h2 id="team-modal-title" className="font-display text-2xl font-bold text-[#1A1816]">
              {t.teamTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DFDAD0] text-[#1A1816] hover:bg-[#EFECE5] cursor-pointer"
            aria-label={t.footerClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-[#8A6035] mb-1">{t.siteName}</p>
            <p className="text-base font-semibold text-[#1A1816]">{t.teamSubtitle}</p>
          </div>

          <ul className="divide-y divide-[#DFDAD0] border-t border-b border-[#DFDAD0]">
            {students.map((name, idx) => {
              const photo = STUDENT_PHOTOS[idx] ?? null;
              return (
                <li key={name} className="py-3.5 flex items-center gap-4">
                  {photo ? (
                    <img
                      src={photo}
                      alt={name}
                      className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#DFDAD0] bg-[#FFFFFF] shrink-0"
                    />
                  ) : (
                    <span className="w-16 h-16 rounded-full bg-[#EFECE5] border-2 border-[#DFDAD0] flex items-center justify-center text-sm font-bold text-[#1B4332] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-base font-bold text-[#1A1816]">{name}</p>
                    <p className="text-xs text-[#5C574F]">{t.teamRole}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="p-4 rounded-lg bg-[#F8F7F4] border border-[#DFDAD0] flex items-start gap-3">
            <GraduationCap className="w-5 h-5 text-[#1B4332] mt-0.5 shrink-0" aria-hidden="true" />
            <div className="text-sm">
              <p className="text-[#5C574F]">
                {t.supervisorLabel}{' '}
                <strong className="text-[#1A1816]">{t.supervisorName}</strong>
              </p>
              <p className="text-xs text-[#1B4332] font-medium mt-0.5">{t.schoolName}</p>
            </div>
          </div>

          <p className="text-xs text-[#5C574F]">
            <strong className="text-[#1A1816]">{t.briefCreditsLabel}</strong> {t.briefCreditsText}
          </p>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-md cursor-pointer"
            >
              {t.footerClose}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
