export type TabeerCategoryId =
  | 'water'
  | 'rain'
  | 'animals'
  | 'flowers'
  | 'travel'
  | 'houses'
  | 'children'
  | 'other';

export interface TabeerCategoryMeta {
  id: TabeerCategoryId;
  labelEn: string;
  labelUr: string;
  labelHi: string;
}

export interface TabeerEntry {
  id: string;
  category: TabeerCategoryId;
  titleEn: string;
  titleUr: string;
  titleRomanUr: string;
  titleHi: string;
  meaningSimple: string;
  sourceBook: string;
  keywords: string;
}

export const TABEER_CATEGORIES: TabeerCategoryMeta[] = [
  { id: 'water', labelEn: 'Water & Rivers', labelUr: 'پانی اور دریا', labelHi: 'पानी और नदियाँ' },
  { id: 'rain', labelEn: 'Rain & Sky', labelUr: 'بارش اور آسمان', labelHi: 'बारिश और आसमान' },
  { id: 'animals', labelEn: 'Animals & Birds', labelUr: 'جانور اور پرندے', labelHi: 'जानवर और पक्षी' },
  { id: 'flowers', labelEn: 'Flowers & Gardens', labelUr: 'پھول اور باغات', labelHi: 'फूल और बाग़' },
  { id: 'travel', labelEn: 'Travel & Journeys', labelUr: 'سفر اور راستے', labelHi: 'सफ़र और यात्रा' },
  { id: 'houses', labelEn: 'Houses & Masajid', labelUr: 'گھر اور مساجد', labelHi: 'घर और मस्जिद' },
  { id: 'children', labelEn: 'Children & Family', labelUr: 'بچے اور خاندان', labelHi: 'बच्चे और परिवार' },
  { id: 'other', labelEn: 'Other Common Symbols', labelUr: 'دیگر علامات', labelHi: 'अन्य सामान्य संकेत' },
];

export const KHWAAB_ENTRIES: TabeerEntry[] = [
  // Water & Rivers
  {
    id: 'clean-water',
    category: 'water',
    titleEn: 'Drinking Clean, Sweet Water',
    titleUr: 'صاف اور میٹھا پانی پینا',
    titleRomanUr: 'Saaf aur Meetha Paani Peena',
    titleHi: 'साफ़ और मीठा पानी पीना',
    meaningSimple:
      'Seeing or drinking clear, sweet water generally points to lawful sustenance (halal rizq), peace of heart, knowledge, and a wholesome life.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'paani water drinking clean pure sweet river',
  },
  {
    id: 'flowing-river',
    category: 'water',
    titleEn: 'Clear Flowing River',
    titleUr: 'صاف بہتا ہوا دریا',
    titleRomanUr: 'Saaf Behta Hua Darya',
    titleHi: 'साफ़ बहती हुई नदी',
    meaningSimple:
      'A calm, clear flowing river signifies ongoing blessing, helpful companionship, or steady lawful livelihood. Crossing safely suggests relief from worry.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'river darya nadi stream flowing water',
  },
  {
    id: 'muddy-water',
    category: 'water',
    titleEn: 'Murky or Muddy Water',
    titleUr: 'گدلا یا مٹیالا پانی',
    titleRomanUr: 'Gadla ya Matiyala Paani',
    titleHi: 'गंदा या मटमैला पानी',
    meaningSimple:
      'Turbulent or muddy water is interpreted as a reminder to guard against anxiety, doubtful earnings, or unresolved distress, turning to Dua and Istighfar.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'muddy dirty water gadla paani ganda',
  },
  {
    id: 'zamzam-water',
    category: 'water',
    titleEn: 'Drinking Zamzam Water',
    titleUr: 'آبِ زمزم پینا',
    titleRomanUr: 'Aab-e-Zamzam Peena',
    titleHi: 'आब-ए-ज़मज़म पीना',
    meaningSimple:
      'A deeply auspicious dream pointing to sincere healing, answered supplications, noble knowledge, and spiritual honor.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'zamzam makkah sacred water shifa healing',
  },

  // Rain & Sky
  {
    id: 'gentle-rain',
    category: 'rain',
    titleEn: 'Gentle Beneficial Rain',
    titleUr: 'ہلکی اور رحمت کی بارش',
    titleRomanUr: 'Halki aur Rehmat ki Baarish',
    titleHi: 'हल्की और रहमत की बारिश',
    meaningSimple:
      'Soft, beneficial rain falling over dry land symbolizes Allah’s mercy, relief after hardship, answered prayers, and abundance in livelihood.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'rain baarish barish mercy sky clouds',
  },
  {
    id: 'heavy-storm',
    category: 'rain',
    titleEn: 'Destructive Storm or Flood',
    titleUr: 'تیز طوفان یا سیلاب',
    titleRomanUr: 'Tez Toofan ya Sailab',
    titleHi: 'तेज़ तूफ़ान या बाढ़',
    meaningSimple:
      'Harsh storms causing harm serve as a reminder of sudden trials or communal worry, encouraging charity (Sadaqah) and reliance upon Allah.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'storm flood toofan sailab baadh rain',
  },
  {
    id: 'bright-moon',
    category: 'rain',
    titleEn: 'Full Moon & Clear Sky',
    titleUr: 'چودھویں کا چاند اور صاف آسمان',
    titleRomanUr: 'Chaudhween ka Chaand aur Saaf Aasman',
    titleHi: 'पूरा चाँद और साफ़ आसमान',
    meaningSimple:
      'Seeing a luminous moon in a clear sky often symbolizes upright guidance, honorable parents or scholars, and joyful news.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'moon chaand chand sky aasman stars',
  },

  // Animals & Birds
  {
    id: 'white-bird',
    category: 'animals',
    titleEn: 'White Bird or Pigeon',
    titleUr: 'سفید پرندہ یا کبوتر',
    titleRomanUr: 'Safed Parinda ya Kabootar',
    titleHi: 'सफ़ेद पक्षी या कबूतर',
    meaningSimple:
      'A gentle white bird or pigeon represents peace, trustworthy news, loyal friendship, and a tranquil household.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'bird pigeon dove kabootar parinda pakshi white',
  },
  {
    id: 'horse',
    category: 'animals',
    titleEn: 'Riding a Calm Horse',
    titleUr: 'گھوڑے پر سواری کرنا',
    titleRomanUr: 'Ghode par Sawari Karna',
    titleHi: 'घोड़े की सवारी करना',
    meaningSimple:
      'Riding a well-behaved horse points to dignity, lawful honor, safe travel, and steady progress in righteous endeavors.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'horse ghoda ghode animal riding',
  },
  {
    id: 'cow-cattle',
    category: 'animals',
    titleEn: 'Healthy Cow',
    titleUr: 'تندرست گائے دیکھنا',
    titleRomanUr: 'Tandurust Gaaye Dekhna',
    titleHi: 'स्वस्थ गाय देखना',
    meaningSimple:
      'Inspired by the Quranic account of Prophet Yusuf (AS), healthy cows represent fertile years, lawful prosperity, and blessing in provision.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'cow gaaye gay yusuf prosperity animal',
  },
  {
    id: 'snake',
    category: 'animals',
    titleEn: 'Snake',
    titleUr: 'سانپ دیکھنا',
    titleRomanUr: 'Saanp Dekhna',
    titleHi: 'साँप देखना',
    meaningSimple:
      'Usually interpreted as hidden hostility or envy from an opponent. Overcoming or keeping away from it suggests protection and safety by Allah’s will.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'snake saanp sanp enemy caution',
  },
  {
    id: 'camel',
    category: 'animals',
    titleEn: 'Camel',
    titleUr: 'اونٹ دیکھنا',
    titleRomanUr: 'Oont Dekhna',
    titleHi: 'ऊँट देखना',
    meaningSimple:
      'A camel commonly symbolizes patience, endurance, a meaningful journey, or bearing responsibilities steadily.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'camel oont unt travel desert animal',
  },

  // Flowers & Gardens
  {
    id: 'blooming-rose',
    category: 'flowers',
    titleEn: 'Fresh Rose or Fragrant Flowers',
    titleUr: 'تازہ گلاب اور خوشبودار پھول',
    titleRomanUr: 'Taaza Gulaab aur Khushbudaar Phool',
    titleHi: 'ताज़ा गुलाब और खुशबूदार फूल',
    meaningSimple:
      'Fresh, fragrant flowers indicate glad tidings, joyful family occasions, good reputation, and pure affection.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'rose flower phool gulab fragrance garden',
  },
  {
    id: 'green-garden',
    category: 'flowers',
    titleEn: 'Lush Green Garden or Orchard',
    titleUr: 'سرسبز باغ یا چمن',
    titleRomanUr: 'Sarsabz Baagh ya Chaman',
    titleHi: 'हरा-भरा बाग़ या बगीचा',
    meaningSimple:
      'Walking inside a green, thriving garden signifies upright faith, righteous deeds, contentment, and comforting companionship.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'garden baagh bagh green orchard trees',
  },
  {
    id: 'date-palm',
    category: 'flowers',
    titleEn: 'Date Palm & Ripe Dates',
    titleUr: 'کھجور کا درخت اور پکی کھجوریں',
    titleRomanUr: 'Khajoor ka Darakht aur Pakki Khajoorein',
    titleHi: 'खजूर का पेड़ और मीठे खजूर',
    meaningSimple:
      'A date palm represents a noble, generous believer, while eating sweet dates points to Quranic sweetness, faith, and pure sustenance.',
    sourceBook: 'Sahih al-Bukhari — Kitab at-Ta’bir & Imam Ibn Sirin (RA)',
    keywords: 'dates khajoor palm tree fruit garden',
  },

  // Travel & Journeys
  {
    id: 'makkah-madinah-journey',
    category: 'travel',
    titleEn: 'Journey to Makkah or Madinah',
    titleUr: 'مکہ مکرمہ یا مدینہ منورہ کا سفر',
    titleRomanUr: 'Makkah ya Madinah ka Safar',
    titleHi: 'मक्का या मदीना का सफ़र',
    meaningSimple:
      'Dreaming of traveling toward the Sacred Sanctuaries is among the finest dreams—signifying spiritual yearning, safety, forgiveness, and heartfelt prayers.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'makkah madinah hajj umrah travel safar journey',
  },
  {
    id: 'clear-road',
    category: 'travel',
    titleEn: 'Walking on a Straight, Lit Path',
    titleUr: 'سیدھے اور روشن راستے پر چلنا',
    titleRomanUr: 'Seedhe aur Roshan Raaste par Chalna',
    titleHi: 'सीधे और उजले रास्ते पर चलना',
    meaningSimple:
      'Walking smoothly on an open, well-lit path indicates clarity in religion, sound guidance, and ease in resolving daily matters.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'path road rasta safar walking straight',
  },
  {
    id: 'ship-boat',
    category: 'travel',
    titleEn: 'Sailing Safely in a Ship or Boat',
    titleUr: 'کشتی یا جہاز میں محفوظ سفر',
    titleRomanUr: 'Kashti ya Jahaaz mein Mehfooz Safar',
    titleHi: 'नाव या जहाज़ में सुरक्षित यात्रा',
    meaningSimple:
      'A steady boat crossing water symbolizes deliverance from distress and reaching safety by Allah’s protection.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'boat ship kashti naav travel sea water',
  },

  // Houses & Masajid
  {
    id: 'spacious-clean-house',
    category: 'houses',
    titleEn: 'Clean, Spacious House',
    titleUr: 'کشادہ اور صاف ستھرا گھر',
    titleRomanUr: 'Kushaada aur Saaf Suthra Ghar',
    titleHi: 'खुला और साफ़-सुथरा घर',
    meaningSimple:
      'Entering a bright, clean, spacious home represents serenity in family life, ease after tightness, and stability in livelihood.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'house home ghar makaan clean spacious',
  },
  {
    id: 'masjid-prayer',
    category: 'houses',
    titleEn: 'Visiting or Praying Inside a Masjid',
    titleUr: 'مسجد میں جانا یا نماز پڑھنا',
    titleRomanUr: 'Masjid mein Jaana ya Namaaz Padhna',
    titleHi: 'मस्जिद जाना या नमाज़ पढ़ना',
    meaningSimple:
      'Being in a Masjid points to closeness to Allah, trustworthy company, fulfilled vows, and protection against worry.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'masjid mosque namaz salah house building',
  },
  {
    id: 'open-door-keys',
    category: 'houses',
    titleEn: 'Holding Keys or an Open Door',
    titleUr: 'چابی ملنا یا کھلا دروازہ',
    titleRomanUr: 'Chaabi Milna ya Khula Darwaza',
    titleHi: 'चाबी मिलना या खुला दरवाज़ा',
    meaningSimple:
      'Keys and open doors symbolize new opportunities, knowledge, lawful provision, and doors of ease opening by Allah’s permission.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'keys chaabi chabi door darwaza house',
  },

  // Children & Family
  {
    id: 'smiling-child',
    category: 'children',
    titleEn: 'Smiling Child or Newborn',
    titleUr: 'مسکراتا بچہ یا نومولود',
    titleRomanUr: 'Muskurata Bachcha ya Naumaulood',
    titleHi: 'मुस्कुराता बच्चा या नवजात शिशु',
    meaningSimple:
      'A calm, cheerful child generally signifies good news, warmth in family ties, and renewed hope.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'child baby bachcha baccha smiling newborn family',
  },
  {
    id: 'greeting-parents',
    category: 'children',
    titleEn: 'Greeting Parents with Respect',
    titleUr: 'والدین سے محبت سے ملنا',
    titleRomanUr: 'Waalidain se Mohabbat se Milna',
    titleHi: 'माता-पिता से प्रेमपूर्वक मिलना',
    meaningSimple:
      'Seeing parents cheerful or serving them respectfully points to barakah (blessing), answered prayers, and spiritual comfort.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'parents mother father maa baap family children',
  },

  // Other Common Symbols
  {
    id: 'reading-quran',
    category: 'other',
    titleEn: 'Reciting the Holy Quran',
    titleUr: 'قرآنِ پاک کی تلاوت کرنا',
    titleRomanUr: 'Quran-e-Pak ki Tilawat Karna',
    titleHi: 'क़ुरआन शरीफ़ की तिलावत करना',
    meaningSimple:
      'Reciting or holding the Quran with reverence signifies guidance, honor, trustworthiness, and tranquility of heart.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'quran tilawat book recitation reading',
  },
  {
    id: 'white-garment',
    category: 'other',
    titleEn: 'Wearing Clean White Clothes',
    titleUr: 'صاف سفید لباس پہننا',
    titleRomanUr: 'Saaf Safed Libas Pehanna',
    titleHi: 'साफ़ सफ़ेद कपड़ा पहनना',
    meaningSimple:
      'Clean white garments indicate uprightness in religion, dignity, modesty, and peace of conscience.',
    sourceBook: 'Sahih al-Bukhari — Kitab at-Ta’bir & Imam Ibn Sirin (RA)',
    keywords: 'white clothes dress kapde libas garment',
  },
  {
    id: 'milk-honey',
    category: 'other',
    titleEn: 'Drinking Pure Milk or Honey',
    titleUr: 'خالص دودھ یا شہد پینا',
    titleRomanUr: 'Khaalis Doodh ya Shehad Peena',
    titleHi: 'शुद्ध दूध या शहद पीना',
    meaningSimple:
      'In Prophetic Hadith (Sahih al-Bukhari), milk symbolizes sound knowledge and natural faith (Fitrah), while pure honey indicates healing and halal blessing.',
    sourceBook: 'Sahih al-Bukhari — Kitab at-Ta’bir',
    keywords: 'milk doodh honey shehad shahad food drink',
  },
  {
    id: 'bread',
    category: 'other',
    titleEn: 'Fresh Bread',
    titleUr: 'تازہ روٹی دیکھنا یا کھانا',
    titleRomanUr: 'Taaza Roti Dekhna ya Khaana',
    titleHi: 'ताज़ा रोटी देखना या खाना',
    meaningSimple:
      'Warm, clean bread signifies lawful daily sustenance, contentment, and steady relief from want.',
    sourceBook: "Ta'bir al-Ru'ya — Imam Muhammad ibn Sirin (RA)",
    keywords: 'bread roti food sustenance khana',
  },
  {
    id: 'crying-quietly',
    category: 'other',
    titleEn: 'Quietly Shedding Tears in Prayer',
    titleUr: 'دعا میں خاموشی سے آنسو بہانا',
    titleRomanUr: 'Dua mein Khamoshi se Aansoo Bahana',
    titleHi: 'दुआ में चुपचाप आँसू बहाना',
    meaningSimple:
      'Quiet tears without wailing often signal relief from sorrow, acceptance of repentance, and joy soon following hardship.',
    sourceBook: "Ta'tir al-Anam fi Ta'bir al-Manam — Allama Abdul Ghani al-Nabulsi (RA)",
    keywords: 'crying tears rona aansoo dua relief',
  },
];
