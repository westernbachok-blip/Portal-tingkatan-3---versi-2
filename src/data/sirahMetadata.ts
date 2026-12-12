import type { NahuSubtopicRef, SirahUnitCategory } from '../types/curriculum';

export const SIRAH_BOOK_METADATA = {
  arabicSeriesTitle: 'السِّيْرَةُ النَّبَوِيَّةُ لِلسَّنَةِ الثَّالِثَةِ (الجُزْءُ الثَّالِثُ)',
  arabicSubtitle:
    'مُقَرَّرُ قِطَاعِ المَعَاهِدِ الأَزْهَرِيَّةِ · المَنْهَجُ الرَّسْمِيُّ لِلطُّلَّابِ بِالمُؤَسَّسَةِ الإِسْلَامِيَّةِ الكَلَنْتَانِيَّةِ (YIK)',
  malaySeriesTitle: 'Al-Sirah al-Nabawiyyah · Juzuk 3 (Tingkatan 3)',
  levelArabic:
    'لِطُلَّابِ السَّنَةِ الثَّالِثَةِ بِالمَعَاهِدِ الدِّيْنِيَّةِ بِكَلَنْتَانَ (YIK)',
  levelMalay: 'Tingkatan 3 · Yayasan Islam Kelantan (YIK) / Sukatan Al-Azhar',
  authorArabic:
    'أ.د. عَبْدُ المَقْصُوْدِ نَصَّار وَ أ.د. مُحَمَّد الطَّيِّب النَّجَّار (مُرَاجَعَةُ الشَّيْخِ عَلِي أَحْمَدَ إِبْرَاهِيْمَ خَلِيْلٍ)',
  authorMalay:
    'Prof. Dr. Abdul Maqsud Nassar & Prof. Dr. Muhammad al-Tayyib al-Najjar (Universiti Al-Azhar)',
  reviewerArabic:
    'قِطَاعُ المَعَاهِدِ الأَزْهَرِيَّةِ وَالمُؤَسَّسَةُ الإِسْلَامِيَّةُ الكَلَنْتَانِيَّةُ (YIK)',
  publisherMalay:
    'Yayasan Islam Kelantan (YIK), Nilam Puri · Cetakan Pertama 2018',
  editionNote:
    'Edisi Rasmi YIK 2018 · 80 halaman kitab / 84 halaman PDF · 17 Pelajaran Lengkap & 22 Soalan Rasmi (m.s. 73–79)',
  pdfPath: '/assets/aistudio/Buku_Sirah_Nabawiah__Ting_3__a093e86b.pdf',
  totalPdfPages: 84,
  reversePageOrder: false,
  subjectIllustration: '',
  manuscriptHeroPhoto: '',
};

export function sirahBookPageToPdfPage(bookPage: number): number {
  const safePage = Number.isFinite(bookPage) ? Math.round(bookPage) : 1;
  if (safePage <= 0) return 1;
  if (safePage === 1) return 3;
  return Math.min(84, Math.max(1, safePage + 2));
}

export const SIRAH_MUQADDIMAH = {
  titleArabic: 'مُقَدِّمَةُ المُؤَلِّفَيْنِ وَمَنْهَجُ السِّيْرَةِ النَّبَوِيَّةِ (ص ٣–٦)',
  titleMalay:
    'Muqaddimah Pengarang & Sukatan Rasmi Al-Sirah al-Nabawiyyah (m.s. 3–6)',
  bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  paragraphsArabic: [
    'الحَمْدُ لِلّٰهِ رَبِّ العَالَمِيْنَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الأُمِّيِّ، المَبْعُوْثِ رَحْمَةً لِلْعَالَمِيْنَ، وَعَلَى آلِهِ وَصَحْبِهِ وَمَنْ تَبِعَهُمْ بِإِحْسَانٍ إِلَى يَوْمِ الدِّيْنِ.',
    'وَبَعْدُ: فَهٰذَا هُوَ الجُزْءُ الثَّالِثُ مِنْ كِتَابِ السِّيْرَةِ النَّبَوِيَّةِ الَّذِي أُعِدَّ لِطُلَّابِ السَّنَةِ الثَّالِثَةِ الإِعْدَادِيَّةِ بِالمَعَاهِدِ الأَزْهَرِيَّةِ (وَالمُقَرَّرِ لِطُلَّابِ السَّنَةِ الثَّالِثَةِ بِالمُؤَسَّسَةِ الإِسْلَامِيَّةِ بِكَلَنْتَانَ). وَقَدْ حَرَصْنَا فِي تَأْلِيْفِهِ عَلَى العِنَايَةِ بِالأُسْلُوْبِ العَرَبِيِّ السَّهْلِ الوَاضِحِ، وَإِبْرَازِ الصُّوَرِ المُشْرِقَةِ لِلسِّيْرَةِ النَّبَوِيَّةِ، وَتَجْلِيَةِ العِظَاتِ وَالعِبَرِ وَالدُّرُوْسِ المُسْتَفَادَةِ مِنْ كُلِّ حَدَثٍ فِي سِيْرَةِ الرَّسُوْلِ الأَعْظَمِ ﷺ.',
    'مَنْهَجُ السِّيْرَةِ النَّبَوِيَّةِ (ص ٥–٦): يَنْقَسِمُ المُقَرَّرُ إِلَى قِسْمَيْنِ رَئِيْسَيْنِ: الأَوَّلُ: كُتُبُ رَسُوْلِ اللّٰهِ ﷺ إِلَى المُلُوْكِ وَالرُّؤَسَاءِ، ثُمَّ فَتْحُ خَيْبَرَ، فَغَزْوَةُ مُؤْتَةَ، فَفَتْحُ مَكَّةَ وَالعِبْرَةُ مِنْهُ، فَغَزْوَةُ حُنَيْنٍ وَحِصَارُ الطَّائِفِ، فَغَزْوَةُ تَبُوْكَ، فَالوُفُوْدُ، فَحَجَّةُ الوَدَاعِ، فَوَفَاةُ الرَّسُوْلِ ﷺ، ثُمَّ الجَانِبُ الخُلُقِيُّ الَّذِي ظَهَرَ بِهِ ﷺ بَعْدَ الهِجْرَةِ (الشَّجَاعَةُ، السِّيَاسَةُ الرَّشِيْدَةُ، الوَفَاءُ بِالعَهْدِ، الحِلْمُ، الجُوْدُ، وَالزُّهْدُ).',
    'وَالقِسْمُ الثَّانِي (ص ٤٦–٧١): تَرْجَمَةُ سَبْعَةٍ مِنْ كِبَارِ الصَّحَابَةِ الكِرَامِ لِتَكُوْنَ حَيَاتُهُمْ أُسْوَةً حَسَنَةً لِلطُّلَّابِ؛ وَهُمْ: عَبْدُ اللّٰهِ بْنُ عَبَّاسٍ، وَعَبْدُ اللّٰهِ بْنُ مَسْعُوْدٍ، وَزَيْدُ بْنُ ثَابِتٍ، وَعَمْرُو بْنُ العَاصِ، وَخَالِدُ بْنُ الوَلِيْدِ، وَسَعْدُ بْنُ أَبِي وَقَّاصٍ، وَأَبُو عُبَيْدَةَ بْنُ الجَرَّاحِ رَضِيَ اللّٰهُ عَنْهُمْ أَجْمَعِيْنَ — مَعَ عِنَايَةٍ خَاصَّةٍ بِجِهَادِهِمْ وَأَخْلَاقِهِمْ وَدَوْرِهِمْ فِي نَشْرِ الإِسْلَامِ، ثُمَّ تَذْيِيْلِ الكِتَابِ بِاثْنَيْنِ وَعِشْرِيْنَ سُؤَالًا شَامِلًا (ص ٧٣–٧٩).',
  ],
  paragraphsMalay: [
    'Segala puji bagi Allah Tuhan sekalian alam. Selawat dan salam ke atas junjungan kita Nabi Muhammad SAW, nabi yang ummi yang diutuskan sebagai rahmat buat seluruh alam, serta ke atas ahli keluarga, para sahabat dan sekalian pengikut mereka dengan ihsan hingga Hari Pembalasan.',
    'Amma ba\'du: Ini adalah Juzuk Ketiga daripada kitab Al-Sirah al-Nabawiyyah yang disusun bagi pelajar Tahun Ketiga peringkat I\'dadiyyah di Maahad-Maahad al-Azhar dan menjadi teks rasmi Tingkatan 3 Yayasan Islam Kelantan (YIK). Pengarang menumpukan usaha pada gaya bahasa Arab yang mudah difahami, memaparkan lembaran sejarah yang bercahaya serta menonjolkan pengajaran, iktibar dan didikan jiwa daripada setiap peristiwa dalam kehidupan Rasulullah SAW.',
    'Sukatan Pelajaran Rasmi (m.s. 5–6): Kitab ini terbahagi kepada dua bahagian besar. Bahagian Pertama (m.s. 7–45) merangkumi pengutusan surat-surat dakwah kepada raja-raja dan pemimpin dunia, Pembukaan Khaybar, Perang Mu\'tah, Pembukaan Kota Makkah berserta ibrahnya, Perang Hunayn dan pengepungan Ta\'if, Perang Tabuk, kedatangan rombongan kabilah Arab (Tahun Wufud), Haji Wada\', Kewafatan Baginda SAW, serta penelitian terhadap 6 akhlak kepimpinan Baginda selepas Hijrah (keberanian, kebijaksanaan siasah, menunaikan janji, sifat santun/hilm, kemurahan hati dan kezuhudan).',
    'Bahagian Kedua (m.s. 46–71) pula membentangkan biografi tujuh orang sahabat agung sebagai teladan sepanjang zaman: Abdullah bin Abbas, Abdullah bin Mas\'ud, Zayd bin Thabit, Amr bin al-\'As, Khalid bin al-Walid, Sa\'d bin Abi Waqqas, dan Abu Ubaydah bin al-Jarrah r.a., dengan sorotan terhadap akhlak, ilmu dan peranan mereka menyebarkan Islam; diakhiri dengan 22 soalan rasmi ulang kaji pada halaman 73–79.',
  ],
  signOffArabic:
    'القَاهِرَةُ فِي رَجَب ١٣٩١ هـ / سِبْتَمْبَر ١٩٧١ م — طَبْعَةُ المُؤَسَّسَةِ الإِسْلَامِيَّةِ بِكَلَنْتَانَ (٢٠١٨ م)',
  signOffMalay:
    'Prof. Dr. Abdul Maqsud Nassar & Prof. Dr. Muhammad al-Tayyib al-Najjar (Kaherah, Rejab 1391H / Sept 1971M) · Edisi YIK Kelantan 2018.',
};

export interface SirahTocChapterEntry {
  chapterNumber: number;
  numberLabel: string;
  unit: SirahUnitCategory;
  unitLabelMalay: string;
  arabicTitle: string;
  malayTitle: string;
  periodMeta: string;
  pageRange: string;
  startBookPage: number;
  summaryMalay: string;
  lessonId: number;
  subtopics: NahuSubtopicRef[];
}

export const SIRAH_TOC_CHAPTERS: SirahTocChapterEntry[] = [
  {
    chapterNumber: 1,
    numberLabel: '01',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'كُتُبُ رَسُوْلِ اللّٰهِ ﷺ إِلَى المُلُوْكِ وَالرُّؤَسَاءِ',
    malayTitle: 'Surat Rasulullah SAW Kepada Raja & Pemimpin',
    periodMeta: 'Selepas Perjanjian Hudaybiyyah · Tahun 6–7H',
    pageRange: 'm.s. 7–10',
    startBookPage: 7,
    summaryMalay:
      'Diplomasi sejagat Islam pasca Hudaybiyyah: surat dakwah kepada Heraclius (Rum), Kisra (Parsi), al-Muqawqis (Mesir) serta al-Najashi (Habasyah), beserta watak para utusan sahabat dan 4 natijah dakwah.',
    lessonId: 1,
    subtopics: [
      {
        titleArabic: 'كِتَابُ النَّبِيِّ ﷺ إِلَى هِرَقْلَ عَظِيْمِ الرُّوْمِ وَكِسْرَى مَلِكِ الفُرْسِ',
        titleMalay: 'Surat Kepada Heraclius (Rum) & Kisra (Parsi)',
        bookPage: 7,
      },
      {
        titleArabic: 'كِتَابُهُ ﷺ إِلَى المُقَوْقِسِ عَظِيْمِ القِبْطِ وَالنَّجَاشِيِّ مَلِكِ الحَبَشَةِ',
        titleMalay: 'Surat Kepada Al-Muqawqis (Mesir) & Al-Najashi (Habasyah)',
        bookPage: 8,
      },
      {
        titleArabic: 'النَّتَائِجُ المُتَرَتِّبَةُ عَلَى إِرْسَالِ الكُتُبِ',
        titleMalay: '4 Kesan & Natijah Pengiriman Surat Dakwah',
        bookPage: 9,
      },
    ],
  },
  {
    chapterNumber: 2,
    numberLabel: '02',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'فَتْحُ خَيْبَرَ (سَنَةَ ٧ هـ / ٦٢٨ م)',
    malayTitle: 'Pembukaan Kota Khaybar (Tahun 7H)',
    periodMeta: 'Muharam 7H / 628M · 1,600 Tentera Islam',
    pageRange: 'm.s. 11–15',
    startBookPage: 11,
    summaryMalay:
      'Punca pakatan Yahudi Khaybar dengan Ghatafan, pergerakan senyap 1,600 tentera Muslimin, kepahlawanan Ali bin Abi Talib menumbangkan Marhab di Hisn al-Na\'im, syarat perdamaian, ghanimah serta pembukaan Fadak dan Wadi al-Qura.',
    lessonId: 2,
    subtopics: [
      {
        titleArabic: 'أَسْبَابُ فَتْحِ خَيْبَرَ وَخُرُوْجُ المُسْلِمِيْنَ وَمَصَاعِبُهَا',
        titleMalay: 'Sebab Peperangan, Persiapan & Peta Kubu Khaybar',
        bookPage: 11,
      },
      {
        titleArabic: 'فَتْحُ الحُصُوْنِ وَبُطُوْلَةُ عَلِيِّ بْنِ أَبِي طَالِبٍ رَضِيَ اللّٰهُ عَنْهُ',
        titleMalay: 'Kejatuhan Kubu & Pertarungan Ali Menentang Marhab',
        bookPage: 12,
      },
      {
        titleArabic: 'شُرُوْطُ الصُّلْحِ وَالغَنَائِمُ وَفَدَكُ وَالنَّتَائِجُ',
        titleMalay: '4 Syarat Perdamaian, Ghanimah, Fadak & Natijahnya',
        bookPage: 13,
      },
    ],
  },
  {
    chapterNumber: 3,
    numberLabel: '03',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'غَزْوَةُ مُؤْتَةَ (جُمَادَى الأُوْلَى سَنَةَ ٨ هـ / ٦٢٩ م)',
    malayTitle: "Peperangan Mu'tah (Jamadilawal 8H)",
    periodMeta: 'Jamadilawal 8H / 629M · 3,000 vs 100,000 Tentera',
    pageRange: 'm.s. 16–19',
    startBookPage: 16,
    summaryMalay:
      'Pembunuhan utusan Harith bin Umayr al-Azdi, pengiriman 3,000 tentera dipimpin Zayd bin Harithah, Ja\'far bin Abi Talib dan Abdullah bin Rawahah, kebijaksanaan taktikal Khalid bin al-Walid serta 3 ibrah besar.',
    lessonId: 3,
    subtopics: [
      {
        titleArabic: 'سَبَبُ الغَزْوَةِ وَوَصَايَا النَّبِيِّ ﷺ لِلْجَيْشِ',
        titleMalay: 'Pembunuhan Utusan & Etika Perang Dalam Wasiat Nabi SAW',
        bookPage: 16,
      },
      {
        titleArabic: 'اسْتِشْهَادُ القَادَةِ الثَّلَاثَةِ وَتَوَلِّي خَالِدِ بْنِ الوَلِيْدِ القِيَادَةَ',
        titleMalay: 'Kesyahidan 3 Panglima & Taktik Pengunduran Khalid',
        bookPage: 17,
      },
      {
        titleArabic: 'تَعْزِيَةُ أَهْلِ جَعْفَرَ وَأَثَرُ الغَزْوَةِ وَالعِبَرُ مِنْهَا',
        titleMalay: 'Takziah Keluarga Ja\'far, Kesan Sejarah & 3 Ibrah Utama',
        bookPage: 18,
      },
    ],
  },
  {
    chapterNumber: 4,
    numberLabel: '04',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'فَتْحُ مَكَّةَ (٢٠ رَمَضَان سَنَةَ ٨ هـ / يَنَايِر ٦٣٠ م) وَالعِبْرَةُ مِنْهُ',
    malayTitle: 'Pembukaan Kota Makkah (8H) & Ibrahnya',
    periodMeta: '20 Ramadan 8H / Jan 630M · 10,000 Tentera',
    pageRange: 'm.s. 20–26',
    startBookPage: 20,
    summaryMalay:
      'Pengkhianatan Quraisy membantu Bani Bakr terhadap Khuza\'ah, pergerakan rahsia 10,000 tentera ke Marr al-Zahran, pengislaman Abu Sufyan, pengisytiharan amnesti agung "Antum al-Tulaqa\'", pembersihan Kaabah dan 2 pengajaran besar.',
    lessonId: 4,
    subtopics: [
      {
        titleArabic: 'نَقْضُ قُرَيْشٍ لِصُلْحِ الحُدَيْبِيَةِ وَشِعْرُ عَمْرِو بْنِ سَالِمٍ',
        titleMalay: 'Pencabulan Hudaybiyyah & Persiapan Rahsia 10,000 Tentera',
        bookPage: 20,
      },
      {
        titleArabic: 'إِسْلَامُ أَبِي سُفْيَانَ وَدُخُوْلُ مَكَّةَ وَتَطْهِيْرُ الكَعْبَةِ',
        titleMalay: 'Islamnya Abu Sufyan, Kemasukan Makkah & "Antum al-Tulaqa\'"',
        bookPage: 21,
      },
      {
        titleArabic: 'نَتَائِجُ فَتْحِ مَكَّةَ وَالعِبْرَةُ مِنْهُ',
        titleMalay: '4 Natijah Pembukaan Makkah & Ibrah Kemaafan Ketika Berkuasa',
        bookPage: 24,
      },
    ],
  },
  {
    chapterNumber: 5,
    numberLabel: '05',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'غَزْوَةُ حُنَيْنٍ وَحِصَارُ الطَّائِفِ (شَوَّال سَنَةَ ٨ هـ)',
    malayTitle: "Peperangan Hunayn & Pengepungan Ta'if (8H)",
    periodMeta: 'Syawal 8H · 12,000 Tentera Muslimin',
    pageRange: 'm.s. 27–30',
    startBookPage: 27,
    summaryMalay:
      'Pakatan Hawazin dan Thaqif di bawah Malik bin Awf, iktibar ujub dengan jumlah 12,000 tentera, serang hendap lembah Hunayn, keteguhan Rasulullah SAW, rampasan di Ji\'ranah, kepungan Ta\'if serta Surah al-Tawbah 25–27.',
    lessonId: 5,
    subtopics: [
      {
        titleArabic: 'خُرُوْجُ هَوَازِنَ وَثَقِيْفٍ وَاعْتِزَازُ البَعْضِ بِالكَثْرَةِ',
        titleMalay: 'Pakatan Hawazin-Thaqif & Ujian Keangkuhan Bilangan Ramai',
        bookPage: 27,
      },
      {
        titleArabic: 'ثَبَاتُ النَّبِيِّ ﷺ وَالنَّصْرُ وَتَوْزِيْعُ الغَنَائِمِ بِالجِعْرَانَةِ',
        titleMalay: 'Keteguhan Nabi SAW, Kemenangan & Pembahagian di Ji\'ranah',
        bookPage: 28,
      },
      {
        titleArabic: 'حِصَارُ الطَّائِفِ وَنَتَائِجُ الغَزْوَةِ وَالعِبَرُ مِنْهَا',
        titleMalay: 'Pengepungan Ta\'if, Natijah & 3 Pengajaran Hunayn',
        bookPage: 29,
      },
    ],
  },
  {
    chapterNumber: 6,
    numberLabel: '06',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'غَزْوَةُ تَبُوْكَ / غَزْوَةُ العُسْرَةِ (رَجَب سَنَةَ ٩ هـ)',
    malayTitle: "Peperangan Tabuk / Ghazwat al-'Usrah (9H)",
    periodMeta: 'Rejab 9H · 30,000 Tentera ke Sempadan Syam',
    pageRange: 'm.s. 31–35',
    startBookPage: 31,
    summaryMalay:
      'Ujian musim panas dan kekurangan bekalan, pengorbanan harta Abu Bakar dan Uthman, kisah al-Baka\'un, perjanjian Tabuk dan Dawmat al-Jandal, serta pemulauan 50 hari terhadap 3 sahabat yang jujur (Ka\'b, Murarah, Hilal).',
    lessonId: 6,
    subtopics: [
      {
        titleArabic: 'الِاسْتِعْدَادُ لِغَزْوَةِ العُسْرَةِ وَمَوْقِفُ الصَّحَابَةِ وَالبَكَّائِيْنَ',
        titleMalay: 'Persiapan Tabuk, Infak Sahabat, Golongan Munafik & Al-Baka\'un',
        bookPage: 31,
      },
      {
        titleArabic: 'الوُصُوْلُ إِلَى تَبُوْكَ وَالمُعَاهَدَاتُ وَقِصَّةُ الثَّلَاثَةِ الَّذِيْنَ خُلِّفُوْا',
        titleMalay: 'Perjanjian Aylah/Dawmat al-Jandal & Ujian 3 Sahabat Jujur',
        bookPage: 32,
      },
      {
        titleArabic: 'نَتَائِجُ غَزْوَةِ تَبُوْكَ وَالعِبَرُ مِنْهَا',
        titleMalay: 'Natijah Politik-Ketenteraan Tabuk & 3 Ibrah Kejujuran Taubat',
        bookPage: 34,
      },
    ],
  },
  {
    chapterNumber: 7,
    numberLabel: '07',
    unit: 'ghazawat_diplomasi',
    unitLabelMalay: 'Unit 1 · Diplomasi & Ghazawat (6H–9H)',
    arabicTitle: 'الوُفُوْدُ إِلَى النَّبِيِّ ﷺ (عَامُ الوُفُوْدِ · سَنَةَ ٩–١٠ هـ)',
    malayTitle: 'Rombongan Utusan Kabilah Arab (Tahun Wufud)',
    periodMeta: 'Tahun 9–10H · Kemenangan Dakwah Seluruh Semenanjung',
    pageRange: 'm.s. 35–36',
    startBookPage: 35,
    summaryMalay:
      'Gelombang pengislaman kabilah-kabilah Arab pasca Tabuk: rombongan Thaqif (syarat berhala Lat dan solat ditolak tegas), Bani Hanifah (angkuh Musaylamah al-Kadhdhab), Yaman, Hadramawt, Bahrain dan Oman.',
    lessonId: 7,
    subtopics: [
      {
        titleArabic: 'إِقْبَالُ القَبَائِلِ وَوَفْدُ ثَقِيْفٍ',
        titleMalay: 'Kesediaan Kabilah Arab & Syarat Utusan Thaqif Yang Ditolak',
        bookPage: 35,
      },
      {
        titleArabic: 'وَفْدُ بَنِي حَنِيْفَةَ (مُسَيْلِمَةُ) وَوُفُوْدُ اليَمَنِ وَالخَلِيْجِ',
        titleMalay: 'Rombongan Bani Hanifah, Yaman, Hadramawt, Bahrain & Oman',
        bookPage: 36,
      },
    ],
  },
  {
    chapterNumber: 8,
    numberLabel: '08',
    unit: 'wada_akhlak_nabawi',
    unitLabelMalay: 'Unit 2 · Haji Wada\', Kewafatan & Akhlak Kenabian',
    arabicTitle: 'حَجَّةُ الوَدَاعِ (سَنَةَ ١٠ هـ / ٦٣٢ م)',
    malayTitle: "Haji Wada' & Khutbah Agung di Arafah (10H)",
    periodMeta: 'Zulkaedah–Zulhijjah 10H / 632M · 100,000+ Jemaah',
    pageRange: 'm.s. 37–39',
    startBookPage: 37,
    summaryMalay:
      'Pelaksanaan manasik haji Nabi SAW bersama lebih 100,000 sahabat, isi kandungan Khutbah Wada\' tentang kesucian nyawa dan harta, penghapusan riba dan al-Nasi\', hak wanita, persaudaraan Islam serta turunnya Surah al-Ma\'idah ayat 3.',
    lessonId: 8,
    subtopics: [
      {
        titleArabic: 'خُرُوْجُ النَّبِيِّ ﷺ لِلْحَجِّ وَمَنَاسِكُهُ',
        titleMalay: 'Perjalanan Haji 100,000 Jemaah dari Dzul Hulayfah ke Arafah',
        bookPage: 37,
      },
      {
        titleArabic: 'خُطْبَةُ حَجَّةِ الوَدَاعِ وَتَمَامُ الدِّيْنِ',
        titleMalay: '6 Teras Khutbah Wada\' & Ayat Kesempurnaan Agama (Al-Ma\'idah: 3)',
        bookPage: 37,
      },
    ],
  },
  {
    chapterNumber: 9,
    numberLabel: '09',
    unit: 'wada_akhlak_nabawi',
    unitLabelMalay: 'Unit 2 · Haji Wada\', Kewafatan & Akhlak Kenabian',
    arabicTitle: 'وَفَاةُ رَسُوْلِ اللّٰهِ ﷺ (١٢ رَبِيْع الأَوَّل سَنَةَ ١١ هـ / ٦٣٣ م)',
    malayTitle: 'Kewafatan Rasulullah SAW (12 Rabiulawal 11H)',
    periodMeta: 'Akhir Safar – 12 Rabiulawal 11H · Usia 63 Tahun',
    pageRange: 'm.s. 40',
    startBookPage: 40,
    summaryMalay:
      'Permulaan gering Baginda di rumah Sayyidah Aishah r.a., bisikan rahsia kepada Fatimah al-Zahra\' r.a., pemilihan al-Rafiq al-A\'la pada usia 63 tahun selepas 23 tahun risalah, serta prinsip takwa sebagai neraca kemuliaan umat.',
    lessonId: 9,
    subtopics: [
      {
        titleArabic: 'مَرَضُ النَّبِيِّ ﷺ وَحَدِيْثُهُ مَعَ فَاطِمَةَ رَضِيَ اللّٰهُ عَنْهَا',
        titleMalay: 'Detik Gering Baginda, Imamah Abu Bakar & Bisikan kepada Fatimah',
        bookPage: 40,
      },
      {
        titleArabic: 'انْتِقَالُهُ ﷺ إِلَى الرَّفِيْقِ الأَعْلَى وَالدَّعْوَةُ الخَالِدَةُ',
        titleMalay: 'Kewafatan Usia 63 Tahun & Warisan Risalah Berasaskan Takwa',
        bookPage: 40,
      },
    ],
  },
  {
    chapterNumber: 10,
    numberLabel: '10',
    unit: 'wada_akhlak_nabawi',
    unitLabelMalay: 'Unit 2 · Haji Wada\', Kewafatan & Akhlak Kenabian',
    arabicTitle: 'الجَانِبُ الخُلُقِيُّ الَّذِي ظَهَرَ بِهِ ﷺ بَعْدَ الهِجْرَةِ',
    malayTitle: '6 Sisi Akhlak & Kepimpinan Rasulullah SAW Selepas Hijrah',
    periodMeta: 'Fasa Madinah 1H–11H · Teladan Kepimpinan Agung',
    pageRange: 'm.s. 41–45',
    startBookPage: 41,
    summaryMalay:
      'Enam sifat teras kepimpinan Rasulullah SAW di Madinah: Keberanian (al-Shaja\'ah), Kebijaksanaan Siasah (al-Siyasah al-Rashidah), Menunaikan Janji (al-Wafa\' bil-\'Ahd), Sifat Santun & Pemaaf (al-Hilm), Kemurahan Hati (al-Jud) dan Kezuhudan (al-Zuhd).',
    lessonId: 10,
    subtopics: [
      {
        titleArabic: 'الشَّجَاعَةُ وَالسِّيَاسَةُ الرَّشِيْدَةُ وَالوَفَاءُ بِالعَهْدِ',
        titleMalay: 'Keberanian, Kebijaksanaan Siasah Negara & Menepati Janji',
        bookPage: 41,
      },
      {
        titleArabic: 'الحِلْمُ وَالجُوْدُ وَالزُّهْدُ',
        titleMalay: 'Sifat Hilm (Santun), Pemurah Luar Biasa & Kezuhudan Dunia',
        bookPage: 43,
      },
    ],
  },
  {
    chapterNumber: 11,
    numberLabel: '11',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'عَبْدُ اللّٰهِ بْنُ عَبَّاسٍ رَضِيَ اللّٰهُ عَنْهُمَا',
    malayTitle: 'Abdullah bin Abbas r.a. (Habr al-Ummah & Tarjuman al-Quran)',
    periodMeta: '3 SH – 68H · 1,670 Hadis · Wafat di Ta\'if (71 Tahun)',
    pageRange: 'm.s. 46–49',
    startBookPage: 46,
    summaryMalay:
      'Kelahiran di Syi\'b Abi Talib, doa keberkatan ilmu Nabi SAW, gelaran Habr al-Ummah, tawaduk bersama Zayd bin Thabit, jawatan gabenor Basrah, penyertaan jihad di Afrika Utara, Parsi dan Konstantinopel, serta adab menuntut ilmu.',
    lessonId: 11,
    subtopics: [
      {
        titleArabic: 'نَسَبُهُ وَدُعَاءُ النَّبِيِّ ﷺ لَهُ وَمَكَانَتُهُ العِلْمِيَّةُ',
        titleMalay: 'Nasab, Doa Nabi SAW & 1,670 Hadis Riwayat Ibnu Abbas',
        bookPage: 46,
      },
      {
        titleArabic: 'أَخْلَاقُهُ وَحُرُوْبُهُ وَتَوَاضُعُهُ مَعَ زَيْدِ بْنِ ثَابِتٍ',
        titleMalay: 'Jihad Luar Negara, Tawaduk Menuntut Ilmu & Wafat 68H',
        bookPage: 47,
      },
    ],
  },
  {
    chapterNumber: 12,
    numberLabel: '12',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'عَبْدُ اللّٰهِ بْنُ مَسْعُوْدٍ رَضِيَ اللّٰهُ عَنْهُ',
    malayTitle: "Abdullah bin Mas'ud r.a. (Pembaca Al-Quran Lantang Pertama)",
    periodMeta: 'Wafat 32H di Madinah · Dua Hijrah & Pejuang Badar',
    pageRange: 'm.s. 50–52',
    startBookPage: 50,
    summaryMalay:
      'Kisah pengislaman dari penggembala kambing yang amanah, keberanian membaca Surah al-Rahman secara lantang di Kaabah, dua hijrah, khidmat setia kepada Rasulullah SAW, menewaskan Abu Jahal di Badar serta pujian Nabi SAW terhadap betisnya.',
    lessonId: 12,
    subtopics: [
      {
        titleArabic: 'إِسْلَامُهُ وَجَهْرُهُ بِالقُرْآنِ عِنْدَ الكَعْبَةِ',
        titleMalay: 'Kisah Amanah Kambing & Bacaan Lantang Pertama di Kaabah',
        bookPage: 50,
      },
      {
        titleArabic: 'هِجْرَتَاهُ وَمَوْقِفُهُ يَوْمَ بَدْرٍ وَمَنْزِلَتُهُ عِنْدَ النَّبِيِّ ﷺ',
        titleMalay: 'Dua Hijrah, Tewaskan Abu Jahal, Khidmat & Wafat 32H',
        bookPage: 51,
      },
    ],
  },
  {
    chapterNumber: 13,
    numberLabel: '13',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'زَيْدُ بْنُ ثَابِتٍ رَضِيَ اللّٰهُ عَنْهُ',
    malayTitle: 'Zayd bin Thabit r.a. (Penulis Wahyu & Pengumpul Al-Quran)',
    periodMeta: '11 Tahun Ketika Hijrah – Wafat 45H · Pakar Faraid & Bahasa',
    pageRange: 'm.s. 53–56',
    startBookPage: 53,
    summaryMalay:
      'Kecerdasan luar biasa mengusai bahasa Yahudi dalam 15 hari, peranan sebagai penulis wahyu, pakar ilmu faraid umat, ketelitiannya mengetuai pengumpulan Al-Quran zaman Khalifah Abu Bakar dan penyalinan mushaf zaman Uthman r.a.',
    lessonId: 13,
    subtopics: [
      {
        titleArabic: 'نَشْأَتُهُ وَتَعَلُّمُهُ اللُّغَةَ وَجِهَادُهُ',
        titleMalay: 'Kemasukan Awal, Penguasaan Bahasa 15 Hari & Penyertaan Jihad',
        bookPage: 53,
      },
      {
        titleArabic: 'جَمْعُ القُرْآنِ الكَرِيْمِ فِي عَهْدِ أَبِي بَكْرٍ وَعُثْمَانَ',
        titleMalay: 'Misi Agung Pengumpulan Al-Quran & Mushaf Uthmani',
        bookPage: 54,
      },
    ],
  },
  {
    chapterNumber: 14,
    numberLabel: '14',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'عَمْرُو بْنُ العَاصِ رَضِيَ اللّٰهُ عَنْهُ',
    malayTitle: "Amr bin al-'As r.a. (Negarawan Pintar & Pembuka Mesir)",
    periodMeta: '47 SH (575M) – Wafat 43H di Mesir · Usia ~90 Tahun',
    pageRange: 'm.s. 57–59',
    startBookPage: 57,
    summaryMalay:
      'Latar dagangan ke Syam, Mesir dan Habasyah, pengislaman bersama Khalid dan Uthman bin Talhah, kepimpinan Sariyyah Dhat al-Salasil, peranan di Syam dan Palestin, pembukaan Mesir zaman Umar serta pembaharuan pentadbiran di Fustat.',
    lessonId: 14,
    subtopics: [
      {
        titleArabic: 'نَشْأَتُهُ وَإِسْلَامُهُ وَدَعْوَتُهُ فِي عُمَانَ',
        titleMalay: 'Kecerdikan Siasah, Pengislaman & Misi Dakwah ke Oman',
        bookPage: 57,
      },
      {
        titleArabic: 'فَتْحُ الشَّامِ وَفِلَسْطِيْنَ وَمِصْرَ وَأَعْمَالُهُ الجَلِيْلَةُ',
        titleMalay: 'Strategi Menentang Artabun, Pembukaan Mesir & Pembinaan Fustat',
        bookPage: 58,
      },
    ],
  },
  {
    chapterNumber: 15,
    numberLabel: '15',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'خَالِدُ بْنُ الوَلِيْدِ رَضِيَ اللّٰهُ عَنْهُ',
    malayTitle: 'Khalid bin al-Walid r.a. (Sayf Allah al-Maslul)',
    periodMeta: '27 SH – Wafat 21H di Homs · Tidak Pernah Kalah',
    pageRange: 'm.s. 60–63',
    startBookPage: 60,
    summaryMalay:
      'Pertemuan nasab dengan Nabi SAW, surat saudaranya al-Walid selepas Umratul Qada\', gelaran Pedang Allah Terhunus selepas 9 pedang patah di Mu\'tah, pemusnahan berhala al-Uzza, perang Riddah, penaklukan Iraq-Syam dan kewafatan di Homs.',
    lessonId: 15,
    subtopics: [
      {
        titleArabic: 'نَسَبُهُ وَقِصَّةُ إِسْلَامِهِ وَرُؤْيَاهُ الصَّادِقَةُ',
        titleMalay: 'Nasab Quraisy, Surat al-Walid & Mimpi Bumi Subur Sebelum Hijrah',
        bookPage: 60,
      },
      {
        titleArabic: 'سَيْفُ اللّٰهِ المَسْلُوْلُ وَفُتُوْحُ العِرَاقِ وَالشَّامِ وَوَفَاتُهُ',
        titleMalay: '9 Pedang Patah di Mu\'tah, Iraq, Yarmuk & Wafat Penuh Ibrah',
        bookPage: 61,
      },
    ],
  },
  {
    chapterNumber: 16,
    numberLabel: '16',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'سَعْدُ بْنُ أَبِي وَقَّاصٍ رَضِيَ اللّٰهُ عَنْهُ',
    malayTitle: "Sa'd bin Abi Waqqas r.a. (Pemanah Pertama & Panglima Qadisiyyah)",
    periodMeta: '10 Dijamin Syurga · Wafat 55H di al-\'Aqiq',
    pageRange: 'm.s. 64–66',
    startBookPage: 64,
    summaryMalay:
      'Ujian mogok lapar ibunya dan turunnya Surah al-Ankabut ayat 8, kemakbulan doa, gelaran pemanah pertama di jalan Allah serta pujian agung di Uhud, kemenangan mutlak al-Qadisiyyah, pembukaan al-Mada\'in dan pengasasan Kufah.',
    lessonId: 16,
    subtopics: [
      {
        titleArabic: 'إِسْلَامُهُ وَبِرُّهُ بِأُمِّهِ وَمَقَامُهُ يَوْمَ أُحُدٍ',
        titleMalay: 'Keteguhan Iman Terhadap Boikot Ibu & "Irmi Fidaka Abi wa Ummi"',
        bookPage: 64,
      },
      {
        titleArabic: 'فَتْحُ القَادِسِيَّةِ وَالمَدَائِنِ وَتَأْسِيْسُ الكُوْفَةِ',
        titleMalay: 'Wasiat Umar r.a., Qadisiyyah, Mada\'in, Kufah & Wafat 55H',
        bookPage: 65,
      },
    ],
  },
  {
    chapterNumber: 17,
    numberLabel: '17',
    unit: 'tokoh_sahabat',
    unitLabelMalay: 'Unit 3 · Biografi 7 Sahabat Agung',
    arabicTitle: 'أَبُو عُبَيْدَةَ بْنُ الجَرَّاحِ رَضِيَ اللّٰهُ عَنْهُ',
    malayTitle: "Abu Ubaydah bin al-Jarrah r.a. (Amin Hadhihi al-Ummah)",
    periodMeta: '26 SH – Syahid 18H (Wabak Taun Amwas) · Usia 58 Tahun',
    pageRange: 'm.s. 67–71',
    startBookPage: 67,
    summaryMalay:
      'Pemegang amanah umat, pengorbanan menentang bapanya di Badar (al-Mujadalah: 22), keberanian mencabut besi topi perang dari pipi Nabi SAW di Uhud hingga patah dua gigi seri, Panglima Agung Syam, kezuhudan yang dikagumi Umar serta syahidnya di Amwas.',
    lessonId: 17,
    subtopics: [
      {
        titleArabic: 'إِسْلَامُهُ وَجِهَادُهُ فِي بَدْرٍ وَأُحُدٍ وَأَمَانَتُهُ',
        titleMalay: 'Amin al-Ummah, Ujian Badar & Pengorbanan di Medan Uhud',
        bookPage: 67,
      },
      {
        titleArabic: 'قِيَادَتُهُ لِجُيُوْشِ الشَّامِ وَزُهْدُهُ وَاسْتِشْهَادُهُ بِطَاعُوْنِ عَمْوَاسَ',
        titleMalay: 'Panglima Agung Syam, Fahl, Zuhud & Syahid Wabak Taun Amwas (18H)',
        bookPage: 69,
      },
    ],
  },
];
