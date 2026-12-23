import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Moon,
  RefreshCw,
  Sun,
  Wind,
} from 'lucide-react';
import { LangCode, TranslationDict } from '../i18n/translations';

interface LiveInfoBarProps {
  t: TranslationDict;
  lang: LangCode;
}

interface WeatherData {
  tempC: number;
  humidity: number;
  windKmh: number;
  weatherCode: number;
  isDay: boolean;
  updatedAt: string;
}

const CAL_STORAGE_KEY = 'rk_date_calendar_v1';

function loadInitialCalendar(): 'hijri' | 'gregorian' {
  try {
    const saved = localStorage.getItem(CAL_STORAGE_KEY);
    if (saved === 'hijri' || saved === 'gregorian') return saved;
  } catch {
    // ignore storage errors
  }
  return 'hijri';
}

function getWeatherConditionText(code: number, isDay: boolean, lang: LangCode): string {
  const labels: Record<LangCode, Record<string, string>> = {
    ar: {
      clearDay: 'صحو',
      clearNight: 'سماء صافية',
      partlyCloudy: 'غائم جزئياً',
      overcast: 'غائم',
      fog: 'ضباب',
      drizzle: 'رذاذ خفيف',
      rain: 'مطر',
      heavyRain: 'أمطار غزيرة',
      snow: 'ثلوج',
      storm: 'عاصفة رعدية',
    },
    en: {
      clearDay: 'Clear',
      clearNight: 'Clear night',
      partlyCloudy: 'Partly cloudy',
      overcast: 'Overcast',
      fog: 'Foggy',
      drizzle: 'Light drizzle',
      rain: 'Rain',
      heavyRain: 'Heavy rain',
      snow: 'Snow',
      storm: 'Thunderstorm',
    },
    ur: {
      clearDay: 'صاف',
      clearNight: 'صاف رات',
      partlyCloudy: 'جزوی ابر آلود',
      overcast: 'ابر آلود',
      fog: 'دھند',
      drizzle: 'ہلکی بوندا باندی',
      rain: 'بارش',
      heavyRain: 'تیز بارش',
      snow: 'برف باری',
      storm: 'گرج چمک کے ساتھ طوفان',
    },
    fa: {
      clearDay: 'صاف',
      clearNight: 'آسمان صاف',
      partlyCloudy: 'نیمه‌ابری',
      overcast: 'ابری',
      fog: 'مه',
      drizzle: 'نم‌نم باران',
      rain: 'باران',
      heavyRain: 'باران شدید',
      snow: 'برف',
      storm: 'رعد و برق',
    },
  };
  const d = labels[lang];
  if (code === 0) return isDay ? d.clearDay : d.clearNight;
  if (code === 1 || code === 2) return d.partlyCloudy;
  if (code === 3) return d.overcast;
  if (code === 45 || code === 48) return d.fog;
  if (code >= 51 && code <= 57) return d.drizzle;
  if ((code >= 61 && code <= 65) || (code >= 80 && code <= 81)) return d.rain;
  if (code === 66 || code === 67 || code === 82) return d.heavyRain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return d.snow;
  if (code >= 95) return d.storm;
  return d.partlyCloudy;
}

function WeatherIcon({ code, isDay, className }: { code: number; isDay: boolean; className?: string }) {
  if (code === 0) {
    return isDay ? (
      <Sun className={className} aria-hidden="true" />
    ) : (
      <Moon className={className} aria-hidden="true" />
    );
  }
  if (code === 1 || code === 2) return <CloudSun className={className} aria-hidden="true" />;
  if (code === 3) return <Cloud className={className} aria-hidden="true" />;
  if (code === 45 || code === 48) return <CloudFog className={className} aria-hidden="true" />;
  if (code >= 51 && code <= 57) return <CloudDrizzle className={className} aria-hidden="true" />;
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className={className} aria-hidden="true" />;
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return <CloudSnow className={className} aria-hidden="true" />;
  }
  if (code >= 95) return <CloudLightning className={className} aria-hidden="true" />;
  return <CloudSun className={className} aria-hidden="true" />;
}

export function LiveInfoBar({ t, lang }: LiveInfoBarProps) {
  const [calendarMode, setCalendarMode] = useState<'hijri' | 'gregorian'>(() =>
    loadInitialCalendar()
  );
  const [now, setNow] = useState<Date>(() => new Date());
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<boolean>(false);
  const [weatherOpen, setWeatherOpen] = useState<boolean>(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  // Update clock every minute so date automatically rolls over at midnight daily
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CAL_STORAGE_KEY, calendarMode);
    } catch {
      // ignore storage errors
    }
  }, [calendarMode]);

  const fetchWeather = useCallback(async (force = false) => {
    setWeatherLoading(true);
    setWeatherError(false);
    try {
      const res = await fetch(`/api/weather${force ? '?refresh=1' : ''}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('weather fetch failed');
      const data = (await res.json()) as Partial<WeatherData>;
      if (typeof data.tempC !== 'number' || typeof data.weatherCode !== 'number') {
        throw new Error('invalid weather payload');
      }
      setWeather({
        tempC: Math.round(data.tempC),
        humidity: typeof data.humidity === 'number' ? Math.round(data.humidity) : 0,
        windKmh: typeof data.windKmh === 'number' ? Math.round(data.windKmh) : 0,
        weatherCode: data.weatherCode,
        isDay: data.isDay !== false,
        updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : new Date().toISOString(),
      });
    } catch {
      setWeatherError(true);
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchWeather(false);
    const id = window.setInterval(() => {
      void fetchWeather(false);
    }, 30 * 60_000);
    return () => window.clearInterval(id);
  }, [fetchWeather]);

  useEffect(() => {
    if (!weatherOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setWeatherOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWeatherOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [weatherOpen]);

  const formattedDate = useMemo(() => {
    const baseLocale =
      lang === 'ar' ? 'ar-SA' : lang === 'ur' ? 'ur-PK' : lang === 'fa' ? 'fa-IR' : 'en-GB';
    try {
      if (calendarMode === 'hijri') {
        return new Intl.DateTimeFormat(`${baseLocale}-u-ca-islamic-umalqura-nu-latn`, {
          weekday: 'short',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'Asia/Riyadh',
        }).format(now);
      }
      return new Intl.DateTimeFormat(`${baseLocale}-u-ca-gregory-nu-latn`, {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Riyadh',
      }).format(now);
    } catch {
      return now.toLocaleDateString(baseLocale);
    }
  }, [now, lang, calendarMode]);

  const updatedTime = useMemo(() => {
    if (!weather?.updatedAt) return '';
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Riyadh',
      }).format(new Date(weather.updatedAt));
    } catch {
      return '';
    }
  }, [weather?.updatedAt, lang]);

  const conditionText = weather
    ? getWeatherConditionText(weather.weatherCode, weather.isDay, lang)
    : '';

  return (
    <div className="bg-[#EFECE5] border-b border-[#DFDAD0]">
      <div className="max-w-6xl mx-auto px-6 min-h-10 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        {/* Clickable Hijri / Gregorian Date Toggle */}
        <button
          type="button"
          onClick={() => setCalendarMode((prev) => (prev === 'hijri' ? 'gregorian' : 'hijri'))}
          title={t.calToggleTitle}
          className="inline-flex items-center gap-2 py-1 px-2 -mx-2 rounded-md text-[#1A1816] hover:bg-[#E4DFD4] transition-colors cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
          <span className="font-medium tabular-nums">{formattedDate}</span>
          <span className="text-[11px] font-semibold text-[#8A6035] border-s border-[#DFDAD0] ps-2">
            {calendarMode === 'hijri' ? t.calHijri : t.calGregorian}
          </span>
        </button>

        {/* Live Weather Badge + Details Popover */}
        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setWeatherOpen((prev) => !prev)}
            aria-expanded={weatherOpen}
            className="inline-flex items-center gap-2 py-1 px-2 -mx-2 rounded-md text-[#1A1816] hover:bg-[#E4DFD4] transition-colors cursor-pointer"
          >
            {weather ? (
              <>
                <WeatherIcon
                  code={weather.weatherCode}
                  isDay={weather.isDay}
                  className="w-4 h-4 text-[#8A6035] shrink-0"
                />
                <span className="font-bold tabular-nums text-[#1A1816]" dir="ltr">
                  {weather.tempC}°C
                </span>
                <span className="text-[#5C574F]">{conditionText}</span>
                <span className="hidden sm:inline text-[#8A6035] border-s border-[#DFDAD0] ps-2 font-medium">
                  {t.weatherCity}
                </span>
              </>
            ) : weatherLoading ? (
              <span className="inline-flex items-center gap-1.5 text-[#5C574F]">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#1B4332]" aria-hidden="true" />
                <span>{t.weatherLoading}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#5C574F]">
                <Cloud className="w-3.5 h-3.5 text-[#8A6035]" aria-hidden="true" />
                <span>{t.weatherUnavailable}</span>
              </span>
            )}
          </button>

          {weatherOpen && (
            <div className="absolute end-0 top-full mt-2 w-64 bg-[#FFFFFF] border border-[#DFDAD0] rounded-lg shadow-lg p-4 z-50 space-y-3">
              <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#EFECE5]">
                <div>
                  <p className="text-xs font-semibold text-[#8A6035]">{t.weatherCity}</p>
                  {weather ? (
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span
                        className="font-display text-3xl font-bold text-[#1A1816] tabular-nums"
                        dir="ltr"
                      >
                        {weather.tempC}°C
                      </span>
                      <span className="text-xs text-[#5C574F]">{conditionText}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-[#5C574F] mt-1">
                      {weatherError ? t.weatherUnavailable : t.weatherLoading}
                    </p>
                  )}
                </div>
                {weather && (
                  <WeatherIcon
                    code={weather.weatherCode}
                    isDay={weather.isDay}
                    className="w-7 h-7 text-[#1B4332] shrink-0"
                  />
                )}
              </div>

              {weather && (
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-[#5C574F]">
                    <Droplets className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                    <span>{t.weatherHumidity}:</span>
                    <strong className="text-[#1A1816] tabular-nums" dir="ltr">
                      {weather.humidity}%
                    </strong>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#5C574F]">
                    <Wind className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                    <span>{t.weatherWind}:</span>
                    <strong className="text-[#1A1816] tabular-nums" dir="ltr">
                      {weather.windKmh} km/h
                    </strong>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EFECE5]">
                <span className="text-[11px] text-[#5C574F] tabular-nums">
                  {updatedTime ? `${t.weatherUpdated}: ${updatedTime}` : ''}
                </span>
                <button
                  type="button"
                  disabled={weatherLoading}
                  onClick={() => void fetchWeather(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B4332] hover:underline disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw
                    className={`w-3 h-3 ${weatherLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{t.weatherRefresh}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
