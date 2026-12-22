import { LangCode } from '../i18n/translations';

export interface HeroSlide {
  src: string;
  positionClass: string;
  objectPosition: string;
  caption: Record<LangCode, string>;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/images/three_centuries_hero.jpg',
    positionClass: 'object-[center_40%]',
    objectPosition: 'center 40%',
    caption: {
      ar: 'معلم ثلاثة قرون (1139هـ / 1727م) — رياض الخبراء',
      en: 'Three Centuries Monument (1139 AH / 1727 CE) — Riyad Al-Khabra',
      ur: 'تین صدیاں یادگار (1139ھ / 1727ء) — ریاض الخبراء',
      fa: 'یادمان سه قرن (۱۱۳۹ ق / ۱۷۲۷ م) — ریاض الخبراء',
    },
  },
  {
    src: '/assets/aistudio/image_4ce8b8f1.png',
    positionClass: 'object-center',
    objectPosition: 'center center',
    caption: {
      ar: 'مجسم «رياض الخبراء» المضاء ليلاً',
      en: 'Illuminated “Riyad Al-Khabra” landmark at night',
      ur: 'رات کے وقت روشن «ریاض الخبراء» یادگار',
      fa: 'نماد نورپردازی‌شده «ریاض الخبراء» در شب',
    },
  },
  {
    src: '/assets/aistudio/image_6c72e8f4.png',
    positionClass: 'object-[center_62%]',
    objectPosition: 'center 62%',
    caption: {
      ar: 'مدخل محافظة رياض الخبراء وبين واحات النخيل',
      en: 'Entrance monument of Riyad Al-Khabra framed by date palms',
      ur: 'کھجور کے باغات کے درمیان ریاض الخبراء کا داخلی مقام',
      fa: 'ورودی شهرستان ریاض الخبراء در میان نخلستان‌ها',
    },
  },
  {
    src: '/assets/aistudio/image_ace12ac6.png',
    positionClass: 'object-[center_45%]',
    objectPosition: 'center 45%',
    caption: {
      ar: 'بوابة بلدة الخبراء التراثية',
      en: 'Historic gate of Al-Khabra Heritage Village',
      ur: 'الخبراء تاریخی قصبے کا قدیم دروازہ',
      fa: 'دروازه تاریخی روستای الخبراء',
    },
  },
  {
    src: '/assets/aistudio/image_f8517b41.png',
    positionClass: 'object-[center_62%]',
    objectPosition: 'center 62%',
    caption: {
      ar: 'دوار سلة التمور في ليلة ممطرة — رياض الخبراء',
      en: 'Date Basket Roundabout on a stormy night — Riyad Al-Khabra',
      ur: 'بارش کی رات میں کھجور کی ٹوکری چوک — ریاض الخبراء',
      fa: 'میدان سبد خرما در شب بارانی — ریاض الخبراء',
    },
  },
  {
    src: '/assets/aistudio/image_c6a8dc48.png',
    positionClass: 'object-[center_45%]',
    objectPosition: 'center 45%',
    caption: {
      ar: 'بلدية محافظة رياض الخبراء',
      en: 'Riyad Al-Khabra Governorate Municipality',
      ur: 'بلدیہ گورنریٹ ریاض الخبراء',
      fa: 'شهرداری شهرستان ریاض الخبراء',
    },
  },
  {
    src: '/assets/aistudio/image_d1f87dd0.png',
    positionClass: 'object-[center_55%]',
    objectPosition: 'center 55%',
    caption: {
      ar: 'دوار التمور وسط محافظة رياض الخبراء',
      en: 'Dates Roundabout in central Riyad Al-Khabra',
      ur: 'وسطی ریاض الخبراء میں کھجور چوک',
      fa: 'میدان خرما در مرکز ریاض الخبراء',
    },
  },
];
