import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { LOCALIZED_VIDEOS } from '../i18n/localizedContent';
import { LangCode, TranslationDict } from '../i18n/translations';

import { VideoItem } from '../types/content';

interface VideoSectionProps {
  t: TranslationDict;
  lang: LangCode;
  items?: VideoItem[];
}

export function VideoSection({ t, lang, items }: VideoSectionProps) {
  const videos = items ?? LOCALIZED_VIDEOS[lang];
  const [activeId, setActiveId] = useState(videos[0]?.id || '');
  const [isLoaded, setIsLoaded] = useState(false);

  const activeVideo = videos.find((v) => v.id === activeId) || videos[0];
  if (!activeVideo) return null;

  const handleSelect = (id: string) => {
    setActiveId(id);
    setIsLoaded(false);
  };

  return (
    <section
      id="media-video"
      aria-labelledby="video-heading"
      className="py-20 border-t border-[#DFDAD0]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#8A6035] mb-2">{t.videoKicker}</p>
            <h2 id="video-heading" className="text-3xl md:text-4xl font-bold text-[#1A1816]">
              {t.videoTitle}
            </h2>
          </div>
          <a
            href={activeVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>{t.videoWatchYt}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
            <div className="relative w-full aspect-video bg-[#1A1816] rounded-lg overflow-hidden border border-[#DFDAD0]">
              {isLoaded ? (
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLoaded(true)}
                  className="group relative w-full h-full flex flex-col items-center justify-center text-white cursor-pointer"
                  aria-label={activeVideo.title}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`}
                    alt={activeVideo.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
                  <span className="relative z-10 inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#1B4332] text-white border border-white/30 group-hover:bg-[#143325] transition-colors">
                    <Play className="w-7 h-7 fill-white ms-0.5" aria-hidden="true" />
                  </span>
                  <span className="relative z-10 mt-4 px-6 text-center font-display text-xl md:text-2xl font-bold max-w-xl">
                    {activeVideo.title}
                  </span>
                  <span className="relative z-10 mt-1 text-xs text-white/80">
                    {activeVideo.channel}
                  </span>
                </button>
              )}
            </div>
            <p className="mt-3 text-sm text-[#5C574F] leading-relaxed">
              {activeVideo.description}
            </p>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-3" aria-label={t.videoTitle}>
            {videos.map((video, idx) => {
              const active = video.id === activeId;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelect(video.id)}
                  className={`text-start p-4 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] border-[#1B4332] text-[#1A1816]'
                      : 'bg-[#F8F7F4] border-[#DFDAD0] text-[#5C574F] hover:bg-[#FFFFFF] hover:text-[#1A1816]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-[#8A6035] mb-1 tabular-nums">
                    <span>0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{video.channel}</span>
                  </div>
                  <p className="font-semibold text-sm leading-relaxed text-[#1A1816]">
                    {video.title}
                  </p>
                </button>
              );
            })}
          </aside>
        </div>
      </div>
    </section>
  );
}
