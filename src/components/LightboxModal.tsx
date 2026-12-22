import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { GalleryPhoto } from '../types/content';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export function LightboxModal({ photo, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#FFFFFF] rounded-lg overflow-hidden border border-[#DFDAD0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#DFDAD0]">
          <span className="text-xs text-[#5C574F]">
            {photo.credit} · {photo.license}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DFDAD0] text-[#1A1816] hover:bg-[#EFECE5] cursor-pointer"
            aria-label="إغلاق الصورة"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <SafeImage
          src={photo.src}
          fallbackSrc={photo.fallbackSrc}
          alt={photo.alt}
          containerClassName="bg-[#1A1816] max-h-[70vh] flex items-center justify-center overflow-hidden"
          className="max-h-[70vh] w-auto object-contain"
          loading="eager"
        />

        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 bg-[#F8F7F4]">
          <p className="text-sm text-[#1A1816]">{photo.caption}</p>
          <a
            href={photo.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>صفحة المصدر على ويكيميديا</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
