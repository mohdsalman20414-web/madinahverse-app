export type LanguageCode = 'en' | 'ur' | 'ar' | 'hi' | 'bn' | 'tr' | 'id' | 'fr';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', dir: 'ltr' },
  { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish', dir: 'ltr' },
  { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
];

export interface TranslationDict {
  appName: string;
  greetingBase: string;
  navHome: string;
  navQuran: string;
  navWorship: string;
  navExplore: string;
  settingsLabel: string;
  backLabel: string;
  toLabel: string;
  offlineBanner: string;
  onlineLabel: string;
  offlineLabel: string;

  // Home & Shortcuts
  continueJourney: string;
  coreSections: string;
  journeySubtitle: string;
  homeTipLabel: string;
  homeTipBody: string;
  zikrCentralTitle: string;
  zikrCentralKicker: string;
  zikrCentralDesc: string;
  openZikrBtn: string;
  libraryTitle: string;
  libraryKicker: string;
  openLibraryBtn: string;
  tabeerTitle: string;
  tabeerKicker: string;
  tabeerDesc: string;
  openTabeerBtn: string;

  // World Elevation
  elevationKicker: string;
  elevationTitle: string;
  elevationMetersUnit: string;
  elevationFeetUnit: string;
  elevationRefresh: string;
  elevationDetecting: string;
  elevationAutoGpsLabel: string;
  elevationManualLabel: string;
  elevationDeniedHint: string;
  elevationChooseCity: string;
  elevationOfflineNote: string;
  elevationSourceOpenMeteo: string;
  elevationSourceDataset: string;

  // Explore Tabs
  tabZikr: string;
  tabNaat: string;
  tabDuas: string;
  tabHadees: string;
  tabScholars: string;
  tabCalendar: string;
  tabTabeer: string;
  tabSunnah: string;
  tabInstall: string;
  tabSettings: string;
  tabPrivacy: string;
  naatHomeTitle: string;
  naatHomeKicker: string;
  naatHomeDesc: string;
  openNaatBtn: string;

  // Hijri Calendar India & Saudi Arabia
  calendarKicker: string;
  calendarIndiaLabel: string;
  calendarIndiaSub: string;
  calendarSaudiLabel: string;
  calendarSaudiSub: string;
  calendarGregorianLabel: string;
  calendarGridToggle: string;
  calendarAdjustLabel: string;
  calendarResetAdjust: string;
  calendarMoonNote: string;
  calendarOccasionsMonth: string;
  calendarKeyDates: string;

  // Khwabon Ki Tabeer
  tabeerPageKicker: string;
  tabeerPageTitle: string;
  tabeerSearchPlaceholder: string;
  tabeerDisclaimerTitle: string;
  tabeerDisclaimerBody: string;
  tabeerAllCategories: string;
  tabeerAllLetters: string;
  tabeerSourceLabel: string;
  tabeerNoResults: string;

  // Settings (Themes, Language, Offline)
  settingsHeading: string;
  settingsSubtitle: string;
  appearanceTitle: string;
  appearanceSubtitle: string;
  customAccentLabel: string;
  customBaseLight: string;
  customBaseDark: string;
  languageTitle: string;
  languageSubtitle: string;
  languageRtlBadge: string;
  fontSizeTitle: string;

  // Offline PDFs
  pdfSectionTitle: string;
  pdfSaveOffline: string;
  pdfSaving: string;
  pdfSavedOffline: string;
  pdfOpenOffline: string;
  pdfOpenOnline: string;
  pdfRemoveOffline: string;
  pdfOfflineUnavailable: string;
  pdfModalClose: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    appName: 'MadinahVerse',
    greetingBase: 'As-salamu alaykum',
    navHome: 'Home',
    navQuran: 'Quran',
    navWorship: 'Worship',
    navExplore: 'Explore',
    settingsLabel: 'Settings',
    backLabel: 'Back',
    toLabel: 'To',
    offlineBanner:
      'You are offline — saved PDFs, Durood counter, Tasbeeh, Zikr, Hadees & Khwabon Ki Tabeer work offline. Live audio streams and live elevation lookups require internet.',
    onlineLabel: 'Online',
    offlineLabel: 'Offline',

    continueJourney: 'Continue Your Journey',
    coreSections: 'Core Sections',
    journeySubtitle: 'Quick access to every sanctuary inside Jannat Ka Safar.',
    homeTipLabel: 'Tip:',
    homeTipBody: 'Send Salawat whenever you open the app—your count is saved locally on this device.',
    zikrCentralTitle: 'Zikr-e-Mustafa ﷺ',
    zikrCentralKicker: 'Central Feature · Seerah & Remembrance',
    zikrCentralDesc: 'Seerah & Mubarak Zindagi · Shaan-e-Mustafa ﷺ · Durood & Salawat Corner · 16 Asma-un-Nabi ﷺ',
    openZikrBtn: 'Open Zikr-e-Mustafa ﷺ',
    libraryTitle: 'Aala Hazrat & Tajush Shariah Library',
    libraryKicker: 'Buzurgan-e-Deen & Kitaabein',
    openLibraryBtn: 'Open Library',
    tabeerTitle: 'Khwabon Ki Tabeer',
    tabeerKicker: 'Dream Interpretation Guide',
    tabeerDesc: 'Search symbols in Urdu, Hindi & English with classical references from Ibn Sirin & Nabulsi.',
    openTabeerBtn: 'Open Tabeer',

    elevationKicker: 'World Elevation · Above Mean Sea Level',
    elevationTitle: 'Your Current Location & Altitude',
    elevationMetersUnit: 'meters',
    elevationFeetUnit: 'feet',
    elevationRefresh: 'Refresh',
    elevationDetecting: 'Detecting location & elevation…',
    elevationAutoGpsLabel: 'Auto GPS Location',
    elevationManualLabel: 'Manual City Selection',
    elevationDeniedHint:
      'Location permission was not granted. Choose your city below to view verified elevation.',
    elevationChooseCity: 'Select World City',
    elevationOfflineNote:
      'Offline: showing verified dataset elevation for selected city. Connect to internet for live GPS elevation.',
    elevationSourceOpenMeteo: 'Live elevation via Open-Meteo DEM',
    elevationSourceDataset: 'Verified geographical dataset',

    tabZikr: 'Zikr-e-Mustafa ﷺ',
    tabNaat: 'Naat-e-Rasool ﷺ',
    tabDuas: 'Daily Duas',
    tabHadees: 'Hadees',
    tabScholars: 'Aala Hazrat & Tajush Shariah',
    tabCalendar: 'Calendar',
    tabTabeer: 'Khwabon Ki Tabeer',
    tabSunnah: 'Sunnah',
    tabInstall: 'Install & Share',
    tabSettings: 'Settings',
    tabPrivacy: 'Privacy & Terms',
    naatHomeTitle: 'Naat-e-Rasool ﷺ Library',
    naatHomeKicker: 'Pakistani Naat Reciters',
    naatHomeDesc: '19 Pakistani Naat Khwans & 47 authorized recordings with background playback, Favorites & licensed offline saves.',
    openNaatBtn: 'Open Naat Library',

    calendarKicker: 'India & Saudi Arabia Hijri Calendar',
    calendarIndiaLabel: 'India · Local Moon Sighting',
    calendarIndiaSub: 'Ruet-e-Hilal baseline',
    calendarSaudiLabel: 'Saudi Arabia · Umm al-Qura',
    calendarSaudiSub: 'Makkah / Riyadh calendar',
    calendarGregorianLabel: 'Gregorian Date',
    calendarGridToggle: 'Calendar Grid',
    calendarAdjustLabel: 'Day Adjust',
    calendarResetAdjust: 'Reset',
    calendarMoonNote:
      'Note: Islamic dates begin at sunset and depend on verified local moon-sighting announcements. Use +1 / -1 day buttons if your local committee announces a shift.',
    calendarOccasionsMonth: 'Occasions This Month',
    calendarKeyDates: 'Key Islamic Dates',

    tabeerPageKicker: 'Classical Islamic Dream Guide',
    tabeerPageTitle: 'Khwabon Ki Tabeer',
    tabeerSearchPlaceholder: 'Search dreams in English, Urdu (اردو), or Hindi (हिन्दी)…',
    tabeerDisclaimerTitle: 'Important Guidance Note',
    tabeerDisclaimerBody:
      'Dream interpretation (Tabeer) provides classical scholarly guidance and reflection—not a guaranteed prediction of the future. As narrated in Sahih al-Bukhari, good dreams are glad tidings from Allah; if a dream is unsettling, seek refuge in Allah and do not share it.',
    tabeerAllCategories: 'All Categories',
    tabeerAllLetters: 'All',
    tabeerSourceLabel: 'Reference:',
    tabeerNoResults: 'No dream symbols matched your search.',

    settingsHeading: 'Settings & Local Data',
    settingsSubtitle:
      'Choose your theme, language, reading font size, Azan preferences, and manage browser storage.',
    appearanceTitle: 'Appearance / Theme',
    appearanceSubtitle:
      'Saved on this device across Light, Dark, Pure Black, White & Gold, Royal Blue, or Custom Color.',
    customAccentLabel: 'Custom Accent Color',
    customBaseLight: 'Light Surface',
    customBaseDark: 'Dark Surface',
    languageTitle: 'Language / زبان / भाषा / اللغة',
    languageSubtitle: 'Full interface translation with native RTL layout for Urdu & Arabic.',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'Reading Font Size',

    pdfSectionTitle: 'Authorized Offline PDF Library',
    pdfSaveOffline: 'Save PDF Offline',
    pdfSaving: 'Saving PDF…',
    pdfSavedOffline: 'Saved Offline',
    pdfOpenOffline: 'Read Offline PDF',
    pdfOpenOnline: 'Open PDF',
    pdfRemoveOffline: 'Remove',
    pdfOfflineUnavailable: 'Offline — connect to internet to download this PDF',
    pdfModalClose: 'Close Reader',
  },

  ur: {
    appName: 'مدینہ ورس',
    greetingBase: 'السلام علیکم',
    navHome: 'ہوم',
    navQuran: 'قرآن',
    navWorship: 'عبادت',
    navExplore: 'مزید',
    settingsLabel: 'ترتیبات',
    backLabel: 'واپس',
    toLabel: 'طرف',
    offlineBanner:
      'آپ آف لائن ہیں — محفوظ شدہ پی ڈی ایف، درود کاؤنٹر، تسبیح، ذکر، حدیث اور خوابوں کی تعبیر آف لائن کام کرتی ہیں۔ آڈیو تلاوت اور لائیو بلندی کے لیے انٹرنیٹ درکار ہے۔',
    onlineLabel: 'آن لائن',
    offlineLabel: 'آف لائن',

    continueJourney: 'اپنا سفر جاری رکھیں',
    coreSections: 'اہم حصے',
    journeySubtitle: 'جنت کا سفر کے تمام روحانی حصوں تک فوری رسائی۔',
    homeTipLabel: 'مشورہ:',
    homeTipBody: 'جب بھی ایپ کھولیں درودِ پاک پڑھیں — آپ کا شمار اس ڈیوائس پر محفوظ رہتا ہے۔',
    zikrCentralTitle: 'ذکرِ مصطفیٰ ﷺ',
    zikrCentralKicker: 'مرکزی حصہ · سیرت و ذکر',
    zikrCentralDesc: 'سیرت و مبارک زندگی · شانِ مصطفیٰ ﷺ · درود و سلام · 16 اسماء النبی ﷺ',
    openZikrBtn: 'ذکرِ مصطفیٰ ﷺ کھولیں',
    libraryTitle: 'اعلیٰ حضرت و تاج الشریعہ لائبریری',
    libraryKicker: 'بزرگانِ دین اور کتابیں',
    openLibraryBtn: 'لائبریری کھولیں',
    tabeerTitle: 'خوابوں کی تعبیر',
    tabeerKicker: 'اسلامی تعبیرِ خواب رہنما',
    tabeerDesc: 'اردو، ہندی اور انگریزی میں علامات تلاش کریں — ابن سیرین اور نابلسی کے حوالہ جات کے ساتھ۔',
    openTabeerBtn: 'تعبیر کھولیں',

    elevationKicker: 'عالمی بلندی · سطح سمندر سے',
    elevationTitle: 'آپ کا موجودہ مقام اور بلندی',
    elevationMetersUnit: 'میٹر',
    elevationFeetUnit: 'فٹ',
    elevationRefresh: 'تازہ کریں',
    elevationDetecting: 'مقام اور بلندی معلوم کی جا رہی ہے…',
    elevationAutoGpsLabel: 'خودکار جی پی ایس مقام',
    elevationManualLabel: 'دستی شہر کا انتخاب',
    elevationDeniedHint:
      'مقام کی اجازت نہیں دی گئی۔ تصدیق شدہ بلندی دیکھنے کے لیے نیچے اپنا شہر منتخب کریں۔',
    elevationChooseCity: 'شہر منتخب کریں',
    elevationOfflineNote:
      'آف لائن: منتخب شہر کا مصدقہ ڈیٹا دکھایا جا رہا ہے۔ لائیو جی پی ایس بلندی کے لیے انٹرنیٹ سے جڑیں۔',
    elevationSourceOpenMeteo: 'اوپن میٹیو سے براہِ راست بلندی',
    elevationSourceDataset: 'مصدقہ جغرافیائی ڈیٹا',

    tabZikr: 'ذکرِ مصطفیٰ ﷺ',
    tabNaat: 'نعتِ رسول ﷺ',
    tabDuas: 'روزمرہ دعائیں',
    tabHadees: 'احادیثِ مبارکہ',
    tabScholars: 'اعلیٰ حضرت و تاج الشریعہ',
    tabCalendar: 'اسلامی کیلنڈر',
    tabTabeer: 'خوابوں کی تعبیر',
    tabSunnah: 'سنتیں',
    tabInstall: 'انسٹال اور شیئر',
    tabSettings: 'ترتیبات',
    tabPrivacy: 'رازداری اور شرائط',
    naatHomeTitle: 'نعتِ رسول ﷺ لائبریری',
    naatHomeKicker: 'پاکستانی نعت خواں حضرات',
    naatHomeDesc: '19 پاکستانی نعت خواں اور 47 مستند ریکارڈنگز — بیک گراؤنڈ پلے، پسندیدہ اور لائسنس یافتہ آف لائن ڈاؤن لوڈ کے ساتھ۔',
    openNaatBtn: 'نعت لائبریری کھولیں',

    calendarKicker: 'بھارت اور سعودی عرب ہجری کیلنڈر',
    calendarIndiaLabel: 'بھارت · مقامی رویتِ ہلال',
    calendarIndiaSub: 'چاند کی مقامی تاریخ',
    calendarSaudiLabel: 'سعودی عرب · ام القریٰ',
    calendarSaudiSub: 'مکہ / ریاض کیلنڈر',
    calendarGregorianLabel: 'عیسوی تاریخ',
    calendarGridToggle: 'کیلنڈر جدول',
    calendarAdjustLabel: 'دن کی تبدیلی',
    calendarResetAdjust: 'اصل',
    calendarMoonNote:
      'نوٹ: اسلامی تاریخ غروبِ آفتاب سے شروع ہوتی ہے اور مقامی رویتِ ہلال کے اعلان پر منحصر ہے۔ مقامی کمیٹی کے اعلان کے مطابق +1 یا -1 دن ایڈجسٹ کریں۔',
    calendarOccasionsMonth: 'اس مہینے کے اہم مواقع',
    calendarKeyDates: 'اہم اسلامی تاریخیں',

    tabeerPageKicker: 'مستند اسلامی تعبیرِ خواب',
    tabeerPageTitle: 'خوابوں کی تعبیر',
    tabeerSearchPlaceholder: 'اردو، ہندی یا انگریزی میں خواب تلاش کریں…',
    tabeerDisclaimerTitle: 'اہم رہنمائی نوٹ',
    tabeerDisclaimerBody:
      'خوابوں کی تعبیر علماءِ کرام کی روشنی میں محض علمی رہنمائی ہے، مستقبل کی حتمی پیشین گوئی نہیں۔ صحیح بخاری کی روایت کے مطابق اچھا خواب اللہ کی طرف سے خوشخبری ہے؛ ناگوار خواب دیکھیں تو اللہ کی پناہ مانگیں اور بیان نہ کریں۔',
    tabeerAllCategories: 'تمام اقسام',
    tabeerAllLetters: 'سب',
    tabeerSourceLabel: 'حوالہ:',
    tabeerNoResults: 'آپ کی تلاش سے کوئی خواب کی علامت نہیں ملی۔',

    settingsHeading: 'ترتیبات اور مقامی ڈیٹا',
    settingsSubtitle: 'تھیم، زبان، تحریر کا سائز، اذان کی ترتیبات اور مقامی ڈیٹا منظم کریں۔',
    appearanceTitle: 'ظاہری شکل / تھیم',
    appearanceSubtitle: 'لائٹ، ڈارک، پیور بلیک، وائٹ اینڈ گولڈ، رائل بلیو یا حسبِ منشا رنگ منتخب کریں۔',
    customAccentLabel: 'اپنا پسندیدہ رنگ منتخب کریں',
    customBaseLight: 'ہلکی سطح',
    customBaseDark: 'گہری سطح',
    languageTitle: 'زبان (Language)',
    languageSubtitle: 'اردو اور عربی کے لیے مکمل دائیں سے بائیں (RTL) لے آؤٹ۔',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'پڑھنے کا فونٹ سائز',

    pdfSectionTitle: 'مصدقہ آف لائن پی ڈی ایف لائبریری',
    pdfSaveOffline: 'آف لائن محفوظ کریں',
    pdfSaving: 'محفوظ ہو رہا ہے…',
    pdfSavedOffline: 'آف لائن محفوظ',
    pdfOpenOffline: 'آف لائن پی ڈی ایف پڑھیں',
    pdfOpenOnline: 'پی ڈی ایف کھولیں',
    pdfRemoveOffline: 'حذف کریں',
    pdfOfflineUnavailable: 'آف لائن — یہ پی ڈی ایف ڈاؤن لوڈ کرنے کے لیے انٹرنیٹ سے جڑیں',
    pdfModalClose: 'بند کریں',
  },

  ar: {
    appName: 'مدينة ورس',
    greetingBase: 'السلام عليكم',
    navHome: 'الرئيسية',
    navQuran: 'القرآن',
    navWorship: 'العبادة',
    navExplore: 'استكشاف',
    settingsLabel: 'الإعدادات',
    backLabel: 'رجوع',
    toLabel: 'إلى',
    offlineBanner:
      'أنت غير متصل بالإنترنت — ملفات PDF المحفوظة، عداد الصلوات، التسبيح، الذكر، الحديث وتفسير الأحلام تعمل بلا إنترنت. البث الصوتي والارتفاع المباشر يتطلبان اتصالاً.',
    onlineLabel: 'متصل',
    offlineLabel: 'غير متصل',

    continueJourney: 'تابع رحلتك الإيمانية',
    coreSections: 'الأقسام الرئيسية',
    journeySubtitle: 'وصول سريع إلى جميع أقسام تطبيق جنة السفر.',
    homeTipLabel: 'تنبيه:',
    homeTipBody: 'أكثر من الصلاة على النبي ﷺ عند فتح التطبيق؛ يُحفظ عدادك محلياً على جهازك.',
    zikrCentralTitle: 'ذكر المصطفى ﷺ',
    zikrCentralKicker: 'القسم المركزي · السيرة والذكر',
    zikrCentralDesc: 'السيرة النبوية · شمائل المصطفى ﷺ · ركن الصلاة والسلام · أسماء النبي ﷺ',
    openZikrBtn: 'فتح ذكر المصطفى ﷺ',
    libraryTitle: 'مكتبة الإمام أحمد رضا وتاج الشريعة',
    libraryKicker: 'أعلام الدين والكتب',
    openLibraryBtn: 'فتح المكتبة',
    tabeerTitle: 'تفسير الأحلام',
    tabeerKicker: 'تعبير الرؤى',
    tabeerDesc: 'ابحث عن الرموز بالعربية والأردية والهندية والإنجليزية مع مراجع ابن سيرين والنابلسي.',
    openTabeerBtn: 'فتح تفسير الأحلام',

    elevationKicker: 'الارتفاع العالمي · فوق مستوى سطح البحر',
    elevationTitle: 'موقعك الحالي والارتفاع',
    elevationMetersUnit: 'متر',
    elevationFeetUnit: 'قدم',
    elevationRefresh: 'تحديث',
    elevationDetecting: 'جارٍ تحديد الموقع والارتفاع…',
    elevationAutoGpsLabel: 'تحديد الموقع التلقائي',
    elevationManualLabel: 'اختيار المدينة يدوياً',
    elevationDeniedHint:
      'لم يُمنح إذن الموقع. اختر مدينتك أدناه لعرض الارتفاع الجغرافي الموثق.',
    elevationChooseCity: 'اختر مدينة',
    elevationOfflineNote:
      'غير متصل: يعرض الارتفاع الجغرافي الموثق للمدينة المختارة. اتصل بالإنترنت للتحديث المباشر.',
    elevationSourceOpenMeteo: 'قياس مباشر عبر Open-Meteo DEM',
    elevationSourceDataset: 'بيانات جغرافية موثقة',

    tabZikr: 'ذكر المصطفى ﷺ',
    tabNaat: 'نعت الرسول ﷺ',
    tabDuas: 'الأدعية اليومية',
    tabHadees: 'الأحاديث',
    tabScholars: 'المكتبة العلمية',
    tabCalendar: 'التقويم الهجري',
    tabTabeer: 'تفسير الأحلام',
    tabSunnah: 'السنن اليومية',
    tabInstall: 'التثبيت والمشاركة',
    tabSettings: 'الإعدادات',
    tabPrivacy: 'الخصوصية والشروط',
    naatHomeTitle: 'مكتبة نعت الرسول ﷺ',
    naatHomeKicker: 'قرّاء النعت الباكستانيون',
    naatHomeDesc: '19 منشداً باكستانياً و47 تسجيلاً مرخصاً مع التشغيل في الخلفية والمفضلة والحفظ دون اتصال.',
    openNaatBtn: 'فتح مكتبة النعت',

    calendarKicker: 'التقويم الهجري · الهند والسعودية',
    calendarIndiaLabel: 'الهند · الرؤية الشرعية المحلية',
    calendarIndiaSub: 'تقويم رؤية الهلال',
    calendarSaudiLabel: 'السعودية · تقويم أم القرى',
    calendarSaudiSub: 'تقويم مكة والرياض',
    calendarGregorianLabel: 'التاريخ الميلادي',
    calendarGridToggle: 'عرض الشهر',
    calendarAdjustLabel: 'تعديل اليوم',
    calendarResetAdjust: 'إعادة ضبط',
    calendarMoonNote:
      'ملاحظة: يبدأ اليوم الهجري عند غروب الشمس ويعتمد على إعلان الرؤية الشرعية للهلال. استخدم أزرار +1 / -1 يوم عند اختلاف الإعلان المحلي.',
    calendarOccasionsMonth: 'مناسبات هذا الشهر',
    calendarKeyDates: 'أبرز التواريخ الإسلامية',

    tabeerPageKicker: 'دليل تعبير الرؤى المأثور',
    tabeerPageTitle: 'تفسير الأحلام',
    tabeerSearchPlaceholder: 'ابحث في الأحلام بالإنجليزية أو الأردية أو الهندية…',
    tabeerDisclaimerTitle: 'تنبيه شرعي مهم',
    tabeerDisclaimerBody:
      'تفسير الأحلام استئناس علمي واجتهاد من كتب العلماء وليس خبراً قاطعاً بالغيب. وكما ورد في صحيح البخاري: الرؤيا الصالحة بشارة من الله، وإذا رأى ما يكره فليتعوذ بالله ولا يحدّث بها.',
    tabeerAllCategories: 'جميع الفئات',
    tabeerAllLetters: 'الكل',
    tabeerSourceLabel: 'المرجع:',
    tabeerNoResults: 'لم يتم العثور على رمز مطابق لبحثك.',

    settingsHeading: 'الإعدادات والبيانات المحلية',
    settingsSubtitle: 'اختر المظهر، اللغة، حجم الخط، تفضيلات الأذان، وإدارة التخزين المحلي.',
    appearanceTitle: 'المظهر والسمة',
    appearanceSubtitle: 'اختر الوضع الفاتح، الداكن، الأسود الخالص، الأبيض والذهبي، الأزرق الملكي أو لوناً مخصصاً.',
    customAccentLabel: 'اختر لون التمييز المخصص',
    customBaseLight: 'خلفية فاتحة',
    customBaseDark: 'خلفية داكنة',
    languageTitle: 'اللغة (Language)',
    languageSubtitle: 'ترجمة كاملة للواجهة مع دعم الاتجاه من اليمين إلى اليسار للغة العربية والأردية.',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'حجم خط القراءة',

    pdfSectionTitle: 'مكتبة PDF للعمل بلا إنترنت',
    pdfSaveOffline: 'حفظ بلا إنترنت',
    pdfSaving: 'جارٍ الحفظ…',
    pdfSavedOffline: 'محفوظ بلا إنترنت',
    pdfOpenOffline: 'قراءة PDF المحفوظ',
    pdfOpenOnline: 'فتح PDF',
    pdfRemoveOffline: 'إزالة',
    pdfOfflineUnavailable: 'غير متصل — اتصل بالإنترنت لتنزيل هذا الملف',
    pdfModalClose: 'إغلاق القارئ',
  },

  hi: {
    appName: 'मदीनाहवर्स',
    greetingBase: 'अस्सलामु अलैकुम',
    navHome: 'होम',
    navQuran: 'क़ुरआन',
    navWorship: 'इबादत',
    navExplore: 'खोजें',
    settingsLabel: 'सेटिंग्स',
    backLabel: 'वापस',
    toLabel: 'को',
    offlineBanner:
      'आप ऑफ़लाइन हैं — सेव की गई PDF, दुरूद काउंटर, तस्बीह, ज़िक्र, हदीस और ख़्वाबों की ताबीर ऑफ़लाइन उपलब्ध हैं। लाइव ऑडियो और लाइव ऊँचाई के लिए इंटरनेट आवश्यक है।',
    onlineLabel: 'ऑनलाइन',
    offlineLabel: 'ऑफ़लाइन',

    continueJourney: 'अपना सफ़र जारी रखें',
    coreSections: 'मुख्य विभाग',
    journeySubtitle: 'जन्नत का सफ़र के सभी आध्यात्मिक हिस्सों तक त्वरित पहुँच।',
    homeTipLabel: 'सुझाव:',
    homeTipBody: 'ऐप खोलते ही दुरूद शरीफ़ पढ़ें — आपकी गिनती इसी डिवाइस पर सुरक्षित रहती है।',
    zikrCentralTitle: 'ज़िक्र-ए-मुस्तफ़ा ﷺ',
    zikrCentralKicker: 'मुख्य भाग · सीरत और ज़िक्र',
    zikrCentralDesc: 'सीरत व मुबारक ज़िंदगी · शान-ए-मुस्तफ़ा ﷺ · दुरूद और सलावात · 16 अस्मा-उन-नबी ﷺ',
    openZikrBtn: 'ज़िक्र-ए-मुस्तफ़ा ﷺ खोलें',
    libraryTitle: 'आला हज़रत व ताजुश शरिया लाइब्रेरी',
    libraryKicker: 'बुज़ुर्गान-ए-दीन और किताबें',
    openLibraryBtn: 'लाइब्रेरी खोलें',
    tabeerTitle: 'ख़्वाबों की ताबीर',
    tabeerKicker: 'सपनों का इस्लामी विवरण',
    tabeerDesc: 'इब्ने सीरीन और नाबुलसी के प्रामाणिक संदर्भों के साथ उर्दू, हिंदी व अंग्रेज़ी में खोजें।',
    openTabeerBtn: 'ताबीर खोलें',

    elevationKicker: 'विश्व ऊँचाई · समुद्र तल से',
    elevationTitle: 'आपका वर्तमान स्थान और ऊँचाई',
    elevationMetersUnit: 'मीटर',
    elevationFeetUnit: 'फ़ीट',
    elevationRefresh: 'रीफ़्रेश',
    elevationDetecting: 'स्थान और ऊँचाई प्राप्त की जा रही है…',
    elevationAutoGpsLabel: 'स्वचालित GPS स्थान',
    elevationManualLabel: 'मैनुअल शहर चयन',
    elevationDeniedHint:
      'स्थान की अनुमति नहीं मिली। प्रमाणित ऊँचाई देखने के लिए नीचे अपना शहर चुनें।',
    elevationChooseCity: 'शहर चुनें',
    elevationOfflineNote:
      'ऑफ़लाइन: चुने गए शहर की प्रमाणित ऊँचाई दिखाई जा रही है। लाइव GPS ऊँचाई के लिए इंटरनेट जोड़ें।',
    elevationSourceOpenMeteo: 'Open-Meteo DEM से लाइव ऊँचाई',
    elevationSourceDataset: 'प्रमाणित भौगोलिक डेटा',

    tabZikr: 'ज़िक्र-ए-मुस्तफ़ा ﷺ',
    tabNaat: 'नात-ए-रसूल ﷺ',
    tabDuas: 'दैनिक दुआएँ',
    tabHadees: 'हदीस मुबारक',
    tabScholars: 'आला हज़रत लाइब्रेरी',
    tabCalendar: 'इस्लामी कैलेंडर',
    tabTabeer: 'ख़्वाबों की ताबीर',
    tabSunnah: 'सुन्नत सूची',
    tabInstall: 'इंस्टॉल और शेयर',
    tabSettings: 'सेटिंग्स',
    tabPrivacy: 'गोपनीयता और शर्तें',
    naatHomeTitle: 'नात-ए-रसूल ﷺ लाइब्रेरी',
    naatHomeKicker: 'पाकिस्तानी नात ख़्वाँ',
    naatHomeDesc: '19 पाकिस्तानी नात ख़्वाँ और 47 अधिकृत रिकॉर्डिंग — बैकग्राउंड प्ले, फ़ेवरेट और लाइसेंस प्राप्त ऑफ़लाइन सेव के साथ।',
    openNaatBtn: 'नात लाइब्रेरी खोलें',

    calendarKicker: 'भारत और सऊदी अरब हिजरी कैलेंडर',
    calendarIndiaLabel: 'भारत · स्थानीय चाँद दर्शन',
    calendarIndiaSub: 'रुअत-ए-हिलाल आधार',
    calendarSaudiLabel: 'सऊदी अरब · उम्म अल-क़ुरा',
    calendarSaudiSub: 'मक्का / रियाज़ कैलेंडर',
    calendarGregorianLabel: 'ग्रेगोरियन तारीख़',
    calendarGridToggle: 'कैलेंडर ग्रिड',
    calendarAdjustLabel: 'दिन समायोजन',
    calendarResetAdjust: 'रीसेट',
    calendarMoonNote:
      'नोट: इस्लामी तारीख़ सूर्यास्त से शुरू होती है और स्थानीय चाँद दिखने की घोषणा पर निर्भर करती है। स्थानीय घोषणा के अनुसार +1 / -1 दिन बटन उपयोग करें।',
    calendarOccasionsMonth: 'इस माह के मुख्य अवसर',
    calendarKeyDates: 'प्रमुख इस्लामी तारीख़ें',

    tabeerPageKicker: 'प्रामाणिक इस्लामी ताबीर मार्गदर्शिका',
    tabeerPageTitle: 'ख़्वाबों की ताबीर',
    tabeerSearchPlaceholder: 'हिंदी, उर्दू (اردو) या अंग्रेज़ी में ख़्वाब खोजें…',
    tabeerDisclaimerTitle: 'महत्वपूर्ण मार्गदर्शन नोट',
    tabeerDisclaimerBody:
      'ख़्वाबों की ताबीर केवल शास्त्रीय विद्वानों का मार्गदर्शन है, भविष्य की निश्चित भविष्यवाणी नहीं। सहीह अल-बुख़ारी के अनुसार अच्छा ख़्वाब अल्लाह की ओर से खुशखबरी है; बुरा ख़्वाब दिखे तो अल्लाह की पनाह माँगें और किसी को न बताएँ।',
    tabeerAllCategories: 'सभी श्रेणियाँ',
    tabeerAllLetters: 'सभी',
    tabeerSourceLabel: 'संदर्भ:',
    tabeerNoResults: 'आपकी खोज से कोई सपना प्रतीक नहीं मिला।',

    settingsHeading: 'सेटिंग्स और स्थानीय डेटा',
    settingsSubtitle: 'थीम, भाषा, पढ़ने का फ़ॉन्ट आकार, अज़ान और ब्राउज़र स्टोरेज प्रबंधित करें।',
    appearanceTitle: 'थीम / रूप-रंग',
    appearanceSubtitle: 'लाइट, डार्क, प्योर ब्लैक, व्हाइट एंड गोल्ड, रॉयल ब्लू या कस्टम रंग चुनें।',
    customAccentLabel: 'कस्टम रंग चुनें',
    customBaseLight: 'हल्का पृष्ठ',
    customBaseDark: 'गहरा पृष्ठ',
    languageTitle: 'भाषा (Language)',
    languageSubtitle: 'उर्दू और अरबी के लिए पूर्ण दाएँ-से-बाएँ (RTL) सपोर्ट के साथ अनुवाद।',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'पढ़ने का फ़ॉन्ट आकार',

    pdfSectionTitle: 'अधिकृत ऑफ़लाइन PDF लाइब्रेरी',
    pdfSaveOffline: 'ऑफ़लाइन सेव करें',
    pdfSaving: 'सेव हो रहा है…',
    pdfSavedOffline: 'ऑफ़लाइन सेव',
    pdfOpenOffline: 'ऑफ़लाइन PDF पढ़ें',
    pdfOpenOnline: 'PDF खोलें',
    pdfRemoveOffline: 'हटाएँ',
    pdfOfflineUnavailable: 'ऑफ़लाइन — यह PDF डाउनलोड करने के लिए इंटरनेट से जुड़ें',
    pdfModalClose: 'रीडर बंद करें',
  },

  bn: {
    appName: 'মদিনাভার্স',
    greetingBase: 'আসসালামু আলাইকুম',
    navHome: 'হোম',
    navQuran: 'কুরআন',
    navWorship: 'ইবাদত',
    navExplore: 'আরও',
    settingsLabel: 'সেটিংস',
    backLabel: 'পিছনে',
    toLabel: 'প্রতি',
    offlineBanner:
      'আপনি অফলাইনে আছেন — সংরক্ষিত PDF, দরূদ কাউন্টার, তাসবিহ, জিকির, হাদিস ও খোয়াবের তাবির অফলাইনে কাজ করে। লাইভ অডিও ও উচ্চতা দেখতে ইন্টারনেট প্রয়োজন।',
    onlineLabel: 'অনলাইন',
    offlineLabel: 'অফলাইন',

    continueJourney: 'আপনার যাত্রা অব্যাহত রাখুন',
    coreSections: 'মূল বিভাগসমূহ',
    journeySubtitle: 'জান্নাত কা সফরের প্রতিটি বিভাগে দ্রুত প্রবেশ।',
    homeTipLabel: 'পরামর্শ:',
    homeTipBody: 'অ্যাপ খোলার সাথে সাথে দরূদ শরীফ পাঠ করুন—আপনার গণনা এই ডিভাইসে সংরক্ষিত থাকে।',
    zikrCentralTitle: 'জিকরে মুস্তাফা ﷺ',
    zikrCentralKicker: 'কেন্দ্রীয় বিভাগ · সীরাত ও স্মরণ',
    zikrCentralDesc: 'সীরাত ও মোবারক জীবন · শানে মুস্তাফা ﷺ · দরূদ কর্নার · ১৬ আসমা-উন-নবী ﷺ',
    openZikrBtn: 'জিকরে মুস্তাফা ﷺ খুলুন',
    libraryTitle: 'আলা হযরত ও তাজুশ শরীয়াহ লাইব্রেরি',
    libraryKicker: 'বুজুর্গানে দ্বীন ও কিতাব',
    openLibraryBtn: 'লাইব্রেরি খুলুন',
    tabeerTitle: 'খোয়াবের তাবির',
    tabeerKicker: 'স্বপ্নের ইসলামী ব্যাখ্যা',
    tabeerDesc: 'ইবনে সিরীন ও নাবুলসীর নির্ভরযোগ্য সূত্রসহ উর্দু, হিন্দি ও ইংরেজিতে অনুসন্ধান করুন।',
    openTabeerBtn: 'তাবির খুলুন',

    elevationKicker: 'বিশ্ব উচ্চতা · সমুদ্রপৃষ্ঠ থেকে',
    elevationTitle: 'আপনার বর্তমান অবস্থান ও উচ্চতা',
    elevationMetersUnit: 'মিটার',
    elevationFeetUnit: 'ফুট',
    elevationRefresh: 'রিফ্রেশ',
    elevationDetecting: 'অবস্থান ও উচ্চতা নির্ণয় করা হচ্ছে…',
    elevationAutoGpsLabel: 'স্বয়ংক্রিয় GPS অবস্থান',
    elevationManualLabel: 'ম্যানুয়াল শহর নির্বাচন',
    elevationDeniedHint:
      'অবস্থানের অনুমতি দেওয়া হয়নি। যাচাইকৃত উচ্চতা দেখতে নিচে শহর নির্বাচন করুন।',
    elevationChooseCity: 'শহর নির্বাচন করুন',
    elevationOfflineNote:
      'অফলাইন: নির্বাচিত শহরের যাচাইকৃত উচ্চতা দেখানো হচ্ছে। লাইভ GPS উচ্চতার জন্য ইন্টারনেট সংযোগ দিন।',
    elevationSourceOpenMeteo: 'Open-Meteo DEM থেকে লাইভ উচ্চতা',
    elevationSourceDataset: 'যাচাইকৃত ভৌগোলিক তথ্য',

    tabZikr: 'জিকরে মুস্তাফা ﷺ',
    tabNaat: 'নাতে রাসূল ﷺ',
    tabDuas: 'দৈনিক দোয়া',
    tabHadees: 'হাদিস মুবারক',
    tabScholars: 'আলা হযরত লাইব্রেরি',
    tabCalendar: 'ইসলামী ক্যালেন্ডার',
    tabTabeer: 'খোয়াবের তাবির',
    tabSunnah: 'সুন্নাহ তালিকা',
    tabInstall: 'ইনস্টল ও শেয়ার',
    tabSettings: 'সেটিংস',
    tabPrivacy: 'গোপনীয়তা ও শর্তাবলী',
    naatHomeTitle: 'নাতে রাসূল ﷺ লাইব্রেরি',
    naatHomeKicker: 'পাকিস্তানি নাত খাঁ',
    naatHomeDesc: '১৯ জন পাকিস্তানি নাত খাঁ এবং ৪৭টি অনুমোদিত অডিও — ব্যাকগ্রাউন্ড প্লে, প্রিয় ও লাইসেন্সকৃত অফলাইন সেভসহ।',
    openNaatBtn: 'নাত লাইব্রেরি খুলুন',

    calendarKicker: 'ভারত ও সৌদি আরব হিজরি ক্যালেন্ডার',
    calendarIndiaLabel: 'ভারত · স্থানীয় চাঁদ দেখা',
    calendarIndiaSub: 'রুয়েতে হিলাল ভিত্তি',
    calendarSaudiLabel: 'সৌদি আরব · উম্মুল কুরা',
    calendarSaudiSub: 'মক্কা / রিয়াদ ক্যালেন্ডার',
    calendarGregorianLabel: 'খ্রিস্টাব্দ তারিখ',
    calendarGridToggle: 'ক্যালেন্ডার গ্রিড',
    calendarAdjustLabel: 'দিন সমন্বয়',
    calendarResetAdjust: 'রিসেট',
    calendarMoonNote:
      'দ্রষ্টব্য: হিজরি দিন সূর্যাস্ত থেকে শুরু হয় এবং স্থানীয় চাঁদ দেখার ঘোষণার ওপর নির্ভর করে। প্রয়োজনে +1 / -1 দিন বাটন ব্যবহার করুন।',
    calendarOccasionsMonth: 'এই মাসের গুরুত্বপূর্ণ দিন',
    calendarKeyDates: 'প্রধান ইসলামী তারিখসমূহ',

    tabeerPageKicker: 'নির্ভরযোগ্য ইসলামী স্বপ্ন ব্যাখ্যা',
    tabeerPageTitle: 'খোয়াবের তাবির',
    tabeerSearchPlaceholder: 'ইংরেজি, উর্দু বা হিন্দিতে স্বপ্নের প্রতীক খুঁজুন…',
    tabeerDisclaimerTitle: 'গুরুত্বপূর্ণ নির্দেশনা',
    tabeerDisclaimerBody:
      'স্বপ্নের ব্যাখ্যা আলেমদের নির্ভরযোগ্য দিকনির্দেশনা মাত্র, ভবিষ্যতের নিশ্চিত ভবিষ্যদ্বাণী নয়। সহীহ বুখারী অনুযায়ী ভালো স্বপ্ন আল্লাহর পক্ষ থেকে সুসংবাদ; অপছন্দনীয় স্বপ্ন দেখলে আল্লাহর আশ্রয় চান এবং কারো কাছে বলবেন না।',
    tabeerAllCategories: 'সব বিভাগ',
    tabeerAllLetters: 'সব',
    tabeerSourceLabel: 'সূত্র:',
    tabeerNoResults: 'আপনার অনুসন্ধানে কোনো প্রতীক পাওয়া যায়নি।',

    settingsHeading: 'সেটিংস ও স্থানীয় তথ্য',
    settingsSubtitle: 'থিম, ভাষা, ফন্ট সাইজ, আজান পছন্দ এবং লোকাল স্টোরেজ পরিচালনা করুন।',
    appearanceTitle: 'থিম / রঙ',
    appearanceSubtitle: 'লাইট, ডার্ক, পিওর ব্ল্যাক, হোয়াইট ও গোল্ড, রয়্যাল ব্লু বা কাস্টম রঙ বেছে নিন।',
    customAccentLabel: 'কাস্টম রঙ নির্বাচন',
    customBaseLight: 'হালকা পটভূমি',
    customBaseDark: 'গাঢ় পটভূমি',
    languageTitle: 'ভাষা (Language)',
    languageSubtitle: 'উর্দু ও আরবির জন্য সম্পূর্ণ ডান-থেকে-বাম (RTL) লেআউটসহ অনুবাদ।',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'পড়ার ফন্ট সাইজ',

    pdfSectionTitle: 'অনুমোদিত অফলাইন PDF লাইব্রেরি',
    pdfSaveOffline: 'অফলাইনে সংরক্ষণ',
    pdfSaving: 'সংরক্ষণ হচ্ছে…',
    pdfSavedOffline: 'অফলাইনে সংরক্ষিত',
    pdfOpenOffline: 'অফলাইন PDF পড়ুন',
    pdfOpenOnline: 'PDF খুলুন',
    pdfRemoveOffline: 'মুছুন',
    pdfOfflineUnavailable: 'অফলাইন — এই PDF ডাউনলোড করতে ইন্টারনেটে যুক্ত হন',
    pdfModalClose: 'বন্ধ করুন',
  },

  tr: {
    appName: 'MadinahVerse',
    greetingBase: 'Esselâmü Aleyküm',
    navHome: 'Ana Sayfa',
    navQuran: 'Kur’an',
    navWorship: 'İbadet',
    navExplore: 'Keşfet',
    settingsLabel: 'Ayarlar',
    backLabel: 'Geri',
    toLabel: 'Önceki:',
    offlineBanner:
      'Çevrimdışısınız — kayıtlı PDF’ler, Salavat sayacı, Tesbih, Zikir, Hadis ve Rüya Tabirleri çevrimdışı çalışır. Canlı ses ve canlı yükseklik ölçümü internet gerektirir.',
    onlineLabel: 'Çevrimiçi',
    offlineLabel: 'Çevrimdışı',

    continueJourney: 'Yolculuğuna Devam Et',
    coreSections: 'Ana Bölümler',
    journeySubtitle: 'Jannat Ka Safar içindeki tüm bölümlere hızlı erişim.',
    homeTipLabel: 'İpucu:',
    homeTipBody: 'Uygulamayı her açtığınızda Salavat getirin; sayacınız cihazınızda saklanır.',
    zikrCentralTitle: 'Zikr-i Mustafa ﷺ',
    zikrCentralKicker: 'Ana Bölüm · Siyer ve Zikir',
    zikrCentralDesc: 'Siyer-i Nebi · Şân-ı Mustafa ﷺ · Salavat Köşesi · 16 Esma-ün Nebi ﷺ',
    openZikrBtn: 'Zikr-i Mustafa ﷺ Aç',
    libraryTitle: 'Âlâ Hazret ve Tâcü’ş-Şerîa Kütüphanesi',
    libraryKicker: 'İslam Âlimleri ve Eserler',
    openLibraryBtn: 'Kütüphaneyi Aç',
    tabeerTitle: 'Rüya Tabirleri',
    tabeerKicker: 'Klasik İslami Tabirler',
    tabeerDesc: 'İbn Sîrîn ve Nablusî kaynaklarıyla Urduca, Hintçe ve İngilizce rüya sembollerini arayın.',
    openTabeerBtn: 'Tabirleri Aç',

    elevationKicker: 'Dünya Rakımı · Deniz Seviyesinden',
    elevationTitle: 'Mevcut Konum ve Rakım',
    elevationMetersUnit: 'metre',
    elevationFeetUnit: 'fit',
    elevationRefresh: 'Yenile',
    elevationDetecting: 'Konum ve rakım belirleniyor…',
    elevationAutoGpsLabel: 'Otomatik GPS Konumu',
    elevationManualLabel: 'Manuel Şehir Seçimi',
    elevationDeniedHint:
      'Konum izni verilmedi. Doğrulanmış rakımı görmek için aşağıdan şehir seçin.',
    elevationChooseCity: 'Şehir Seç',
    elevationOfflineNote:
      'Çevrimdışı: seçilen şehir için doğrulanmış rakım gösteriliyor. Canlı GPS rakımı için bağlanın.',
    elevationSourceOpenMeteo: 'Open-Meteo DEM canlı rakım',
    elevationSourceDataset: 'Doğrulanmış coğrafi veri',

    tabZikr: 'Zikr-i Mustafa ﷺ',
    tabNaat: 'Naat-ı Resûl ﷺ',
    tabDuas: 'Günlük Dualar',
    tabHadees: 'Hadis-i Şerifler',
    tabScholars: 'Âlimler Kütüphanesi',
    tabCalendar: 'Hicri Takvim',
    tabTabeer: 'Rüya Tabirleri',
    tabSunnah: 'Sünnet Listesi',
    tabInstall: 'Yükle ve Paylaş',
    tabSettings: 'Ayarlar',
    tabPrivacy: 'Gizlilik ve Koşullar',
    naatHomeTitle: 'Naat-ı Resûl ﷺ Kütüphanesi',
    naatHomeKicker: 'Pakistanlı Naat Okuyucuları',
    naatHomeDesc: '19 Pakistanlı okuyucu ve 47 lisanslı kayıt — arka plan çalma, favoriler ve izinli çevrimdışı indirme.',
    openNaatBtn: 'Naat Kütüphanesini Aç',

    calendarKicker: 'Hindistan ve Suudi Arabistan Hicri Takvimi',
    calendarIndiaLabel: 'Hindistan · Yerel Hilal Gözlemi',
    calendarIndiaSub: 'Ru’yet-i Hilal esası',
    calendarSaudiLabel: 'Suudi Arabistan · Ümmü’l-Kurâ',
    calendarSaudiSub: 'Mekke / Riyad takvimi',
    calendarGregorianLabel: 'Miladi Tarih',
    calendarGridToggle: 'Takvim Görünümü',
    calendarAdjustLabel: 'Gün Ayarı',
    calendarResetAdjust: 'Sıfırla',
    calendarMoonNote:
      'Not: Hicri günler gün batımında başlar ve yerel hilal gözlem duyurularına bağlıdır. Gerektiğinde +1 / -1 gün düğmelerini kullanın.',
    calendarOccasionsMonth: 'Bu Aydaki Önemli Günler',
    calendarKeyDates: 'Önemli İslami Tarihler',

    tabeerPageKicker: 'Klasik İslami Rüya Rehberi',
    tabeerPageTitle: 'Rüya Tabirleri',
    tabeerSearchPlaceholder: 'İngilizce, Urduca veya Hintçe rüya ara…',
    tabeerDisclaimerTitle: 'Önemli Hatırlatma',
    tabeerDisclaimerBody:
      'Rüya tabiri klasik âlimlerin rehberliğidir; geleceğin kesin bir öngörüsü değildir. Sahih-i Buhari’ye göre güzel rüya Allah’tan bir müjdedir; rahatsız edici rüyada Allah’a sığının ve paylaşmayın.',
    tabeerAllCategories: 'Tüm Kategoriler',
    tabeerAllLetters: 'Tümü',
    tabeerSourceLabel: 'Kaynak:',
    tabeerNoResults: 'Aramanızla eşleşen rüya sembolü bulunamadı.',

    settingsHeading: 'Ayarlar ve Yerel Veriler',
    settingsSubtitle: 'Tema, dil, yazı boyutu, ezan tercihleri ve tarayıcı verilerini yönetin.',
    appearanceTitle: 'Görünüm / Tema',
    appearanceSubtitle: 'Açık, Koyu, Saf Siyah, Beyaz ve Altın, Kraliyet Mavisi veya Özel Renk seçin.',
    customAccentLabel: 'Özel Vurgu Rengi',
    customBaseLight: 'Açık Zemin',
    customBaseDark: 'Koyu Zemin',
    languageTitle: 'Dil (Language)',
    languageSubtitle: 'Urduca ve Arapça için tam sağdan sola (RTL) düzen desteği.',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'Okuma Yazı Boyutu',

    pdfSectionTitle: 'Çevrimdışı PDF Kütüphanesi',
    pdfSaveOffline: 'Çevrimdışı Kaydet',
    pdfSaving: 'Kaydediliyor…',
    pdfSavedOffline: 'Çevrimdışı Kayıtlı',
    pdfOpenOffline: 'Çevrimdışı PDF Aç',
    pdfOpenOnline: 'PDF Aç',
    pdfRemoveOffline: 'Kaldır',
    pdfOfflineUnavailable: 'Çevrimdışı — bu PDF’yi indirmek için internete bağlanın',
    pdfModalClose: 'Kapat',
  },

  id: {
    appName: 'MadinahVerse',
    greetingBase: 'Assalamu’alaikum',
    navHome: 'Beranda',
    navQuran: 'Al-Qur’an',
    navWorship: 'Ibadah',
    navExplore: 'Jelajah',
    settingsLabel: 'Pengaturan',
    backLabel: 'Kembali',
    toLabel: 'Ke',
    offlineBanner:
      'Anda sedang offline — PDF tersimpan, penghitung Shalawat, Tasbih, Zikir, Hadits, dan Tafsir Mimpi tetap berfungsi offline. Audio streaming dan ketinggian langsung memerlukan internet.',
    onlineLabel: 'Online',
    offlineLabel: 'Offline',

    continueJourney: 'Lanjutkan Perjalanan Anda',
    coreSections: 'Bagian Utama',
    journeySubtitle: 'Akses cepat ke setiap fitur ibadah di Jannat Ka Safar.',
    homeTipLabel: 'Tips:',
    homeTipBody: 'Bacalah Shalawat setiap membuka aplikasi—hitungan Anda tersimpan aman di perangkat ini.',
    zikrCentralTitle: 'Zikr-e-Mustafa ﷺ',
    zikrCentralKicker: 'Fitur Utama · Sirah & Zikir',
    zikrCentralDesc: 'Sirah Nabawiyah · Kemuliaan Nabi ﷺ · Sudut Shalawat · 16 Asma-un-Nabi ﷺ',
    openZikrBtn: 'Buka Zikr-e-Mustafa ﷺ',
    libraryTitle: 'Perpustakaan Aala Hazrat & Tajush Shariah',
    libraryKicker: 'Karya Ulama & Kitab',
    openLibraryBtn: 'Buka Perpustakaan',
    tabeerTitle: 'Khwabon Ki Tabeer',
    tabeerKicker: 'Panduan Tafsir Mimpi',
    tabeerDesc: 'Cari simbol mimpi dalam bahasa Urdu, Hindi & Inggris dengan rujukan Ibnu Sirin & An-Nabulsi.',
    openTabeerBtn: 'Buka Tafsir Mimpi',

    elevationKicker: 'Ketinggian Dunia · Di Atas Permukaan Laut',
    elevationTitle: 'Lokasi & Ketinggian Anda Saat Ini',
    elevationMetersUnit: 'meter',
    elevationFeetUnit: 'kaki',
    elevationRefresh: 'Segarkan',
    elevationDetecting: 'Mendeteksi lokasi & ketinggian…',
    elevationAutoGpsLabel: 'Lokasi GPS Otomatis',
    elevationManualLabel: 'Pilih Kota Manual',
    elevationDeniedHint:
      'Izin lokasi ditolak. Pilih kota di bawah ini untuk melihat ketinggian terverifikasi.',
    elevationChooseCity: 'Pilih Kota Dunia',
    elevationOfflineNote:
      'Offline: menampilkan data ketinggian terverifikasi untuk kota terpilih. Hubungkan internet untuk GPS langsung.',
    elevationSourceOpenMeteo: 'Ketinggian langsung via Open-Meteo DEM',
    elevationSourceDataset: 'Dataset geografis terverifikasi',

    tabZikr: 'Zikr-e-Mustafa ﷺ',
    tabNaat: 'Naat-e-Rasool ﷺ',
    tabDuas: 'Doa Harian',
    tabHadees: 'Hadits',
    tabScholars: 'Perpustakaan Ulama',
    tabCalendar: 'Kalender Hijriah',
    tabTabeer: 'Tafsir Mimpi',
    tabSunnah: 'Daftar Sunnah',
    tabInstall: 'Pasang & Bagikan',
    tabSettings: 'Pengaturan',
    tabPrivacy: 'Privasi & Ketentuan',
    naatHomeTitle: 'Pustaka Naat-e-Rasool ﷺ',
    naatHomeKicker: 'Pelantun Naat Pakistan',
    naatHomeDesc: '19 pelantun Naat Pakistan & 47 rekaman berlisensi dengan pemutaran latar, Favorit & simpan offline resmi.',
    openNaatBtn: 'Buka Pustaka Naat',

    calendarKicker: 'Kalender Hijriah India & Arab Saudi',
    calendarIndiaLabel: 'India · Rukyatul Hilal Lokal',
    calendarIndiaSub: 'Penanggalan rukyat lokal',
    calendarSaudiLabel: 'Arab Saudi · Umm al-Qura',
    calendarSaudiSub: 'Kalender Makkah / Riyadh',
    calendarGregorianLabel: 'Tanggal Masehi',
    calendarGridToggle: 'Tampilan Kalender',
    calendarAdjustLabel: 'Atur Hari',
    calendarResetAdjust: 'Reset',
    calendarMoonNote:
      'Catatan: Tanggal Hijriah dimulai saat matahari terbenam dan bergantung pada pengumuman rukyatul hilal setempat. Gunakan tombol +1 / -1 hari bila diperlukan.',
    calendarOccasionsMonth: 'Momen Bulan Ini',
    calendarKeyDates: 'Tanggal Penting Islam',

    tabeerPageKicker: 'Panduan Tafsir Mimpi Klasik',
    tabeerPageTitle: 'Khwabon Ki Tabeer',
    tabeerSearchPlaceholder: 'Cari mimpi dalam Inggris, Urdu, atau Hindi…',
    tabeerDisclaimerTitle: 'Catatan Penting',
    tabeerDisclaimerBody:
      'Tafsir mimpi merupakan panduan ilmiah klasik dan bahan renungan—bukan ramalan pasti masa depan. Menurut Shahih al-Bukhari, mimpi baik adalah kabar gembira dari Allah; jika mimpi buruk, mohonlah perlindungan kepada Allah dan jangan menceritakannya.',
    tabeerAllCategories: 'Semua Kategori',
    tabeerAllLetters: 'Semua',
    tabeerSourceLabel: 'Referensi:',
    tabeerNoResults: 'Tidak ada simbol mimpi yang cocok.',

    settingsHeading: 'Pengaturan & Data Lokal',
    settingsSubtitle: 'Atur tema, bahasa, ukuran teks, preferensi Azan, dan penyimpanan lokal.',
    appearanceTitle: 'Tampilan / Tema',
    appearanceSubtitle: 'Pilih Terang, Gelap, Hitam Murni, Putih & Emas, Biru Kerajaan, atau Warna Kustom.',
    customAccentLabel: 'Warna Aksen Kustom',
    customBaseLight: 'Latar Terang',
    customBaseDark: 'Latar Gelap',
    languageTitle: 'Bahasa (Language)',
    languageSubtitle: 'Terjemahan lengkap dengan tata letak kanan-ke-kiri (RTL) untuk Urdu & Arab.',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'Ukuran Teks Bacaan',

    pdfSectionTitle: 'Perpustakaan PDF Offline',
    pdfSaveOffline: 'Simpan Offline',
    pdfSaving: 'Menyimpan…',
    pdfSavedOffline: 'Tersimpan Offline',
    pdfOpenOffline: 'Baca PDF Offline',
    pdfOpenOnline: 'Buka PDF',
    pdfRemoveOffline: 'Hapus',
    pdfOfflineUnavailable: 'Offline — sambungkan internet untuk mengunduh PDF ini',
    pdfModalClose: 'Tutup Pembaca',
  },

  fr: {
    appName: 'MadinahVerse',
    greetingBase: 'As-salâmou alaykoum',
    navHome: 'Accueil',
    navQuran: 'Coran',
    navWorship: 'Adoration',
    navExplore: 'Explorer',
    settingsLabel: 'Paramètres',
    backLabel: 'Retour',
    toLabel: 'Vers',
    offlineBanner:
      'Vous êtes hors ligne — les PDF enregistrés, le compteur de Salawat, le Tasbih, le Zikr, les Hadiths et l’interprétation des rêves restent disponibles hors ligne.',
    onlineLabel: 'En ligne',
    offlineLabel: 'Hors ligne',

    continueJourney: 'Poursuivre votre cheminement',
    coreSections: 'Sections principales',
    journeySubtitle: 'Accès rapide à chaque espace spirituel de Jannat Ka Safar.',
    homeTipLabel: 'Conseil :',
    homeTipBody: 'Envoyez des salutations sur le Prophète ﷺ à chaque ouverture ; le compteur est enregistré localement.',
    zikrCentralTitle: 'Zikr-e-Mustafa ﷺ',
    zikrCentralKicker: 'Espace central · Sîrah et évocation',
    zikrCentralDesc: 'Sîrah bénie · Vertus du Prophète ﷺ · Coin Salawat · 16 Asma-un-Nabi ﷺ',
    openZikrBtn: 'Ouvrir Zikr-e-Mustafa ﷺ',
    libraryTitle: 'Bibliothèque Aala Hazrat & Tajush Shariah',
    libraryKicker: 'Savants et ouvrages classiques',
    openLibraryBtn: 'Ouvrir la bibliothèque',
    tabeerTitle: 'Khwabon Ki Tabeer',
    tabeerKicker: 'Interprétation des rêves',
    tabeerDesc: 'Recherchez en ourdou, hindi et anglais avec les références classiques d’Ibn Sîrîn et d’An-Nabulsi.',
    openTabeerBtn: 'Ouvrir Tabeer',

    elevationKicker: 'Altitude mondiale · Au-dessus du niveau de la mer',
    elevationTitle: 'Votre position et altitude actuelles',
    elevationMetersUnit: 'mètres',
    elevationFeetUnit: 'pieds',
    elevationRefresh: 'Actualiser',
    elevationDetecting: 'Détection de la position et de l’altitude…',
    elevationAutoGpsLabel: 'Position GPS automatique',
    elevationManualLabel: 'Sélection manuelle de ville',
    elevationDeniedHint:
      'Autorisation de localisation refusée. Choisissez une ville ci-dessous pour afficher l’altitude vérifiée.',
    elevationChooseCity: 'Choisir une ville',
    elevationOfflineNote:
      'Hors ligne : affichage de l’altitude vérifiée pour la ville choisie. Connectez-vous pour le GPS en direct.',
    elevationSourceOpenMeteo: 'Altitude en direct via Open-Meteo DEM',
    elevationSourceDataset: 'Jeu de données géographiques vérifié',

    tabZikr: 'Zikr-e-Mustafa ﷺ',
    tabNaat: 'Naat-e-Rasool ﷺ',
    tabDuas: 'Invocations',
    tabHadees: 'Hadiths',
    tabScholars: 'Bibliothèque des savants',
    tabCalendar: 'Calendrier hégirien',
    tabTabeer: 'Interprétation des rêves',
    tabSunnah: 'Sounnah quotidienne',
    tabInstall: 'Installer et partager',
    tabSettings: 'Paramètres',
    tabPrivacy: 'Confidentialité et conditions',
    naatHomeTitle: 'Bibliothèque Naat-e-Rasool ﷺ',
    naatHomeKicker: 'Récitateurs pakistanais de Naat',
    naatHomeDesc: '19 récitateurs pakistanais et 47 enregistrements autorisés avec lecture en arrière-plan, favoris et sauvegarde hors ligne.',
    openNaatBtn: 'Ouvrir les Naats',

    calendarKicker: 'Calendrier hégirien Inde & Arabie saoudite',
    calendarIndiaLabel: 'Inde · Observation lunaire locale',
    calendarIndiaSub: 'Base Ruet-e-Hilal',
    calendarSaudiLabel: 'Arabie saoudite · Umm al-Qura',
    calendarSaudiSub: 'Calendrier La Mecque / Riyad',
    calendarGregorianLabel: 'Date grégorienne',
    calendarGridToggle: 'Grille du calendrier',
    calendarAdjustLabel: 'Ajuster le jour',
    calendarResetAdjust: 'Réinitialiser',
    calendarMoonNote:
      'Note : Les jours islamiques commencent au coucher du soleil et dépendent de l’observation locale du croissant. Utilisez +1 / -1 jour si nécessaire.',
    calendarOccasionsMonth: 'Événements du mois',
    calendarKeyDates: 'Dates islamiques clés',

    tabeerPageKicker: 'Guide classique d’interprétation des rêves',
    tabeerPageTitle: 'Khwabon Ki Tabeer',
    tabeerSearchPlaceholder: 'Rechercher en anglais, ourdou ou hindi…',
    tabeerDisclaimerTitle: 'Note importante',
    tabeerDisclaimerBody:
      'L’interprétation des rêves (Tabeer) offre une orientation tirée des savants classiques et non une prédiction certaine de l’avenir. Selon Sahih al-Bukhari, le bon rêve est une bonne nouvelle d’Allah ; face à un rêve troublant, cherchez refuge auprès d’Allah et ne le racontez pas.',
    tabeerAllCategories: 'Toutes les catégories',
    tabeerAllLetters: 'Tout',
    tabeerSourceLabel: 'Référence :',
    tabeerNoResults: 'Aucun symbole ne correspond à votre recherche.',

    settingsHeading: 'Paramètres et données locales',
    settingsSubtitle: 'Choisissez le thème, la langue, la taille du texte, l’Azan et le stockage local.',
    appearanceTitle: 'Apparence / Thème',
    appearanceSubtitle: 'Clair, Sombre, Noir pur, Blanc et Or, Bleu royal ou Couleur personnalisée.',
    customAccentLabel: 'Couleur d’accent personnalisée',
    customBaseLight: 'Fond clair',
    customBaseDark: 'Fond sombre',
    languageTitle: 'Langue (Language)',
    languageSubtitle: 'Interface multilingue complète avec prise en charge RTL pour l’ourdou et l’arabe.',
    languageRtlBadge: 'RTL',
    fontSizeTitle: 'Taille du texte',

    pdfSectionTitle: 'Bibliothèque PDF hors ligne',
    pdfSaveOffline: 'Enregistrer hors ligne',
    pdfSaving: 'Enregistrement…',
    pdfSavedOffline: 'Enregistré hors ligne',
    pdfOpenOffline: 'Lire le PDF hors ligne',
    pdfOpenOnline: 'Ouvrir le PDF',
    pdfRemoveOffline: 'Supprimer',
    pdfOfflineUnavailable: 'Hors ligne — connectez-vous pour télécharger ce PDF',
    pdfModalClose: 'Fermer le lecteur',
  },
};
