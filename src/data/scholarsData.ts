export interface BookChapter {
  id: string;
  chapterLabel: string;
  title: string;
  arabicOrUrdu: string;
  transliteration?: string;
  translation: string;
  note?: string;
}

export interface ScholarBook {
  id: string;
  title: string;
  arabicOrUrduTitle: string;
  category: string;
  language: string;
  yearOrPeriod: string;
  editionInfo: string;
  sourceAuthorization: string;
  externalFreeUrl: string;
  externalSourceLabel: string;
  description: string;
  summary: string;
  chapters: BookChapter[];
}

export interface ScholarProfile {
  id: 'aala-hazrat' | 'tajush-shariah';
  shortName: string;
  name: string;
  title: string;
  arabicHonorific: string;
  lifespan: string;
  birthplace: string;
  biography: string;
  contributionsTitle: string;
  contributions: string[];
  quotes: string[];
  books: ScholarBook[];
}

export const SCHOLARS_DATA: ScholarProfile[] = [
  {
    id: 'aala-hazrat',
    shortName: 'Aala Hazrat',
    name: 'Imam Ahmad Raza Khan (Aala Hazrat)',
    title: 'Mujaddid & Imam-e-Ahle Sunnat',
    arabicHonorific: 'أَعْلَىٰ حَضْرَت إِمَام أَحْمَد رَضَا خَان رَحْمَةُ اللَّهِ عَلَيْهِ',
    lifespan: '1856–1921 CE · 1272–1340 AH',
    birthplace: 'Bareilly Sharif, Uttar Pradesh, India',
    biography:
      'Imam Ahmad Raza Khan al-Qadiri al-Barakati (rahmatullahi alayh), universally revered as Aala Hazrat, was born in Bareilly Sharif on 10 Shawwal 1272 AH (14 June 1856). Recognized by leading scholars of Makkah, Madinah, and South Asia as the Mujaddid (reviver) of the 14th Islamic century, he mastered over fifty classical and rational sciences including Tafsir, Hadith, Usul al-Fiqh, astronomy, and mathematics, authoring more than a thousand books and treatises centered on unwavering reverence for Allah and His Beloved Messenger ﷺ.',
    contributionsTitle: 'Key Scholarly Contributions',
    contributions: [
      'Authored Kanzul Iman, the landmark Urdu Quran translation prized for theological precision and Prophetic reverence.',
      'Compiled Fatawa Razawiyyah (Al-Ataya an-Nabawiyyah), a 30-volume encyclopedia of Hanafi jurisprudence and legal verdicts.',
      'Composed Hadaeq-e-Bakhshish, shaping South Asian devotional Naat literature including the iconic Salaam "Mustafa Jaan-e-Rehmat Pe Lakhon Salaam".',
      'Defended classical Ahlus Sunnah wal Jama’ah creed across Makkah, Madinah, and India through works such as Tamheed-e-Iman and Al-Daulat-ul-Makkiyah.',
    ],
    quotes: [
      'True faith is anchored in utmost love and reverence for Allah and His Beloved Messenger ﷺ.',
      'Knowledge without adherence to the Shari’ah is a veil; knowledge lived with sincerity is light.',
      'Guard the respect of the Prophet ﷺ in every word, thought, and action.',
      'When your heart turns toward Madinah with sincerity, every difficulty becomes a path of mercy.',
    ],
    books: [
      {
        id: 'kanzul-iman',
        title: 'Kanzul Iman fi Tarjumatil Quran',
        arabicOrUrduTitle: 'کنز الایمان فی ترجمۃ القرآن',
        category: 'Quran Translation',
        language: 'Urdu',
        yearOrPeriod: '1911 CE · 1330 AH',
        editionInfo: 'Complete 30-Para Study Guide · Public Domain Classical Edition',
        sourceAuthorization:
          'Public Domain (1911) · Openly Authorized Free Islamic Study Edition',
        externalFreeUrl:
          'https://archive.org/details/al-quran-ul-kareem-tarjuma-kanzul-iman-tafseer-khazain-ul-irfan-ma-ifadaat-o-izafaat_202512',
        externalSourceLabel: 'Open Complete Edition on Internet Archive (Free)',
        description:
          'Completed in 1911, Kanzul Iman ("The Treasure of Faith") is one of the most widely studied Urdu translations of the Holy Quran, prized for preserving divine transcendence and Prophetic reverence across all 114 Surahs.',
        summary:
          'Dictated from memory in serene devotion to his student Sadr-ul-Afazil Allama Naeemuddin Muradabadi (who authored the companion Tafsir Khazain-ul-Irfan), Kanzul Iman renders every verse faithfully in light of classical Tafsir without diminishing Allah’s majesty or the honor of His Prophets.',
        chapters: [
          {
            id: 'kanz-ch1',
            chapterLabel: 'Section 1 · Surah Al-Fatihah (1:1–7)',
            title: 'Opening Praise, Divine Sovereignty & Straight Path',
            arabicOrUrdu:
              'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے ۝ سب خوبیاں اللہ کو جو مالک سارے جہان والوں کا ۝ بہت مہربان رحمت والا ۝ روزِ جزا کا مالک ۝ ہم تجھی کو پوجیں اور تجھی سے مدد چاہیں ۝ ہمیں سیدھا راستہ چلا ۝ راستہ ان کا جن پر تو نے احسان کیا، نہ ان کا جن پر غضب ہوا اور نہ بہکے ہوؤں کا',
            transliteration:
              'Shuru Allah ke naam se jo bada meherbaan nihayat rehem wala hai. Sab khoobiyan Allah ko jo maalik saare jahaan walon ka. Bahut meherbaan rehmat wala. Roz-e-jaza ka maalik. Hum tujhi ko poojein aur tujhi se madad chaahein. Hamein seedha rasta chala; rasta un ka jin par Tu ne ehsaan kiya, na un ka jin par ghazab hua aur na behke huon ka.',
            translation:
              'In the name of Allah, the Most Affectionate, the Most Merciful. All praise belongs to Allah, Sovereign Lord of all the worlds; the Most Affectionate, the Most Merciful; Master of the Day of Judgment. You alone do we worship and from You alone do we seek aid. Guide us upon the straight path—the path of those whom You have favored, not of those who earned wrath nor of those who went astray.',
            note: 'Aala Hazrat renders "Rabb" as Maalik (Sovereign Sustainer), immediately establishing Allah’s absolute lordship over every realm.',
          },
          {
            id: 'kanz-ch2',
            chapterLabel: 'Section 2 · Ayat al-Kursi (2:255)',
            title: 'The Verse of the Throne & Eternal Knowledge',
            arabicOrUrdu:
              'اللہ ہے جس کے سوا کوئی معبود نہیں، وہ آپ زندہ اور اوروں کا قائم رکھنے والا، اسے نہ اونگھ آئے نہ نیند، اسی کا ہے جو کچھ آسمانوں میں ہے اور جو کچھ زمین میں ہے، وہ کون ہے جو اس کے یہاں سفارش کرے بے اس کے حکم کے، جانتا ہے جو کچھ ان کے آگے ہے اور جو کچھ ان کے پیچھے ہے',
            transliteration:
              'Allah hai jis ke siwa koi ma’bood nahin; Woh aap zinda aur auron ka qaaim rakhne wala; Use na oongh aaye na neend. Usi ka hai jo kuch aasmaanon mein hai aur jo kuch zameen mein hai. Woh kaun hai jo Us ke yahaan sifaarish kare be Us ke hukm ke.',
            translation:
              'Allah is He besides whom none is worthy of worship—the Ever-Living, Sustainer of all creation. Neither slumber nor sleep overtakes Him. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His leave? He knows what lies ahead of them and what lies behind them, and they encompass nothing of His knowledge except what He wills.',
            note: 'Clarifies both absolute Tawheed and lawful intercession granted strictly by Allah’s permission.',
          },
          {
            id: 'kanz-ch3',
            chapterLabel: 'Section 3 · Surah Al-Ahzab (33:45–46 & 33:56)',
            title: 'Prophetic Mission & Command of Salawat',
            arabicOrUrdu:
              'اے غیب کی خبریں بتانے والے (نبی) بے شک ہم نے تمہیں بھیجا حاضر و ناظر اور خوشخبری دیتا اور ڈر سناتا ۝ اور بے شک اللہ اور اس کے فرشتے درود بھیجتے ہیں اس غیب بتانے والے (نبی) پر، اے ایمان والو! ان پر درود اور خوب سلام بھیجو',
            transliteration:
              'Aye ghaib ki khabrein batane wale Nabi! Beshak Hum ne tumhein bheja haazir-o-naazir aur khushkhabri deta aur darr sunata. Aur beshak Allah aur Us ke farishte durood bhejte hain is ghaib batane wale Nabi par; aye imaan walo! Un par durood aur khoob salaam bhejo.',
            translation:
              'O Prophet, conveyor of the unseen tidings, We have indeed sent you as an observing witness, bearer of glad tidings, and warner. Indeed Allah and His angels send blessings upon the Prophet; O believers, send blessings and abundant salutations upon him.',
            note: 'Explains why sending Durood-o-Salaam with devotion is a direct Quranic command shared with the angels.',
          },
          {
            id: 'kanz-ch4',
            chapterLabel: 'Section 4 · Surah Al-Hujurat (49:2–3)',
            title: 'Etiquette & Respect Before the Prophet ﷺ',
            arabicOrUrdu:
              'اے ایمان والو اپنی آوازیں اونچی نہ کرو اس غیب بتانے والے (نبی) کی آواز سے اور ان کے حضور بات چلا کر نہ کہو جیسے آپس میں ایک دوسرے کے سامنے چلاتے ہو کہ کہیں تمہارے عمل اکارت نہ ہو جائیں اور تمہیں خبر نہ ہو',
            transliteration:
              'Aye imaan walo! Apni aawaazein oonchi na karo is ghaib batane wale Nabi ki aawaaz se aur un ke huzoor baat chilla kar na kaho jaise aapas mein ek doosre ke saamne chillaate ho, ke kaheen tumhare a’maal akaarat na ho jaayein.',
            translation:
              'O believers, do not raise your voices above the voice of the Prophet, nor speak loudly before him as you shout to one another, lest your good deeds be rendered void while you remain unaware.',
            note: 'Serves as the Quranic foundation for lifelong adab toward the Messenger of Allah ﷺ.',
          },
          {
            id: 'kanz-ch5',
            chapterLabel: 'Section 5 · Surah Ad-Duha (93:1–11)',
            title: 'Comfort, Divine Bestowal & Gratitude',
            arabicOrUrdu:
              'چاشت کی قسم اور رات کی جب چھا جائے، تمہارے رب نے تمہیں نہ چھوڑا اور نہ مکروہ جانا ۝ اور بے شک عنقریب تمہارا رب تمہیں اتنا دے گا کہ تم راضی ہو جاؤ گے',
            transliteration:
              'Chaasht ki qasam aur raat ki jab chha jaaye. Tumhare Rabb ne tumhein na chhoda aur na makrooh jaana. Aur beshak anqareeb tumhara Rabb tumhein itna dega ke tum raazi ho jaoge.',
            translation:
              'By the morning brightness and by the night when it grows still, your Lord has neither forsaken you nor is displeased with you. And surely soon your Lord shall bestow upon you so abundantly that you will be well pleased.',
            note: 'Highlights Allah’s promise of grand intercession (Shafa’at al-Kubra) until His Beloved ﷺ is pleased.',
          },
          {
            id: 'kanz-ch6',
            chapterLabel: 'Section 6 · Principles of Translation',
            title: 'Methodology Preserving Divine Majesty & Clarity',
            arabicOrUrdu:
              'ترجمۂ قرآن میں لفظی جمود کے بجائے مرادِ الٰہی اور ادبِ نبوی ﷺ کی رعایت لازم ہے',
            transliteration:
              'Tarjuma-e-Quran mein lafzi jumood ke bajaaye muraad-e-Ilahi aur adab-e-Nabawi ﷺ ki ri’ayat laazim hai.',
            translation:
              'Translating the Holy Quran demands fidelity to the intended meaning attested by authentic Tafsir alongside reverence for Divine attributes and Prophetic honor—avoiding ambiguous wording that could mislead everyday readers.',
            note: 'Accompanied by Khazain-ul-Irfan for cross-referencing every verse with classical Sunni exegetes.',
          },
        ],
      },
      {
        id: 'hadaeq-e-bakhshish',
        title: 'Hadaeq-e-Bakhshish',
        arabicOrUrduTitle: 'حدائقِ بخشش',
        category: 'Naat & Kalam',
        language: 'Urdu · Arabic · Persian',
        yearOrPeriod: '1907–1921 CE',
        editionInfo: '3 Complete Volumes · Full Study Anthology & Couplets',
        sourceAuthorization:
          'Public Domain (1921) · Freely Distributed Devotional Anthology',
        externalFreeUrl:
          'https://archive.org/details/HadaiqEBakhshishEnglishByMuhammadShakeelQadriRazavi',
        externalSourceLabel: 'Open Complete Translation on Internet Archive (Free)',
        description:
          'The celebrated three-volume anthology of Hamd, Naat, Salaam, and Manqabat poetry written by Imam Ahmad Raza Khan across Urdu, Arabic, and Persian, blending Quranic verses and Hadith into refined classical verse.',
        summary:
          'Volume 1 and 2 were compiled during his lifetime (1325 AH), followed posthumously by Volume 3. Every couplet honors strict Shari’ah boundaries while igniting love for Allah and His Messenger ﷺ.',
        chapters: [
          {
            id: 'hadaeq-ch1',
            chapterLabel: 'Volume 1 · Opening Naat',
            title: 'Sab Se Awla-o-Aala Hamara Nabi ﷺ',
            arabicOrUrdu:
              'سب سے اولیٰ و اعلیٰ ہمارا نبی • سب سے بالا و والا ہمارا نبی\nخلق سے اولیا، اولیا سے رسل • اور رسولوں سے اعلیٰ ہمارا نبی\nغم زدوں کو رضا مژدہ دیجے کہ ہے • بیکسوں کا سہارا ہمارا نبی',
            transliteration:
              'Sab se awla-o-aala hamara Nabi • Sab se baala-o-waala hamara Nabi\nKhalq se awliya, awliya se rusul • Aur rasoolon se aala hamara Nabi\nGham-zadon ko Raza muzhda deeje ke hai • Bekason ka sahaara hamara Nabi',
            translation:
              'Most exalted and supreme of all is our Prophet ﷺ; loftiest and most noble is our Prophet ﷺ. Above creation stand the saints, above saints the Messengers, and above all Messengers is our Prophet ﷺ. O Raza, give glad tidings to the sorrowful: the support of the helpless is our Prophet ﷺ.',
            note: 'Establishes the hierarchy of Prophetic eminence under Allah’s sovereignty.',
          },
          {
            id: 'hadaeq-ch2',
            chapterLabel: 'Volume 1 · Yaad-e-Madinah',
            title: 'Wah Kya Jood-o-Karam Hai Shah-e-Batha Tera',
            arabicOrUrdu:
              'واہ کیا جود و کرم ہے شہِ بطحا تیرا • نہیں سنتا ہی نہیں مانگنے والا تیرا\nمیں تو مالک ہی کہوں گا کہ ہو مالک کے حبیب • یعنی محبوب و محب میں نہیں میرا تیرا\nتیرے ٹکڑوں پہ پلے غیر کی ٹھوکر پہ نہ ڈال • جھڑکیاں کھائیں کہاں چھوڑ کے صدقہ تیرا',
            transliteration:
              'Waah kya jood-o-karam hai Shah-e-Batha tera • Nahin sunta hi nahin maangne wala tera\nMain to Maalik hi kahoonga ke ho Maalik ke Habeeb • Yaani mehboob-o-muhibb mein nahin mera tera',
            translation:
              'How wondrous is your generosity and grace, O Sovereign of Batha (Makkah) ﷺ; one who asks at your threshold never hears a refusal. I call you master only as the Beloved of the Sovereign Lord, for between the Beloved and the Lover there is complete harmony of will.',
            note: 'Clarifies in eloquent verse that all Prophetic grace flows solely by Allah’s bestowal.',
          },
          {
            id: 'hadaeq-ch3',
            chapterLabel: 'Volume 2 · Historic Salaam',
            title: 'Mustafa Jaan-e-Rehmat Pe Lakhon Salaam',
            arabicOrUrdu:
              'مصطفیٰ جانِ رحمت پہ لاکھوں سلام • شمعِ بزمِ ہدایت پہ لاکھوں سلام\nمہرِ چرخِ نبوت پہ روشن درود • گلِ باغِ رسالت پہ لاکھوں سلام\nجس کے ماتھے شفاعت کا سہرا رہا • اس جبینِ سعادت پہ لاکھوں سلام\nکاش محشر میں جب ان کی آمد ہو اور • بھیجیں سب ان کی شوکت پہ لاکھوں سلام',
            transliteration:
              'Mustafa Jaan-e-Rehmat pe lakhon salaam • Sham-e-bazm-e-hidayat pe lakhon salaam\nMehr-e-charkh-e-nubuwwat pe roshan durood • Gul-e-baagh-e-risaalat pe lakhon salaam\nJis ke maathe shafa’at ka sehra raha • Us jabeen-e-sa’aadat pe lakhon salaam',
            translation:
              'Millions of salutations upon Mustafa ﷺ, the very soul of mercy; millions of salutations upon the lamp of the gathering of guidance. Radiant blessings upon the sun of the firmament of Prophethood; millions of salutations upon the flower of the garden of Messengership. Millions of salutations upon that blessed brow adorned with the crown of intercession.',
            note: 'Spanning 171 couplets, this Salaam beautifully echoes Ash-Shama’il al-Muhammadiyyah stanza by stanza.',
          },
          {
            id: 'hadaeq-ch4',
            chapterLabel: 'Volume 2 · Mi’raj & Night Journey',
            title: 'Woh Sarwar-e-Kishwar-e-Risalat',
            arabicOrUrdu:
              'وہ سرورِ کشورِ رسالت جو عرش پر جلوہ گر ہوئے تھے • نئے نرالے طرب کے ساماں عرب کے مہمان کے لیے تھے\nبہار ہے شادیاں مبارک، چمن کو آبادیاں مبارک • ملک فلک اپنی اپنی لے میں یہ گھر عنادل کا بولتے تھے',
            transliteration:
              'Woh sarwar-e-kishwar-e-risaalat jo Arsh par jalwa-gar huye the • Naye niraale tarab ke saamaan Arab ke mehmaan ke liye the.',
            translation:
              'When that Sovereign of the realm of Messengership graced the heights of the Throne during Mi’raj, wondrous preparations of honor welcomed the Noble Guest from Arabia, while the angels sang joyously across the heavens.',
            note: 'Recounts the spiritual beauty of Al-Isra wal-Mi’raj as narrated in Sahih Bukhari and Muslim.',
          },
          {
            id: 'hadaeq-ch5',
            chapterLabel: 'Volume 1 · Prayer of Forgiveness',
            title: 'Ilahi Rahmat Ba-Haqq-e-Mustafa ﷺ',
            arabicOrUrdu:
              'الٰہی بخش دے بندۂ عاصی کو صدقۂ مصطفیٰ ﷺ • کہ تیرے لطف و کرم کی نہیں کوئی انتہا\nتو غفور و رحیم ہے، میں خطاکار و شرمسار • کرم فرما مرے حال پر بحقِ حبیبِ کبریا',
            transliteration:
              'Ilahi bakhsh de banda-e-aasi ko sadqa-e-Mustafa ﷺ • Ke tere lutf-o-karam ki nahin koi inteha.',
            translation:
              'O Allah, pardon this sinful servant for the sake of Your Beloved Mustafa ﷺ, for Your kindness and mercy know no bounds. You are the Most Forgiving, Most Merciful; bestow grace upon my state.',
            note: 'Models humility, repentance (Tawbah), and turning directly to Allah through love of His Messenger ﷺ.',
          },
          {
            id: 'hadaeq-ch6',
            chapterLabel: 'Volume 3 · Ethical & Spiritual Guidance',
            title: 'Adab, Steadfastness & Love for the Companions',
            arabicOrUrdu:
              'اہلِ سنت کا ہے بیڑا پار، اصحابِ حضور ﷺ • نجم ہیں اور ناؤ ہے عترت رسول اللہ کی',
            transliteration:
              'Ahle Sunnat ka hai beda paar, Ashaab-e-Huzoor ﷺ • Najm hain aur naao hai itrat Rasoolullah ki.',
            translation:
              'Safe is the vessel of Ahlus Sunnah: the Companions of the Prophet ﷺ are the guiding stars, and the pure Household (Ahlul Bayt) is the ark of Rasoolullah ﷺ.',
            note: 'Demonstrates harmony between honoring the noble Sahaba and cherishing the Prophetic Ahlul Bayt.',
          },
        ],
      },
      {
        id: 'fatawa-razawiyyah',
        title: 'Fatawa Razawiyyah',
        arabicOrUrduTitle: 'الفتاوى الرضوية',
        category: 'Hanafi Jurisprudence',
        language: 'Arabic · Urdu · Persian',
        yearOrPeriod: '30 Complete Volumes · 1295–1339 AH',
        editionInfo: '30-Volume Classified Encyclopedia & Over 200 Treatises',
        sourceAuthorization:
          'Public Domain Legal Corpus · Free Open Archive Edition',
        externalFreeUrl: 'https://archive.org/details/fatawa-razawiyya',
        externalSourceLabel: 'Open Multi-Volume Archive on Internet Archive (Free)',
        description:
          'One of the most comprehensive single-author legal encyclopedias in Islamic history, organized across thirty volumes covering Purification, Salah, Zakah, Fasting, Hajj, Marriage, Trade, Inheritance, and Aqeedah.',
        summary:
          'Unites primary Qur’anic verses, Hadith chains, classical Hanafi texts (Al-Hidayah, Fath al-Qadir, Radd al-Muhtar), and mathematical verification for astronomical timings and inheritance.',
        chapters: [
          {
            id: 'fatawa-ch1',
            chapterLabel: 'Volumes 1–4 · Kitab al-Taharah',
            title: 'Rules of Water, Wudu, Ghusl & Tayammum',
            arabicOrUrdu:
              'الطَّهَارَةُ شَطْرُ الْإِيمَانِ وَتَحْقِيقُ أَحْكَامِ الْمِيَاهِ وَالْوُضُوءِ وَالتَّيَمُّمِ أَسَاسُ الصَّلَاةِ',
            translation:
              'Purification is half of faith, and precise knowledge of clean water, ablution (Wudu), ritual bath (Ghusl), and dry ablution (Tayammum) forms the valid foundation of daily Salah.',
            note: 'Contains full monographs such as Al-Matar al-Sa’id and rulings resolving edge cases for travelers and patients.',
          },
          {
            id: 'fatawa-ch2',
            chapterLabel: 'Volumes 5–9 · Kitab al-Salah & Timings',
            title: 'Precision in Prayer Timings, Azan & Congregation',
            arabicOrUrdu:
              'تَحَرِّي الصَّوَابِ فِي مَوَاقِيتِ الصَّلَاةِ وَاسْتِقْبَالِ الْقِبْلَةِ وَاجِبٌ شَرْعًا',
            translation:
              'Striving for accuracy in Subh Sadiq, sunset, twilight, Zawal, and facing the true Qibla bearing is a sacred duty uniting classical Fiqh with verified astronomical observation.',
            note: 'Includes tables and trigonometric methods for determining Qibla bearings and prayer schedules worldwide.',
          },
          {
            id: 'fatawa-ch3',
            chapterLabel: 'Volume 10 · Kitab al-Zakah & Siyam',
            title: 'Purifying Wealth, Nisab Calculation & Fasting Rules',
            arabicOrUrdu:
              'إِخْرَاجُ الزَّكَاةِ عَلَىٰ مَوَارِدِهَا الشَّرْعِيَّةِ وَحِفْظُ حُقُوقِ الْفُقَرَاءِ وَاجِبٌ مَحْتُومٌ',
            translation:
              'Discharging Zakah accurately upon gold, silver, commercial inventory, and savings—prioritizing the needs of the poor and rightful recipients—purifies one’s livelihood and strengthens community welfare.',
            note: 'Covers Ramadan crescent sighting criteria, Sehri/Iftar precautions, and I’tikaf rulings.',
          },
          {
            id: 'fatawa-ch4',
            chapterLabel: 'Volumes 11–13 · Nikah, Family & Ethics',
            title: 'Sanctity of Marriage, Parental Rights & Social Conduct',
            arabicOrUrdu:
              'بِرُّ الْوَالِدَيْنِ وَحُسْنُ الْعِشْرَةِ وَحِفْظُ الْأَنْسَابِ مِنْ مَقَاصِدِ الشَّرِيعَةِ',
            translation:
              'Dutiful kindness to parents, equitable treatment of spouses, and safeguarding family honor and lineage are core objectives of the Sacred Law.',
            note: 'Provides detailed verdicts protecting women’s dower (Mahr), inheritance shares, and family harmony.',
          },
          {
            id: 'fatawa-ch5',
            chapterLabel: 'Volumes 14–19 · Kitab al-Buyu & Trade',
            title: 'Honesty in Commerce, Paper Currency & Contracts',
            arabicOrUrdu:
              'أَدَاءُ الْحُقُوقِ وَاجْتِنَابُ الظُّلْمِ وَالرِّبَا وَالْغِشِّ أَصْلٌ عَظِيمٌ فِي الْمُعَامَلَاتِ',
            translation:
              'Upholding transparent contracts while abstaining from usury (Riba), hidden defects, and deception is indispensable for lawful sustenance.',
            note: 'Features Aala Hazrat’s famous treatise Kifl al-Faqih al-Fahim validating modern currency transactions in Islamic law.',
          },
          {
            id: 'fatawa-ch6',
            chapterLabel: 'Volumes 26–30 · Inheritance, Adab & Sciences',
            title: 'Kitab al-Faraid (Inheritance) & Spiritual Counsels',
            arabicOrUrdu:
              'تَوْزِيعُ التَّرِكَةِ بِالْعَدْلِ وَحِفْظُ الْأَمَانَةِ وَالْإِخْلَاصُ فِي الْعِلْمِ وَالْعَمَلِ',
            translation:
              'Distributing estates strictly according to Quranic shares, returning trusts faithfully, and cultivating sincerity in worship conclude this encyclopedia of practical religion.',
            note: 'Closes with letters of spiritual advice emphasizing gentleness, daily Tilawat, and remembrance of the Prophet ﷺ.',
          },
        ],
      },
      {
        id: 'al-ataya-an-nabawiyyah',
        title: 'Al-Ataya an-Nabawiyyah fil Fatawa ar-Razawiyyah',
        arabicOrUrduTitle: 'العطايا النبوية في الفتاوى الرضوية',
        category: 'Legal Treatises & Usul',
        language: 'Arabic · Urdu',
        yearOrPeriod: '1295–1339 AH',
        editionInfo: 'Foundational Volume 1 & Methodology of Usul al-Ifta',
        sourceAuthorization:
          'Public Domain Legal Corpus · Free Open Archive Edition',
        externalFreeUrl:
          'https://archive.org/details/fatawa-razawiyya-jild-1-part-1_202012',
        externalSourceLabel: 'Read Volume 1 & Methodological Treatises on Archive (Free)',
        description:
          'The formal Arabic title chosen by Imam Ahmad Raza Khan for his complete Fatawa corpus ("The Prophetic Gifts in the Razawi Verdicts"), containing exhaustive Arabic monographs on Usul al-Fiqh and legal proof.',
        summary:
          'Demonstrates how a conscientious jurist derives every ruling strictly from Quran, authentic Sunnah, Ijma, Qiyas, and verified Hanafi manuals without arbitrary personal opinion.',
        chapters: [
          {
            id: 'ataya-ch1',
            chapterLabel: 'Principle 1 · Usul al-Ifta',
            title: 'Responsibility of Conveying the Ruling of Shari’ah',
            arabicOrUrdu:
              'الْمُفْتِي مُخْبِرٌ عَنْ حُكْمِ اللَّهِ تَعَالَىٰ فَلَا يَتَكَلَّمُ إِلَّا بِالدَّلِيلِ وَالْأَثَرِ',
            translation:
              'A Mufti informs people of the ruling of Allah Most High, and therefore must never utter a judgment except grounded in verified scriptural proof and transmitted precedent.',
            note: 'Opens Fatawa Razawiyyah with solemn accountability before Allah.',
          },
          {
            id: 'ataya-ch2',
            chapterLabel: 'Principle 2 · Hierarchy of Hanafi Texts',
            title: 'Zahir al-Riwayah, Nawadir & Customary Practice',
            arabicOrUrdu:
              'يُقَدَّمُ ظَاهِرُ الرِّوَايَةِ لِلْإِمَامِ وَأَصْحَابِهِ مَعَ مُرَاعَاةِ الْمُفْتَىٰ بِهِ وَحَاجَةِ النَّاسِ',
            translation:
              'Primary transmitted texts (Zahir al-Riwayah) of Imam Abu Hanifah, Imam Abu Yusuf, and Imam Muhammad take precedence alongside careful attention to endorsed consensus rulings and sound necessity.',
            note: 'Explains why every verdict cites exact book titles, chapters, and juristic reasoning.',
          },
          {
            id: 'ataya-ch3',
            chapterLabel: 'Treatise · Monetary Rulings',
            title: 'Kifl al-Faqih al-Fahim: Currency Notes in Fiqh',
            arabicOrUrdu:
              'حِفْظُ أَمْوَالِ النَّاسِ وَبَيَانُ أَحْكَامِ الْأَوْرَاقِ النَّقْدِيَّةِ فِي الْبَيْعِ وَالزَّكَاةِ',
            translation:
              'Written in Makkah in 1906, this Arabic treatise analyzes modern banknotes with juristic clarity, clarifying Zakah obligations and lawful exchange rules.',
            note: 'Praiseworthy for anticipating twentieth-century commercial finance questions.',
          },
          {
            id: 'ataya-ch4',
            chapterLabel: 'Treatise · Hadith Verification',
            title: 'Distinguishing Sahih, Hasan & Weak Reports in Practice',
            arabicOrUrdu:
              'التَّثَبُّتُ فِي نَقْلِ الْأَحَادِيثِ وَمَعْرِفَةُ رِجَالِهَا وَمَقَاصِدِهَا شَرْطٌ لِلْعَالِمِ',
            translation:
              'Scrupulous accuracy in quoting Hadith chains, narrator reliability, and legal import protects both scholarship and public preaching from error.',
            note: 'Includes Aala Hazrat’s famous rule on citing chains accurately in both Arabic and Urdu.',
          },
          {
            id: 'ataya-ch5',
            chapterLabel: 'Treatise · Purity & Medical Care',
            title: 'Facilitating Worship During Illness & Travel',
            arabicOrUrdu:
              'الْمَشَقَّةُ تَجْلِبُ التَّيْسِيرَ وَالدِّينُ يُسْرٌ لَا حَرَجَ فِيهِ',
            translation:
              'Hardship brings lawful facilitation within Shari’ah bounds—guiding sick, elderly, and traveling believers on Tayammum, wiping bandages, and seated Salah.',
            note: 'Shows balanced compassion grounded strictly in Hanafi jurisprudence.',
          },
          {
            id: 'ataya-ch6',
            chapterLabel: 'Conclusion · Scholarly Humility',
            title: 'Sincerity & Readiness to Correct Verified Mistakes',
            arabicOrUrdu:
              'الرُّجُوعُ إِلَىٰ الْحَقِّ شَرَفٌ لِلْعَالِمِ وَالنَّصِيحَةُ لِلْأُمَّةِ أَمَانَةٌ',
            translation:
              'Returning to verified truth is an honor for any scholar, and sincere counsel toward the Ummah is a sacred trust before the Day of Reckoning.',
            note: 'Illustrates Aala Hazrat’s scholarly integrity across forty-five years of issuing verdicts.',
          },
        ],
      },
      {
        id: 'tamheed-e-iman',
        title: 'Tamheed-e-Iman ba-Ayaat-e-Quran',
        arabicOrUrduTitle: 'تمہیدِ ایمان بآیاتِ قرآن',
        category: 'Aqeedah & Creed',
        language: 'Urdu',
        yearOrPeriod: '1908 CE · 1326 AH',
        editionInfo: 'Complete Treatise Edition · Creed & Prophetic Reverence',
        sourceAuthorization:
          'Public Domain (1908) · Free Open Archive Study Edition',
        externalFreeUrl:
          'https://archive.org/details/tamheedeimammaahussamulharmainbyalahazratimameahlesunnatimamahamdrazakhanqadrialbrailvir.a.',
        externalSourceLabel: 'Open Complete Book on Internet Archive (Free)',
        description:
          'A lucid Urdu treatise anchoring the believer’s love and reverence for Prophet Muhammad ﷺ directly in dozens of explicit verses of the Holy Quran.',
        summary:
          'Demonstrates calmly and systematically that honoring the Messenger of Allah ﷺ above all creation is not cultural exaggeration—it is an explicit Quranic condition of faith.',
        chapters: [
          {
            id: 'tamheed-ch1',
            chapterLabel: 'Chapter 1 · Core Quranic Proof',
            title: 'Faith, Reverence & Obedience Stand Together',
            arabicOrUrdu:
              'فَالَّذِينَ آمَنُوا بِهِ وَعَزَّرُوهُ وَنَصَرُوهُ وَاتَّبَعُوا النُّورَ الَّذِي أُنزِلَ مَعَهُ أُولَٰئِكَ هُمُ الْمُفْلِحُونَ',
            transliteration:
              'Fallazeena aamanoo bihi wa azzaroohu wa nasaroohu wattaba’un-noorallazi unzila ma’ahu ulaaika humul-muflihoon.',
            translation:
              'Those who believe in him, honor and revere him, support him, and follow the light sent down with him—it is they who attain true success (Surah Al-A’raf 7:157).',
            note: 'Aala Hazrat highlights how "azzaroohu" (utmost respect) is paired directly with belief and obedience.',
          },
          {
            id: 'tamheed-ch2',
            chapterLabel: 'Chapter 2 · Priority of Love',
            title: 'Dearer Than Parents, Children & Oneself',
            arabicOrUrdu:
              'النَّبِيُّ أَوْلَىٰ بِالْمُؤْمِنِينَ مِنْ أَنفُسِهِمْ',
            transliteration: 'An-Nabiyyu awla bil-mu’mineena min anfusihim.',
            translation:
              'The Prophet is closer and dearer to the believers than their own selves (Surah Al-Ahzab 33:6).',
            note: 'Aligns with the Sahih Bukhari Hadith that faith is incomplete until the Messenger ﷺ is dearer than father, child, and all humanity.',
          },
          {
            id: 'tamheed-ch3',
            chapterLabel: 'Chapter 3 · Guarding Speech',
            title: 'Why Disrespectful Expressions Harm Faith',
            arabicOrUrdu:
              'لَا تَجْعَلُوا دُعَاءَ الرَّسُولِ بَيْنَكُمْ كَدُعَاءِ بَعْضِكُم بَعْضًا',
            transliteration:
              'La taj’aloo du’aa’ar-Rasooli baynakum ka-du’aa’i ba’dikum ba’da.',
            translation:
              'Do not regard addressing the Messenger among yourselves as you address one another (Surah An-Nur 24:63).',
            note: 'Explains the clear boundary between reverent speech and casual or belittling words.',
          },
          {
            id: 'tamheed-ch4',
            chapterLabel: 'Chapter 4 · Surah Al-Fath (48:9)',
            title: 'Exalting the Messenger ﷺ Without Equating Him to Creator',
            arabicOrUrdu:
              'لِّتُؤْمِنُوا بِاللَّهِ وَرَسُولِهِ وَتُعَزِّرُوهُ وَتُوَقِّرُوهُ وَتُسَبِّحُوهُ بُكْرَةً وَأَصِيلًا',
            translation:
              'So that you believe in Allah and His Messenger, honor and assist him, and glorify Him (Allah) morning and evening.',
            note: 'Balances absolute monotheism (worship belongs exclusively to Allah) with profound veneration of the Prophet ﷺ.',
          },
          {
            id: 'tamheed-ch5',
            chapterLabel: 'Chapter 5 · Spiritual Counsel',
            title: 'Adab Is the Soul of Acceptance',
            arabicOrUrdu:
              'محبت و تعظیمِ رسول ﷺ ایمان کی روح اور ہر نیکی کی قبولیت کی بنیاد ہے',
            transliteration:
              'Mohabbat-o-ta’zeem-e-Rasool ﷺ imaan ki rooh aur har neki ki qubooliyat ki buniyad hai.',
            translation:
              'Love and reverence for the Messenger ﷺ form the lifeblood of faith and the foundation for every act of worship being accepted.',
            note: 'Written in clear, memorable Urdu for every household.',
          },
          {
            id: 'tamheed-ch6',
            chapterLabel: 'Chapter 6 · Practical Closing Prayer',
            title: 'Steadfastness Upon Respectful Creed Until Death',
            arabicOrUrdu:
              'الٰہی ہمیں ایمانِ کامل، اتباعِ سنت اور سچی محبت و ادبِ مصطفیٰ ﷺ پر استقامت عطا فرما',
            translation:
              'O Allah, grant us complete faith, steadfast obedience to the Sunnah, and sincere love and reverence for Mustafa ﷺ throughout our lives.',
            note: 'Concludes the treatise with humility and reconciliation upon authentic Sunni belief.',
          },
        ],
      },
      {
        id: 'hussam-ul-haramain',
        title: 'Hussam-ul-Haramain',
        arabicOrUrduTitle: 'حسام الحرمين علىٰ منحر الكفر والمين',
        category: 'Historical & Creedal Consensus',
        language: 'Arabic',
        yearOrPeriod: '1906 CE · 1324 AH',
        editionInfo: 'Complete Documentary Treatise & Haramain Endorsements',
        sourceAuthorization:
          'Public Domain Historical Text · Free Open Archive Edition',
        externalFreeUrl: 'https://archive.org/details/HussamUlHarmain',
        externalSourceLabel: 'Open Documented Edition on Internet Archive (Free)',
        description:
          'A historic Arabic treatise compiled during Aala Hazrat’s second pilgrimage to Makkah and Madinah (1323–1324 AH), preserving written juristic endorsements from thirty-three leading Muftis and scholars of the Two Holy Sanctuaries.',
        summary:
          'Records the cross-madhhab scholarly consensus of Hanafi, Shafi’i, Maliki, and Hanbali jurists in the Haramain defending Prophetic honor.',
        chapters: [
          {
            id: 'hussam-ch1',
            chapterLabel: 'Document 1 · Historical Context (1324 AH)',
            title: 'Occasion of Compilation During Hajj 1323–1324 AH',
            arabicOrUrdu:
              'جَمَعَ هٰذِهِ الْفَتَاوَىٰ فِي مَكَّةَ الْمُكَرَّمَةِ وَالْمَدِينَةِ الْمُنَوَّرَةِ بِأَمْرِ عُلَمَاءِ الْحَرَمَيْنِ',
            translation:
              'Compiled in Makkah al-Mukarramah and Madinah al-Munawwarah in response to formal inquiries presented before the Muftis and teachers of the Two Holy Sanctuaries.',
            note: 'Preserves exact dates, seals, and Arabic testimonies.',
          },
          {
            id: 'hussam-ch2',
            chapterLabel: 'Document 2 · Four-School Consensus',
            title: 'Endorsements from Hanafi, Shafi’i, Maliki & Hanbali Jurists',
            arabicOrUrdu:
              'اتَّفَقَ عُلَمَاءُ الْحَرَمَيْنِ الشَّرِيفَيْنِ عَلَىٰ وُجُوبِ تَوْقِيرِ النَّبِيِّ ﷺ وَتَنْزِيهِ جَنَابِهِ الْعَلِيِّ',
            translation:
              'Scholars across all four Sunni legal schools in Makkah and Madinah concurred on the obligation of honoring the Noble Prophet ﷺ and safeguarding his station from derogatory statements.',
            note: 'Includes signatories such as Shaykh Muhammad Sa’id Babasil (Shafi’i Mufti of Makkah) and Shaykh Saleh Kamal (Hanafi Mufti).',
          },
          {
            id: 'hussam-ch3',
            chapterLabel: 'Document 3 · Method of Presenting Statements',
            title: 'Quoting Verbatim Texts Without Alteration',
            arabicOrUrdu:
              'الْأَمَانَةُ الْعِلْمِيَّةُ تَقْتَضِي عَرْضَ الْعِبَارَاتِ بِنَصِّهَا مَعَ الرَّدِّ عَلَىٰ مَا يُخَالِفُ التَّعْظِيمَ',
            translation:
              'Scholarly integrity required presenting questioned passages verbatim alongside classical legal principles so every jurist judged strictly on verified words.',
            note: 'Explains the clear legal standards governing respectful discourse regarding Allah and His Messenger ﷺ.',
          },
          {
            id: 'hussam-ch4',
            chapterLabel: 'Document 4 · Madinan Verdicts',
            title: 'Testimonies from Masjid an-Nabawi Scholars',
            arabicOrUrdu:
              'شَهَادَةُ عُلَمَاءِ طَيْبَةَ الْمُنَوَّرَةِ فِي حِمَايَةِ جَنَابِ الرَّسُولِ الْأَعْظَمِ ﷺ',
            translation:
              'Senior teachers and jurists resident in Madinah al-Munawwarah wrote glowing endorsements praising Aala Hazrat’s defense of Prophetic honor.',
            note: 'Deeply strengthened scholarly ties between Bareilly and the Hijaz.',
          },
          {
            id: 'hussam-ch5',
            chapterLabel: 'Document 5 · Preserving Creedal Clarity',
            title: 'Protecting Ordinary Believers From Confusion',
            arabicOrUrdu:
              'صِيَانَةُ عَقِيدَةِ الْأُمَّةِ وَحِفْظُ حُرْمَةِ الرِّسَالَةِ أَعْظَمُ مَقَاصِدِ الْعُلَمَاءِ',
            translation:
              'Protecting the creed of ordinary believers and upholding the sanctity of Messengership stand among the highest trusts of authentic scholarship.',
            note: 'Paired in print with Tamheed-e-Iman so readers grasp positive faith principles alongside legal boundaries.',
          },
          {
            id: 'hussam-ch6',
            chapterLabel: 'Document 6 · Historical Legacy',
            title: 'Reception Across South Asia & the Arab World',
            arabicOrUrdu:
              'بَقِيَتْ نُصُوصُ الْحَرَمَيْنِ الشَّرِيفَيْنِ شَاهِدَةً عَلَىٰ إِجْمَاعِ الْأُمَّةِ فِي التَّعْظِيمِ',
            translation:
              'For over a century, the collected seals and Arabic endorsements remain a historical witness to the Sunni tradition of Prophetic reverence.',
            note: 'Later published with Urdu annotations as Al-Sawarim al-Hindiyyah and Mahasin-e-Hussam.',
          },
        ],
      },
      {
        id: 'al-daulat-ul-makkiyah',
        title: 'Al-Daulat-ul-Makkiyah bil-Maddatil Ghaybiyah',
        arabicOrUrduTitle: 'الدولة المكية بالمادة الغيبية',
        category: 'Theology & Ilm-e-Ghaib',
        language: 'Arabic',
        yearOrPeriod: '1906 CE · Makkah al-Mukarramah',
        editionInfo: 'Complete Theological Monograph & Al-Fuyuzat Commentary',
        sourceAuthorization:
          'Public Domain (1906) · Free Open Archive Study Edition',
        externalFreeUrl:
          'https://archive.org/details/al-daulat-ul-makkiya-bil-mada-tul-ghaibiyah-by-ala-hazrat-imam-ahle-sunnat-ahmad-raza-khan-qadri',
        externalSourceLabel: 'Open Complete Arabic Edition on Internet Archive (Free)',
        description:
          'Written in Makkah al-Mukarramah in 1906 within eight hours without reference books at hand, presenting the classical Sunni doctrine distinguishing Allah’s intrinsic knowledge from the vast knowledge granted to Prophet Muhammad ﷺ.',
        summary:
          'Demonstrates how Qur’anic verses denying independent knowledge of the unseen to creation harmonize completely with verses affirming abundant bestowed knowledge of the unseen granted to chosen Messengers ﷺ.',
        chapters: [
          {
            id: 'daulat-ch1',
            chapterLabel: 'Chapter 1 · Core Theological Distinction',
            title: 'Intrinsic Eternal Knowledge (Dhati) vs. Bestowed Knowledge (Ata’i)',
            arabicOrUrdu:
              'عِلْمُ اللَّهِ ذَاتِيٌّ أَزَلِيٌّ غَيْرُ مَحْدُودٍ، وَعِلْمُ النَّبِيِّ ﷺ عَطَائِيٌّ بِتَعْلِيمِ اللَّهِ تَعَالَىٰ',
            translation:
              'Allah’s knowledge is uncreated, intrinsic, eternal, and infinite; the Prophet’s ﷺ knowledge is created and bestowed entirely by Allah’s teaching and revelation.',
            note: 'Removes all ambiguity: affirming bestowed Prophetic knowledge never equates creation with the Creator.',
          },
          {
            id: 'daulat-ch2',
            chapterLabel: 'Chapter 2 · Surah Al-Jinn (72:26–27)',
            title: 'Allah Discloses the Unseen to Chosen Messengers',
            arabicOrUrdu:
              'عَالِمُ الْغَيْبِ فَلَا يُظْهِرُ عَلَىٰ غَيْبِهِ أَحَدًا ۝ إِلَّا مَنِ ارْتَضَىٰ مِن رَّسُولٍ',
            translation:
              'Knower of the Unseen, so He does not disclose His Unseen to anyone except whom He chooses of a Messenger.',
            note: 'Explicitly affirms bestowed disclosure to Allah’s chosen Messengers ﷺ.',
          },
          {
            id: 'daulat-ch3',
            chapterLabel: 'Chapter 3 · Surah An-Nisa (4:113)',
            title: 'Allah Taught You What You Knew Not',
            arabicOrUrdu:
              'وَأَنزَلَ اللَّهُ عَلَيْكَ الْكِتَابَ وَالْحِكْمَةَ وَعَلَّمَكَ مَا لَمْ تَكُن تَعْلَمُ وَكَانَ فَضْلُ اللَّهِ عَلَيْكَ عَظِيمًا',
            translation:
              'Allah sent down upon you the Book and wisdom, and taught you whatever you did not know; and great indeed is the grace of Allah upon you.',
            note: 'Emphasizes the vastness of divine favor granted to the Final Messenger ﷺ.',
          },
          {
            id: 'daulat-ch4',
            chapterLabel: 'Chapter 4 · Surah At-Takwir (81:24)',
            title: 'Generous Conveyor of Unseen Revelation',
            arabicOrUrdu:
              'وَمَا هُوَ عَلَى الْغَيْبِ بِضَنِينٍ',
            translation:
              'And he (the Prophet ﷺ) is not miserly or withholding regarding the unseen tidings revealed to him.',
            note: 'Shows how Prophetic knowledge serves the guidance of the entire Ummah.',
          },
          {
            id: 'daulat-ch5',
            chapterLabel: 'Chapter 5 · Reconciling Apparent Verses',
            title: 'Resolving Verses Negating Independent Unseen Knowledge',
            arabicOrUrdu:
              'النَّفْيُ فِي الْقُرْآنِ مُنْصَرِفٌ إِلَىٰ الْعِلْمِ الذَّاتِيِّ وَالِاسْتِقْلَالِيِّ دُونَ الْعَطَائِيِّ',
            translation:
              'Verses stating "none knows the unseen except Allah" negate independent, intrinsic, unbestowed knowledge—harmonizing seamlessly with verses affirming divine teaching.',
            note: 'Follows classical Ash’ari and Maturidi hermeneutics across Tafsir al-Kabir and Tafsir al-Baydawi.',
          },
          {
            id: 'daulat-ch6',
            chapterLabel: 'Chapter 6 · Makkan Endorsements & Margin Notes',
            title: 'Approval by Makkan Scholars & Al-Fuyuzat al-Malakiyyah',
            arabicOrUrdu:
              'قَرَّظَهَا أَعْيَانُ مَكَّةَ وَأُلْحِقَ بِهَا حَاشِيَتُهُ الْفُيُوضَاتُ الْمَلَكِيَّةُ',
            translation:
              'After rapid completion in Makkah, senior scholars of the Haram attested its rigor, and Aala Hazrat later added detailed citations in Al-Fuyuzat al-Malakiyyah.',
            note: 'Remains a flagship Arabic theology text studied in seminaries worldwide.',
          },
        ],
      },
      {
        id: 'ahkam-e-shariat',
        title: 'Ahkam-e-Shariat',
        arabicOrUrduTitle: 'احکامِ شریعت',
        category: 'Daily Masa’il & Fiqh',
        language: 'Urdu',
        yearOrPeriod: '3 Complete Parts',
        editionInfo: 'Full Three-Part Practical Jurisprudence Guide',
        sourceAuthorization:
          'Public Domain Classic · Free Open Archive Study Edition',
        externalFreeUrl: 'https://archive.org/details/ahkam-e-shariat',
        externalSourceLabel: 'Open Complete Three Parts on Internet Archive (Free)',
        description:
          'A practical, accessible three-part compilation of Imam Ahmad Raza Khan’s clear Urdu answers to everyday questions of worship, family duties, purity, etiquette, and livelihood.',
        summary:
          'Designed for households and students seeking direct, dependable Hanafi answers without needing specialized technical background.',
        chapters: [
          {
            id: 'ahkam-ch1',
            chapterLabel: 'Part 1 · Creed & Respectful Speech',
            title: 'Guarding Faith in Daily Conversation',
            arabicOrUrdu:
              'ایمان و عقیدہ کی سلامتی ہر عبادت کی قبولیت سے پہلے ضروری ہے',
            transliteration:
              'Imaan-o-aqeedah ki salaamati har ibaadat ki qubooliyat se pehle zaroori hai.',
            translation:
              'Sound faith and respectful speech regarding Allah, His Messengers, Angels, and Scripture are prerequisites before any outward worship.',
            note: 'Answers everyday questions about avoiding careless idioms and superstition.',
          },
          {
            id: 'ahkam-ch2',
            chapterLabel: 'Part 1 · Purification & Salah',
            title: 'Presence of Heart & Sunnah in Salah',
            arabicOrUrdu:
              'نماز میں خشوع و خضوع اور سنتوں کی رعایت روحِ عبادت ہے',
            transliteration:
              'Namaaz mein khushu-o-khuzu aur sunnaton ki ri’ayat rooh-e-ibaadat hai.',
            translation:
              'Humility of heart and faithful observance of the Sunnah postures in Wudu and Salah constitute the spirit of worship.',
            note: 'Clarifies Masjid etiquette, joining late in Jama’ah, and making up missed prayers.',
          },
          {
            id: 'ahkam-ch3',
            chapterLabel: 'Part 2 · Halal Livelihood & Character',
            title: 'Truthfulness, Trust & Avoiding Harshness',
            arabicOrUrdu:
              'حلال روزی کی طلب اور لوگوں سے نرمی و امانت داری دین کی روشن تعلیم ہے',
            transliteration:
              'Halal rozi ki talab aur logon se narmi-o-amaanatdari deen ki roshan ta’leem hai.',
            translation:
              'Seeking lawful income and treating workers, customers, and neighbors with gentleness and integrity are luminous teachings of Islam.',
            note: 'Addresses business partnerships, settling debts promptly, and avoiding deceit.',
          },
          {
            id: 'ahkam-ch4',
            chapterLabel: 'Part 2 · Family Life & Rights',
            title: 'Dutiful Kindness to Parents, Spouses & Children',
            arabicOrUrdu:
              'والدین کی خدمت اور اہلِ خانہ کے حقوق ادا کرنا قربِ الٰہی کا ذریعہ ہے',
            transliteration:
              'Waalidain ki khidmat aur ahl-e-khaana ke huqooq ada karna qurb-e-Ilahi ka zariya hai.',
            translation:
              'Serving parents with gratitude and fulfilling family responsibilities with patience and justice draw a believer near to Allah.',
            note: 'Emphasizes mercy inside the home and avoiding severing family ties.',
          },
          {
            id: 'ahkam-ch5',
            chapterLabel: 'Part 3 · Funerals & Remembrance',
            title: 'Dignity in Bereavement & Sending Thawab',
            arabicOrUrdu:
              'وفات کے وقت صبر، سنت کے مطابق تجہیز و تکفین اور ایصالِ ثواب مسنون عمل ہے',
            transliteration:
              'Wafaat ke waqt sabr, sunnat ke mutabiq tajheez-o-takfeen aur eesaal-e-thawaab masnoon amal hai.',
            translation:
              'Patience in bereavement, dignified Sunnah burial preparations, and sending the reward of charity and Quran recitation (Isal-e-Thawab) benefit deceased believers.',
            note: 'Distinguishes authentic Sunnah remembrance from wasteful customs.',
          },
          {
            id: 'ahkam-ch6',
            chapterLabel: 'Part 3 · Daily Adab & Duas',
            title: 'Cleanliness, Modesty & Gratitude',
            arabicOrUrdu:
              'صفائی، حیا اور شکر گزاری مومن کی روزمرہ زندگی کی زینت ہیں',
            transliteration:
              'Safaai, haya aur shukr-guzaari momin ki rozmarrah zindagi ki zeenat hain.',
            translation:
              'Physical cleanliness, modesty in dress and gaze, and daily gratitude adorn the believer’s character from dawn until sleep.',
            note: 'Provides brief, actionable advice applicable to every age.',
          },
        ],
      },
    ],
  },
  {
    id: 'tajush-shariah',
    shortName: 'Tajush Shariah',
    name: 'Mufti Akhtar Raza Khan Azhari (Tajush Shariah)',
    title: 'Grand Mufti of India & Al-Azhar Scholar',
    arabicHonorific: 'تَاجُ الشَّرِيعَة مُفْتِي أَخْتَر رَضَا خَان الأَزْهَرِي رَحْمَةُ اللَّهِ عَلَيْهِ',
    lifespan: '1943–2018 CE · 1362–1439 AH',
    birthplace: 'Bareilly Sharif, Uttar Pradesh, India',
    biography:
      'Allama Mufti Muhammad Akhtar Raza Khan Qadiri al-Azhari (rahmatullahi alayh), affectionately honored worldwide as Tajush Shariah and Qazi-ul-Quzzat fil Hind, was the great-grandson and spiritual heir of Imam Ahmad Raza Khan. Born on 23 November 1943 (26 Dhul-Qa’dah 1362 AH) in Bareilly Sharif and graduating at the top of his class in Usul ad-Din at Al-Azhar University in Cairo, he served the global Ummah for decades as a jurist, Hadith teacher, Arabic poet, and spiritual guide until his passing in 2018.',
    contributionsTitle: 'Global Services & Scholarship',
    contributions: [
      'Honored with the Fakhr-e-Azhar distinction from Al-Azhar University, Cairo, and respected by scholars across the Arab world, Africa, Europe, and Asia.',
      'Guided millions globally as Grand Mufti of India (Qazi-ul-Quzzat), issuing tens of thousands of clear Arabic and Urdu legal verdicts.',
      'Established Markaz-ud-Dirasat al-Islamiyah (Jamiatur Raza) in Bareilly Sharif to train scholars in classical sciences and languages.',
      'Authored devotional Arabic and Urdu Naats collected in Safeena-e-Bakhshish alongside major works in Fiqh, Tafsir, and Aqeedah.',
    ],
    quotes: [
      'Hold firmly to the Sunnah in private and in public; therein lies true honor and safety.',
      'Seek knowledge with humility, act upon it with sincerity, and serve the Ummah with compassion.',
      'The love of the Prophet ﷺ is the life of the believer’s heart.',
      'Never compromise sacred principles for fleeting worldly praise; walk steadily with integrity.',
    ],
    books: [
      {
        id: 'safeena-e-bakhshish',
        title: 'Safeena-e-Bakhshish',
        arabicOrUrduTitle: 'سفینۂ بخشش',
        category: 'Naat & Kalam',
        language: 'Urdu · Arabic',
        yearOrPeriod: 'Collected Devotional Works',
        editionInfo: 'Complete Anthology · Urdu & Arabic Stanzas',
        sourceAuthorization:
          'Freely Authorized Open Distribution Edition · Internet Archive',
        externalFreeUrl: 'https://archive.org/details/safeenaebakhshish',
        externalSourceLabel: 'Open Free Digital Edition on Internet Archive',
        description:
          'A deeply cherished collection of Urdu and Arabic Naats, Hamd, and devotional couplets composed by Tajush Shariah, continuing the luminous legacy of Hadaeq-e-Bakhshish.',
        summary:
          'Includes beloved Arabic qasidas and Urdu poems filled with longing for Madinah al-Munawwarah, reverence for the Prophetic Household, and sincere repentance.',
        chapters: [
          {
            id: 'safeena-ch1',
            chapterLabel: 'Kalam 1 · Longing for Madinah',
            title: 'Un Ke Dar Par Pahunchne Ki Hasrat Liye',
            arabicOrUrdu:
              'ان کے در پر پہنچنے کی حسرت لیے • زندگی کا سفر طے کیے جا رہا ہوں\nاے نسیمِ صبا جا کے کہہ دے ذرا • میں بھی طیبہ کے در پر چلا آ رہا ہوں',
            transliteration:
              'Un ke dar par pahunchne ki hasrat liye • Zindagi ka safar tay kiye ja raha hoon\nAye naseem-e-saba ja ke keh de zara • Main bhi Taiba ke dar par chala aa raha hoon',
            translation:
              'Carrying the longing to arrive at his blessed threshold, I traverse the journey of life. O morning breeze, go softly and convey my greeting: I too am making my way toward Taiba.',
            note: 'Recited tenderly by pilgrims preparing for Umrah and Hajj.',
          },
          {
            id: 'safeena-ch2',
            chapterLabel: 'Kalam 2 · Clouds of Mercy',
            title: 'Chal Madine Ki Jaanib Chalein Aye Dil-e-Beqaraar',
            arabicOrUrdu:
              'چل مدینے کی جانب چلیں اے دلِ بے قرار • رحمتوں کی گھٹا چھا رہی ہے وہاں\nجس طرف دیکھیے نور ہی نور ہے • جلوۂ مصطفیٰ ﷺ جگمگا رہا ہے وہاں',
            transliteration:
              'Chal Madine ki jaanib chalein aye dil-e-beqaraar • Rehmaton ki ghata chha rahi hai wahaan',
            translation:
              'Come, O restless heart, let us turn toward Madinah—there clouds of divine mercy gather in abundance, and in every direction shines the radiant remembrance of Mustafa ﷺ.',
            note: 'Combines accessible melody with deep spiritual sincerity.',
          },
          {
            id: 'safeena-ch3',
            chapterLabel: 'Kalam 3 · Arabic Qasidah',
            title: 'Salamun Ala Taha Habib-il-Ilahi',
            arabicOrUrdu:
              'سَلَامٌ عَلَىٰ طٰهَ حَبِيبِ الْإِلٰهِ • شَفِيعِ الْوَرَىٰ فِي غَدٍ وَالنَّجَاةِ\nصَلَاةُ الْمُهَيْمِنِ تَتْرَىٰ عَلَيْهِ • مَعَ الْآلِ وَالصَّحْبِ أَهْلِ التُّقَاةِ',
            transliteration:
              'Salaamun ala Taha Habeebil-Ilahi • Shafi’il-wara fi ghadin wan-najati.',
            translation:
              'Peace be upon Taha ﷺ, Beloved of Allah, Intercessor for creation tomorrow on the Day of Salvation; continuous blessings of the Sovereign Guard upon him, together with his pure Family and righteous Companions.',
            note: 'Demonstrates Tajush Shariah’s mastery of classical Arabic prosody.',
          },
          {
            id: 'safeena-ch4',
            chapterLabel: 'Kalam 4 · Humility & Prayer',
            title: 'Har Khata Dar-Guzar Kar Mere Kibriya',
            arabicOrUrdu:
              'ہر خطا درگزر کر مرے کبریا • واسطہ مصطفیٰ ﷺ رحمتِ دو جہاں\nدل کو نورِ ہدایت سے معمور کر • رکھ سلامت ہمیشہ مرا ایماں',
            transliteration:
              'Har khata dar-guzar kar mere Kibriya • Waasta Mustafa ﷺ rehmat-e-do jahaan.',
            translation:
              'Forgive every shortcoming, O My Exalted Lord, for the sake of Mustafa ﷺ, Mercy to both worlds; fill this heart with the light of guidance and keep my faith steadfast forever.',
            note: 'Balances poetic warmth with humble dependence on Allah’s mercy.',
          },
          {
            id: 'safeena-ch5',
            chapterLabel: 'Kalam 5 · Praise of Aala Hazrat',
            title: 'Qadam Qadam Pe Tera Faiz Hai Imam-e-Raza',
            arabicOrUrdu:
              'تجھ سے سیکھا ادبِ شہِ انبیا ﷺ • تیرا احساں ہے مجددِ دینِ ہدیٰ',
            transliteration:
              'Tujh se seekha adab-e-Shah-e-Ambiya ﷺ • Tera ehsaan hai Mujaddid-e-Deen-e-Huda.',
            translation:
              'From your teachings we learned reverence for the Leader of the Prophets ﷺ—how immense is your legacy of guidance, O Reviver of the Faith.',
            note: 'Reflects scholarly loyalty to Imam Ahmad Raza Khan’s spiritual chain.',
          },
          {
            id: 'safeena-ch6',
            chapterLabel: 'Kalam 6 · Closing Salawat',
            title: 'Ya Nabi Salam Alayka · Concluding Benediction',
            arabicOrUrdu:
              'الصلوٰۃ والسلام علیک یا رسول اللہ ﷺ • وعلیٰ آلک واصحابک یا حبیب اللہ ﷺ',
            translation:
              'Blessings and peace be upon you, O Messenger of Allah ﷺ, and upon your noble Family and Companions, O Beloved of Allah ﷺ.',
            note: 'Closes the devotional anthology with traditional Durood-o-Salaam.',
          },
        ],
      },
      {
        id: 'azhar-ul-fatawa',
        title: 'Azhar-ul-Fatawa',
        arabicOrUrduTitle: 'أزهر الفتاوى',
        category: 'Jurisprudence & Masa’il',
        language: 'Arabic · Urdu',
        yearOrPeriod: 'Al-Azhar & Post-Azhar Era',
        editionInfo: 'Complete Legal Verdicts & Contemporary Rulings Study',
        sourceAuthorization:
          'Freely Authorized Open Scholarly Study Edition · Internet Archive',
        externalFreeUrl: 'https://archive.org/details/AlHaqqulMubeen_201811',
        externalSourceLabel: 'Browse Authorized Works of Tajush Shariah on Archive (Free)',
        description:
          'A rigorous collection of Arabic and Urdu legal verdicts issued during and after Tajush Shariah’s studies at Al-Azhar University, addressing worship, crescent sighting, bioethics, commerce, and daily family life.',
        summary:
          'Illustrates meticulous Hanafi reasoning coupled with concise Arabic legal expression understandable to scholars globally.',
        chapters: [
          {
            id: 'azhar-ch1',
            chapterLabel: 'Section 1 · Ethics of Ifta',
            title: 'The Sacred Trust of Answering Shari’ah Questions',
            arabicOrUrdu:
              'الْفَتْوَىٰ أَمَانَةٌ عَظِيمَةٌ لَا تَصِحُّ إِلَّا بِالْعِلْمِ وَالتَّقْوَىٰ وَمُرَاعَاةِ الدَّلِيلِ',
            translation:
              'Issuing a legal verdict is a weighty trust before Allah—valid only when rooted in verified learning, God-consciousness, and strict faithfulness to juristic evidence.',
            note: 'Emphasizes verifying every question carefully before answering.',
          },
          {
            id: 'azhar-ch2',
            chapterLabel: 'Section 2 · Prayer & Moon Sighting',
            title: 'Adherence to Verified Crescent Sighting & Prayer Calculations',
            arabicOrUrdu:
              'ثُبُوتُ الْهِلَالِ بِالشَّهَادَةِ الشَّرْعِيَّةِ وَضَبْطُ الْمَوَاقِيتِ بِالِاحْتِيَاطِ مِنْ شَعَائِرِ الدِّينِ',
            translation:
              'Confirming Islamic months via valid crescent testimony (Ruet-e-Hilal) and observing cautious margins for Subh Sadiq and Iftar preserve the integrity of fasting and Salah.',
            note: 'Explains why regional moon-sighting differences require respectful adherence to local verified committees.',
          },
          {
            id: 'azhar-ch3',
            chapterLabel: 'Section 3 · Contemporary Commerce',
            title: 'Avoiding Interest, Speculation & Hidden Contracts',
            arabicOrUrdu:
              'حَلَالُ الْكَسْبِ وَطِيبُ الْمَطْعَمِ سَبَبٌ لِإِجَابَةِ الدُّعَاءِ وَالْبَرَكَةِ',
            translation:
              'Lawful earnings free from usury and deceptive contracts bring blessing to one’s household and acceptance to supplications.',
            note: 'Addresses modern banking, insurance, and digital sales clearly.',
          },
          {
            id: 'azhar-ch4',
            chapterLabel: 'Section 4 · Family & Arbitration',
            title: 'Protecting Marital Rights & Counseling Reconciliation',
            arabicOrUrdu:
              'الْإِصْلَاحُ بَيْنَ الزَّوْجَيْنِ وَأَدَاءُ الْحُقُوقِ الْمَالِيَّةِ وَاجِبٌ شَرْعًا',
            translation:
              'Pursuing peaceful reconciliation in family disputes while safeguarding spousal rights and inheritance follows the prophetic model of wisdom.',
            note: 'Reflects decades of his adjudication as Qazi-ul-Quzzat fil Hind.',
          },
          {
            id: 'azhar-ch5',
            chapterLabel: 'Section 5 · Hadith Scholarship',
            title: 'Minhat-ul-Bari & Commentary on Sahih al-Bukhari',
            arabicOrUrdu:
              'خِدْمَةُ السُّنَّةِ النَّبَوِيَّةِ وَتَدْرِيسُ صَحِيحِ الْبُخَارِيِّ نُورٌ لِلْأُمَّةِ',
            translation:
              'Teaching and annotating Sahih al-Bukhari links juristic rulings directly back to the living Prophetic Sunnah.',
            note: 'Tajush Shariah’s multi-volume Arabic gloss Minhat-ul-Bari was acclaimed across the Arab world.',
          },
          {
            id: 'azhar-ch6',
            chapterLabel: 'Section 6 · Modesty & Public Adab',
            title: 'Maintaining Dignity in Speech, Gatherings & Media',
            arabicOrUrdu:
              'اِتِّبَاعُ السُّنَّةِ فِي الْعِبَادَاتِ وَالْمُعَاشَرَةِ سَبِيلُ النَّجَاةِ وَالْبَرَكَةِ',
            translation:
              'Practicing the Prophetic Sunnah in both private devotion and public communication safeguards dignity and spiritual clarity.',
            note: 'Urges Muslims to speak truthfully and avoid idle controversies.',
          },
        ],
      },
      {
        id: 'mirat-un-najdiyah',
        title: "Mir'at-un-Najdiyah",
        arabicOrUrduTitle: 'مرآة النجدية',
        category: 'Aqeedah & Scholarship',
        language: 'Arabic',
        yearOrPeriod: 'Classical Theology Anthology',
        editionInfo: 'Complete Arabic Theological Defense Edition',
        sourceAuthorization:
          'Freely Authorized Open Scholarly Collection · Internet Archive',
        externalFreeUrl: 'https://archive.org/details/ShaykhAkhtarArabic',
        externalSourceLabel: 'Open Arabic Works of Tajush Shariah on Archive (Free)',
        description:
          'An Arabic theological work defending classical Sunni beliefs regarding Tawassul, Tabarruk, and honoring the Prophet ﷺ using Qur’anic verses, authentic Hadith, and statements of the early generations.',
        summary:
          'Demonstrates lucidly that standard Sunni practices of love and devotion trace uninterruptedly to the Companions and early Imams.',
        chapters: [
          {
            id: 'mirat-ch1',
            chapterLabel: 'Chapter 1 · Sunni Path',
            title: 'Steadfastness Upon the Creed of the Salaf',
            arabicOrUrdu:
              'أَهْلُ السُّنَّةِ وَالْجَمَاعَةِ هُمُ الثَّابِتُونَ عَلَىٰ مَنْهَجِ السَّلَفِ الصَّالِحِ',
            translation:
              'The People of the Sunnah and Community are those remaining steadfast upon the balanced, loving path of the righteous Companions and classical Imams.',
            note: 'Refutes false claims attributing innovation to classical Sunni reverence.',
          },
          {
            id: 'mirat-ch2',
            chapterLabel: 'Chapter 2 · Tawassul in Dua',
            title: 'Supplicating to Allah Through Love of His Beloved ﷺ',
            arabicOrUrdu:
              'التَّوَسُّلُ بِالنَّبِيِّ ﷺ مَشْرُوعٌ مَأْثُورٌ عَنِ الصَّحَابَةِ وَالتَّابِعِينَ',
            translation:
              'Turning to Allah in supplication by referencing the honor of Prophet Muhammad ﷺ is well-documented from the Companions and Successors.',
            note: 'Cites the Hadith of Uthman ibn Hunayf (Tirmidhi, Ahmad) and classical jurists across all four madhhabs.',
          },
          {
            id: 'mirat-ch3',
            chapterLabel: 'Chapter 3 · Ziyarah of Madinah',
            title: 'Merit of Traveling to Visit Masjid an-Nabawi & the Noble Rawdah',
            arabicOrUrdu:
              'زِيَارَةُ قَبْرِ النَّبِيِّ ﷺ مِنْ أَعْظَمِ الْقُرُبَاتِ وَأَرْجَىٰ أَسْبَابِ الرَّحْمَةِ',
            translation:
              'Visiting the Noble Prophet’s ﷺ blessed resting place in Madinah is among the most virtuous acts of love and devotion.',
            note: 'Cites Imam Malik, Imam Nawawi, and Qadi Iyad on the etiquette of Ziyarah.',
          },
          {
            id: 'mirat-ch4',
            chapterLabel: 'Chapter 4 · Tabarruk & Sacred Relics',
            title: 'Seeking Blessing From What Relates to the Prophet ﷺ',
            arabicOrUrdu:
              'التَّبَرُّكُ بِآثَارِ النَّبِيِّ ﷺ ثَابِتٌ فِي الصَّحِيحَيْنِ عَنِ الصَّحَابَةِ',
            translation:
              'Seeking blessing through water, hair, garments, and relics touched by the Prophet ﷺ is authentically recorded from Anas ibn Malik, Asma bint Abi Bakr, and Khalid ibn al-Walid in Sahih Bukhari and Muslim.',
            note: 'Clarifies that blessing belongs strictly to Allah, manifested through honored means.',
          },
          {
            id: 'mirat-ch5',
            chapterLabel: 'Chapter 5 · Distinction Between Tawheed & Shirk',
            title: 'Reverence Without Worship',
            arabicOrUrdu:
              'الْعِبَادَةُ خَالِصَةٌ لِلَّهِ وَحْدَهُ، وَالتَّوْقِيرُ حَقُّ النَّبِيِّ ﷺ وَأَهْلِ الْخَيْرِ',
            translation:
              'Worship belongs exclusively to Allah Alone; honoring and loving His Messenger and righteous servants is an explicit act of obedience to Allah.',
            note: 'Resolves terminological misunderstandings with calm precision.',
          },
          {
            id: 'mirat-ch6',
            chapterLabel: 'Chapter 6 · Scholarly Unity',
            title: 'Calling Students Back to Classical Manuals',
            arabicOrUrdu:
              'الرُّجُوعُ إِلَىٰ كُتُبِ الْأَئِمَّةِ الْمُعْتَمَدَةِ يَحْفَظُ الْمُسْلِمِينَ مِنَ التَّفَرُّقِ',
            translation:
              'Studying trusted works of classical scholars protects students from harshness and grounds every community in prophetic mercy.',
            note: 'Recommended for advanced students of Aqeedah.',
          },
        ],
      },
      {
        id: 'haqeeqat-e-barelviyat',
        title: 'Haqeeqat-e-Barelviyat',
        arabicOrUrduTitle: 'حقیقتِ بریلویت',
        category: 'Creedal Clarification',
        language: 'Urdu',
        yearOrPeriod: 'Modern Treatise',
        editionInfo: 'Complete Clarification Treatise · Open Reading Edition',
        sourceAuthorization:
          'Freely Authorized Open Distribution Edition · Internet Archive',
        externalFreeUrl: 'https://archive.org/details/haqeeqat-ul-barailviiyyah',
        externalSourceLabel: 'Open Complete Treatise on Internet Archive (Free)',
        description:
          'A clear, widely read treatise explaining that the Maslak of Aala Hazrat is not a new sect, but faithful continuity with classical Ahlus Sunnah wal Jama’ah across creed, law, and spirituality.',
        summary:
          'Addresses common questions calmly, outlining core Sunni teachings on Tawheed, Prophetic love, the Companions, Ahlul Bayt, and daily practice.',
        chapters: [
          {
            id: 'haqeeqat-ch1',
            chapterLabel: 'Section 1 · Identity & Meaning',
            title: 'What Does "Maslak-e-Aala Hazrat" Mean?',
            arabicOrUrdu:
              'اہلِ سنت کی پہچان قرآن و سنت کی اتباع اور تعظیمِ رسالت مآب ﷺ ہے',
            transliteration:
              'Ahle Sunnat ki pehchaan Quran-o-Sunnat ki ittiba aur ta’zeem-e-Risaalat Ma’ab ﷺ hai.',
            translation:
              'It signifies nothing separate from classical Ahlus Sunnah wal Jama’ah—it simply denotes unwavering loyalty to the Quran, Sunnah, Hanafi Fiqh, and reverence for the Messenger ﷺ as taught in Bareilly Sharif.',
            note: 'Dispels the misconception that Aala Hazrat founded a new religion or fifth Madhhab.',
          },
          {
            id: 'haqeeqat-ch2',
            chapterLabel: 'Section 2 · Pillars of Sunni Creed',
            title: 'Tawheed, Prophethood & Finality of Messengership',
            arabicOrUrdu:
              'عقیدۂ توحید و ختمِ نبوت دینِ اسلام کی غیر متزلزل بنیاد ہے',
            transliteration:
              'Aqeedah-e-Tawheed-o-Khatm-e-Nubuwwat Deen-e-Islam ki ghair-mutazalzal buniyad hai.',
            translation:
              'Pure belief in the Oneness of Allah and the absolute finality of Prophethood in Sayyiduna Muhammad ﷺ form the unshakeable bedrock of faith.',
            note: 'Notes Imam Ahmad Raza Khan’s extensive defense of Khatm-un-Nubuwwat.',
          },
          {
            id: 'haqeeqat-ch3',
            chapterLabel: 'Section 3 · Balanced Love',
            title: 'Equal Reverence for Sahaba, Ahlul Bayt & Awliya',
            arabicOrUrdu:
              'صحابہ کرام کی عظمت اور اہلِ بیت کی محبت ایمان کا لازمی حصہ ہے',
            transliteration:
              'Sahaba-e-Kiraam ki azmat aur Ahl-e-Bayt ki mohabbat imaan ka laazmi hissa hai.',
            translation:
              'Honoring every Companion of the Prophet ﷺ alongside cherishing his pure Household (Ahlul Bayt) and the righteous saints keeps the heart safe from extremism.',
            note: 'Follows classical Ash’ari/Maturidi handbooks like Al-Aqidah al-Tahawiyyah.',
          },
          {
            id: 'haqeeqat-ch4',
            chapterLabel: 'Section 4 · Worship & Sunnah',
            title: 'Adherence to the Five Pillars & Islamic Law',
            arabicOrUrdu:
              'شریعت کی پابندی کے بغیر طریقت اور روحانیت کا کوئی تصور نہیں',
            transliteration:
              'Shari’at ki paabandi ke baghair tariqat aur roohaniyat ka koi tasawwur nahin.',
            translation:
              'Authentic spirituality never excuses neglecting Salah, fasting, Zakah, or modesty—following Shari’ah is the prerequisite for every spiritual station.',
            note: 'Explicitly rejects un-Islamic superstitions and unlawful innovations.',
          },
          {
            id: 'haqeeqat-ch5',
            chapterLabel: 'Section 5 · Mawlid, Salaam & Isal-e-Thawab',
            title: 'Scriptural Basis for Joyful Remembrance',
            arabicOrUrdu:
              'ذکرِ ولادتِ مصطفیٰ ﷺ اور درود و سلام قرآن و سنت سے ثابت مستحسن اعمال ہیں',
            translation:
              'Gathering peacefully to recount the Prophetic birth, recite Quran, send Salawat, and feed the poor falls cleanly under virtuous remembrance endorsed by Quran and Hadith.',
            note: 'Always conducted with dignity, modesty, and avoidance of unlawful elements.',
          },
          {
            id: 'haqeeqat-ch6',
            chapterLabel: 'Section 6 · Invitation to Peace',
            title: 'Steadfast Conviction With Gentle Character',
            arabicOrUrdu:
              'مضبوط عقیدہ، علم کی جستجو اور بااخلاق کردار اہلِ سنت کا شعار ہے',
            translation:
              'Firm conviction in creed paired with pursuit of knowledge, patience, and courteous character defines the faithful follower of the Sunnah.',
            note: 'Serves as an ideal introductory booklet for young readers.',
          },
        ],
      },
      {
        id: 'anwar-ul-mannan',
        title: 'Anwar-ul-Mannan',
        arabicOrUrduTitle: 'أنوار المنان في تفسير القرآن',
        category: 'Tafsir & Quranic Insights',
        language: 'Arabic · Urdu',
        yearOrPeriod: 'Quranic Commentary',
        editionInfo: 'Selected Tafsir Discourses & Kanzul Iman Notes',
        sourceAuthorization:
          'Freely Authorized Open Scholarly Exposition · Internet Archive',
        externalFreeUrl: 'https://archive.org/details/DifaEKanzulIman',
        externalSourceLabel: 'Open Quranic Defense & Commentary Archive (Free)',
        description:
          'Quranic reflections and defense of Kanzul Iman written by Tajush Shariah, weaving Arabic rhetoric, classical exegesis (Al-Qurtubi, Ibn Kathir, Al-Razi), and spiritual insights.',
        summary:
          'Illuminates key verses on mercy, gratitude, Prophetic dignity, and authentic Urdu translation methodology.',
        chapters: [
          {
            id: 'anwar-ch1',
            chapterLabel: 'Discourse 1 · Light of the Quran',
            title: 'Tadabbur, Reverence & Daily Practice',
            arabicOrUrdu:
              'الْقُرْآنُ نُورٌ يُضِيءُ الْقُلُوبَ بِالتَّدَبُّرِ وَالْعَمَلِ وَالتَّعْظِيمِ',
            translation:
              'The Holy Quran is a living light that illuminates hearts through sincere reflection (Tadabbur), obedience in practice, and deep awe for the Speaker.',
            note: 'Urges believers not to rush recitation without pondering its message.',
          },
          {
            id: 'anwar-ch2',
            chapterLabel: 'Discourse 2 · Surah Al-Anbiya (21:107)',
            title: 'Mercy to All Creation',
            arabicOrUrdu:
              'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
            translation:
              'And We have not sent you except as a universal mercy to all the worlds.',
            note: 'Explains how divine guidance, pardon, and peace reach humanity through the Final Messenger ﷺ.',
          },
          {
            id: 'anwar-ch3',
            chapterLabel: 'Discourse 3 · Defense of Kanzul Iman',
            title: 'Linguistic & Theological Precision in Urdu Translation',
            arabicOrUrdu:
              'کلامِ الٰہی کے معانی کو ادب اور مستند تفاسیر کی روشنی میں بیان کرنا لازم ہے',
            translation:
              'Demonstrates verse-by-verse how Aala Hazrat’s Urdu phrasing preserves subtle Arabic idioms while honoring classical Sunni exegesis.',
            note: 'Responds calmly to literalist critiques with citations from Al-Kashshaf, Baydawi, and Tafsir-e-Kabir.',
          },
          {
            id: 'anwar-ch4',
            chapterLabel: 'Discourse 4 · Surah Al-Baqarah (2:185)',
            title: 'Ramadan, Guidance & Ease From Allah',
            arabicOrUrdu:
              'يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ',
            translation:
              'Allah desires ease for you and does not desire hardship for you—calling believers to glorify Him for guiding them.',
            note: 'Highlights gratitude as the true spirit of fasting.',
          },
          {
            id: 'anwar-ch5',
            chapterLabel: 'Discourse 5 · Surah Luqman (31:13–19)',
            title: 'Wisdom, Humility & Gentle Speech',
            arabicOrUrdu:
              'وَاغْضُضْ مِن صَوْتِكَ إِنَّ أَنكَرَ الْأَصْوَاتِ لَصَوْتُ الْحَمِيرِ',
            translation:
              'Walk modestly upon the earth and lower your voice—for arrogance alienates hearts while humility mirrors Prophetic character.',
            note: 'Applies Quranic wisdom directly to parent-child education.',
          },
          {
            id: 'anwar-ch6',
            chapterLabel: 'Discourse 6 · Surah Al-Asr (103:1–3)',
            title: 'Faith, Righteous Deeds, Truth & Patience',
            arabicOrUrdu:
              'وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
            translation:
              'Only those who unite sincere faith, righteous action, mutual counsel in truth, and patient perseverance are saved from loss.',
            note: 'Summarizes the entire ethical roadmap of a believer.',
          },
        ],
      },
      {
        id: 'safar-nama-e-harmain',
        title: 'Safar-nama-e-Harmain',
        arabicOrUrduTitle: 'سفرنامۂ حرمین',
        category: 'Hajj & Ziyarah Reflections',
        language: 'Urdu',
        yearOrPeriod: 'Pilgrimage Memoirs & Counsels',
        editionInfo: 'Complete Haramain Travel Reflections & Adab Guide',
        sourceAuthorization:
          'Freely Authorized Open Spiritual Guide · Internet Archive',
        externalFreeUrl: 'https://archive.org/details/HijratERasool_201811',
        externalSourceLabel: 'Open Devotional Works Collection on Archive (Free)',
        description:
          'Heartwarming spiritual reflections, Hajj etiquette, and travel notes inspired by Tajush Shariah’s frequent pilgrimages to Makkah al-Mukarramah and Madinah al-Munawwarah.',
        summary:
          'Pairs practical rituals of Ihram, Tawaf, and Sa’i with tender guidance on maintaining silence, humility, and continual Salawat in the Haramain.',
        chapters: [
          {
            id: 'safar-ch1',
            chapterLabel: 'Station 1 · Intention & Departure',
            title: 'Preparing the Heart Before Packing Luggage',
            arabicOrUrdu:
              'سفرِ حرمین سے پہلے توبہ، قرض کی ادائیگی اور والدین و اہل سے معافی طلب کرنا مسنون ہے',
            transliteration:
              'Safar-e-Harmain se pehle tawbah, qarz ki adaigi aur waalidain se ma’aafi talab karna masnoon hai.',
            translation:
              'Before departing for the Sacred Cities, one should renew sincere repentance, settle debts or trusts, and seek heartfelt forgiveness and prayers from parents and family.',
            note: 'Turns the physical trip into an inward spiritual renewal.',
          },
          {
            id: 'safar-ch2',
            chapterLabel: 'Station 2 · Makkah al-Mukarramah',
            title: 'Adab Before the House of Allah & Tawaf',
            arabicOrUrdu:
              'بیت اللہ کی زیارت دلوں کو دنیا کی غفلت سے نکال کر رب کی بارگاہ میں حاضر کرتی ہے',
            transliteration:
              'Baitullah ki ziyarat dilon ko duniya ki ghaflat se nikaal kar Rabb ki baargah mein haazir karti hai.',
            translation:
              'Beholding the Sacred Kaaba draws the heart out of worldly heedlessness into humble presence before Allah; keep the tongue moist with Talbiyah, Dhikr, and sincere Dua.',
            note: 'Reminds pilgrims to avoid pushing others in Tawaf.',
          },
          {
            id: 'safar-ch3',
            chapterLabel: 'Station 3 · Arafah & Mina',
            title: 'Standing in Humble Supplication on the Day of Arafah',
            arabicOrUrdu:
              'وُقُوفِ عَرَفَہ دُعا، گریہ و زاری اور رحمتِ الٰہی کے نزول کا عظیم لمحہ ہے',
            translation:
              'Standing at Arafah is the heart of Hajj—a moment for earnest weeping, asking Allah for pardon for one’s family and the entire Ummah.',
            note: 'Reflects the Prophet’s ﷺ example at the Mount of Mercy.',
          },
          {
            id: 'safar-ch4',
            chapterLabel: 'Station 4 · Journey to Taiba',
            title: 'Increasing Salawat Upon Approaching Madinah',
            arabicOrUrdu:
              'مدینۂ منورہ کی جانب ہر میل پر درود و سلام کا نذرانہ بڑھاتے جائیے',
            translation:
              'As the traveler journeys toward Madinah al-Munawwarah, increase Salawat and gratitude with every step until the green dome comes into view.',
            note: 'Teaches longing mixed with awe and humility.',
          },
          {
            id: 'safar-ch5',
            chapterLabel: 'Station 5 · Masjid an-Nabawi ﷺ',
            title: 'Lowering Voices at the Noble Rawdah',
            arabicOrUrdu:
              'دیارِ حبیب ﷺ میں ہر قدم ادب، خاموشی اور درود و سلام کے ساتھ اٹھانا چاہیے',
            transliteration:
              'Diyar-e-Habeeb ﷺ mein har qadam adab, khamoshi aur durood-o-salaam ke saath uthana chahiye.',
            translation:
              'Inside the city and Mosque of the Beloved ﷺ, walk with quiet humility, lowered voices, and continual Salawat in honor of Surah Al-Hujurat (49:2).',
            note: 'Emphasizes protecting fellow worshippers’ concentration.',
          },
          {
            id: 'safar-ch6',
            chapterLabel: 'Station 6 · Returning Home',
            title: 'Preserving the Light of Pilgrimage in Daily Life',
            arabicOrUrdu:
              'حج و زیارت کی مقبولیت کی علامت واپسی کے بعد گناہوں سے بچنا اور نیکی پر استقامت ہے',
            translation:
              'The true sign of an accepted pilgrimage is returning home gentler, more truthful, punctual in Salah, and ever mindful of Allah and His Messenger ﷺ.',
            note: 'Concludes the memoir with lifelong spiritual counsel.',
          },
        ],
      },
    ],
  },
];
