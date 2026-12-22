export type LangCode = 'ar' | 'en' | 'ur' | 'fa';

export interface LanguageOption {
  code: LangCode;
  label: string;
  dir: 'rtl' | 'ltr';
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ur', label: 'اردو', dir: 'rtl' },
  { code: 'fa', label: 'فارسی', dir: 'rtl' },
];

export const STUDENT_TEAM = [
  'محمد خالد العواجي',
  'عبدالرحمن مشعل الحربي',
  'رشود عبد الله العويد',
];

export interface TranslationDict {
  siteName: string;
  navNews: string;
  navFigures: string;
  navNeighborhoods: string;
  navLandmarks: string;
  navHistory: string;
  navAbout: string;
  navAdmin: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroCaption: string;
  factArea: string;
  factElev: string;
  factHouses: string;
  factWho: string;
  highlightsKicker: string;
  highlightsTitle: string;
  highlightsSubtitle: string;
  newsKicker: string;
  newsTitle: string;
  newsSearchPlaceholder: string;
  newsRefresh: string;
  newsModeLocal: string;
  newsModeSheet: string;
  newsModeFallback: string;
  newsEmpty: string;
  newsShowAll: string;
  newsReadFull: string;
  newsReadMore: string;
  newsErrHeading: string;
  newsErrFallbackMsg: string;
  catAll: string;
  catNews: string;
  catArticles: string;
  catEvents: string;
  catHeritage: string;
  figuresKicker: string;
  figuresTitle: string;
  figuresSubtitle: string;
  figuresAchievements: string;
  figuresSource: string;
  neighborhoodsKicker: string;
  neighborhoodsTitle: string;
  neighborhoodsSubtitle: string;
  neighborhoodsSearchPlaceholder: string;
  neighborhoodsOpenMaps: string;
  neighborhoodsNoMatch: string;
  neighborhoodsEmbedNote: string;
  overviewKicker: string;
  overviewTitle: string;
  overviewText: string;
  overviewMapCaption: string;
  overviewMapCredit: string;
  historyKicker: string;
  historyTitle: string;
  historySubtitle: string;
  landmarksKicker: string;
  landmarksTitle: string;
  landmarksSubtitle: string;
  videoKicker: string;
  videoTitle: string;
  videoWatchYt: string;
  servicesKicker: string;
  servicesTitle: string;
  servicesSubtitle: string;
  servicesPrivacyTitle: string;
  servicesPrivacyText: string;
  servicesLegend: string;
  servicesTypeLabel: string;
  servicesRoleLabel: string;
  servicesSubjectLabel: string;
  servicesSubjectPlaceholder: string;
  servicesDetailsLabel: string;
  servicesDetailsPlaceholder: string;
  servicesRatingLabel: string;
  servicesSubmit: string;
  servicesReset: string;
  servicesSuccess: string;
  servicesErrSubject: string;
  servicesErrDetails: string;
  reqComplaint: string;
  reqService: string;
  reqSuggestion: string;
  reqInquiry: string;
  roleResident: string;
  roleVisitor: string;
  roleStudent: string;
  roleTeacher: string;
  rating1: string;
  rating2: string;
  rating3: string;
  rating4: string;
  rating5: string;
  teamTitle: string;
  teamSubtitle: string;
  teamRole: string;
  supervisorLabel: string;
  supervisorName: string;
  schoolName: string;
  footerTeamLabel: string;
  briefCreditsLabel: string;
  briefCreditsText: string;
  footerClose: string;
  articleSourceLabel: string;
  // Admin Modal
  adminTitle: string;
  adminLockBtn: string;
  adminLockPrompt: string;
  adminPassLabel: string;
  adminPassPlaceholder: string;
  adminUnlockBtn: string;
  adminVerifying: string;
  adminWrongPass: string;
  adminTabArticles: string;
  adminTabSubmissions: string;
  adminTabSource: string;
  adminTabExport: string;
  adminAddArticleHeading: string;
  adminEditArticleHeading: string;
  adminCancelEdit: string;
  adminFieldTitle: string;
  adminFieldCategory: string;
  adminFieldDate: string;
  adminFieldAuthor: string;
  adminFieldImage: string;
  adminFieldSummary: string;
  adminFieldContent: string;
  adminFieldSourceName: string;
  adminFieldSourceUrl: string;
  adminPublishBtn: string;
  adminSaveChangesBtn: string;
  adminArticlesListHeading: string;
  adminRestoreDefault: string;
  adminEdit: string;
  adminDelete: string;
  adminSavedMsg: string;
  adminAddedMsg: string;
  adminResetMsg: string;
  adminErrRequired: string;
  adminSubHeading: string;
  adminSubDesc: string;
  adminSubTotal: string;
  adminSubNew: string;
  adminSubAvg: string;
  adminSubEmpty: string;
  adminSubMarkReviewed: string;
  adminSubMarkDone: string;
  adminStatusAll: string;
  adminStatusNew: string;
  adminStatusReviewed: string;
  adminStatusDone: string;
  adminSrcHeading: string;
  adminSrcDesc: string;
  adminSrcLabel: string;
  adminSrcSyncBtn: string;
  adminSrcTestFailBtn: string;
  adminSrcCurrentMode: string;
  adminSrcCsvBtn: string;
  adminSrcExportJsonBtn: string;
  adminSrcImportJsonBtn: string;
  adminSrcCsvDone: string;
  adminSrcJsonDone: string;
  adminSrcJsonInvalid: string;
  adminSrcImportDone: string;
  adminExportHeading: string;
  adminExportDesc: string;
  adminExportDownloadBtn: string;
  adminExportPreviewBtn: string;
  adminExportNote: string;
  adminExportDone: string;
  // Bulbul AI Advisor
  navBulbul: string;
  bulbulKicker: string;
  bulbulTitle: string;
  bulbulSubtitle: string;
  bulbulStatusReady: string;
  bulbulWelcome: string;
  bulbulPlaceholder: string;
  bulbulSend: string;
  bulbulThinking: string;
  bulbulClear: string;
  bulbulErrorFallback: string;
  bulbulFootnote: string;
  bulbulSug1: string;
  bulbulSug2: string;
  bulbulSug3: string;
  bulbulSug4: string;
  servicesSending: string;
  servicesErrSend: string;
  adminVisitorsLabel: string;
  adminSubSignInPrompt: string;
  adminSubSignInBtn: string;
  adminSubSignOutBtn: string;
  adminSubWrongAccount: string;
  adminSubSyncError: string;
  adminSubLiveConnected: string;
}

export const TRANSLATIONS: Record<LangCode, TranslationDict> = {
  ar: {
    siteName: 'رياض الخبراء',
    navNews: 'الأخبار',
    navFigures: 'الشخصيات',
    navNeighborhoods: 'الأحياء',
    navLandmarks: 'المعالم',
    navHistory: 'التاريخ',
    navAbout: 'تعرّف علينا',
    navAdmin: 'لوحة الإدارة',
    heroEyebrow: 'منطقة القصيم · المملكة العربية السعودية',
    heroTitle: 'رياض الخبراء',
    heroSubtitle:
      'اكتشف عبق التراث النجدي، وروعة السياحة البيئية في محمية الناصرية، وأبرز المعالم الثقافية والأخبار وأحياء محافظة رياض الخبراء.',
    heroCtaPrimary: 'آخر الأخبار',
    heroCtaSecondary: 'استكشف المعالم',
    heroCaption: 'معلم ثلاثة قرون (1139هـ / 1727م) — رياض الخبراء',
    factArea: 'المساحة التقديرية للمحافظة',
    factElev: 'الارتفاع عن سطح البحر',
    factHouses: 'منزل تراثي في بلدة الخبراء',
    factWho: 'اعتماد المدينة الصحية (WHO)',
    highlightsKicker: 'المعالم · السياحة · التراث · الثقافة',
    highlightsTitle: 'أبرز وجهات رياض الخبراء',
    highlightsSubtitle:
      'جولة سريعة بين المعالم التراثية والسياحة البيئية والفعاليات الثقافية والعمارة النجدية الأصيلة.',
    newsKicker: 'المستجدات',
    newsTitle: 'الأخبار والمقالات',
    newsSearchPlaceholder: 'ابحث في الأخبار والمقالات...',
    newsRefresh: 'تحديث',
    newsModeLocal: 'الأرشيف المحلي',
    newsModeSheet: 'متصل بـ Google Sheets',
    newsModeFallback: 'بديل محلي تلقائي',
    newsEmpty: 'لا توجد أخبار أو مقالات مطابقة لعبارة البحث أو التصنيف المختار.',
    newsShowAll: 'عرض جميع الأخبار',
    newsReadFull: 'قراءة المقال كاملاً',
    newsReadMore: 'اقرأ المزيد',
    newsErrHeading: 'تنبيه معالجة فشل قراءة المصدر الخارجي',
    newsErrFallbackMsg: 'تعذّر الاتصال بالمصدر الخارجي، تم عرض الأرشيف المحلي تلقائياً.',
    catAll: 'الكل',
    catNews: 'أخبار',
    catArticles: 'مقالات',
    catEvents: 'فعاليات',
    catHeritage: 'تراث',
    figuresKicker: 'الرموز والقيادات',
    figuresTitle: 'أبرز الشخصيات في رياض الخبراء',
    figuresSubtitle:
      'شخصيات كان لها أثر بارز في مسيرة التعليم والأوقاف الخيرية والإدارة المحلية والتنمية في المحافظة.',
    figuresAchievements: 'أبرز الأعمال والمنجزات',
    figuresSource: 'توثيق',
    neighborhoodsKicker: 'دليل الأحياء والمواقع',
    neighborhoodsTitle: 'أحياء محافظة رياض الخبراء',
    neighborhoodsSubtitle:
      'ابحث باسم الحي أو اختره من القائمة ليظهر موقعه مباشرة على الخريطة أسفل البحث.',
    neighborhoodsSearchPlaceholder: 'ابحث عن حي في محافظة رياض الخبراء...',
    neighborhoodsOpenMaps: 'فتح الموقع في خرائط Google',
    neighborhoodsNoMatch: 'لا يوجد حي مطابق لبحثك حالياً.',
    neighborhoodsEmbedNote: 'معاينة موقع الحي داخل محافظة رياض الخبراء عبر الخرائط المباشرة.',
    overviewKicker: 'نبذة عن المحافظة',
    overviewTitle: 'موقع استراتيجي في غرب منطقة القصيم',
    overviewText:
      'تقع محافظة رياض الخبراء في الجزء الغربي من منطقة القصيم بالمملكة العربية السعودية، وعاصمتها الإدارية مدينة رياض الخبراء. تجمع المحافظة بين عراقة البلدة الأم الطينية على الضفة الشمالية لوادي الرمة وبين النهضة الزراعية والعمرانية الحديثة.',
    overviewMapCaption: 'خريطة موقع محافظة رياض الخبراء في القصيم',
    overviewMapCredit: 'ويكيميديا كومنز',
    historyKicker: 'الذاكرة التاريخية',
    historyTitle: 'تاريخ رياض الخبراء',
    historySubtitle:
      'محطات التأسيس، ونشأة رياض الخبراء غرب البلدة الأم، وانتقال الإمارة، وأبرز من تولى إدارتها عبر التاريخ حتى اليوم.',
    landmarksKicker: 'المعالم والتراث والسياحة',
    landmarksTitle: 'معالم محافظة رياض الخبراء ومحمية الناصرية',
    landmarksSubtitle:
      'بلدة الخبراء التراثية، ثانوية محمد بن إبراهيم الخضير للموهوبين، وادي الرمة، مهرجان التمور، محمية الناصرية، ومركز الأمير سلطان الحضاري.',
    videoKicker: 'الوسائط المرئية',
    videoTitle: 'مقاطع وثائقية من رياض الخبراء',
    videoWatchYt: 'مشاهدة على يوتيوب',
    servicesKicker: 'الخدمات والمشاركة',
    servicesTitle: 'تقديم طلب أو شكوى وتقييم تجربتك',
    servicesSubtitle:
      'أرسل شكوى أو طلب خدمة أو اقتراحاً مع تقييم تجربتك، وسيظهر مباشرة في لوحة الإدارة فور الإرسال.',
    servicesPrivacyTitle: 'تنويه الخصوصية',
    servicesPrivacyText:
      'تُرسل الطلبات مباشرةً إلى لوحة الإدارة لعرضها فوراً من أي جهاز. يُنصح بعدم إدخال أرقام هوية أو هواتف شخصية.',
    servicesLegend: 'نموذج الخدمات والشكاوى وتقييم التجربة',
    servicesTypeLabel: 'نوع الطلب',
    servicesRoleLabel: 'الصفة',
    servicesSubjectLabel: 'عنوان الطلب أو الشكوى',
    servicesSubjectPlaceholder: 'اكتب عنواناً مختصراً للطلب...',
    servicesDetailsLabel: 'التفاصيل',
    servicesDetailsPlaceholder: 'اكتب تفاصيل الشكوى أو الطلب أو الاقتراح...',
    servicesRatingLabel: 'قيّم تجربتك في الموقع',
    servicesSubmit: 'إرسال الطلب إلى لوحة الإدارة',
    servicesReset: 'مسح الحقول',
    servicesSuccess: 'تم إرسال طلبك بنجاح ووصل فوراً إلى لوحة الإدارة.',
    servicesErrSubject: 'يرجى كتابة موضوع مختصر لا يقل عن 3 أحرف.',
    servicesErrDetails: 'يرجى توضيح التفاصيل بما لا يقل عن 10 أحرف.',
    reqComplaint: 'شكوى',
    reqService: 'طلب خدمة',
    reqSuggestion: 'اقتراح',
    reqInquiry: 'استفسار',
    roleResident: 'مقيم في المحافظة',
    roleVisitor: 'زائر',
    roleStudent: 'طالب',
    roleTeacher: 'معلم',
    rating1: 'يحتاج إلى تحسين',
    rating2: 'مقبول',
    rating3: 'جيد',
    rating4: 'جيد جداً',
    rating5: 'ممتاز',
    teamTitle: 'تعرّف علينا',
    teamSubtitle: 'عمل الطلاب',
    teamRole: 'مشارك في إعداد وتنفيذ الموقع',
    supervisorLabel: 'تحت إشراف المعلم:',
    supervisorName: 'دخيل الله الحربي',
    schoolName: 'ثانوية الشيخ محمد بن إبراهيم الخضير للموهوبين',
    footerTeamLabel: 'عمل الطلاب:',
    briefCreditsLabel: 'بعض المراجع:',
    briefCreditsText: 'سعوديبيديا · هيئة التراث السعودية · ويكيبيديا العربية',
    footerClose: 'إغلاق',
    articleSourceLabel: 'المصدر:',
    adminTitle: 'لوحة إدارة المحتوى',
    adminLockBtn: 'قفل',
    adminLockPrompt: 'أدخل رمز الإدارة للمتابعة إلى إدارة الأخبار والشكاوى ومصدر البيانات.',
    adminPassLabel: 'رمز الإدارة',
    adminPassPlaceholder: 'أدخل رمز الدخول',
    adminUnlockBtn: 'فتح لوحة الإدارة',
    adminVerifying: 'جارٍ التحقق...',
    adminWrongPass: 'الرمز المدخل غير صحيح. يرجى المحاولة مرة أخرى.',
    adminTabArticles: 'الأخبار والمقالات',
    adminTabSubmissions: 'الشكاوى والتقييمات',
    adminTabSource: 'مصدر البيانات (Google Sheets)',
    adminTabExport: 'تصدير HTML',
    adminAddArticleHeading: 'إضافة خبر أو مقال جديد',
    adminEditArticleHeading: 'تعديل خبر حالي',
    adminCancelEdit: 'إلغاء التعديل',
    adminFieldTitle: 'العنوان',
    adminFieldCategory: 'التصنيف',
    adminFieldDate: 'التاريخ',
    adminFieldAuthor: 'الكاتب / الفريق',
    adminFieldImage: 'رابط الصورة (اختياري)',
    adminFieldSummary: 'الملخص المختصر',
    adminFieldContent: 'المحتوى الكامل',
    adminFieldSourceName: 'اسم المصدر (اختياري)',
    adminFieldSourceUrl: 'رابط المصدر (اختياري)',
    adminPublishBtn: 'نشر الخبر الآن',
    adminSaveChangesBtn: 'حفظ التعديلات',
    adminArticlesListHeading: 'الأخبار المسجّلة',
    adminRestoreDefault: 'استعادة الافتراضي',
    adminEdit: 'تعديل',
    adminDelete: 'حذف',
    adminSavedMsg: 'تم تحديث الخبر بنجاح.',
    adminAddedMsg: 'تمت إضافة الخبر ونشره مباشرة.',
    adminResetMsg: 'تمت استعادة الأخبار الافتراضية.',
    adminErrRequired: 'يرجى تعبئة العنوان والملخص والنص الكامل.',
    adminSubHeading: 'الطلبات والشكاوى وتقييمات التجربة',
    adminSubDesc: 'يظهر هنا تلقائياً كل طلب أو شكوى أو تقييم يُرسله الزوار من قسم الخدمات.',
    adminSubTotal: 'إجمالي الطلبات',
    adminSubNew: 'طلبات جديدة',
    adminSubAvg: 'متوسط التقييم (من 5)',
    adminSubEmpty: 'لا توجد طلبات أو شكاوى مسجلة في هذا التصنيف حالياً.',
    adminSubMarkReviewed: 'تحديد كمُراجع',
    adminSubMarkDone: 'تم الحل',
    adminStatusAll: 'الكل',
    adminStatusNew: 'جديد',
    adminStatusReviewed: 'تمت المراجعة',
    adminStatusDone: 'مكتمل',
    adminSrcHeading: 'ربط مصدر بيانات خارجي (Google Sheets)',
    adminSrcDesc: 'يمكنك لصق رابط Google Sheets المنشور بصيغة CSV أو الاعتماد على الأرشيف المحلي.',
    adminSrcLabel: 'رابط Google Sheets المنشور (CSV أو JSON)',
    adminSrcSyncBtn: 'حفظ ومزامنة',
    adminSrcTestFailBtn: 'اختبار معالجة فشل القراءة',
    adminSrcCurrentMode: 'الوضع الحالي:',
    adminSrcCsvBtn: 'تنزيل قالب Google Sheets (CSV)',
    adminSrcExportJsonBtn: 'تصدير نسخة JSON',
    adminSrcImportJsonBtn: 'استيراد ملف JSON',
    adminSrcCsvDone: 'تم تنزيل قالب CSV بنجاح.',
    adminSrcJsonDone: 'تم تنزيل نسخة JSON الاحتياطية.',
    adminSrcJsonInvalid: 'ملف JSON غير صالح أو فارغ.',
    adminSrcImportDone: 'تم استيراد الأخبار بنجاح.',
    adminExportHeading: 'تصدير الموقع كملف HTML مستقل',
    adminExportDesc: 'تنزيل نسخة كاملة ومستقلة بصيغة HTML5 + CSS + JavaScript في ملف واحد.',
    adminExportDownloadBtn: 'تحميل ملف riyad-alkhabra.html',
    adminExportPreviewBtn: 'معاينة النسخة المستقلة',
    adminExportNote: 'احتفظ بمجلد assets/images بجانب الملف عند فتحه خارج المنصة.',
    adminExportDone: 'تم تنزيل ملف riyad-alkhabra.html بنجاح.',
    navBulbul: 'مرسال الخبراء',
    bulbulKicker: 'مستشار زوار رياض الخبراء',
    bulbulTitle: 'مرسال الخبراء',
    bulbulSubtitle: 'اكتب أي سؤال أو طلب عن محافظة رياض الخبراء بالعامية أو الفصحى، ومرسال الخبراء يرد عليك ويلبي طلبك فوراً.',
    bulbulStatusReady: 'مستعد لمساعدتك',
    bulbulWelcome:
      'يا أهلاً والله! أنا مرسال الخبراء، وأعرف رياض الخبراء زين — أحياءها، معالمها، محمية الناصرية، تاريخها، وأشهر شخصياتها. اسألني أي شيء سواء بالعامية أو الفصحى، وأبشر بعزك!',
    bulbulPlaceholder: 'اسأل مرسال الخبراء أي شيء عن رياض الخبراء...',
    bulbulSend: 'إرسال',
    bulbulThinking: 'مرسال الخبراء يجهّز لك الجواب...',
    bulbulClear: 'محادثة جديدة',
    bulbulErrorFallback: 'تعذّر التواصل مع مرسال الخبراء الآن، حاول مرة ثانية بعد لحظات.',
    bulbulFootnote: 'يجيب مرسال الخبراء عن كل ما يخص رياض الخبراء، ولا تتوفر لديه الأسعار أو المواعيد اللحظية.',
    bulbulSug1: 'وش أشهر المعالم في رياض الخبراء؟',
    bulbulSug2: 'عطني أبرز الشخصيات وأعمالهم',
    bulbulSug3: 'رتّب لي خطة زيارة ليوم واحد',
    bulbulSug4: 'وش هي أحياء رياض الخبراء؟',
    servicesSending: 'جارٍ الإرسال...',
    servicesErrSend: 'تعذّر إرسال الطلب الآن. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
    adminVisitorsLabel: 'عدد الزوار',
    adminSubSignInPrompt:
      'سجّل الدخول بحساب Google المعتمد للمشرف لاستلام طلبات وشكاوى الزوار من جميع الأجهزة فوراً وإدارتها.',
    adminSubSignInBtn: 'تسجيل الدخول بـ Google',
    adminSubSignOutBtn: 'تسجيل الخروج',
    adminSubWrongAccount: 'هذا الحساب غير مصرح له بعرض الطلبات. يرجى تسجيل الدخول بحساب المشرف المعتمد.',
    adminSubSyncError: 'تعذّر تحميل الطلبات حالياً. يرجى المحاولة مرة أخرى.',
    adminSubLiveConnected: 'متصل مباشرةً',
  },
  en: {
    siteName: 'Riyad Al-Khabra',
    navNews: 'News',
    navFigures: 'Figures',
    navNeighborhoods: 'Districts',
    navLandmarks: 'Landmarks',
    navHistory: 'History',
    navAbout: 'About Us',
    navAdmin: 'Admin Panel',
    heroEyebrow: 'Al-Qassim Region · Saudi Arabia',
    heroTitle: 'Riyad Al-Khabra',
    heroSubtitle:
      'Discover authentic Najdi heritage, eco-tourism at Al-Naseryh Reserve, cultural landmarks, latest news, and the neighborhoods of Riyad Al-Khabra Governorate.',
    heroCtaPrimary: 'Latest News',
    heroCtaSecondary: 'Explore Landmarks',
    heroCaption: 'Three Centuries Monument (1139 AH / 1727 CE) — Riyad Al-Khabra',
    factArea: 'Estimated Governorate Area',
    factElev: 'Elevation Above Sea Level',
    factHouses: 'Heritage houses in Al-Khabra',
    factWho: 'WHO Healthy City Recognition',
    highlightsKicker: 'Landmarks · Tourism · Heritage · Culture',
    highlightsTitle: 'Highlights of Riyad Al-Khabra',
    highlightsSubtitle:
      'A curated look at heritage landmarks, eco-tourism, cultural events, and traditional Najdi architecture.',
    newsKicker: 'Updates',
    newsTitle: 'News & Articles',
    newsSearchPlaceholder: 'Search news and articles...',
    newsRefresh: 'Refresh',
    newsModeLocal: 'Local Archive',
    newsModeSheet: 'Connected to Google Sheets',
    newsModeFallback: 'Auto Local Fallback',
    newsEmpty: 'No articles match the selected filter or search query.',
    newsShowAll: 'Show All News',
    newsReadFull: 'Read Full Article',
    newsReadMore: 'Read More',
    newsErrHeading: 'External Data Read Fallback',
    newsErrFallbackMsg: 'Unable to reach external source; switched to the local archive automatically.',
    catAll: 'All',
    catNews: 'News',
    catArticles: 'Articles',
    catEvents: 'Events',
    catHeritage: 'Heritage',
    figuresKicker: 'Leaders & Pioneers',
    figuresTitle: 'Notable Figures of Riyad Al-Khabra',
    figuresSubtitle:
      'Key figures who shaped education, charitable endowments, and local development in the governorate.',
    figuresAchievements: 'Key Achievements',
    figuresSource: 'Reference',
    neighborhoodsKicker: 'Neighborhood Directory',
    neighborhoodsTitle: 'Neighborhoods of Riyad Al-Khabra',
    neighborhoodsSubtitle:
      'Search or select any district below to immediately view its location on the map.',
    neighborhoodsSearchPlaceholder: 'Search for a district in Riyad Al-Khabra...',
    neighborhoodsOpenMaps: 'Open in Google Maps',
    neighborhoodsNoMatch: 'No neighborhood matches your search.',
    neighborhoodsEmbedNote: 'Live map preview for the selected district inside Riyad Al-Khabra.',
    overviewKicker: 'Overview',
    overviewTitle: 'Strategic Location in Western Al-Qassim',
    overviewText:
      'Riyad Al-Khabra Governorate lies in the western part of Al-Qassim Region, Saudi Arabia, uniting the historic mud-brick town along Wadi Al-Rummah with modern agricultural and urban growth.',
    overviewMapCaption: 'Locator map of Riyad Al-Khabra in Al-Qassim Region',
    overviewMapCredit: 'Wikimedia Commons',
    historyKicker: 'Historical Memory',
    historyTitle: 'History of Riyad Al-Khabra',
    historySubtitle:
      'From founding and westward expansion to emirate relocation and governors who led the governorate through today.',
    landmarksKicker: 'Landmarks, Heritage & Tourism',
    landmarksTitle: 'Landmarks of Riyad Al-Khabra & Al-Naseryh Reserve',
    landmarksSubtitle:
      'Al-Khabra Heritage Village, Al-Khudair Gifted Secondary School, Wadi Al-Rummah, Dates Festival, Al-Naseryh Reserve, and Prince Sultan Cultural Center.',
    videoKicker: 'Documentary Video',
    videoTitle: 'Documentaries from Riyad Al-Khabra',
    videoWatchYt: 'Watch on YouTube',
    servicesKicker: 'Services & Feedback',
    servicesTitle: 'Submit a Request, Complaint & Rating',
    servicesSubtitle:
      'Send a complaint, service request, or suggestion with a rating — it appears immediately in the Admin Panel.',
    servicesPrivacyTitle: 'Privacy Notice',
    servicesPrivacyText:
      'Entries are sent directly to the Admin Panel so you receive them instantly from any device. Please do not enter personal ID or phone numbers.',
    servicesLegend: 'Services, Complaints & Rating Form',
    servicesTypeLabel: 'Request Type',
    servicesRoleLabel: 'Role',
    servicesSubjectLabel: 'Subject',
    servicesSubjectPlaceholder: 'Enter a brief subject...',
    servicesDetailsLabel: 'Details',
    servicesDetailsPlaceholder: 'Describe your request, complaint, or suggestion...',
    servicesRatingLabel: 'Rate Your Experience',
    servicesSubmit: 'Send to Admin Panel',
    servicesReset: 'Clear Fields',
    servicesSuccess: 'Your submission was sent successfully and delivered instantly to the Admin Panel.',
    servicesErrSubject: 'Please enter a subject of at least 3 characters.',
    servicesErrDetails: 'Please enter details of at least 10 characters.',
    reqComplaint: 'Complaint',
    reqService: 'Service Request',
    reqSuggestion: 'Suggestion',
    reqInquiry: 'Inquiry',
    roleResident: 'Resident',
    roleVisitor: 'Visitor',
    roleStudent: 'Student',
    roleTeacher: 'Teacher',
    rating1: 'Needs improvement',
    rating2: 'Fair',
    rating3: 'Good',
    rating4: 'Very good',
    rating5: 'Excellent',
    teamTitle: 'About Us',
    teamSubtitle: 'Prepared by Students',
    teamRole: 'Contributor & Website Developer',
    supervisorLabel: 'Supervised by:',
    supervisorName: 'Dakhil Allah Al-Harbi',
    schoolName: 'Sheikh Mohammed bin Ibrahim Al-Khudair Gifted Secondary School',
    footerTeamLabel: 'Prepared by:',
    briefCreditsLabel: 'Selected references:',
    briefCreditsText: 'Saudipedia · Saudi Heritage Commission · Arabic Wikipedia',
    footerClose: 'Close',
    articleSourceLabel: 'Source:',
    adminTitle: 'Content Admin Panel',
    adminLockBtn: 'Lock',
    adminLockPrompt: 'Enter the admin passcode to manage news, complaints, and data sources.',
    adminPassLabel: 'Admin Passcode',
    adminPassPlaceholder: 'Enter passcode',
    adminUnlockBtn: 'Unlock Admin Panel',
    adminVerifying: 'Verifying...',
    adminWrongPass: 'Incorrect passcode. Please try again.',
    adminTabArticles: 'News & Articles',
    adminTabSubmissions: 'Complaints & Ratings',
    adminTabSource: 'Data Source (Google Sheets)',
    adminTabExport: 'Export HTML',
    adminAddArticleHeading: 'Add New Article',
    adminEditArticleHeading: 'Edit Article',
    adminCancelEdit: 'Cancel Edit',
    adminFieldTitle: 'Title',
    adminFieldCategory: 'Category',
    adminFieldDate: 'Date',
    adminFieldAuthor: 'Author / Team',
    adminFieldImage: 'Image URL (optional)',
    adminFieldSummary: 'Summary',
    adminFieldContent: 'Full Content',
    adminFieldSourceName: 'Source Name (optional)',
    adminFieldSourceUrl: 'Source URL (optional)',
    adminPublishBtn: 'Publish Now',
    adminSaveChangesBtn: 'Save Changes',
    adminArticlesListHeading: 'Published Articles',
    adminRestoreDefault: 'Restore Defaults',
    adminEdit: 'Edit',
    adminDelete: 'Delete',
    adminSavedMsg: 'Article updated successfully.',
    adminAddedMsg: 'Article published successfully.',
    adminResetMsg: 'Default articles restored.',
    adminErrRequired: 'Please complete title, summary, and full content.',
    adminSubHeading: 'Requests, Complaints & Experience Ratings',
    adminSubDesc: 'Every submission sent from the Services form appears here instantly.',
    adminSubTotal: 'Total Requests',
    adminSubNew: 'New Requests',
    adminSubAvg: 'Average Rating (/5)',
    adminSubEmpty: 'No submissions match this status filter.',
    adminSubMarkReviewed: 'Mark Reviewed',
    adminSubMarkDone: 'Resolved',
    adminStatusAll: 'All',
    adminStatusNew: 'New',
    adminStatusReviewed: 'Reviewed',
    adminStatusDone: 'Completed',
    adminSrcHeading: 'Connect External Data Source (Google Sheets)',
    adminSrcDesc: 'Paste a published Google Sheets CSV URL or rely on the local fallback archive.',
    adminSrcLabel: 'Published Google Sheets URL (CSV or JSON)',
    adminSrcSyncBtn: 'Save & Sync',
    adminSrcTestFailBtn: 'Test Read Failure Fallback',
    adminSrcCurrentMode: 'Current Mode:',
    adminSrcCsvBtn: 'Download Google Sheets CSV Template',
    adminSrcExportJsonBtn: 'Export JSON Backup',
    adminSrcImportJsonBtn: 'Import JSON File',
    adminSrcCsvDone: 'CSV template downloaded.',
    adminSrcJsonDone: 'JSON backup downloaded.',
    adminSrcJsonInvalid: 'Invalid or empty JSON file.',
    adminSrcImportDone: 'Articles imported successfully.',
    adminExportHeading: 'Export Standalone HTML File',
    adminExportDesc: 'Download a single self-contained HTML5 + CSS + JS copy of the website.',
    adminExportDownloadBtn: 'Download riyad-alkhabra.html',
    adminExportPreviewBtn: 'Preview Standalone Copy',
    adminExportNote: 'Keep the assets/images folder next to the HTML file when viewing offline.',
    adminExportDone: 'riyad-alkhabra.html downloaded.',
    navBulbul: 'Mersal Al-Khabra',
    bulbulKicker: 'Riyad Al-Khabra Visitor Advisor',
    bulbulTitle: 'Mersal Al-Khabra',
    bulbulSubtitle: 'Write any question or request about Riyad Al-Khabra — casually or formally — and Mersal Al-Khabra will gladly help.',
    bulbulStatusReady: 'Ready to help',
    bulbulWelcome:
      'Warm welcome! I’m Mersal Al-Khabra, and I know Riyad Al-Khabra well — its districts, heritage village, Al-Naseryh Reserve, history, and notable figures. Ask me anything and I’ll be happy to help!',
    bulbulPlaceholder: 'Ask Mersal Al-Khabra anything about Riyad Al-Khabra...',
    bulbulSend: 'Send',
    bulbulThinking: 'Mersal Al-Khabra is preparing your answer...',
    bulbulClear: 'New chat',
    bulbulErrorFallback: 'Unable to reach Mersal Al-Khabra right now. Please try again in a moment.',
    bulbulFootnote: 'Mersal Al-Khabra answers using verified Riyad Al-Khabra facts and may not have live hours or prices.',
    bulbulSug1: 'What are the top landmarks in Riyad Al-Khabra?',
    bulbulSug2: 'Tell me about the notable figures',
    bulbulSug3: 'Plan a one-day visit for me',
    bulbulSug4: 'List all nine neighborhoods',
    servicesSending: 'Sending...',
    servicesErrSend: 'Could not send your request right now. Please check your connection and try again.',
    adminVisitorsLabel: 'Visitors',
    adminSubSignInPrompt:
      'Sign in with the authorized admin Google account to receive and manage visitor submissions from all devices in real time.',
    adminSubSignInBtn: 'Sign in with Google',
    adminSubSignOutBtn: 'Sign out',
    adminSubWrongAccount: 'This account is not authorized to view submissions. Please sign in with the admin account.',
    adminSubSyncError: 'Could not load submissions right now. Please try again.',
    adminSubLiveConnected: 'Live sync active',
  },
  ur: {
    siteName: 'ریاض الخبراء',
    navNews: 'خبریں',
    navFigures: 'شخصیات',
    navNeighborhoods: 'محلے',
    navLandmarks: 'مقامات',
    navHistory: 'تاریخ',
    navAbout: 'ہمارے بارے میں',
    navAdmin: 'ایڈمن پینل',
    heroEyebrow: 'القصیم ریجن · سعودی عرب',
    heroTitle: 'ریاض الخبراء',
    heroSubtitle:
      'نجدی ورثے کی خوبصورتی، محمية الناصرية میں ماحولیاتی سیاحت، ثقافتی مقامات، تازہ خبریں اور گورنریٹ ریاض الخبراء کے محلے دریافت کریں۔',
    heroCtaPrimary: 'تازہ ترین خبریں',
    heroCtaSecondary: 'مقامات دریافت کریں',
    heroCaption: 'تین صدیاں یادگار (1139ھ / 1727ء) — ریاض الخبراء',
    factArea: 'گورنریٹ کا اندازاً رقبہ',
    factElev: 'سطح سمندر سے بلندی',
    factHouses: 'الخبراء تاریخی قصبے کے مکانات',
    factWho: 'عالمی ادارہ صحت کی شناخت',
    highlightsKicker: 'مقامات · سیاحت · ورثہ · ثقافت',
    highlightsTitle: 'ریاض الخبراء کی جھلکیاں',
    highlightsSubtitle:
      'تاریخی مقامات، ماحولیاتی سیاحت، ثقافتی سرگرمیوں اور نجدی فن تعمیر کا مختصر تعارف۔',
    newsKicker: 'تازہ ترین',
    newsTitle: 'خبریں اور مضامین',
    newsSearchPlaceholder: 'خبروں اور مضامین میں تلاش کریں...',
    newsRefresh: 'تازہ کریں',
    newsModeLocal: 'مقامی آرکائیو',
    newsModeSheet: 'Google Sheets سے منسلک',
    newsModeFallback: 'خودکار مقامی متبادل',
    newsEmpty: 'کوئی خبر یا مضمون نہیں ملا۔',
    newsShowAll: 'تمام خبریں دکھائیں',
    newsReadFull: 'مکمل مضمون پڑھیں',
    newsReadMore: 'مزید پڑھیں',
    newsErrHeading: 'بیرونی ڈیٹا ناکامی کا انتباہ',
    newsErrFallbackMsg: 'بیرونی ذریعے سے رابطہ نہ ہو سکا؛ مقامی آرکائیو دکھایا جا رہا ہے۔',
    catAll: 'سب',
    catNews: 'خبریں',
    catArticles: 'مضامین',
    catEvents: 'تقریبات',
    catHeritage: 'ورثہ',
    figuresKicker: 'اہم شخصیات',
    figuresTitle: 'ریاض الخبراء کی نمایاں شخصیات',
    figuresSubtitle: 'تعلیم، اوقاف اور مقامی ترقی میں نمایاں کردار ادا کرنے والی شخصیات۔',
    figuresAchievements: 'اہم کارنامے',
    figuresSource: 'حوالہ',
    neighborhoodsKicker: 'محلوں کی فہرست',
    neighborhoodsTitle: 'ریاض الخبراء کے محلے',
    neighborhoodsSubtitle: 'محلے کا نام تلاش کریں یا منتخب کریں تاکہ اس کا مقام نیچے نقشے پر فوراً ظاہر ہو۔',
    neighborhoodsSearchPlaceholder: 'محلہ تلاش کریں...',
    neighborhoodsOpenMaps: 'گوگل میپس میں کھولیں',
    neighborhoodsNoMatch: 'کوئی مماثل محلہ نہیں ملا۔',
    neighborhoodsEmbedNote: 'منتخب کردہ محلے کا براہ راست نقشہ۔',
    overviewKicker: 'تعارف',
    overviewTitle: 'مغربی القصیم میں اہم محل وقوع',
    overviewText:
      'ریاض الخبراء سعودی عرب کے علاقے القصیم کے مغربی حصے میں واقع ایک تاریخی اور ترقی پذیر گورنریٹ ہے جو وادی الرمہ کے کنارے قدیم ورثے اور جدید ترقی کو یکجا کرتی ہے۔',
    overviewMapCaption: 'القصیم میں ریاض الخبراء کا محل وقوع',
    overviewMapCredit: 'وکیمیڈیا کامنز',
    historyKicker: 'تاریخی ورثہ',
    historyTitle: 'ریاض الخبراء کی تاریخ',
    historySubtitle: 'قیام سے لے کر امارت کی منتقلی اور جدید ترقی تک کے اہم مراحل۔',
    landmarksKicker: 'مقامات، ورثہ اور سیاحت',
    landmarksTitle: 'ریاض الخبراء کے مقامات اور محمية الناصرية',
    landmarksSubtitle:
      'الخبراء تاریخی قصبہ، الخضير اسکول برائے ذہین طلباء، وادی الرمہ، کھجور میلہ، الناصریہ ریزرو اور پرنس سلطان کلچرل سینٹر۔',
    videoKicker: 'ویڈیوز',
    videoTitle: 'ریاض الخبراء کی دستاویزی ویڈیوز',
    videoWatchYt: 'یوٹیوب پر دیکھیں',
    servicesKicker: 'خدمات اور رائے',
    servicesTitle: 'درخواست، شکایت اور درجہ بندی',
    servicesSubtitle: 'آپ کی شکایت یا درخواست فوراً ایڈمن پینل میں موصول ہو جاتی ہے۔',
    servicesPrivacyTitle: 'پرائیویسی نوٹ',
    servicesPrivacyText: 'درخواستیں براہِ راست ایڈمن پینل کو بھیجی جاتی ہیں تاکہ ہر ڈیوائس سے فوراً موصول ہوں۔ ذاتی فون یا شناختی نمبر درج نہ کریں۔',
    servicesLegend: 'خدمات اور شکایت فارم',
    servicesTypeLabel: 'قسم',
    servicesRoleLabel: 'حیثیت',
    servicesSubjectLabel: 'عنوان',
    servicesSubjectPlaceholder: 'مختصر عنوان لکھیں...',
    servicesDetailsLabel: 'تفصیل',
    servicesDetailsPlaceholder: 'اپنی درخواست یا شکایت کی تفصیل لکھیں...',
    servicesRatingLabel: 'اپنے تجربے کو ریٹ کریں',
    servicesSubmit: 'ایڈمن پینل کو بھیجیں',
    servicesReset: 'صاف کریں',
    servicesSuccess: 'آپ کی درخواست کامیابی سے ایڈمن پینل کو موصول ہو گئی ہے۔',
    servicesErrSubject: 'براہ کرم کم از کم 3 حروف کا عنوان لکھیں۔',
    servicesErrDetails: 'براہ کرم کم از کم 10 حروف کی تفصیل لکھیں۔',
    reqComplaint: 'شکایت',
    reqService: 'خدمت کی درخواست',
    reqSuggestion: 'تجویز',
    reqInquiry: 'استفسار',
    roleResident: 'مقامی رہائشی',
    roleVisitor: 'زائر',
    roleStudent: 'طالب علم',
    roleTeacher: 'استاد',
    rating1: 'بہتری کی ضرورت ہے',
    rating2: 'مناسب',
    rating3: 'اچھا',
    rating4: 'بہت اچھا',
    rating5: 'بہترین',
    teamTitle: 'ہمارے بارے میں',
    teamSubtitle: 'طلباء کا کام',
    teamRole: 'ویب سائٹ کی تیاری میں شریک',
    supervisorLabel: 'زیر نگرانی استاد:',
    supervisorName: 'دخیل اللہ الحربی',
    schoolName: 'ثانوية الشيخ محمد بن إبراهيم الخضير للموهوبين',
    footerTeamLabel: 'طلباء کا کام:',
    briefCreditsLabel: 'چند حوالہ جات:',
    briefCreditsText: 'سعودی پیڈیا · سعودی ہیریٹیج کمیشن · عربی ویکیپیڈیا',
    footerClose: 'بند کریں',
    articleSourceLabel: 'ذریعہ:',
    adminTitle: 'ایڈمن پینل',
    adminLockBtn: 'لاک کریں',
    adminLockPrompt: 'ایڈمن پینل کھولنے کے لیے پاس کوڈ درج کریں۔',
    adminPassLabel: 'پاس کوڈ',
    adminPassPlaceholder: 'پاس کوڈ درج کریں',
    adminUnlockBtn: 'کھولیں',
    adminVerifying: 'تصدیق ہو رہی ہے...',
    adminWrongPass: 'غلط پاس کوڈ۔ دوبارہ کوشش کریں۔',
    adminTabArticles: 'خبریں اور مضامین',
    adminTabSubmissions: 'شکایات اور ریٹنگز',
    adminTabSource: 'ڈیٹا سورس (Google Sheets)',
    adminTabExport: 'HTML برآمد کریں',
    adminAddArticleHeading: 'نیا مضمون شامل کریں',
    adminEditArticleHeading: 'مضمون میں ترمیم کریں',
    adminCancelEdit: 'ترمیم منسوخ کریں',
    adminFieldTitle: 'عنوان',
    adminFieldCategory: 'زمرہ',
    adminFieldDate: 'تاریخ',
    adminFieldAuthor: 'مصنف',
    adminFieldImage: 'تصویر کا لنک',
    adminFieldSummary: 'خلاصہ',
    adminFieldContent: 'مکمل متن',
    adminFieldSourceName: 'ذریعہ کا نام',
    adminFieldSourceUrl: 'ذریعہ کا لنک',
    adminPublishBtn: 'شائع کریں',
    adminSaveChangesBtn: 'تبدیلیاں محفوظ کریں',
    adminArticlesListHeading: 'موجودہ خبریں',
    adminRestoreDefault: 'ڈیفالٹ بحال کریں',
    adminEdit: 'ترمیم',
    adminDelete: 'حذف کریں',
    adminSavedMsg: 'مضمون کامیابی سے اپڈیٹ ہو گیا۔',
    adminAddedMsg: 'نیا مضمون شائع ہو گیا۔',
    adminResetMsg: 'ڈیفالٹ خبریں بحال ہو گئیں۔',
    adminErrRequired: 'براہ کرم عنوان، خلاصہ اور مکمل متن پُر کریں۔',
    adminSubHeading: 'درخواستیں، شکایات اور تجربے کی درجہ بندی',
    adminSubDesc: 'خدمات کے فارم سے بھیجی گئی تمام شکایات فوراً یہاں نظر آتی ہیں۔',
    adminSubTotal: 'کل درخواستیں',
    adminSubNew: 'نئی درخواستیں',
    adminSubAvg: 'اوسط ریٹنگ (/5)',
    adminSubEmpty: 'اس زمرے میں کوئی درخواست موجود نہیں۔',
    adminSubMarkReviewed: 'جائزہ مکمل',
    adminSubMarkDone: 'حل ہو گیا',
    adminStatusAll: 'سب',
    adminStatusNew: 'نیا',
    adminStatusReviewed: 'جائزہ شدہ',
    adminStatusDone: 'مکمل',
    adminSrcHeading: 'بیرونی ڈیٹا سورس (Google Sheets)',
    adminSrcDesc: 'Google Sheets CSV لنک شامل کریں یا مقامی آرکائیو استعمال کریں۔',
    adminSrcLabel: 'Google Sheets لنک',
    adminSrcSyncBtn: 'محفوظ اور ہم وقت کریں',
    adminSrcTestFailBtn: 'ناکام کنکشن کی جانچ',
    adminSrcCurrentMode: 'موجودہ موڈ:',
    adminSrcCsvBtn: 'CSV ٹیمپلیٹ ڈاؤن لوڈ کریں',
    adminSrcExportJsonBtn: 'JSON بیک اپ',
    adminSrcImportJsonBtn: 'JSON درآمد کریں',
    adminSrcCsvDone: 'CSV ٹیمپلیٹ ڈاؤن لوڈ ہو گیا۔',
    adminSrcJsonDone: 'JSON بیک اپ ڈاؤن لوڈ ہو گیا۔',
    adminSrcJsonInvalid: 'غلط یا خالی JSON فائل۔',
    adminSrcImportDone: 'خبریں کامیابی سے درآمد ہو گئیں۔',
    adminExportHeading: 'مکمل HTML فائل برآمد کریں',
    adminExportDesc: 'ایک مکمل HTML فائل ڈاؤن لوڈ کریں۔',
    adminExportDownloadBtn: 'riyad-alkhabra.html ڈاؤن لوڈ کریں',
    adminExportPreviewBtn: 'پیش نظارہ دیکھیں',
    adminExportNote: 'آف لائن دیکھنے کے لیے assets/images فولڈر ساتھ رکھیں۔',
    adminExportDone: 'HTML فائل ڈاؤن لوڈ ہو گئی۔',
    navBulbul: 'مرسال الخبراء',
    bulbulKicker: 'ریاض الخبراء سیاحوں کا مشیر',
    bulbulTitle: 'مرسال الخبراء',
    bulbulSubtitle: 'ریاض الخبراء کے بارے میں کوئی بھی سوال یا درخواست لکھیں — عام زبان میں یا رسمی انداز میں — مرسال الخبراء فوراً مدد کرے گا۔',
    bulbulStatusReady: 'مدد کے لیے تیار',
    bulbulWelcome:
      'خوش آمدید! میں مرسال الخبراء ہوں اور ریاض الخبراء کو اچھی طرح جانتا ہوں — اس کے محلے، تاریخی مقامات، الناصریہ ریزرو، تاریخ اور مشہور شخصیات۔ جو چاہیں پوچھیں!',
    bulbulPlaceholder: 'مرسال الخبراء سے ریاض الخبراء کے بارے میں کچھ بھی پوچھیں...',
    bulbulSend: 'بھیجیں',
    bulbulThinking: 'مرسال الخبراء آپ کے لیے جواب تیار کر رہا ہے...',
    bulbulClear: 'نئی گفتگو',
    bulbulErrorFallback: 'اس وقت مرسال الخبراء سے رابطہ نہیں ہو سکا، براہ کرم کچھ لمحوں بعد دوبارہ کوشش کریں۔',
    bulbulFootnote: 'مرسال الخبراء مصدقہ معلومات کی بنیاد پر جواب دیتا ہے؛ تازہ ترین قیمتیں یا اوقات دستیاب نہیں ہو سکتے۔',
    bulbulSug1: 'ریاض الخبراء کے مشہور مقامات کون سے ہیں؟',
    bulbulSug2: 'نمایاں شخصیات کے بارے میں بتائیں',
    bulbulSug3: 'ایک دن کے دورے کا منصوبہ بنائیں',
    bulbulSug4: 'تمام محلوں کی فہرست بتائیں',
    servicesSending: 'بھیجا جا رہا ہے...',
    servicesErrSend: 'اس وقت درخواست نہیں بھیجی جا سکی۔ انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔',
    adminVisitorsLabel: 'زائرین کی تعداد',
    adminSubSignInPrompt:
      'تمام آلات سے آنے والی درخواستیں فوری طور پر دیکھنے اور سنبھالنے کے لیے مجاز Google اکاؤنٹ سے سائن ان کریں۔',
    adminSubSignInBtn: 'Google کے ذریعے سائن ان',
    adminSubSignOutBtn: 'سائن آؤٹ',
    adminSubWrongAccount: 'یہ اکاؤنٹ درخواستیں دیکھنے کا مجاز نہیں ہے۔ براہ کرم ایڈمن اکاؤنٹ سے سائن ان کریں۔',
    adminSubSyncError: 'اس وقت درخواستیں لوڈ نہیں ہو سکیں۔ دوبارہ کوشش کریں۔',
    adminSubLiveConnected: 'براہ راست منسلک',
  },
  fa: {
    siteName: 'ریاض الخبراء',
    navNews: 'اخبار',
    navFigures: 'شخصیت‌ها',
    navNeighborhoods: 'محله‌ها',
    navLandmarks: 'جاذبه‌ها',
    navHistory: 'تاریخ',
    navAbout: 'درباره ما',
    navAdmin: 'پنل مدیریت',
    heroEyebrow: 'استان قصیم · عربستان سعودی',
    heroTitle: 'ریاض الخبراء',
    heroSubtitle:
      'میراث اصیل نجدی، گردشگری طبیعی در منطقه حفاظت‌شده الناصریه، آثار فرهنگی، تازه‌ترین اخبار و محله‌های شهرستان ریاض الخبراء را کشف کنید.',
    heroCtaPrimary: 'آخرین اخبار',
    heroCtaSecondary: 'کاوش در جاذبه‌ها',
    heroCaption: 'یادمان سه قرن (۱۱۳۹ ق / ۱۷۲۷ م) — ریاض الخبراء',
    factArea: 'مساحت تقریبی شهرستان',
    factElev: 'ارتفاع از سطح دریا',
    factHouses: 'خانه تاریخی در روستای الخبراء',
    factWho: 'تأییدیه سازمان بهداشت جهانی',
    highlightsKicker: 'جاذبه‌ها · گردشگری · میراث · فرهنگ',
    highlightsTitle: 'جلوه‌های برجسته ریاض الخبراء',
    highlightsSubtitle:
      'نگاهی کوتاه به آثار تاریخی، طبیعت‌گردی، رویدادهای فرهنگی و معماری اصیل نجدی.',
    newsKicker: 'تازه‌ها',
    newsTitle: 'اخبار و مقالات',
    newsSearchPlaceholder: 'جستجو در اخبار و مقالات...',
    newsRefresh: 'به‌روزرسانی',
    newsModeLocal: 'آرشیو محلی',
    newsModeSheet: 'متصل به Google Sheets',
    newsModeFallback: 'جایگزین خودکار محلی',
    newsEmpty: 'هیچ خبری مطابق جستجو یافت نشد.',
    newsShowAll: 'نمایش همه اخبار',
    newsReadFull: 'مطالعه کامل مقاله',
    newsReadMore: 'بیشتر بخوانید',
    newsErrHeading: 'هشدار جایگزینی خطای منبع داده',
    newsErrFallbackMsg: 'ارتباط با منبع خارجی برقرار نشد؛ آرشیو محلی نمایش داده می‌شود.',
    catAll: 'همه',
    catNews: 'اخبار',
    catArticles: 'مقالات',
    catEvents: 'رویدادها',
    catHeritage: 'میراث',
    figuresKicker: 'چهره‌ها و مدیران',
    figuresTitle: 'شخصیت‌های برجسته ریاض الخبراء',
    figuresSubtitle: 'چهره‌های اثرگذار در آموزش، وقف، خدمات خیریه و توسعه محلی.',
    figuresAchievements: 'مهم‌ترین اقدامات و دستاوردها',
    figuresSource: 'منبع',
    neighborhoodsKicker: 'راهنمای محله‌ها',
    neighborhoodsTitle: 'محله‌های شهرستان ریاض الخبراء',
    neighborhoodsSubtitle: 'نام محله را جستجو یا انتخاب کنید تا موقعیت آن فوراً روی نقشه نمایش داده شود.',
    neighborhoodsSearchPlaceholder: 'جستجوی محله در ریاض الخبراء...',
    neighborhoodsOpenMaps: 'باز کردن در گوگل مپ',
    neighborhoodsNoMatch: 'محله‌ای مطابق جستجو یافت نشد.',
    neighborhoodsEmbedNote: 'نمایش موقعیت زنده محله انتخاب‌شده روی نقشه.',
    overviewKicker: 'معرفی',
    overviewTitle: 'موقعیت راهبردی در غرب قصیم',
    overviewText:
      'شهرستان ریاض الخبراء در بخش غربی استان قصیم عربستان سعودی قرار دارد و پیوندی میان تاریخ کهن وادی الرمه و توسعه نوین کشاورزی و شهری است.',
    overviewMapCaption: 'نقشه موقعیت ریاض الخبراء در استان قصیم',
    overviewMapCredit: 'ویکی‌مدیا کامنز',
    historyKicker: 'حافظه تاریخی',
    historyTitle: 'تاریخ ریاض الخبراء',
    historySubtitle: 'از تأسیس و گسترش به سوی غرب تا انتقال امارت و فرمانداران شهرستان.',
    landmarksKicker: 'جاذبه‌ها، میراث و گردشگری',
    landmarksTitle: 'جاذبه‌های ریاض الخبراء و محمية الناصرية',
    landmarksSubtitle:
      'روستای تاریخی الخبراء، دبیرستان تیزهوشان الخضیر، وادی الرمه، جشنواره خرما، منطقه الناصریه و مرکز فرهنگی امیر سلطان.',
    videoKicker: 'ویدیوها',
    videoTitle: 'مستندهای ریاض الخبراء',
    videoWatchYt: 'مشاهده در یوتیوب',
    servicesKicker: 'خدمات و بازخورد',
    servicesTitle: 'ثبت درخواست، شکایت و امتیازدهی',
    servicesSubtitle: 'درخواست یا شکایت شما فوراً به پنل مدیریت ارسال می‌شود.',
    servicesPrivacyTitle: 'اطلاعیه حریم خصوصی',
    servicesPrivacyText: 'درخواست‌ها مستقیماً به پنل مدیریت ارسال می‌شوند تا از هر دستگاهی فوراً دریافت شوند. از وارد کردن شماره تماس یا شناسه شخصی خودداری کنید.',
    servicesLegend: 'فرم خدمات، شکایت و امتیازدهی',
    servicesTypeLabel: 'نوع درخواست',
    servicesRoleLabel: 'نقش',
    servicesSubjectLabel: 'موضوع',
    servicesSubjectPlaceholder: 'یک موضوع کوتاه بنویسید...',
    servicesDetailsLabel: 'توضیحات',
    servicesDetailsPlaceholder: 'جزئیات درخواست یا شکایت خود را بنویسید...',
    servicesRatingLabel: 'به تجربه خود امتیاز دهید',
    servicesSubmit: 'ارسال به پنل مدیریت',
    servicesReset: 'پاک کردن فرم',
    servicesSuccess: 'درخواست شما با موفقیت ارسال و فوراً به پنل مدیریت تحویل داده شد.',
    servicesErrSubject: 'لطفاً عنوانی با حداقل ۳ حرف وارد کنید.',
    servicesErrDetails: 'لطفاً توضیحاتی با حداقل ۱۰ حرف وارد کنید.',
    reqComplaint: 'شکایت',
    reqService: 'درخواست خدمت',
    reqSuggestion: 'پیشنهاد',
    reqInquiry: 'پرسش',
    roleResident: 'ساکن شهرستان',
    roleVisitor: 'بازدیدکننده',
    roleStudent: 'دانش‌آموز',
    roleTeacher: 'معلم',
    rating1: 'نیاز به بهبود',
    rating2: 'متوسط',
    rating3: 'خوب',
    rating4: 'خیلی خوب',
    rating5: 'عالی',
    teamTitle: 'درباره ما',
    teamSubtitle: 'اثر دانش‌آموزان',
    teamRole: 'عضو تیم طراحی و اجرای وب‌سایت',
    supervisorLabel: 'با نظارت معلم:',
    supervisorName: 'دخیل الله الحربی',
    schoolName: 'دبیرستان تیزهوشان شیخ محمد بن ابراهیم الخضیر',
    footerTeamLabel: 'اثر دانش‌آموزان:',
    briefCreditsLabel: 'برخی منابع:',
    briefCreditsText: 'سعودی‌پدیا · کمیسیون میراث سعودی · ویکی‌پدیای عربی',
    footerClose: 'بستن',
    articleSourceLabel: 'منبع:',
    adminTitle: 'پنل مدیریت محتوا',
    adminLockBtn: 'قفل',
    adminLockPrompt: 'برای مدیریت اخبار، شکایات و منابع داده رمز عبور را وارد کنید.',
    adminPassLabel: 'رمز مدیریت',
    adminPassPlaceholder: 'رمز عبور را وارد کنید',
    adminUnlockBtn: 'ورود به پنل',
    adminVerifying: 'در حال بررسی...',
    adminWrongPass: 'رمز عبور نادرست است.',
    adminTabArticles: 'اخبار و مقالات',
    adminTabSubmissions: 'شکایات و امتیازها',
    adminTabSource: 'منبع داده (Google Sheets)',
    adminTabExport: 'خروجی HTML',
    adminAddArticleHeading: 'افزودن خبر جدید',
    adminEditArticleHeading: 'ویرایش خبر',
    adminCancelEdit: 'لغو ویرایش',
    adminFieldTitle: 'عنوان',
    adminFieldCategory: 'دسته‌بندی',
    adminFieldDate: 'تاریخ',
    adminFieldAuthor: 'نویسنده',
    adminFieldImage: 'لینک تصویر',
    adminFieldSummary: 'خلاصه',
    adminFieldContent: 'متن کامل',
    adminFieldSourceName: 'نام منبع',
    adminFieldSourceUrl: 'لینک منبع',
    adminPublishBtn: 'انتشار خبر',
    adminSaveChangesBtn: 'ذخیره تغییرات',
    adminArticlesListHeading: 'اخبار ثبت‌شده',
    adminRestoreDefault: 'بازگردانی پیش‌فرض',
    adminEdit: 'ویرایش',
    adminDelete: 'حذف',
    adminSavedMsg: 'خبر با موفقیت ویرایش شد.',
    adminAddedMsg: 'خبر جدید منتشر شد.',
    adminResetMsg: 'اخبار پیش‌فرض بازگردانی شد.',
    adminErrRequired: 'لطفاً عنوان، خلاصه و متن کامل را وارد کنید.',
    adminSubHeading: 'درخواست‌ها، شکایات و امتیازها',
    adminSubDesc: 'هر درخواستی که از بخش خدمات ارسال شود فوراً اینجا نمایش داده می‌شود.',
    adminSubTotal: 'کل درخواست‌ها',
    adminSubNew: 'جدید',
    adminSubAvg: 'میانگین امتیاز (/5)',
    adminSubEmpty: 'هیچ درخواستی در این دسته ثبت نشده است.',
    adminSubMarkReviewed: 'بررسی شد',
    adminSubMarkDone: 'حل شد',
    adminStatusAll: 'همه',
    adminStatusNew: 'جدید',
    adminStatusReviewed: 'بررسی‌شده',
    adminStatusDone: 'تکمیل‌شده',
    adminSrcHeading: 'اتصال منبع داده خارجی (Google Sheets)',
    adminSrcDesc: 'لینک CSV منتشرشده Google Sheets را وارد کنید یا از آرشیو محلی استفاده کنید.',
    adminSrcLabel: 'لینک Google Sheets',
    adminSrcSyncBtn: 'ذخیره و همگام‌سازی',
    adminSrcTestFailBtn: 'تست خطای اتصال',
    adminSrcCurrentMode: 'حالت فعلی:',
    adminSrcCsvBtn: 'دانلود قالب CSV',
    adminSrcExportJsonBtn: 'خروجی JSON',
    adminSrcImportJsonBtn: 'ورود JSON',
    adminSrcCsvDone: 'قالب CSV دانلود شد.',
    adminSrcJsonDone: 'نسخه پشتیبان JSON دانلود شد.',
    adminSrcJsonInvalid: 'فایل JSON نامعتبر یا خالی است.',
    adminSrcImportDone: 'اخبار با موفقیت وارد شد.',
    adminExportHeading: 'خروجی فایل HTML مستقل',
    adminExportDesc: 'دانلود نسخه کامل و مستقل وب‌سایت در یک فایل HTML.',
    adminExportDownloadBtn: 'دانلود riyad-alkhabra.html',
    adminExportPreviewBtn: 'پیش‌نمایش نسخه مستقل',
    adminExportNote: 'برای مشاهده آفلاین، پوشه assets/images را کنار فایل نگه دارید.',
    adminExportDone: 'فایل HTML دانلود شد.',
    navBulbul: 'مرسال الخبراء',
    bulbulKicker: 'مشاور بازدیدکنندگان ریاض الخبراء',
    bulbulTitle: 'مرسال الخبراء',
    bulbulSubtitle: 'هر سؤال یا درخواستی درباره ریاض الخبراء دارید — خودمونی یا رسمی — بنویسید تا مرسال الخبراء فوراً کمکتان کند.',
    bulbulStatusReady: 'آماده راهنمایی',
    bulbulWelcome:
      'خوش آمدید! من مرسال الخبراء هستم و ریاض الخبراء را خوب می‌شناسم — محله‌ها، جاذبه‌ها، منطقه الناصریه، تاریخ و شخصیت‌های برجسته‌اش. هر سؤالی دارید بپرسید!',
    bulbulPlaceholder: 'هر چیزی درباره ریاض الخبراء از مرسال الخبراء بپرسید...',
    bulbulSend: 'ارسال',
    bulbulThinking: 'مرسال الخبراء در حال آماده کردن پاسخ شماست...',
    bulbulClear: 'گفتگوی جدید',
    bulbulErrorFallback: 'در حال حاضر امکان ارتباط با مرسال الخبراء نیست؛ لحظاتی دیگر دوباره تلاش کنید.',
    bulbulFootnote: 'مرسال الخبراء بر اساس اطلاعات مستند ریاض الخبراء پاسخ می‌دهد و ممکن است ساعات یا قیمت لحظه‌ای نداشته باشد.',
    bulbulSug1: 'مشهورترین جاذبه‌های ریاض الخبراء چیست؟',
    bulbulSug2: 'شخصیت‌های برجسته را معرفی کن',
    bulbulSug3: 'یک برنامه بازدید یک‌روزه بچین',
    bulbulSug4: 'نام محله‌های ریاض الخبراء چیست؟',
    servicesSending: 'در حال ارسال...',
    servicesErrSend: 'ارسال درخواست انجام نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.',
    adminVisitorsLabel: 'تعداد بازدیدکنندگان',
    adminSubSignInPrompt:
      'برای دریافت و مدیریت آنی درخواست‌های بازدیدکنندگان از تمام دستگاه‌ها، با حساب Google مدیر وارد شوید.',
    adminSubSignInBtn: 'ورود با Google',
    adminSubSignOutBtn: 'خروج',
    adminSubWrongAccount: 'این حساب مجاز به مشاهده درخواست‌ها نیست. لطفاً با حساب مدیر وارد شوید.',
    adminSubSyncError: 'بارگذاری درخواست‌ها انجام نشد. دوباره تلاش کنید.',
    adminSubLiveConnected: 'متصل به‌صورت زنده',
  },
};
