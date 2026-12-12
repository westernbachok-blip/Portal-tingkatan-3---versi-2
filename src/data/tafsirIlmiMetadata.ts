import type { NahuSubtopicRef, TafsirIlmiUnitCategory } from '../types/curriculum';

export const TAFSIR_ILMI_BOOK_METADATA = {
  arabicSeriesTitle: 'التَّفْسِيْرُ العِلْمِيُّ لِطُلَّابِ السَّنَةِ الثَّالِثَةِ',
  arabicSubtitle:
    'بِمَعَاهِدِ تَحْفِيْظِ القُرْآنِ لِقِسْمِ العُلُوْمِ بِالمُؤَسَّسَةِ الإِسْلَامِيَّةِ الكَلَنْتَانِيَّةِ',
  malaySeriesTitle: "Al-Tafsir al-'Ilmi (Tingkatan 3 YIK)",
  levelArabic:
    'لِطُلَّابِ السَّنَةِ الثَّالِثَةِ بِمَعَاهِدِ تَحْفِيْظِ القُرْآنِ (قِسْمِ العُلُوْمِ)',
  levelMalay: 'Tingkatan 3 · Maahad Tahfiz al-Quran Aliran Sains (YIK)',
  authorArabic: 'لَجْنَةُ الكُتُبِ المَدْرَسِيَّةِ بِالمُؤَسَّسَةِ الإِسْلَامِيَّةِ الكَلَنْتَانِيَّةِ',
  authorMalay: 'Jawatankuasa Buku-Buku Teks Sekolah Yayasan Islam Kelantan (YIK)',
  reviewerArabic: 'المُؤَسَّسَةُ الإِسْلَامِيَّةُ الكَلَنْتَانِيَّةُ (YIK)',
  publisherMalay: 'Yayasan Islam Kelantan (YIK)',
  editionNote:
    'Edisi Rasmi Maahad Tahfiz Sains YIK · 40 halaman teks + kulit (41 halaman PDF)',
  pdfPath: '/assets/aistudio/_____________________________5dbbf32d.pdf',
  totalPdfPages: 41,
  reversePageOrder: false,
  subjectIllustration: '',
  manuscriptHeroPhoto: '',
};

export function tafsirIlmiBookPageToPdfPage(bookPage: number): number {
  const safePage = Number.isFinite(bookPage) ? Math.round(bookPage) : 1;
  return Math.min(41, Math.max(1, safePage + 1));
}

export const TAFSIR_ILMI_MUQADDIMAH = {
  titleArabic: 'التَّعْرِيْفُ بِالكِتَابِ وَقَائِمَةُ المَرَاجِعِ المُعْتَمَدَةِ',
  titleMalay: 'Pengenalan Kitab & 17 Rujukan Muktabar (m.s. 39–40)',
  bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  paragraphsArabic: [
    'الحَمْدُ لِلّٰهِ الَّذِي أَنْزَلَ القُرْآنَ الكَرِيْمَ هُدًى لِلنَّاسِ وَبَيِّنَاتٍ مِنَ الهُدَى وَالفُرْقَانِ، وَبَثَّ فِي آيَاتِهِ الكَوْنِيَّةِ أَسْرَارَ الخَلْقِ وَالعِلْمِ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ الصَّادِقِ الأَمِيْنِ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ.',
    'يَجْمَعُ هٰذَا الكِتَابُ المُقَرَّرُ «التَّفْسِيْرُ العِلْمِيُّ لِطُلَّابِ السَّنَةِ الثَّالِثَةِ بِمَعَاهِدِ تَحْفِيْظِ القُرْآنِ لِقِسْمِ العُلُوْمِ» عَشَرَةَ مَوْضُوْعَاتٍ قُرْآنِيَّةٍ رَئِيْسَةٍ، تُعْنَى بِتَفْسِيْرِ الآيَاتِ ذَاتِ الصِّلَةِ بِعُلُوْمِ الطِّبِّ وَالأَجِنَّةِ وَالأَرْضِ وَالبِحَارِ وَالجَوِّ وَالفَلَكِ وَالفِيْزِيَاءِ، مَعَ بَيَانِ مُفْرَدَاتِهَا وَأَسْبَابِ نُزُوْلِهَا وَتَفْسِيْرِهَا التَّحْلِيْلِيِّ وَالإِعْجَازِ العِلْمِيِّ فِيْهَا.',
    'قَائِمَةُ المَرَاجِعِ المُعْتَمَدَةِ (ص ٣٩–٤٠): (١) صَفْوَةُ التَّفَاسِيْرِ – مُحَمَّدُ عَلِيٍّ الصَّابُوْنِيُّ (دَارُ القُرْءَانِ الكَرِيْمِ بَيْرُوْت، ط٤ ١٤٠٢هـ)؛ (٢) الجَامِعُ لِأَحْكَامِ القُرْءَانِ = تَفْسِيْرُ القُرْطُبِيِّ – شَمْسُ الدِّيْنِ القُرْطُبِيُّ، تَحْقِيْقُ أَحْمَدَ البَرْدُوْنِيِّ وَإِبْرَاهِيْمَ أَطْفِيْشَ (دَارُ الكُتُبِ المِصْرِيَّةِ، ط٢ ١٣٨٤هـ)؛ (٣) التَّفْسِيْرُ المُنِيْرُ فِي العَقِيْدَةِ وَالشَّرِيْعَةِ وَالمَنْهَجِ – وَهْبَةُ بْنُ مُصْطَفَى الزُّحَيْلِيُّ (دَارُ الفِكْرِ المُعَاصِرِ ١٩٩١م)؛ (٤) تَفْسِيْرُ المَرَاغِيِّ – أَحْمَدُ مُصْطَفَى المَرَاغِيُّ (مَطْبَعَةُ مُصْطَفَى البَابِيِّ الحَلَبِيِّ بِمِصْرَ)؛ (٥) المُحَرَّرُ الوَجِيْزُ فِي تَفْسِيْرِ الكِتَابِ العَزِيْزِ – القَاضِي ابْنُ عَطِيَّةَ الأَنْدَلُسِيُّ (دَارُ الكُتُبِ العِلْمِيَّةِ، ط٣ ٢٠١١م)؛ (٦) مُخْتَصَرُ تَفْسِيْرِ ابْنِ كَثِيْرٍ – مُحَمَّدُ عَلِيٍّ الصَّابُوْنِيُّ (دَارُ القُرْءَانِ الكَرِيْمِ بَيْرُوْت، ط٧ ١٤٠٢هـ)؛ (٧) التَّفْسِيْرُ الوَسِيْطُ – أ.د. وَهْبَةُ الزُّحَيْلِيُّ (دَارُ الفِكْرِ دِمَشْقُ وَبَيْرُوْت، ط٤ ١٤٣٦هـ)؛ (٨) مِنْ رَوَائِعِ الإِعْجَازِ العِلْمِيِّ فِي القُرْآنِ الكَرِيْمِ – أ.د. عَاطِفُ المَلِيْجِيُّ (مَطْبَعَةُ سَعِيْدٍ عَبْدِ الخَالِقِ، ط٤ ٢٠٠٤م)؛ (٩) فَتْحُ القَدِيْرِ الجَامِعُ بَيْنَ فَنَّيِ الرِّوَايَةِ وَالدِّرَايَةِ مِنْ عِلْمِ التَّفْسِيْرِ – مُحَمَّدُ بْنُ عَلِيٍّ الشَّوْكَانِيُّ (دَارُ الأَرْقَمِ بَيْرُوْت).',
    'وَتَتِمَّةُ المَرَاجِعِ الطِّبِّيَّةِ وَالعِلْمِيَّةِ: (١٠) الطِّبُّ فِي القُرْءَانِ – د. مُحَمَّدُ جَمِيْلٍ الحَبَالِيُّ وَد. وَمِيْضُ رَمْزِيٍّ العُمَرِيُّ (دَارُ النَّفَائِسِ، ط٢ ١٤٢٥هـ)؛ (١١) خَلْقُ الإِنْسَانِ بَيْنَ الطِّبِّ وَالقُرْءَانِ – د. مُحَمَّدُ عَلِيٍّ البَارُّ (الدَّارُ السَّعُوْدِيَّةُ، ط١٣ ١٤٢٦هـ)؛ (١٢) مَوْسُوْعَةُ الإِعْجَازِ العِلْمِيِّ فِي القُرْءَانِ الكَرِيْمِ وَالسُّنَّةِ المُطَهَّرَةِ – يُوْسُفُ الحَاجُ أَحْمَدُ (مَكْتَبَةُ ابْنِ حَجَرٍ، ط١ ١٤٢٤هـ)؛ (١٣) كَلِمَاتُ القُرْءَانِ تَفْسِيْرٌ وَبَيَانٌ – الشَّيْخُ حَسَنَيْنِ مُحَمَّدٌ مَخْلُوْفٌ (هَيْئَةُ الإِغَاثَةِ الإِسْلَامِيَّةِ العَالَمِيَّةِ، ١٤١٦هـ)؛ (١٤) آيَاتُ اللّٰهِ المُبْصِرَةُ – أ.د. تَوْفِيْقُ عِلْوَانَ (دَارُ بَلَنْسِيَةَ، ط٣ ١٤٢٦هـ)؛ (١٥) مِنْ عُلُوْمِ الأَرْضِ القُرْءَانِيَّةِ – د. عَدْنَانُ الشَّرِيْفُ (دَارُ العِلْمِ لِلْمَلَايِيْنِ، ط٤ ٢٠٠٤م)؛ (١٦) مَوْسُوْعَةُ الإِعْجَازِ العِلْمِيِّ فِي القُرْءَانِ الكَرِيْمِ – عَبْدُ الرَّحِيْمِ مَارْدِيْنِيُّ (دَارُ المَحَبَّةِ وَدَارُ آيَةَ، ط١ ١٤٢٥هـ)؛ (١٧) وَجْهُ الإِعْجَازِ العِلْمِيِّ فِي الحَدِيْثِ النَّبَوِيِّ الشَّرِيْفِ: عَلَيْكُمْ بِقِيَامِ اللَّيْلِ – د. عَطِيَّةُ فَتْحِي البَقَرِيُّ (المُؤْتَمَرُ العَالَمِيُّ الثَّامِنُ الإِعْجَازُ العِلْمِيُّ فِي القُرْءَانِ وَالسُّنَّةِ).',
  ],
  paragraphsMalay: [
    'Segala puji bagi Allah yang menurunkan al-Quran sebagai petunjuk kepada umat manusia serta menyingkap rahsia penciptaan dan ilmu pengetahuan di sebalik ayat-ayat kauniyyah-Nya. Selawat dan salam ke atas junjungan besar Nabi Muhammad SAW, ahli keluarga dan para sahabat Baginda sekalian.',
    'Kitab sukatan rasmi "Al-Tafsir al-\'Ilmi" untuk pelajar Tingkatan 3 Maahad Tahfiz al-Quran aliran Sains di bawah Yayasan Islam Kelantan (YIK) ini menghimpunkan 10 topik al-Quran yang meneliti hubung kait wahyu dengan ilmu perubatan, embriologi, hidrologi, oseanografi, meteorologi, astronomi dan fizik moden. Setiap topik disusun lengkap dengan teks ayat, Mufradat, Sabab Nuzul (jika ada), Tafsir dan Bayan, I\'jaz \'Ilmi serta Soalan Latihan.',
    'Senarai 17 Rujukan Rasmi Kitab (m.s. 39–40): (1) Safwat al-Tafasir – Muhammad Ali al-Sabuni; (2) al-Jami\' li Ahkam al-Quran (Tafsir al-Qurtubi) – Imam al-Qurtubi (tahqiq Ahmad al-Barduni & Ibrahim Atfisy); (3) al-Tafsir al-Munir fi al-\'Aqidah wal-Syari\'ah wal-Manhaj – Wahbah bin Mustafa al-Zuhayli; (4) Tafsir al-Maraghi – Ahmad Mustafa al-Maraghi; (5) al-Muharrar al-Wajiz – al-Qadi Ibn \'Atiyyah al-Andalusi; (6) Mukhtasar Tafsir Ibn Kathir – Muhammad Ali al-Sabuni; (7) al-Tafsir al-Wasit – Prof. Dr. Wahbah al-Zuhayli; (8) Min Rawa\'i\' al-I\'jaz al-\'Ilmi fi al-Quran al-Karim – Prof. Dr. \'Atif al-Maliji; (9) Fath al-Qadir – Muhammad bin Ali al-Syawkani.',
    'Rujukan Perubatan & Sains Quranik (10–17): (10) al-Tibb fi al-Quran – Dr. Muhammad Jamil al-Habali & Dr. Wamid Ramzi al-\'Umari; (11) Khalq al-Insan bayna al-Tibb wal-Quran – Dr. Muhammad Ali al-Bar; (12) Mawsu\'at al-I\'jaz al-\'Ilmi fi al-Quran al-Karim wal-Sunnah al-Mutahharah – Yusuf al-Haj Ahmad; (13) Kalimat al-Quran Tafsir wa Bayan – Syeikh Hasanayn Muhammad Makhluf; (14) Ayat Allah al-Mubsirah – Prof. Dr. Tawfiq \'Ilwan; (15) Min \'Ulum al-Ard al-Qur\'aniyyah – Dr. \'Adnan al-Syarif; (16) Mawsu\'at al-I\'jaz al-\'Ilmi fi al-Quran al-Karim – \'Abd al-Rahim Mardini; (17) Wajh al-I\'jaz al-\'Ilmi fi al-Hadith al-Nabawi al-Syarif: \'Alaykum bi Qiyam al-Layl – Dr. \'Atiyyah Fathi al-Baqari.',
  ],
  signOffArabic:
    'لَجْنَةُ الكُتُبِ المَدْرَسِيَّةِ بِالمُؤَسَّسَةِ الإِسْلَامِيَّةِ الكَلَنْتَانِيَّةِ (YIK)',
  signOffMalay:
    'Jawatankuasa Buku-Buku Teks Sekolah, Yayasan Islam Kelantan (YIK).',
};

export interface TafsirIlmiTocChapterEntry {
  chapterNumber: number;
  numberLabel: string;
  unit: TafsirIlmiUnitCategory;
  unitLabelMalay: string;
  arabicTitle: string;
  malayTitle: string;
  surahRef: string;
  pageRange: string;
  startBookPage: number;
  summaryMalay: string;
  interactiveAvailable: boolean;
  lessonId: number;
  subtopics: NahuSubtopicRef[];
}

export const TAFSIR_ILMI_TOC_CHAPTERS: TafsirIlmiTocChapterEntry[] = [
  {
    chapterNumber: 1,
    numberLabel: '01',
    unit: 'insan_kesihatan',
    unitLabelMalay: 'Unit 1 · Insan, Embriologi & Kesihatan',
    arabicTitle: 'المَوْضُوْعُ الأَوَّلُ: الرَّضَاعَةُ وَحِكْمَتُهَا',
    malayTitle: 'Penyusuan Ibu dan Hikmahnya (Al-Ahqaf 46:15–16)',
    surahRef: 'Al-Ahqaf: 15–16',
    pageRange: 'm.s. 1–4',
    startBookPage: 1,
    summaryMalay:
      'Kewajipan berbuat baik kepada ibu bapa, istidlal Sayyidina Ali tentang tempoh hamil minimum 6 bulan dan susuan 2 tahun (30 bulan), kematangan akal usia 40 tahun, serta keajaiban perubatan susu ibu dan hormon Prolactin.',
    interactiveAvailable: true,
    lessonId: 1,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَمَعَانِي المُفْرَدَاتِ (الأَحْقَافُ ١٥–١٦)', titleMalay: 'Ayat Surah al-Ahqaf 46:15–16 & Mufradat', bookPage: 1 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: الحَمْلُ وَالفِصَالُ ٣٠ شَهْرًا', titleMalay: 'Tafsir & Bayan: Istidlal Tempoh 30 Bulan & Usia 40 Tahun', bookPage: 2 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ فِي الرَّضَاعَةِ الطَّبِيْعِيَّةِ', titleMalay: 'I\'jaz \'Ilmi: Khasiat Susu Ibu, Prolactin, WHO & Kajian IQ', bookPage: 3 },
    ],
  },
  {
    chapterNumber: 2,
    numberLabel: '02',
    unit: 'insan_kesihatan',
    unitLabelMalay: 'Unit 1 · Insan, Embriologi & Kesihatan',
    arabicTitle: 'المَوْضُوْعُ الثَّانِي: أَطْوَارُ خَلْقِ الإِنْسَانِ',
    malayTitle: 'Fasa-Fasa Penciptaan Manusia (Al-Mu\'minun 23:12–14)',
    surahRef: "Al-Mu'minun: 12–14",
    pageRange: 'm.s. 5–8',
    startBookPage: 5,
    summaryMalay:
      'Sabab nuzul ucapan Umar al-Khattab RA, 7 fasa kejadian insan daripada saripati tanah, nutfah dalam rahim kukuh, \'alaqah, mudghah, pembentukan tulang sebelum diselaputi daging hingga tiupan roh.',
    interactiveAvailable: true,
    lessonId: 2,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَسَبَبُ النُّزُوْلِ (مُوَافَقَةُ عُمَرَ رَضِيَ اللّٰهُ عَنْهُ)', titleMalay: 'Ayat al-Mu\'minun 23:12–14, Mufradat & Sabab Nuzul', bookPage: 5 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: الأَطْوَارُ السَّبْعَةُ لِلْخَلْقِ', titleMalay: 'Tafsir 7 Peringkat Penciptaan Manusia', bookPage: 6 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ فِي عِلْمِ الأَجِنَّةِ', titleMalay: 'I\'jaz Embriologi: Lapisan Mesoderm, Tulang & Daging', bookPage: 7 },
    ],
  },
  {
    chapterNumber: 3,
    numberLabel: '03',
    unit: 'insan_kesihatan',
    unitLabelMalay: 'Unit 1 · Insan, Embriologi & Kesihatan',
    arabicTitle: 'المَوْضُوْعُ الثَّالِثُ: سِرُّ قِيَامِ اللَّيْلِ',
    malayTitle: 'Rahsia Qiyamullail & Kesihatan (Al-Dhariyat 51:15–21)',
    surahRef: 'Al-Dhariyat: 15–21',
    pageRange: 'm.s. 9–11',
    startBookPage: 9,
    summaryMalay:
      'Sifat golongan muttaqin yang sedikit tidurnya, beristighfar waktu sahur dan berkongsi rezeki dengan orang meminta serta mahrum; serta rahsia perubatan qiyamullail mencegah strok ketika mimpi, resdung dan ulser perut.',
    interactiveAvailable: true,
    lessonId: 3,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (الذَّارِيَاتُ ١٥–٢١)', titleMalay: 'Ayat al-Dhariyat 51:15–21 & Mufradat', bookPage: 9 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: صِفَاتُ المُحْسِنِيْنَ وَالسَّائِلِ وَالمَحْرُوْمِ', titleMalay: 'Tafsir Sifat Muhsinin, Istighfar Sahur & Hak Harta', bookPage: 9 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ وَالطِّبِّيُّ لِقِيَامِ اللَّيْلِ', titleMalay: 'I\'jaz Perubatan: Tidur REM, Wuduk, Paru-Paru & Asid Perut', bookPage: 10 },
    ],
  },
  {
    chapterNumber: 4,
    numberLabel: '04',
    unit: 'insan_kesihatan',
    unitLabelMalay: 'Unit 1 · Insan, Embriologi & Kesihatan',
    arabicTitle: 'المَوْضُوْعُ الرَّابِعُ: أَضْرَارُ مُخَالَطَةِ النِّسَاءِ فِي المَحِيْضِ',
    malayTitle: 'Kemudaratan Jimak Ketika Haid (Al-Baqarah 2:222–223)',
    surahRef: 'Al-Baqarah: 222–223',
    pageRange: 'm.s. 12–15',
    startBookPage: 12,
    summaryMalay:
      'Sabab nuzul adat Yahudi terhadap wanita haid, penjelasan batas pergaulan halal, larangan persetubuhan hingga darah berhenti dan mandi wajib, serta bukti klinikal jangkitan radang bernanah dan bahaya perubatan.',
    interactiveAvailable: true,
    lessonId: 4,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَسَبَبُ النُّزُوْلِ (البَقَرَةُ ٢٢٢–٢٢٣)', titleMalay: 'Ayat al-Baqarah 2:222–223, Mufradat & Sabab Nuzul', bookPage: 12 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: أَحْكَامُ المَحِيْضِ وَالحَرْثِ', titleMalay: 'Tafsir Hukum Menggauli Isteri & Larangan Dubur', bookPage: 13 },
      { titleArabic: 'الإِعْجَازُ الطِّبِّيُّ فِي تَحْرِيْمِ الوَطْءِ أَثْنَاءَ الحَيْضِ', titleMalay: 'I\'jaz Perubatan: Radang Rahim, Jangkitan Bernanah & Testis', bookPage: 14 },
    ],
  },
  {
    chapterNumber: 5,
    numberLabel: '05',
    unit: 'insan_kesihatan',
    unitLabelMalay: 'Unit 1 · Insan, Embriologi & Kesihatan',
    arabicTitle: 'المَوْضُوْعُ الخَامِسُ: الظُّلُمَاتُ الثَّلَاثُ',
    malayTitle: 'Tiga Lapisan Kegelapan Janin (Al-Zumar 39:5–6)',
    surahRef: 'Al-Zumar: 5–6',
    pageRange: 'm.s. 16–19',
    startBookPage: 16,
    summaryMalay:
      'Bukti putaran bumi sfera dalam lafaz yukawwiru, penciptaan manusia daripada diri yang satu dan 8 pasang ternakan, serta kupasan Prof. Keith Moore mengenai 3 kegelapan rahim (dinding perut, rahim & selaput amnion-korion-desidua).',
    interactiveAvailable: true,
    lessonId: 5,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (الزُّمَرُ ٥–٦)', titleMalay: 'Ayat al-Zumar 39:5–6 & Mufradat', bookPage: 16 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: تَكْوِيْرُ اللَّيْلِ وَالنَّهَارِ وَالأَنْعَامُ الثَّمَانِيَةُ', titleMalay: 'Tafsir Putaran Bumi, Hawa & Lapan Pasang Ternakan', bookPage: 16 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ: الظُّلُمَاتُ الثَّلَاثُ وَرَأْيُ كِيْث مُوْر', titleMalay: 'I\'jaz Tiga Kegelapan Janin & Kajian Prof. Keith Moore', bookPage: 17 },
    ],
  },
  {
    chapterNumber: 6,
    numberLabel: '06',
    unit: 'alam_laut_cuaca',
    unitLabelMalay: 'Unit 2 · Air, Lautan & Cuaca Bumi',
    arabicTitle: 'المَوْضُوْعُ السَّادِسُ: كَمِّيَّةُ المِيَاهِ',
    malayTitle: 'Kadar Turunnya Air Hujan (Al-Mu\'minun 23:17–20)',
    surahRef: "Al-Mu'minun: 17–20",
    pageRange: 'm.s. 20–23',
    startBookPage: 20,
    summaryMalay:
      'Tujuh lapisan langit, ketetapan kuantiti hujan dan simpanannya dalam lapisan bumi (akuifer), kebun kurma, anggur serta keistimewaan zaitun Tur Sina; dan bukti saintifik Claude Perrault & Edme Mariotte tentang kitaran hidrologi.',
    interactiveAvailable: true,
    lessonId: 6,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (المُؤْمِنُوْنَ ١٧–٢٠)', titleMalay: 'Ayat al-Mu\'minun 23:17–20 & Mufradat', bookPage: 20 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: المَاءُ بِقَدَرٍ وَشَجَرَةُ طُوْرِ سَيْنَاءَ', titleMalay: 'Tafsir 7 Langit, Simpanan Air & Zaitun Tur Sina', bookPage: 21 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ: كَمِّيَّةُ الأَمْطَارِ وَتَجَارِبُ بِيرُو وَمَارْيُوْت', titleMalay: 'I\'jaz Hidrologi: Kajian Claude Perrault & Edme Mariotte', bookPage: 22 },
    ],
  },
  {
    chapterNumber: 7,
    numberLabel: '07',
    unit: 'alam_laut_cuaca',
    unitLabelMalay: 'Unit 2 · Air, Lautan & Cuaca Bumi',
    arabicTitle: 'المَوْضُوْعُ السَّابِعُ: طَاقَةُ البِحَارِ',
    malayTitle: 'Tenaga & Khazanah Lautan (Al-Jathiyah 45:12–15)',
    surahRef: 'Al-Jathiyah: 12–15',
    pageRange: 'm.s. 24–26',
    startBookPage: 24,
    summaryMalay:
      'Penundukan lautan agar kapal belayar dengan hukum daya apungan, sumber rezeki perikanan dan mutiara, adab memaafkan golongan ingkar, serta fakta lautan: 85 unsur kimia, 17 kg emas per km³, arus panas dan gunung berapi dasar laut.',
    interactiveAvailable: true,
    lessonId: 7,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (الجَاثِيَةُ ١٢–١٥)', titleMalay: 'Ayat al-Jathiyah 45:12–15 & Mufradat', bookPage: 24 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: تَسْخِيْرُ البَحْرِ وَالعَفْوُ عَنِ المُشْرِكِيْنَ', titleMalay: 'Tafsir Penundukan Laut & Memaafkan Musuh', bookPage: 24 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ: ثَرَوَاتُ البِحَارِ وَقَانُوْنُ الدَّفْعِ', titleMalay: 'I\'jaz: Daya Apungan, 85 Unsur Lautan & Gunung Dasar Laut', bookPage: 25 },
    ],
  },
  {
    chapterNumber: 8,
    numberLabel: '08',
    unit: 'alam_laut_cuaca',
    unitLabelMalay: 'Unit 2 · Air, Lautan & Cuaca Bumi',
    arabicTitle: 'المَوْضُوْعُ الثَّامِنُ: البَرْقُ وَقُوَّتُهُ',
    malayTitle: 'Kilat, Guruh dan Kekuatannya (Al-Ra\'d 13:12–14)',
    surahRef: "Al-Ra'd: 12–14",
    pageRange: 'm.s. 27–30',
    startBookPage: 27,
    summaryMalay:
      'Kilat menerbitkan rasa takut dan harap, awan berat berisi air, tasbih guruh dan malaikat, perumpamaan doa penyembah berhala, serta fakta fizik kilat berkuasa 50 juta watt, gangguan elektromagnet 1 km dan suhu 27,000°C.',
    interactiveAvailable: true,
    lessonId: 8,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (الرَّعْدُ ١٢–١٤)', titleMalay: 'Ayat al-Ra\'d 13:12–14 & Mufradat', bookPage: 27 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: البَرْقُ وَالرَّعْدُ وَدَعْوَةُ الحَقِّ', titleMalay: 'Tafsir Rasa Takut-Harap, Tasbih Guruh & Perumpamaan Berhala', bookPage: 28 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ: طَاقَةُ البَرْقِ وَحَرَارَتُهُ الهَائِلَةُ', titleMalay: 'I\'jaz Fizik: 50 Juta Watt, Gelombang 1 km & 27,000°C', bookPage: 29 },
    ],
  },
  {
    chapterNumber: 9,
    numberLabel: '09',
    unit: 'falak_angkasa',
    unitLabelMalay: 'Unit 3 · Astronomi, Orbit & Angkasa',
    arabicTitle: 'المَوْضُوْعُ التَّاسِعُ: جَرَيَانُ الشَّمْسِ',
    malayTitle: 'Peredaran Matahari & Orbit Bulan (Yasin 36:38–40)',
    surahRef: 'Yasin: 38–40',
    pageRange: 'm.s. 31–34',
    startBookPage: 31,
    summaryMalay:
      'Makna mustaqarr matahari (di bawah Arasy & pada Kiamat), 28 manzil bulan hingga menyerupai tandan kurma tua (al-\'urjun al-qadim), serta hakikat peredaran berganda matahari 19 km/s ke Vega, 230 km/s di Bima Sakti dan 600 km/s ke Great Attractor.',
    interactiveAvailable: true,
    lessonId: 9,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (يٰسٓ ٣٨–٤٠)', titleMalay: 'Ayat Surah Yasin 36:38–40 & Mufradat', bookPage: 31 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: مُسْتَقَرُّ الشَّمْسِ وَمَنَازِلُ القَمَرِ', titleMalay: 'Tafsir Mustaqarr Matahari & 28 Manzil Bulan', bookPage: 32 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ: حَرَكَاتُ الشَّمْسِ فِي المَجَرَّةِ وَالكَوْنِ', titleMalay: 'I\'jaz Falak: Halaju 19, 230 & 600 km/s ke Al-Jazib al-\'Azim', bookPage: 33 },
    ],
  },
  {
    chapterNumber: 10,
    numberLabel: '10',
    unit: 'falak_angkasa',
    unitLabelMalay: 'Unit 3 · Astronomi, Orbit & Angkasa',
    arabicTitle: 'المَوْضُوْعُ العَاشِرُ: العُرُوْجُ إِلَى السَّمَاءِ',
    malayTitle: 'Laluan Melengkung di Angkasa (Saba\' 34:1–2)',
    surahRef: "Saba': 1–2",
    pageRange: 'm.s. 35–38',
    startBookPage: 35,
    summaryMalay:
      'Segala pujian milik Allah di dunia dan akhirat, keluasan ilmu-Nya meliputi apa yang masuk dan keluar dari bumi serta apa yang turun dan naik (ya\'ruj) di langit, serta ketepatan fizik moden bahawa gerak di angkasa sentiasa melengkung (\'uruj).',
    interactiveAvailable: true,
    lessonId: 10,
    subtopics: [
      { titleArabic: 'الآيَاتُ وَالمُفْرَدَاتُ (سَبَأ ١–٢)', titleMalay: 'Ayat Surah Saba\' 34:1–2 & Mufradat', bookPage: 35 },
      { titleArabic: 'التَّفْسِيْرُ وَالبَيَانُ: عِلْمُ اللّٰهِ الشَّامِلُ بَيْنَ الأَرْضِ وَالسَّمَاءِ', titleMalay: 'Tafsir Ilmu Allah: Masuk-Keluar Bumi & Turun-Naik Langit', bookPage: 36 },
      { titleArabic: 'الإِعْجَازُ العِلْمِيُّ: لِمَاذَا قَالَ «يَعْرُجُ» وَلَمْ يَقُلْ «يَصْعَدُ»؟', titleMalay: 'I\'jaz Fizik: Lintasan Melengkung, Graviti & Pelancaran Satelit', bookPage: 37 },
    ],
  },
];
