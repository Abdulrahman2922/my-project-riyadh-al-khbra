import {
  DEFAULT_ARTICLES,
  LANDMARKS,
  NEIGHBORHOODS,
  NOTABLE_FIGURES,
  OVERVIEW_FACTS,
  TIMELINE_EVENTS,
  VIDEOS,
} from '../data/siteData';
import {
  FactPair,
  LandmarkItem,
  NeighborhoodItem,
  NewsArticle,
  NotableFigure,
  TimelineEvent,
  VideoItem,
} from '../types/content';
import { LangCode, STUDENT_TEAM } from './translations';

export interface CultureHighlight {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  href: string;
}

export const LOCALIZED_STUDENT_TEAM: Record<LangCode, string[]> = {
  ar: STUDENT_TEAM,
  en: ['Abdulrahman Mishal Al-Harbi', 'Mohammed Khalid Al-Awaji', 'Rashoud Abdullah Al-Owaid'],
  ur: ['عبدالرحمن مشعل الحربی', 'محمد خالد العواجی', 'رشود عبداللہ العوید'],
  fa: ['عبدالرحمن مشعل الحربی', 'محمد خالد العواجی', 'رشود عبدالله العوید'],
};

export const LOCALIZED_CULTURE_HIGHLIGHTS: Record<LangCode, CultureHighlight[]> = {
  ar: [
    {
      id: 'heritage',
      index: '01',
      label: 'التراث',
      title: 'بلدة الخبراء التراثية',
      description: 'أكثر من 400 منزل طيني تحيط بسوق المجلس في تخطيط دائري فريد يعكس عمارة نجد الأصيلة.',
      imageUrl: '/assets/images/alkhabra_1.jpg',
      imageAlt: 'بلدة الخبراء التراثية',
      href: '#landmarks',
    },
    {
      id: 'tourism',
      index: '02',
      label: 'السياحة',
      title: 'محمية الناصرية البرية',
      description: 'حقول الزهور الموسمية والأقواس البيضاء في وجهة طبيعية وريفية مفتوحة للزوار والعائلات.',
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      imageAlt: 'محمية الناصرية عند الغروب',
      href: '#landmarks',
    },
    {
      id: 'culture',
      index: '03',
      label: 'الثقافة',
      title: 'مهرجان التمور وجادة الخبراء',
      description: 'حراك ثقافي وزراعي يجمع المزارعين والزوار في أكثر من 160 محلاً و100 جناح ومعرض.',
      imageUrl: '/assets/images/qassim_dates.jpg',
      imageAlt: 'موسم التمور في القصيم',
      href: '#landmarks',
    },
    {
      id: 'landmarks',
      index: '04',
      label: 'المعالم',
      title: 'وادي الرمة ومعالم المحافظة',
      description: 'أطول أودية الجزيرة العربية، وصروح تعليمية وحضارية مثل ثانوية الخضير ومركز الأمير سلطان.',
      imageUrl: '/assets/images/wadi_rummah.jpg',
      imageAlt: 'وادي الرمة في القصيم',
      href: '#landmarks',
    },
  ],
  en: [
    {
      id: 'heritage',
      index: '01',
      label: 'Heritage',
      title: 'Al-Khabra Heritage Village',
      description: 'Over 400 mud-brick houses surrounding Al-Majlis Square in a rare circular Najdi layout.',
      imageUrl: '/assets/images/alkhabra_1.jpg',
      imageAlt: 'Al-Khabra Heritage Village',
      href: '#landmarks',
    },
    {
      id: 'tourism',
      index: '02',
      label: 'Tourism',
      title: 'Al-Naseryh Wild Reserve',
      description: 'Seasonal wildflower fields and white arches forming a serene rural eco-tourism destination.',
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      imageAlt: 'Al-Naseryh Reserve at sunset',
      href: '#landmarks',
    },
    {
      id: 'culture',
      index: '03',
      label: 'Culture',
      title: 'Dates Festival & Al-Khabra Avenue',
      description: 'A seasonal cultural and agricultural gathering featuring 160+ shops and 100+ pavilions.',
      imageUrl: '/assets/images/qassim_dates.jpg',
      imageAlt: 'Al-Qassim dates market',
      href: '#landmarks',
    },
    {
      id: 'landmarks',
      index: '04',
      label: 'Landmarks',
      title: 'Wadi Al-Rummah & Civic Icons',
      description: 'The longest valley in Arabia alongside Al-Khudair Gifted School and Prince Sultan Center.',
      imageUrl: '/assets/images/wadi_rummah.jpg',
      imageAlt: 'Wadi Al-Rummah in Al-Qassim',
      href: '#landmarks',
    },
  ],
  ur: [
    {
      id: 'heritage',
      index: '01',
      label: 'ورثہ',
      title: 'الخبراء تاریخی قصبہ',
      description: '400 سے زائد مٹی کے مکانات جو منفرد دائرہ نما نجدی نقشے میں سوق المجلس کے گرد قائم ہیں۔',
      imageUrl: '/assets/images/alkhabra_1.jpg',
      imageAlt: 'الخبراء تاریخی قصبہ',
      href: '#landmarks',
    },
    {
      id: 'tourism',
      index: '02',
      label: 'سیاحت',
      title: 'محمية الناصرية',
      description: 'موسمی پھولوں کے میدان اور سفید محرابیں جو خاندانوں اور سیاحوں کے لیے پرکشش مقام ہیں۔',
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      imageAlt: 'محمية الناصرية',
      href: '#landmarks',
    },
    {
      id: 'culture',
      index: '03',
      label: 'ثقافت',
      title: 'کھجور میلہ اور جادۃ الخبراء',
      description: '160 سے زائد دکانوں اور 100 سے زائد پویلینز پر مشتمل زرعی و ثقافتی سرگرمی۔',
      imageUrl: '/assets/images/qassim_dates.jpg',
      imageAlt: 'کھجور میلہ',
      href: '#landmarks',
    },
    {
      id: 'landmarks',
      index: '04',
      label: 'مقامات',
      title: 'وادی الرمہ اور نمایاں مقامات',
      description: 'جزیرہ نما عرب کی طویل ترین وادی اور الخضير اسکول و پرنس سلطان سینٹر۔',
      imageUrl: '/assets/images/wadi_rummah.jpg',
      imageAlt: 'وادی الرمہ',
      href: '#landmarks',
    },
  ],
  fa: [
    {
      id: 'heritage',
      index: '01',
      label: 'میراث',
      title: 'روستای تاریخی الخبراء',
      description: 'بیش از ۴۰۰ خانه خشتی گرداگرد میدان سوق المجلس با بافت دایره‌ای کم‌نظیر نجدی.',
      imageUrl: '/assets/images/alkhabra_1.jpg',
      imageAlt: 'روستای تاریخی الخبراء',
      href: '#landmarks',
    },
    {
      id: 'tourism',
      index: '02',
      label: 'گردشگری',
      title: 'منطقه حفاظت‌شده الناصریه',
      description: 'دشت‌های گل‌های فصلی و طاق‌های سفید در مقصدی آرام برای گردشگری طبیعی و روستایی.',
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      imageAlt: 'منطقه الناصریه هنگام غروب',
      href: '#landmarks',
    },
    {
      id: 'culture',
      index: '03',
      label: 'فرهنگ',
      title: 'جشنواره خرما و جاده الخبراء',
      description: 'رویداد فرهنگی و کشاورزی با بیش از ۱۶۰ فروشگاه و ۱۰۰ غرفه و نمایشگاه.',
      imageUrl: '/assets/images/qassim_dates.jpg',
      imageAlt: 'بازار خرمای قصیم',
      href: '#landmarks',
    },
    {
      id: 'landmarks',
      index: '04',
      label: 'جاذبه‌ها',
      title: 'وادی الرمه و نمادهای شهرستان',
      description: 'طولانی‌ترین دره شبه‌جزیره عربستان در کنار دبیرستان الخضیر و مرکز فرهنگی امیر سلطان.',
      imageUrl: '/assets/images/wadi_rummah.jpg',
      imageAlt: 'وادی الرمه در قصیم',
      href: '#landmarks',
    },
  ],
};

export const LOCALIZED_OVERVIEW_FACTS: Record<LangCode, FactPair[]> = {
  ar: OVERVIEW_FACTS,
  en: [
    { label: 'Region', value: 'Al-Qassim Region — Western Sector' },
    { label: 'Estimated Area', value: 'Approx. 1,707 km²' },
    { label: 'Elevation', value: 'Approx. 654 meters above sea level' },
    { label: 'Distance from Buraydah', value: 'Approx. 74 km west' },
    { label: 'Distance from Unaizah', value: 'Approx. 46 km' },
    { label: 'Distance from Al-Rass', value: 'Approx. 15 km' },
    { label: 'Global Recognition', value: 'WHO Healthy City (2019)' },
    { label: 'Major Corridors', value: 'Al-Qassim – Madinah Highway' },
  ],
  ur: [
    { label: 'انتظامی علاقہ', value: 'علاقہ القصیم — مغربی حصہ' },
    { label: 'اندازاً رقبہ', value: 'تقریباً 1,707 مربع کلومیٹر' },
    { label: 'بلندی', value: 'سطح سمندر سے تقریباً 654 میٹر' },
    { label: 'بریدہ سے فاصلہ', value: 'تقریباً 74 کلومیٹر مغرب' },
    { label: 'عنیزہ سے فاصلہ', value: 'تقریباً 46 کلومیٹر' },
    { label: 'الرس سے فاصلہ', value: 'تقریباً 15 کلومیٹر' },
    { label: 'عالمی اعزاز', value: 'عالمی ادارہ صحت — ہیلتھی سٹی (2019)' },
    { label: 'اہم شاہراہیں', value: 'القصیم – مدینہ منورہ ہائی وے' },
  ],
  fa: [
    { label: 'منطقه اداری', value: 'استان قصیم — بخش غربی' },
    { label: 'مساحت تقریبی', value: 'حدود ۱,۷۰۷ کیلومتر مربع' },
    { label: 'ارتفاع از سطح دریا', value: 'حدود ۶۵۴ متر' },
    { label: 'فاصله تا بریده', value: 'حدود ۷۴ کیلومتر به سمت غرب' },
    { label: 'فاصله تا عنیزه', value: 'حدود ۴۶ کیلومتر' },
    { label: 'فاصله تا الرس', value: 'حدود ۱۵ کیلومتر' },
    { label: 'اعتبار بین‌المللی', value: 'شهر سالم — سازمان بهداشت جهانی (۲۰۱۹)' },
    { label: 'محورهای اصلی', value: 'بزرگراه قصیم – مدینه منوره' },
  ],
};

export const LOCALIZED_NEIGHBORHOODS: Record<LangCode, NeighborhoodItem[]> = {
  ar: NEIGHBORHOODS,
  en: [
    {
      ...NEIGHBORHOODS[0],
      name: 'Al-Ghazzan District',
      description: 'A well-known residential district in Riyad Al-Khabra, close to main roads and daily services.',
      highlights: 'Convenient access to mosques, schools, and local shops.',
    },
    {
      ...NEIGHBORHOODS[1],
      name: 'Al-Hazm District',
      description: 'An organized residential district featuring modern layouts and essential family amenities.',
      highlights: 'Wide streets with easy access to main governorate roads.',
    },
    {
      ...NEIGHBORHOODS[2],
      name: 'Al-Qudsain District',
      description: 'A lively residential neighborhood combining calm living with nearby schools and shops.',
      highlights: 'Close to internal roads and everyday retail services.',
    },
    {
      ...NEIGHBORHOODS[3],
      name: 'Faid Al-Nahda (Al-Nahda)',
      description: 'One of the most active districts in Riyad Al-Khabra, hosting key commercial centers and facilities.',
      highlights: 'Vibrant hub near King Fahd Road and Faisal bin Bandar Road.',
    },
    {
      ...NEIGHBORHOODS[4],
      name: 'Al-Taawun District',
      description: 'A quiet, well-served residential district well connected to neighboring areas.',
      highlights: 'Comfortable family environment near schools and public services.',
    },
    {
      ...NEIGHBORHOODS[5],
      name: 'Al-Quds District',
      description: 'One of the most famous and central districts in Riyad Al-Khabra with wide public amenities.',
      highlights: 'Central location easily reachable from across the city.',
    },
    {
      ...NEIGHBORHOODS[6],
      name: 'Al-Nuzha District',
      description: 'A calm residential district with family-friendly planning and nearby parks.',
      highlights: 'Quiet urban design close to schools and public spaces.',
    },
    {
      ...NEIGHBORHOODS[7],
      name: 'Al-Yarmouk District',
      description: 'A prominent district near King Fahd Highway and Sheikh Mohammed Al-Khudair Gifted School.',
      highlights: 'Close to major highways and leading educational campuses.',
    },
    {
      ...NEIGHBORHOODS[8],
      name: 'Al-Taybah District',
      description: 'An established, peaceful neighborhood connected easily to central Riyad Al-Khabra.',
      highlights: 'Welcoming community near downtown services.',
    },
  ],
  ur: [
    {
      ...NEIGHBORHOODS[0],
      name: 'محلہ الغزّان',
      description: 'ریاض الخبراء کا معروف رہائشی محلہ جو مرکزی شاہراہوں اور روزمرہ سہولیات کے قریب واقع ہے۔',
      highlights: 'مساجد، اسکولوں اور تجارتی مراکز تک آسان رسائی۔',
    },
    {
      ...NEIGHBORHOODS[1],
      name: 'محلہ الحزم',
      description: 'جدید منصوبہ بندی اور خاندانی سہولیات سے آراستہ منظم رہائشی محلہ۔',
      highlights: 'کشادہ سڑکیں اور مرکزی راستوں سے بہترین رابطہ۔',
    },
    {
      ...NEIGHBORHOODS[2],
      name: 'محلہ القدسین',
      description: 'پُرسکون رہائشی ماحول اور اسکولوں و دکانوں سے قربت کا حامل محلہ۔',
      highlights: 'داخلی شاہراہوں اور روزمرہ خریداری کے قریب۔',
    },
    {
      ...NEIGHBORHOODS[3],
      name: 'فید النہضہ (النہضہ)',
      description: 'ریاض الخبراء کے مصروف اور نمایاں ترین محلوں میں سے ایک جہاں اہم تجارتی مراکز موجود ہیں۔',
      highlights: 'کنگ فہد روڈ پر سرگرم تجارتی و خدماتی مرکز۔',
    },
    {
      ...NEIGHBORHOODS[4],
      name: 'محلہ التعاون',
      description: 'دیگر محلوں سے جڑا ہوا ایک پُرسکون اور مکمل سہولیات والا رہائشی علاقہ۔',
      highlights: 'خاندانی ماحول اور تعلیمی سہولیات کے قریب۔',
    },
    {
      ...NEIGHBORHOODS[5],
      name: 'محلہ القدس',
      description: 'شہر کے مشہور اور مرکزی محلوں میں شمار ہوتا ہے جہاں تمام بنیادی سہولیات میسر ہیں۔',
      highlights: 'مرکزی محل وقوع اور آسان آمد و رفت۔',
    },
    {
      ...NEIGHBORHOODS[6],
      name: 'محلہ النزہہ',
      description: 'خاندانوں کے لیے موزوں منصوبہ بندی اور قریبی پارکوں والا پُرسکون محلہ۔',
      highlights: 'منظم آبادی اور تعلیمی اداروں کے قریب۔',
    },
    {
      ...NEIGHBORHOODS[7],
      name: 'محلہ الیرموک',
      description: 'کنگ فہد ہائی وے اور الخضير اسکول برائے ذہین طلباء کے قریب واقع اہم محلہ۔',
      highlights: 'بڑی شاہراہوں اور نمایاں تعلیمی اداروں تک فوری رسائی۔',
    },
    {
      ...NEIGHBORHOODS[8],
      name: 'محلہ الطیبہ',
      description: 'وسطی ریاض الخبراء سے جڑا ہوا ایک قدیم اور پُرسکون رہائشی محلہ۔',
      highlights: 'مربوط سماجی ماحول اور مرکزی سہولیات کے قریب۔',
    },
  ],
  fa: [
    {
      ...NEIGHBORHOODS[0],
      name: 'محله الغزّان',
      description: 'از محله‌های مسکونی شناخته‌شده ریاض الخبراء نزدیک به محورهای اصلی و خدمات روزانه.',
      highlights: 'دسترسی آسان به مساجد، مدارس و فروشگاه‌های محلی.',
    },
    {
      ...NEIGHBORHOODS[1],
      name: 'محله الحزم',
      description: 'محله‌ای مسکونی و منظم با طراحی شهری مدرن و امکانات خانوادگی.',
      highlights: 'خیابان‌های عریض و دسترسی سریع به راه‌های اصلی.',
    },
    {
      ...NEIGHBORHOODS[2],
      name: 'محله القدسین',
      description: 'محله‌ای پرجنب‌وجوش که آرامش مسکونی را با نزدیکی به مدارس و خدمات ترکیب می‌کند.',
      highlights: 'نزدیک به معابر داخلی و فروشگاه‌های روزمره.',
    },
    {
      ...NEIGHBORHOODS[3],
      name: 'فید النهضه (النهضه)',
      description: 'یکی از فعال‌ترین محله‌های ریاض الخبراء با مراکز تجاری و خدماتی مهم.',
      highlights: 'قطب خدماتی نزدیک به بزرگراه ملک فهد.',
    },
    {
      ...NEIGHBORHOODS[4],
      name: 'محله التعاون',
      description: 'محله‌ای آرام و مجهز با ارتباط مناسب با محله‌های مجاور.',
      highlights: 'محیطی خانوادگی نزدیک به مدارس و خدمات عمومی.',
    },
    {
      ...NEIGHBORHOODS[5],
      name: 'محله القدس',
      description: 'از مشهورترین و مرکزی‌ترین محله‌های ریاض الخبراء با امکانات متنوع.',
      highlights: 'موقعیت مرکزی با دسترسی آسان از سراسر شهر.',
    },
    {
      ...NEIGHBORHOODS[6],
      name: 'محله النزهه',
      description: 'محله‌ای آرام با برنامه‌ریزی مناسب برای خانواده‌ها و فضاهای سبز نزدیک.',
      highlights: 'بافت منظم شهری نزدیک به مدارس.',
    },
    {
      ...NEIGHBORHOODS[7],
      name: 'محله الیرموک',
      description: 'محله‌ای برجسته نزدیک به بزرگراه ملک فهد و دبیرستان تیزهوشان الخضیر.',
      highlights: 'دسترسی سریع به بزرگراه و مجتمع‌های آموزشی.',
    },
    {
      ...NEIGHBORHOODS[8],
      name: 'محله الطیبه',
      description: 'محله‌ای باسابقه و آرام متصل به مرکز شهر ریاض الخبراء.',
      highlights: 'بافت اجتماعی صمیمی نزدیک به خدمات مرکزی.',
    },
  ],
};

export const LOCALIZED_FIGURES: Record<LangCode, NotableFigure[]> = {
  ar: NOTABLE_FIGURES,
  en: [
    {
      ...NOTABLE_FIGURES[0],
      name: 'Sheikh Mohammed bin Ibrahim Al-Khudair',
      role: 'Educator, Private Education Pioneer & Philanthropist',
      period: '1926 – 2023',
      bio: 'Born in Al-Nufayd in Riyad Al-Khabra, he was a leading pioneer in Saudi private education and charitable endowments, dedicating his life to schools, civic centers, and sustainable community projects.',
      achievements: [
        'Founded the Mohammed Al-Khudair Educational Complex and Gifted Secondary School in Riyad Al-Khabra.',
        'Established the Cultural Center in Riyad Al-Khabra (1998) for community events.',
        'Created the Women’s Charity Complex (2002) and the Institute of Architecture & Construction (2004).',
        'Dedicated a 30% charitable endowment supporting education, mosques, and social development.',
        'Launched the Mohammed Al-Khudair Award for Excellence to encourage innovation.',
      ],
      sourceName: 'Wikipedia · Saudipedia · Al-Khudair Endowment',
    },
    {
      ...NOTABLE_FIGURES[1],
      name: 'Mr. Fahad bin Hassan Al-Sultan',
      role: 'Governor of Riyad Al-Khabra Governorate',
      period: 'In office since 2013',
      bio: 'Leads administrative and developmental efforts across Riyad Al-Khabra in partnership with public agencies and community committees, advancing quality of life and Vision 2030 goals.',
      achievements: [
        'Spearheaded global accreditations: WHO Healthy City and UNESCO Learning City titles.',
        'Supported municipal excellence, environmental initiatives, and urban sustainability.',
        'Promoted volunteerism and active participation in heritage, sports, and seasonal festivals.',
        'Strengthened partnerships with charitable, cooperative, and educational organizations.',
        'Sponsored national and student innovation programs across the governorate.',
      ],
      sourceName: 'Maa Association · Al-Jazirah · Ajel',
    },
  ],
  ur: [
    {
      ...NOTABLE_FIGURES[0],
      name: 'شیخ محمد بن ابراہیم الخضير',
      role: 'ماہر تعلیم، نجی تعلیم کے بانی اور رفاہی شخصیت',
      period: '1926 – 2023',
      bio: 'ریاض الخبراء کے علاقے النفید میں پیدا ہونے والے شیخ محمد الخضير سعودی عرب میں نجی تعلیم اور اوقاف کے نمایاں ترین رہنماؤں میں شمار ہوتے ہیں۔',
      achievements: [
        'ریاض الخبراء میں محمد الخضير تعلیمی کمپلیکس اور ذہین طلباء کے ثانوی اسکول کا قیام۔',
        'عوامی تقریبات کے لیے ریاض الخبراء میں ثقافتی مرکز کا قیام۔',
        'خواتین کے فلاحی کمپلیکس اور انسٹی ٹیوٹ آف آرکیٹیکچر اینڈ کنسٹرکشن کا قیام۔',
        'تعلیم اور فلاحی منصوبوں کے لیے 30 فیصد حصص وقف کیے۔',
        'تخلیقی اور ادارہ جاتی کارکردگی کے فروغ کے لیے ایکسی لینس ایوارڈ کا اجرا۔',
      ],
      sourceName: 'ویکیپیڈیا · سعودی پیڈیا · اوقاف الخضير',
    },
    {
      ...NOTABLE_FIGURES[1],
      name: 'جناب فہد بن حسن السلطان',
      role: 'گورنر ریاض الخبراء',
      period: '2013 سے عہدے پر فائز',
      bio: 'حکومتی اداروں اور کمیونٹی کمیٹیوں کے تعاون سے ریاض الخبراء میں ترقیاتی اور معیارِ زندگی کے منصوبوں کی قیادت کر رہے ہیں۔',
      achievements: [
        'عالمی ادارہ صحت سے ہیلتھی سٹی اور یونیسکو سے لرننگ سٹی کا اعزاز حاصل کرنے کی قیادت۔',
        'ماحولیاتی، بلدیاتی اور پائیدار شہری ترقی کے منصوبوں کی سرپرستی۔',
        'رضاکارانہ سرگرمیوں، کھیلوں اور ثقافتی میلوں میں فعال شرکت۔',
        'فلاحی، تعاونی اور تعلیمی اداروں کے ساتھ مضبوط شراکت داری۔',
        'تعلیمی اداروں اور طلباء کے قومی پروگراموں کی حوصلہ افزائی۔',
      ],
      sourceName: 'جمعية ماء · الجزیرہ · عاجل',
    },
  ],
  fa: [
    {
      ...NOTABLE_FIGURES[0],
      name: 'شیخ محمد بن ابراهیم الخضیر',
      role: 'چهره آموزشی، پیشگام آموزش غیردولتی و نیکوکار',
      period: '۱۹۲۶ – ۲۰۲۳',
      bio: 'در روستای النفید ریاض الخبراء به دنیا آمد و از برجسته‌ترین پیشگامان آموزش، وقف و فعالیت‌های خیریه در عربستان سعودی به شمار می‌رود.',
      achievements: [
        'تأسیس مجتمع آموزشی محمد الخضیر و دبیرستان تیزهوشان در ریاض الخبراء.',
        'راه‌اندازی مرکز فرهنگی شهرستان ریاض الخبراء برای رویدادهای اجتماعی.',
        'تأسیس مجتمع خیریه بانوان و مؤسسه معماری و ساختمان برای مهارت‌آموزی جوانان.',
        'وقف حدود ۳۰ درصد از سهام خود برای حمایت از آموزش، مساجد و توسعه اجتماعی.',
        'راه‌اندازی جایزه برتری عملکرد محمد الخضیر.',
      ],
      sourceName: 'ویکی‌پدیا · سعودی‌پدیا · اوقاف الخضیر',
    },
    {
      ...NOTABLE_FIGURES[1],
      name: 'آقای فهد بن حسن السلطان',
      role: 'فرماندار شهرستان ریاض الخبراء',
      period: 'از سال ۲۰۱۳ تاکنون',
      bio: 'مدیریت برنامه‌های اداری و توسعه‌ای ریاض الخبراء را با مشارکت نهادهای دولتی و مردمی در راستای ارتقای کیفیت زندگی بر عهده دارد.',
      achievements: [
        'هدایت پرونده‌های بین‌المللی شهر سالم (WHO) و شهر یادگیرنده یونسکو.',
        'حمایت از طرح‌های زیست‌محیطی، توسعه شهری و پایداری.',
        'تقویت فعالیت‌های داوطلبانه و حضور در رویدادهای فرهنگی و ورزشی.',
        'گسترش همکاری با انجمن‌های خیریه، تعاونی و آموزشی.',
        'حمایت از برنامه‌های آموزشی و علمی مدارس شهرستان.',
      ],
      sourceName: 'انجمن ماء · الجزیره · عاجل',
    },
  ],
};

export const LOCALIZED_TIMELINE: Record<LangCode, TimelineEvent[]> = {
  ar: TIMELINE_EVENTS,
  en: [
    {
      ...TIMELINE_EVENTS[0],
      period: 'c. 1703 – 1727 (1115–1140 AH)',
      title: 'Early Founding by Al-Afaliq of Qahtan',
      description:
        'The historic town on the northern bank of Wadi Al-Rummah dates back to around 1115–1140 AH, founded by Al-Afaliq of Qahtan around the central mosque and Al-Majlis Square.',
    },
    {
      ...TIMELINE_EVENTS[1],
      period: 'c. 1858 (1275 AH)',
      title: 'Birth of Riyad Al-Khabra & Emirate Move West',
      description:
        'As population and farming expanded, residents moved west to fertile irrigated lands called “Al-Riyad,” establishing Riyad Al-Khabra to which the local emirate gradually relocated.',
    },
    {
      ...TIMELINE_EVENTS[2],
      period: '1915 (1333 AH)',
      title: 'Building the Historic “Al-Uqdah” Wall',
      description:
        'The town strengthened its architecture and security with the construction of the historic protective wall known as Al-Uqdah in 1333 AH.',
    },
    {
      ...TIMELINE_EVENTS[3],
      period: '1978 (1398 AH)',
      title: 'Appointment of Sheikh Hassan bin Sultan Al-Sultan',
      description:
        'In the modern Saudi era, services and urban growth expanded rapidly; Sheikh Hassan bin Sultan Al-Sultan was appointed emir in 1398 AH, reinforcing administrative stability.',
    },
    {
      ...TIMELINE_EVENTS[4],
      period: '2013 – Present',
      title: 'Tenure of Mr. Fahad bin Hassan Al-Sultan',
      description:
        'Since 2013, Governor Fahad bin Hassan Al-Sultan has guided modern development, earning WHO Healthy City recognition (2019) and UNESCO Learning City membership.',
    },
    {
      ...TIMELINE_EVENTS[5],
      period: '2026 (1447–1448 AH)',
      title: 'Contemporary Heritage & Eco-Tourism',
      description:
        'Today the governorate thrives through heritage restoration, Al-Khabra Avenue, the Dates Festival, and eco-tourism landmarks like Al-Naseryh Wild Reserve.',
    },
  ],
  ur: [
    {
      ...TIMELINE_EVENTS[0],
      period: 'تقریباً 1115 – 1140 ہجری',
      title: 'آل عفالق قحطان کے ہاتھوں ابتدائی قیام',
      description:
        'وادی الرمہ کے شمالی کنارے پر قدیم قصبہ تقریباً 1115 تا 1140 ہجری میں آباد ہوا اور جامع مسجد و سوق المجلس کے گرد پھیلا۔',
    },
    {
      ...TIMELINE_EVENTS[1],
      period: 'تقریباً 1275 ہجری',
      title: 'ریاض الخبراء کا قیام اور امارت کی منتقلی',
      description:
        'آبادی اور زراعت بڑھنے پر مقامی لوگ مغرب کی زرخیز زمینوں کی طرف بڑھے جہاں ریاض الخبراء آباد ہوا اور امارت وہاں منتقل ہوئی۔',
    },
    {
      ...TIMELINE_EVENTS[2],
      period: '1333 ہجری',
      title: 'تاریخی فصیل «العقدة» کی تعمیر',
      description:
        'شہر اور باغات کے تحفظ کے لیے 1333 ہجری میں مشہور تاریخی دیوار «العقدة» تعمیر کی گئی۔',
    },
    {
      ...TIMELINE_EVENTS[3],
      period: '1398 ہجری',
      title: 'شیخ حسن بن سلطان السلطان کی تقرری',
      description:
        'جدید سعودی دور میں ترقی کا عمل تیز ہوا اور 1398 ہجری میں شیخ حسن بن سلطان السلطان کو امیر مقرر کیا گیا۔',
    },
    {
      ...TIMELINE_EVENTS[4],
      period: '2013 – تاحال',
      title: 'جناب فہد بن حسن السلطان کا دور',
      description:
        '2013 سے گورنر فہد بن حسن السلطان کی قیادت میں شہر نے عالمی ادارہ صحت ہیلتھی سٹی اور یونیسکو لرننگ سٹی کے اعزازات حاصل کیے۔',
    },
    {
      ...TIMELINE_EVENTS[5],
      period: '1447 – 1448 ہجری / 2026',
      title: 'جدید ثقافتی و ماحولیاتی سیاحت',
      description:
        'آج ریاض الخبراء ورثے کی بحالی، کھجور میلے اور محمية الناصرية جیسے سیاحتی مقامات کے باعث نمایاں مقام رکھتا ہے۔',
    },
  ],
  fa: [
    {
      ...TIMELINE_EVENTS[0],
      period: 'حدود ۱۱۱۵ – ۱۱۴۰ هجری',
      title: 'تأسیس اولیه توسط آل عفالق قحطان',
      description:
        'شهرک کهن در کرانه شمالی وادی الرمه در حدود سال‌های ۱۱۱۵ تا ۱۱۴۰ هجری پیرامون مسجد جامع و سوق المجلس بنیان گذاشته شد.',
    },
    {
      ...TIMELINE_EVENTS[1],
      period: 'حدود ۱۲۷۵ هجری',
      title: 'شکل‌گیری ریاض الخبراء و انتقال امارت',
      description:
        'با رشد جمعیت و کشاورزی، اهالی به زمین‌های حاصل‌خیز غربی رفتند و ریاض الخبراء شکل گرفت و امارت به آن منتقل شد.',
    },
    {
      ...TIMELINE_EVENTS[2],
      period: '۱۳۳۳ هجری',
      title: 'ساخت حصار تاریخی «العقده»',
      description:
        'برای حفاظت از شهر و باغ‌ها، حصار تاریخی مشهور به العقده در سال ۱۳۳۳ هجری ساخته شد.',
    },
    {
      ...TIMELINE_EVENTS[3],
      period: '۱۳۹۸ هجری',
      title: 'انتصاب شیخ حسن بن سلطان السلطان',
      description:
        'در دوران معاصر عربستان، توسعه خدماتی سرعت گرفت و شیخ حسن بن سلطان السلطان در سال ۱۳۹۸ هجری به امارت منطقه منصوب شد.',
    },
    {
      ...TIMELINE_EVENTS[4],
      period: '۲۰۱۳ تا امروز',
      title: 'دوران آقای فهد بن حسن السلطان',
      description:
        'از سال ۲۰۱۳ تاکنون با مدیریت ایشان، شهرستان موفق به کسب عنوان شهر سالم از WHO و شهر یادگیرنده از یونسکو شد.',
    },
    {
      ...TIMELINE_EVENTS[5],
      period: '۱۴۴۷ – ۱۴۴۸ هجری / ۲۰۲۶',
      title: 'گردشگری میراثی و طبیعی معاصر',
      description:
        'امروزه ریاض الخبراء با احیای بافت تاریخی، جشنواره خرما و منطقه حفاظت‌شده الناصریه مقصدی برجسته در قصیم است.',
    },
  ],
};

export const LOCALIZED_LANDMARKS: Record<LangCode, LandmarkItem[]> = {
  ar: LANDMARKS,
  en: [
    {
      ...LANDMARKS[0],
      title: 'Al-Khabra Heritage Village',
      subtitle: 'Unique circular urban plan on Wadi Al-Rummah’s north bank',
      description:
        'One of Al-Qassim’s finest architectural heritage sites, featuring over 400 mud-brick houses centered around Al-Majlis Square and the Grand Mosque.',
      highlights: [
        'Restored as an open cultural and tourism destination.',
        'Hosts seasonal heritage gatherings and traditional agricultural festivals.',
        'Preserves a rare model of fortified Najdi mud architecture.',
      ],
      locationNote: 'East of Riyad Al-Khabra City',
    },
    {
      ...LANDMARKS[1],
      title: 'Mohammed bin Ibrahim Al-Khudair Gifted Secondary School',
      subtitle: 'Leading campus nurturing giftedness and innovation',
      description:
        'Established with support from the Sheikh Mohammed Al-Khudair Endowment to provide gifted students with advanced labs and enrichment programs.',
      highlights: [
        'Modern educational spaces built for research and innovation.',
        'Specialized enrichment programs for national and global competitions.',
        'A cornerstone of educational philanthropy in the governorate.',
      ],
      locationNote: 'Near Al-Yarmouk District',
    },
    {
      ...LANDMARKS[2],
      title: 'Wadi Al-Rummah',
      subtitle: 'Longest geographic valley in the Arabian Peninsula',
      description:
        'Passing beside Riyad Al-Khabra, Wadi Al-Rummah stretches 510–600 km across central Arabia, replenishing fertile groundwater and farms.',
      highlights: [
        'The heritage town rests along its northern bank.',
        'Seasonal flows historically sustained local agriculture.',
        'Transforms into a beloved natural attraction during rainy years.',
      ],
      locationNote: 'South of Riyad Al-Khabra',
    },
    {
      ...LANDMARKS[3],
      title: 'Dates Festival & Al-Khabra Avenue',
      subtitle: 'Seasonal agricultural and cultural showcase',
      description:
        'Held on over 50,000 m² along King Fahd Highway for 45 days, featuring 160+ shops, 100+ pavilions, and public auction plazas.',
      highlights: [
        'Dedicated auction area with 160+ shops and 100+ exhibition booths.',
        'Free spaces offered to local farmers to support fair pricing.',
        'Documented volunteering opportunities for youth.',
      ],
      locationNote: 'Al-Khabra Avenue — King Fahd Highway',
    },
    {
      ...LANDMARKS[4],
      title: 'Al-Naseryh Wild Plant Reserve',
      subtitle: 'Eco-tourism wildflower park in Riyad Al-Khabra',
      description:
        'A leading modern eco-tourism destination showcasing vibrant seasonal wildflowers, white architectural arches, and peaceful walking paths.',
      highlights: [
        'Expansive wildflower fields and family-friendly walking trails.',
        'Daily visiting hours typically from 7:00 AM to midnight.',
        'Organized gates, seating areas, and hospitality services.',
      ],
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      locationNote: 'Riyad Al-Khabra — Al-Qassim',
    },
    {
      ...LANDMARKS[5],
      title: 'Prince Sultan Cultural Center & Rural Farms',
      subtitle: 'Civic culture and authentic rural hospitality',
      description:
        'Prince Sultan Cultural Center hosts official forums, lectures, and training events, complemented by rural palm farms welcoming visitors across seasons.',
      highlights: [
        'Equipped halls for lectures, cultural forums, and gatherings.',
        'Rural farms open to families during winter and harvest seasons.',
        'Integrated urban amenities supporting the Healthy City designation.',
      ],
      locationNote: 'Riyad Al-Khabra urban & rural belt',
    },
  ],
  ur: [
    {
      ...LANDMARKS[0],
      title: 'الخبراء تاریخی قصبہ',
      subtitle: 'وادی الرمہ کے کنارے منفرد دائرہ نما طرز تعمیر',
      description:
        'القصیم کا ایک اہم تاریخی مقام جہاں 400 سے زائد مٹی کے مکانات سوق المجلس اور جامع مسجد کے گرد واقع ہیں۔',
      highlights: [
        'سیاحت اور ثقافت کے لیے بحال شدہ کھلا تاریخی قصبہ۔',
        'موسمی زرعی اور ثقافتی میلوں کی میزبانی۔',
        'قدیم نجدی فن تعمیر کا نایاب نمونہ۔',
      ],
      locationNote: 'ریاض الخبراء کے مشرق میں',
    },
    {
      ...LANDMARKS[1],
      title: 'ثانوية محمد بن إبراهيم الخضير للموهوبين',
      subtitle: 'ذہانت اور جدت کے فروغ کا نمایاں تعلیمی ادارہ',
      description:
        'شیخ محمد الخضير اوقاف کے تعاون سے قائم کیا گیا اسکول جو ذہین طلباء کو جدید لیبز اور خصوصی پروگرام فراہم کرتا ہے۔',
      highlights: [
        'تحقیق اور تخلیقی کاموں کے لیے جدید تعلیمی ماحول۔',
        'قومی و بین الاقوامی مقابلوں کے لیے خصوصی تیاری۔',
        'ریاض الخبراء میں تعلیمی خدمات کی علامت۔',
      ],
      locationNote: 'محلہ الیرموک کے قریب',
    },
    {
      ...LANDMARKS[2],
      title: 'وادی الرمہ',
      subtitle: 'جزیرہ نما عرب کی طویل ترین وادی',
      description:
        '510 تا 600 کلومیٹر طویل یہ وادی ریاض الخبراء کے قریب سے گزرتی ہے اور زرخیز زیرِ زمین پانی کا ذریعہ رہی ہے۔',
      highlights: [
        'قدیم قصبہ اس کے شمالی کنارے واقع ہے۔',
        'موسمی بہاؤ نے مقامی زراعت کو پروان چڑھایا۔',
        'بارشوں کے موسم میں خوبصورت قدرتی سیرگاہ بن جاتی ہے۔',
      ],
      locationNote: 'جنوبی ریاض الخبراء',
    },
    {
      ...LANDMARKS[3],
      title: 'کھجور میلہ اور جادۃ الخبراء',
      subtitle: 'کسانوں اور زائرین کا موسمی ثقافتی مرکز',
      description:
        '50 ہزار مربع میٹر سے زائد رقبے پر 45 دن جاری رہنے والا میلہ جس میں 160 سے زائد دکانیں اور 100 سے زائد پویلین شامل ہیں۔',
      highlights: [
        'نیلامی کا میدان اور سینکڑوں تجارتی اسٹالز۔',
        'کسانوں کو مفت جگہ کی فراہمی۔',
        'نوجوانوں کے لیے رضاکارانہ خدمات کے مواقع۔',
      ],
      locationNote: 'جادۃ الخبراء — کنگ فہد ہائی وے',
    },
    {
      ...LANDMARKS[4],
      title: 'محمية الناصرية للنباتات البرية',
      subtitle: 'قدرتی پھولوں اور دیہی سیاحت کی خوبصورت منزل',
      description:
        'ریاض الخبراء کا جدید ماحولیاتی مقام جو موسمی جنگلی پھولوں اور پُرسکون سیرگاہوں کے لیے مشہور ہے۔',
      highlights: [
        'پھولوں کے وسیع میدان اور منظم پیدل راستے۔',
        'روزانہ صبح 7 بجے سے رات 12 بجے تک کھلا رہتا ہے۔',
        'خاندانوں کے لیے بیٹھنے اور مہمان نوازی کی سہولیات۔',
      ],
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      locationNote: 'ریاض الخبراء — القصیم',
    },
    {
      ...LANDMARKS[5],
      title: 'پرنس سلطان کلچرل سینٹر اور دیہی باغات',
      subtitle: 'ثقافتی اجتماعات اور اصیل دیہی مہمان نوازی',
      description:
        'سرکاری، ثقافتی اور تربیتی تقریبات کا مرکز، اور اطراف کے کھجور باغات جو خاندانی تفریح فراہم کرتے ہیں۔',
      highlights: [
        'سیمینارز اور تقریبات کے لیے جدید ہال۔',
        'سردیوں اور فصل کے موسم میں زائرین کے لیے کھلے باغات۔',
        'ہیلتھی سٹی کے معیار کے مطابق شہری سہولیات۔',
      ],
      locationNote: 'ریاض الخبراء',
    },
  ],
  fa: [
    {
      ...LANDMARKS[0],
      title: 'روستای تاریخی الخبراء',
      subtitle: 'بافت دایره‌ای کم‌نظیر در کرانه شمالی وادی الرمه',
      description:
        'یکی از مهم‌ترین میراث‌های معماری قصیم با بیش از ۴۰۰ خانه خشتی گرداگرد میدان سوق المجلس و مسجد جامع.',
      highlights: [
        'مرمت‌شده به عنوان مقصد فرهنگی و گردشگری.',
        'میزبان جشنواره‌های فصلی میراثی و کشاورزی.',
        'نمونه‌ای نادر از معماری سنتی نجدی.',
      ],
      locationNote: 'شرق شهر ریاض الخبراء',
    },
    {
      ...LANDMARKS[1],
      title: 'دبیرستان تیزهوشان شیخ محمد الخضیر',
      subtitle: 'مرکز آموزشی پیشرو در پرورش استعداد و نوآوری',
      description:
        'با حمایت اوقاف شیخ محمد الخضیر تأسیس شده و محیطی پیشرفته برای دانش‌آموزان مستعد فراهم می‌کند.',
      highlights: [
        'آزمایشگاه‌ها و فضاهای مدرن آموزشی و پژوهشی.',
        'برنامه‌های تخصصی برای مسابقات ملی و بین‌المللی.',
        'نماد نیکوکاری آموزشی در شهرستان.',
      ],
      locationNote: 'نزدیک محله الیرموک',
    },
    {
      ...LANDMARKS[2],
      title: 'وادی الرمه',
      subtitle: 'طولانی‌ترین دره شبه‌جزیره عربستان',
      description:
        'این دره با طول ۵۱۰ تا ۶۰۰ کیلومتر از کنار ریاض الخبراء می‌گذرد و منابع آب زیرزمینی منطقه را تغذیه کرده است.',
      highlights: [
        'روستای تاریخی در کرانه شمالی آن قرار دارد.',
        'جریان‌های فصلی آن کشاورزی منطقه را رونق بخشیده است.',
        'در سال‌های پربارش به جاذبه‌ای طبیعی تبدیل می‌شود.',
      ],
      locationNote: 'جنوب ریاض الخبراء',
    },
    {
      ...LANDMARKS[3],
      title: 'جشنواره خرما و جاده الخبراء',
      subtitle: 'رویداد اقتصادی و فرهنگی کشاورزان و گردشگران',
      description:
        'در فضایی بیش از ۵۰ هزار متر مربع به مدت ۴۵ روز با بیش از ۱۶۰ فروشگاه و ۱۰۰ غرفه برگزار می‌شود.',
      highlights: [
        'میدان حراج و ده‌ها غرفه فروش و پذیرایی.',
        'اختصاص فضای رایگان به کشاورزان محلی.',
        'فرصت‌های داوطلبانه برای جوانان.',
      ],
      locationNote: 'جاده الخبراء — بزرگراه ملک فهد',
    },
    {
      ...LANDMARKS[4],
      title: 'منطقه حفاظت‌شده گیاهان خودروی الناصریه',
      subtitle: 'مقصد طبیعت‌گردی و دشت گل‌های فصلی',
      description:
        'یکی از تازه‌ترین جاذبه‌های زیست‌محیطی ریاض الخبراء با دشت‌های رنگارنگ گل‌های فصلی و طاق‌های سفید.',
      highlights: [
        'دشت‌های گسترده گل‌های وحشی و مسیرهای پیاده‌روی.',
        'بازدید روزانه معمولاً از ساعت ۷ صبح تا ۱۲ شب.',
        'امکانات رفاهی و پذیرایی برای خانواده‌ها.',
      ],
      imageUrl: '/assets/images/naseryh_dusk.jpg',
      locationNote: 'ریاض الخبراء — قصیم',
    },
    {
      ...LANDMARKS[5],
      title: 'مرکز فرهنگی امیر سلطان و مزارع روستایی',
      subtitle: 'کانون فرهنگ و مهمان‌نوازی اصیل روستایی',
      description:
        'محل برگزاری نشست‌های رسمی و فرهنگی در کنار نخلستان‌ها و مزارع روستایی پذیرای خانواده‌ها.',
      highlights: [
        'تالارهای مجهز برای همایش‌ها و برنامه‌های اجتماعی.',
        'مزارع روستایی فعال در فصل زمستان و برداشت.',
        'هم‌افزایی خدمات شهری در راستای استاندارد شهر سالم.',
      ],
      locationNote: 'ریاض الخبراء',
    },
  ],
};

export const LOCALIZED_VIDEOS: Record<LangCode, VideoItem[]> = {
  ar: VIDEOS,
  en: [
    {
      ...VIDEOS[0],
      title: 'Atmosphere & Culture of Al-Khabra Heritage Village',
      channel: 'Al-Khabra Heritage Village',
      description: 'Visual tour of heritage events, architecture, and traditional atmosphere.',
    },
    {
      ...VIDEOS[1],
      title: 'Sheikh Mohammed Al-Khudair Gifted Secondary School',
      channel: 'Al-Khudair Endowment',
      description: 'Inside tour of the gifted secondary school facilities in Riyad Al-Khabra.',
    },
    {
      ...VIDEOS[2],
      title: 'Al-Naseryh Reserve in Riyad Al-Khabra',
      channel: 'Wael bin Rashid',
      description: 'Scenic walkthrough of seasonal wildflowers inside Al-Naseryh Reserve.',
    },
    {
      ...VIDEOS[3],
      title: 'Al-Khabra Heritage Town in Al-Qassim',
      channel: 'Musa Al-Muwaina',
      description: 'Field tour documenting the circular mud-brick layout and historic walls.',
    },
    {
      ...VIDEOS[4],
      title: 'Al-Khabra Heritage Village — Discovery Tour',
      channel: 'Abu Riad',
      description: 'Scenes from the heritage alleys, gates, and historic market square.',
    },
  ],
  ur: [
    {
      ...VIDEOS[0],
      title: 'الخبراء تاریخی گاؤں کا ماحول اور ثقافت',
      channel: 'الخبراء ہیریٹیج ولیج',
      description: 'ثقافتی تقریبات اور تاریخی ماحول کی تصویری جھلکیاں۔',
    },
    {
      ...VIDEOS[1],
      title: 'ثانوية الشيخ محمد الخضير للموهوبين',
      channel: 'اوقاف شیخ محمد الخضير',
      description: 'ریاض الخبراء میں ذہین طلباء کے اسکول کا تعارفی دورہ۔',
    },
    {
      ...VIDEOS[2],
      title: 'محمية الناصرية ریاض الخبراء',
      channel: 'وائل بن راشد',
      description: 'الناصریہ ریزرو کے پھولوں اور قدرتی مناظر کی ویڈیو سیر۔',
    },
    {
      ...VIDEOS[3],
      title: 'القصیم میں بلدة الخبراء التراثية',
      channel: 'موسیٰ الموینع',
      description: 'قدیم مٹی کے مکانات اور دائرہ نما نقشے کا فیلڈ دورہ۔',
    },
    {
      ...VIDEOS[4],
      title: 'الخبراء تاریخی قصبے کی سیر',
      channel: 'Abu Riad',
      description: 'قدیم گلیوں، دروازوں اور مرکزی بازار کے مناظر۔',
    },
  ],
  fa: [
    {
      ...VIDEOS[0],
      title: 'فضا و فرهنگ روستای تاریخی الخبراء',
      channel: 'روستای تاریخی الخبراء',
      description: 'گزارش تصویری از رویدادها و فضای سنتی داخل روستای تاریخی.',
    },
    {
      ...VIDEOS[1],
      title: 'دبیرستان تیزهوشان شیخ محمد الخضیر',
      channel: 'اوقاف شیخ محمد الخضیر',
      description: 'معرفی فضاها و امکانات دبیرستان تیزهوشان در ریاض الخبراء.',
    },
    {
      ...VIDEOS[2],
      title: 'منطقه حفاظت‌شده الناصریه ریاض الخبراء',
      channel: 'وائل بن راشد',
      description: 'گشت‌وگذار تصویری در دشت گل‌های وحشی منطقه الناصریه.',
    },
    {
      ...VIDEOS[3],
      title: 'شهرک تاریخی الخبراء در استان قصیم',
      channel: 'موسی الموینع',
      description: 'بازدید میدانی از معماری خشتی و حصارهای تاریخی.',
    },
    {
      ...VIDEOS[4],
      title: 'تور اکتشافی روستای تاریخی الخبراء',
      channel: 'Abu Riad',
      description: 'نماهایی از کوچه‌ها، دروازه‌ها و بازار کهن.',
    },
  ],
};

export const LOCALIZED_DEFAULT_ARTICLES: Record<LangCode, NewsArticle[]> = {
  ar: DEFAULT_ARTICLES,
  en: [
    {
      ...DEFAULT_ARTICLES[0],
      title: 'Al-Khabra & Riyad Al-Khabra Dates Festival Continues Drawing Visitors',
      summary:
        'Launched across 50,000+ m² with more than 160 shops and 100 pavilions, offering free stalls for farmers for 45 days.',
      content:
        'Al-Khabra Avenue on King Fahd Highway opened the Dates Festival for Al-Khabra and Riyad Al-Khabra, running for 45 days from early August to mid-September.\n\nOrganized jointly by the Sheikh Mohammed Al-Khudair Endowment, Al-Jawad Tourism Association, and local authorities, the festival features over 160 shops, 100 exhibition booths, and a central auction square with free farmer stalls.\n\nThe event also creates documented volunteering opportunities for local youth.',
      author: 'Editorial Team',
      sourceName: 'Al-Watan · Sabq · Durrah',
    },
    {
      ...DEFAULT_ARTICLES[1],
      title: 'Why Does Al-Khabra Heritage Village Have a Rare Circular Layout?',
      summary:
        'An architectural look at over 400 mud-brick houses surrounding Al-Majlis Square and the Grand Mosque behind four historic gates.',
      content:
        'Built more than three centuries ago, Al-Khabra Heritage Village uses a cohesive circular design allowing quick access from every quarter to the central mosque and Al-Majlis Square.\n\nA fortified mud wall with watchtowers and four historic gates protected the town alongside Wadi Al-Rummah.\n\nToday, following comprehensive restoration, it stands as a vibrant cultural and tourism destination in Riyad Al-Khabra.',
      author: 'History Team',
      sourceName: 'Saudipedia · Wikipedia',
    },
    {
      ...DEFAULT_ARTICLES[2],
      title: 'Riyad Al-Khabra “Healthy City”: A Community Quality-of-Life Milestone',
      summary:
        'How the governorate achieved World Health Organization Healthy City recognition in 2019 through joint public and community action.',
      content:
        'In 2019, Riyad Al-Khabra earned World Health Organization recognition as a “Healthy City,” affirming its commitment to environmental sustainability, public health, and urban quality of life.\n\nThe program unites government entities, civil organizations, and residents in greening, food safety, physical activity, and civic awareness.',
      author: 'Research Team',
      sourceName: 'Saudipedia',
    },
    {
      ...DEFAULT_ARTICLES[3],
      title: 'From Historic Wheat to Fine Dates: Farming Along Wadi Al-Rummah',
      summary:
        'How fertile soil and abundant groundwater turned Riyad Al-Khabra into one of Al-Qassim’s richest agricultural oases.',
      content:
        'Since residents expanded westward into the fertile “Al-Riyad” lands, agriculture formed the backbone of the local economy, once famous across Najd for its fine wheat.\n\nSeasonal flows along nearby Wadi Al-Rummah replenished groundwater aquifers, supporting date palm groves and diverse harvests that continue thriving today.',
      author: 'Editorial Team',
      sourceName: 'Al-Jazirah · Saudipedia',
    },
  ],
  ur: [
    {
      ...DEFAULT_ARTICLES[0],
      title: 'جادۃ الخبراء میں کھجور میلہ زائرین کی توجہ کا مرکز',
      summary:
        '50 ہزار مربع میٹر پر 160 سے زائد دکانوں اور 100 پویلینز کے ساتھ کسانوں کے لیے 45 روز تک مفت اسٹالز۔',
      content:
        'کنگ فہد ہائی وے پر جادۃ الخبراء میں کھجور میلے کا آغاز ہوا جو 45 دن تک جاری رہتا ہے۔\n\nیہ میلہ اوقاف شیخ محمد الخضير، الجواد سیاحتی ایسوسی ایشن اور بلدیہ کے تعاون سے منعقد کیا جاتا ہے۔',
      author: 'ادارتی ٹیم',
      sourceName: 'الوطن · سبق',
    },
    {
      ...DEFAULT_ARTICLES[1],
      title: 'الخبراء تاریخی قصبے کا منفرد دائرہ نما نقشہ کیوں خاص ہے؟',
      summary:
        'وادی الرمہ کے کنارے چار تاریخی دروازوں کے پیچھے 400 سے زائد مٹی کے مکانات کا معمارانہ جائزہ۔',
      content:
        'تین صدیوں قبل آباد ہونے والے اس قصبے کو دائرہ نما طرز پر تعمیر کیا گیا تاکہ تمام محلوں سے مرکزی مسجد اور سوق المجلس تک رسائی آسان رہے۔\n\nآج بحالی کے بعد یہ ریاض الخبراء کا نمایاں سیاحتی و ثقافتی مرکز ہے۔',
      author: 'تاریخ ٹیم',
      sourceName: 'سعودی پیڈیا · ویکیپیڈیا',
    },
    {
      ...DEFAULT_ARTICLES[2],
      title: 'ریاض الخبراء «ہیلتھی سٹی»: معیارِ زندگی کا اہم سنگ میل',
      summary:
        '2019 میں عالمی ادارہ صحت کی جانب سے ہیلتھی سٹی کا اعزاز اور عوامی شراکت کا کردار۔',
      content:
        '2019 میں ریاض الخبراء کو عالمی ادارہ صحت نے ہیلتھی سٹی تسلیم کیا، جو ماحولیاتی پائیداری اور عوامی صحت کے لیے مشترکہ کاوشوں کا ثمر ہے۔',
      author: 'تحقیقی ٹیم',
      sourceName: 'سعودی پیڈیا',
    },
    {
      ...DEFAULT_ARTICLES[3],
      title: 'تاریخی گندم سے عمدہ کھجوروں تک: وادی الرمہ کے کنارے زراعت',
      summary:
        'زیرِ زمین پانی اور زرخیز زمین نے ریاض الخبراء کو القصیم کی اہم زرعی وادی کیسے بنایا۔',
      content:
        'مغربی زرخیز زمینوں کی آبادکاری سے ہی زراعت اس خطے کی معیشت کی بنیاد رہی ہے۔ وادی الرمہ کے موسمی پانی نے کھجور کے باغات کو فروغ دیا۔',
      author: 'ادارتی ٹیم',
      sourceName: 'الجزیرہ · سعودی پیڈیا',
    },
  ],
  fa: [
    {
      ...DEFAULT_ARTICLES[0],
      title: 'استقبال گسترده بازدیدکنندگان از جشنواره خرمای جاده الخبراء',
      summary:
        'برگزاری در فضایی بیش از ۵۰ هزار متر مربع با بیش از ۱۶۰ فروشگاه، ۱۰۰ غرفه و مکان رایگان برای کشاورزان.',
      content:
        'جشنواره خرمای الخبراء و ریاض الخبراء در بزرگراه ملک فهد به مدت ۴۵ روز میزبان کشاورزان و بازدیدکنندگان است.\n\nاین رویداد با همکاری اوقاف شیخ محمد الخضیر و نهادهای محلی برگزار می‌شود.',
      author: 'تحریریه',
      sourceName: 'الوطن · سبق',
    },
    {
      ...DEFAULT_ARTICLES[1],
      title: 'چرا روستای تاریخی الخبراء بافت دایره‌ای کم‌نظیری دارد؟',
      summary:
        'نگاهی به معماری بیش از ۴۰۰ خانه خشتی گرداگرد سوق المجلس و مسجد جامع در کرانه وادی الرمه.',
      content:
        'این روستای تاریخی با طراحی دایره‌ای ساخته شد تا دسترسی همه ساکنان به مرکز شهر و مسجد جامع آسان باشد.\n\nامروزه پس از مرمت، مقصدی گردشگری و فرهنگی در ریاض الخبراء است.',
      author: 'گروه تاریخ',
      sourceName: 'سعودی‌پدیا · ویکی‌پدیا',
    },
    {
      ...DEFAULT_ARTICLES[2],
      title: 'ریاض الخبراء «شهر سالم»: دستاوردی در کیفیت زندگی',
      summary:
        'بررسی مسیر دریافت تأییدیه شهر سالم از سازمان بهداشت جهانی در سال ۲۰۱۹.',
      content:
        'در سال ۲۰۱۹ شهرستان ریاض الخبراء به عنوان شهر سالم از سوی سازمان بهداشت جهانی شناخته شد که حاصل همکاری نهادهای دولتی و مردمی در حوزه سلامت و محیط زیست است.',
      author: 'گروه پژوهش',
      sourceName: 'سعودی‌پدیا',
    },
    {
      ...DEFAULT_ARTICLES[3],
      title: 'از گندم سنتی تا خرمای ممتاز: کشاورزی در حاشیه وادی الرمه',
      summary:
        'چگونه خاک حاصل‌خیز و آب زیرزمینی ریاض الخبراء را به یکی از قطب‌های کشاورزی قصیم تبدیل کرد.',
      content:
        'از زمان گسترش به سوی زمین‌های حاصل‌خیز غربی، کشاورزی ستون اقتصاد محلی بوده و جریان فصلی وادی الرمه باعث رونق نخلستان‌ها شده است.',
      author: 'تحریریه',
      sourceName: 'الجزیره · سعودی‌پدیا',
    },
  ],
};
