import type { FeqahUnitCategory, NahuSubtopicRef } from '../types/curriculum';

export const FEQAH_BOOK_METADATA = {
  arabicSeriesTitle: 'تَقْرِيْبُ فَتْحِ القَرِيْبِ فِي الفِقْهِ الشَّافِعِيِّ — الجُزْءُ الأَوَّلُ',
  arabicSubtitle:
    'مُقَرَّرُ قِطَاعِ المَعَاهِدِ الأَزْهَرِيَّةِ · المَنْهَجُ الرَّسْمِيُّ لِلطُّلَّابِ بِالمُؤَسَّسَةِ الإِسْلَامِيَّةِ الكَلَنْتَانِيَّةِ (YIK)',
  malaySeriesTitle: "Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i · Juzuk 1 (Tingkatan 3)",
  levelArabic:
    'لِطُلَّابِ السَّنَةِ الثَّالِثَةِ بِالمَعَاهِدِ الدِّيْنِيَّةِ بِكَلَنْتَانَ (YIK)',
  levelMalay: 'Tingkatan 3 · Yayasan Islam Kelantan (YIK) / Sukatan Al-Azhar',
  authorArabic:
    'الشَّيْخُ الحُسَيْنِي يُوْسُف الشَّيْخ، وَالشَّيْخُ مُحَمَّد القُطْب البُرُلُّس، وَالشَّيْخُ مُصْطَفَى كَامِل العِيْسَوِي',
  authorMalay:
    "Syeikh al-Husayni Yusuf al-Syeikh, Syeikh Muhammad al-Qutb al-Burullus & Syeikh Mustafa Kamil al-'Isawi (Al-Azhar)",
  reviewerArabic:
    'الشَّيْخُ عَبْدُ العَزِيْزِ زَلَط — قِطَاعُ المَعَاهِدِ الأَزْهَرِيَّةِ وَالمُؤَسَّسَةُ الإِسْلَامِيَّةُ الكَلَنْتَانِيَّةُ (YIK)',
  publisherMalay:
    'Yayasan Islam Kelantan (YIK), Nilam Puri · Skim Pinjaman Buku Teks (SPBT)',
  editionNote:
    'Edisi Rasmi YIK · 60 halaman kitab (68 halaman PDF) · 2 Kitab Utama (Zakat & Nikah) · 11 Pelajaran Lengkap & 12 Rujukan Muktabar (m.s. 57)',
  pdfPath: '/assets/aistudio/_____________________________5dbbf32d.pdf',
  totalPdfPages: 68,
  reversePageOrder: false,
  subjectIllustration: '',
  manuscriptHeroPhoto: '',
};

export function feqahBookPageToPdfPage(bookPage: number): number {
  const safePage = Number.isFinite(bookPage) ? Math.round(bookPage) : 1;
  if (safePage <= 0) return 1;
  return Math.min(68, Math.max(1, safePage + 6));
}

export const FEQAH_MUQADDIMAH = {
  titleArabic: 'مُقَدِّمَةُ المُؤَلِّفِيْنَ وَمَرَاجِعُ التَّحْقِيْقِ (ص ٥ PDF · ص ٥٧)',
  titleMalay:
    "Muqaddimah Pengarang Taqrib Fath al-Qarib & 12 Rujukan Muktabar (m.s. 57)",
  bismillahArabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
  paragraphsArabic: [
    'الحَمْدُ لِلّٰهِ رَبِّ العَالَمِيْنَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ أَشْرَفِ الأَنْبِيَاءِ وَالمُرْسَلِيْنَ، وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ.',
    'وَبَعْدُ: فَقَدِ اسْتَقَرَّ رَأْيُ لَجْنَةِ تَطْوِيْرِ المَنَاهِجِ بِالأَزْهَرِ الشَّرِيْفِ عَلَى وَضْعِ كِتَابٍ مُيَسَّرٍ فِي الفِقْهِ الشَّافِعِيِّ لِلسَّنَةِ الثَّالِثَةِ، مُسْتَمَدٍّ مِنْ كِتَابِ «فَتْحِ القَرِيْبِ المُجِيْبِ» لِلْعَلَّامَةِ ابْنِ قَاسِمٍ الغَزِّيِّ شَرْحِ «مَتْنِ الغَايَةِ وَالتَّقْرِيْبِ» لِلْقَاضِي أَبِي شُجَاعٍ، مَعَ تَبْسِيْطِ العِبَارَةِ وَإِبْرَازِ الأَحْكَامِ وَالأَدِلَّةِ مِنَ الكِتَابِ وَالسُّنَّةِ وَحِكْمَةِ التَّشْرِيْعِ وَتَرْجِيْحِ المَذْهَبِ المُعْتَمَدِ.',
    'يَشْتَمِلُ هٰذَا الجُزْءُ الأَوَّلُ عَلَى قِسْمَيْنِ كَبِيْرَيْنِ: الأَوَّلُ «كِتَابُ أَحْكَامِ الزَّكَاةِ» (ص ١–١٨) وَيَتَنَاوَلُ شُرُوْطَ الوُجُوْبِ، زَكَاةَ المَوَاشِي وَالخُلْطَةِ، زَكَاةَ النَّقْدَيْنِ وَالزُّرُوْعِ وَالعُرُوْضِ وَالمَعْدِنِ وَالرِّكَازِ، ثُمَّ زَكَاةَ الفِطْرِ وَالأَصْنَافَ الثَّمَانِيَةَ وَمَنْ تَحْرُمُ عَلَيْهِمُ الزَّكَاةُ.',
    'وَالقِسْمُ الثَّانِي «كِتَابُ أَحْكَامِ النِّكَاحِ وَمَا يَتَعَلَّقُ بِهِ» (ص ١٩–٥٦) وَيَتَضَمَّنُ أَحْكَامَ النِّكَاحِ وَأَرْكَانَهُ وَأَنْوَاعَ النَّظَرِ، شُرُوْطَ الوَلِيِّ وَالشَّاهِدَيْنِ وَتَرْتِيْبَ الأَوْلِيَاءِ وَالخِطْبَةَ وَالإِجْبَارَ، المُحَرَّمَاتِ وَالعُيُوْبَ، الصَّدَاقَ وَالوَلِيْمَةَ، القَسْمَ وَالنُّشُوْزَ وَالخُلْعَ، الطَّلَاقَ وَالسُّنِّيَّ وَالبِدْعِيَّ وَالاِسْتِثْنَاءَ وَالتَّعْلِيْقَ، وَأَحْكَامَ الرَّجْعَةِ وَالمُحَلِّلِ؛ مُعْتَمِدًا عَلَى ١٢ مَرْجِعًا مُعْتَبَرًا كَالصَّحِيْحَيْنِ وَفَتْحِ القَرِيْبِ وَالإِقْنَاعِ وَحَاشِيَةِ البُجَيْرَمِيِّ (ص ٥٧).',
  ],
  paragraphsMalay: [
    'Segala puji bagi Allah Tuhan sekalian alam. Selawat dan salam ke atas penghulu kita Nabi Muhammad SAW semulia-mulia para nabi dan rasul, serta ahli keluarga dan seluruh sahabat Baginda.',
    "Amma ba'du: Jawatankuasa Penyelarasan Kurikulum Al-Azhar al-Sharif memutuskan untuk menyusun sebuah kitab Fiqh Syafi'i yang mudah difahami untuk pelajar Tahun Ketiga (Tingkatan 3 YIK). Kandungannya digarap daripada kitab muktabar Fath al-Qarib al-Mujib karya al-'Allamah Ibn Qasim al-Ghazzi (huraian kepada Matn al-Ghayah wal-Taqrib susunan Qadi Abu Shuja'), dengan mempermudah susunan ayat, mengetengahkan dalil al-Quran dan al-Sunnah, hikmah pensyariatan, serta menyatakan pendapat mu'tamad dalam mazhab Syafi'i.",
    'Juzuk Pertama ini merangkumi dua bahagian besar. Bahagian Pertama ialah Kitab Hukum-Hakam Zakat (m.s. 1–18) yang mengupas syarat wajib zakat, zakat ternakan dan khultah, zakat emas perak, tanaman, barang perniagaan, galian dan rikaz, seterusnya zakat fitrah, pembahagian kepada lapan asnaf serta golongan yang haram menerima zakat.',
    "Bahagian Kedua pula ialah Kitab Hukum-Hakam Nikah dan Perkara Berkaitan (m.s. 19–56) merangkumi rukun nikah, tujuh hukum pandangan, syarat wali dan saksi serta susunan wali, peminangan dan ijbar, wanita haram dikahwini dan aib fasakh nikah, mahar dan walimatul urus, giliran malam (qasm), mendidik nushuz, khulu' tebus talak, talak sunni dan bid'i, istithna' dan ta'liq, serta hukum rujuk dan syarat muhallil—berpandukan 12 kitab rujukan utama termasuk Sahih al-Bukhari, Sahih Muslim, al-Iqna' dan Hashiyah al-Bujayrimi (m.s. 57).",
  ],
  signOffArabic:
    'مَرَاجِعُ التَّحْقِيْقِ (ص ٥٧): صَحِيْحُ البُخَارِيِّ وَمُسْلِمٍ، السُّنَنُ الأَرْبَعَةُ، مُسْنَدُ أَحْمَدَ، نَيْلُ الأَوْطَارِ، فَتْحُ القَرِيْبِ، الإِقْنَاعُ، حَاشِيَةُ البُجَيْرَمِيِّ، وَالمِصْبَاحُ المُنِيْرُ',
  signOffMalay:
    "Disemak oleh Syeikh Abdul Aziz Zalat (Al-Azhar) · Cetakan Rasmi SPBT Yayasan Islam Kelantan (YIK), Kota Bharu.",
};

export interface FeqahTocChapterEntry {
  chapterNumber: number;
  numberLabel: string;
  unit: FeqahUnitCategory;
  unitLabelMalay: string;
  arabicTitle: string;
  malayTitle: string;
  topicMeta: string;
  pageRange: string;
  startBookPage: number;
  summaryMalay: string;
  lessonId: number;
  subtopics: NahuSubtopicRef[];
}

export const FEQAH_TOC_CHAPTERS: FeqahTocChapterEntry[] = [
  {
    chapterNumber: 1,
    numberLabel: '01',
    unit: 'kitab_zakat',
    unitLabelMalay: 'Unit 1 · Kitab Ahkam al-Zakah (m.s. 1–18)',
    arabicTitle: 'أَحْكَامُ الزَّكَاةِ، حِكْمَتُهَا وَشُرُوْطُ وُجُوْبِهَا',
    malayTitle: 'Hukum Zakat, Hikmah & Syarat Wajib Zakat',
    topicMeta: 'Takrif, Dalil, 5 Jenis Harta & Syarat Wajib Zakat',
    pageRange: 'm.s. 1–5',
    startBookPage: 1,
    summaryMalay:
      'Pengertian zakat pada bahasa dan syarak, dalil al-Quran, hadis serta ijmak, hikmah pensyariatan zakat, 5 jenis harta yang wajib dizakatkan, 6 syarat wajib umum serta syarat khusus bagi mata wang, tanaman, buah-buahan dan harta perniagaan.',
    lessonId: 1,
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ الزَّكَاةِ وَدَلِيْلُ وُجُوْبِهَا وَحِكْمَتُهَا',
        titleMalay: 'Takrif Zakat, Dalil Wajib & Hikmah Pensyariatan',
        bookPage: 1,
      },
      {
        titleArabic: 'الأَمْوَالُ الَّتِي تَجِبُ فِيْهَا الزَّكَاةُ (خَمْسَةُ أَشْيَاءَ)',
        titleMalay: '5 Jenis Harta Yang Wajib Dikeluarkan Zakat',
        bookPage: 2,
      },
      {
        titleArabic: 'شُرُوْطُ وُجُوْبِ الزَّكَاةِ فِي المَوَاشِي وَالأَثْمَانِ وَالزُّرُوْعِ وَالثِّمَارِ وَالعُرُوْضِ',
        titleMalay: 'Syarat Wajib Zakat Ternakan, Mata Wang, Tanaman, Buah & Perniagaan',
        bookPage: 3,
      },
    ],
  },
  {
    chapterNumber: 2,
    numberLabel: '02',
    unit: 'kitab_zakat',
    unitLabelMalay: 'Unit 1 · Kitab Ahkam al-Zakah (m.s. 1–18)',
    arabicTitle: 'زَكَاةُ المَوَاشِي وَزَكَاةُ الخُلْطَةِ',
    malayTitle: 'Zakat Ternakan (Unta, Lembu, Kambing) & Zakat Khultah',
    topicMeta: 'Jadual Nisab & Waqas · 7 Syarat Percampuran Ternakan',
    pageRange: 'm.s. 6–9',
    startBookPage: 6,
    summaryMalay:
      'Jadual terperinci nisab zakat unta (5 hingga 121+ ekor berserta umur unta wajib), nisab lembu/kerbau (30 & 40 ekor), nisab kambing (40 hingga 400+ ekor), makna waqas, serta hukum Zakat al-Khultah berserta 7 syaratnya.',
    lessonId: 2,
    subtopics: [
      {
        titleArabic: 'نِصَابُ الإِبِلِ وَالوَقَصُ فِيْهَا',
        titleMalay: 'Nisab Unta (5–121+ Ekor) & Pengiraan Waqas',
        bookPage: 6,
      },
      {
        titleArabic: 'نِصَابُ البَقَرِ وَنِصَابُ الغَنَمِ',
        titleMalay: 'Nisab Lembu/Kerbau & Nisab Kambing/Biri-Biri',
        bookPage: 8,
      },
      {
        titleArabic: 'زَكَاةُ الخُلْطَةِ وَشُرُوْطُهَا السَّبْعَةُ',
        titleMalay: 'Zakat al-Khultah (Percampuran) & 7 Syarat Sahnya',
        bookPage: 9,
      },
    ],
  },
  {
    chapterNumber: 3,
    numberLabel: '03',
    unit: 'kitab_zakat',
    unitLabelMalay: 'Unit 1 · Kitab Ahkam al-Zakah (m.s. 1–18)',
    arabicTitle: 'زَكَاةُ النَّقْدَيْنِ، الزُّرُوْعِ، العُرُوْضِ، المَعْدِنِ وَالرِّكَازِ',
    malayTitle: 'Zakat Emas Perak, Tanaman, Perniagaan, Galian & Rikaz',
    topicMeta: 'Nisab 20 Mithqal / 200 Dirham · Kadar 10%, 5%, 2.5% & 20%',
    pageRange: 'm.s. 10–13',
    startBookPage: 10,
    summaryMalay:
      'Nisab dan kadar zakat emas (20 mithqal) dan perak (200 dirham), hukum perhiasan wanita yang harus vs haram, nisab 5 awsuq tanaman dan kadar siraman 10%, 5% atau 7.5%, taksiran modal perniagaan, zakat galian 2.5%, dan rikaz 20% berserta soalan ulang kaji m.s. 13.',
    lessonId: 3,
    subtopics: [
      {
        titleArabic: 'نِصَابُ الذَّهَبِ وَالفِضَّةِ وَحُكْمُ الحُلِيِّ',
        titleMalay: 'Nisab Emas & Perak serta Hukum Barang Kemas',
        bookPage: 10,
      },
      {
        titleArabic: 'نِصَابُ الزُّرُوْعِ وَالثِّمَارِ وَقَدْرُ الوَاجِبِ فِيْهَا',
        titleMalay: 'Nisab Tanaman & Buah (5 Awsuq) serta Kadar 10% / 5% / 7.5%',
        bookPage: 11,
      },
      {
        titleArabic: 'زَكَاةُ عُرُوْضِ التِّجَارَةِ وَالمَعْدِنِ وَالرِّكَازِ وَالأَسْئِلَةُ',
        titleMalay: 'Zakat Perniagaan, Galian (2.5%), Rikaz (20%) & Soalan m.s. 13',
        bookPage: 12,
      },
    ],
  },
  {
    chapterNumber: 4,
    numberLabel: '04',
    unit: 'kitab_zakat',
    unitLabelMalay: 'Unit 1 · Kitab Ahkam al-Zakah (m.s. 1–18)',
    arabicTitle: 'زَكَاةُ الفِطْرِ وَقَسْمُ الصَّدَقَاتِ (الأَصْنَافُ الثَّمَانِيَةُ)',
    malayTitle: 'Zakat Fitrah, 8 Asnaf Zakat & 5 Golongan Haram Menerima',
    topicMeta: "3 Syarat Fitrah · Kadar 1 Sa' · 8 Asnaf (Al-Tawbah: 60)",
    pageRange: 'm.s. 14–18',
    startBookPage: 14,
    summaryMalay:
      "Tiga syarat wajib zakat fitrah, kadar wajib 1 sa' (5⅓ ratl Iraqi) makanan asasi negeri, waktu sunat/harus/haram bayar, perincian 8 asnaf penerima zakat dalam Surah al-Tawbah ayat 60, serta 5 golongan yang tidak boleh menerima zakat.",
    lessonId: 4,
    subtopics: [
      {
        titleArabic: 'شُرُوْطُ وُجُوْبِ زَكَاةِ الفِطْرِ وَقَدْرُهَا وَأَسْئِلَتُهَا',
        titleMalay: "3 Syarat Wajib Zakat Fitrah, Kadar 1 Sa' & Soalan m.s. 15",
        bookPage: 14,
      },
      {
        titleArabic: 'الأَصْنَافُ الثَّمَانِيَةُ الَّذِيْنَ تُدْفَعُ إِلَيْهِمُ الزَّكَاةُ',
        titleMalay: 'Perincian 8 Asnaf Penerima Zakat (Al-Tawbah: 60)',
        bookPage: 16,
      },
      {
        titleArabic: 'الأَصْنَافُ الخَمْسَةُ الَّتِي لَا يَجُوْزُ دَفْعُ الزَّكَاةِ إِلَيْهَا',
        titleMalay: '5 Golongan Yang Haram Diberikan Zakat',
        bookPage: 17,
      },
    ],
  },
  {
    chapterNumber: 5,
    numberLabel: '05',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'أَحْكَامُ النِّكَاحِ، أَرْكَانُهُ، حُكْمُهُ وَأَنْوَاعُ النَّظَرِ',
    malayTitle: 'Hukum Nikah, 5 Rukun, Bilangan Isteri & 7 Jenis Pandangan',
    topicMeta: 'Takrif, Dalil, Had Poligami & Hukum Melihat Wanita',
    pageRange: 'm.s. 19–23',
    startBookPage: 19,
    summaryMalay:
      "Pengertian nikah menurut bahasa dan syarak, dalil al-Quran dan hadis al-ba'ah, hukum sunat berkahwin dan galakan berpuasa bagi yang tidak mampu, 5 rukun nikah, had maksimum isteri (4 bagi lelaki merdeka, 2 bagi hamba), dan 7 hukum pandangan lelaki terhadap wanita.",
    lessonId: 5,
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ النِّكَاحِ وَحُكْمُهُ وَمَا يُبَاحُ لِلْحُرِّ وَالعَبْدِ',
        titleMalay: 'Takrif Nikah, Hukum Berkahwin & Bilangan Isteri Diharuskan',
        bookPage: 19,
      },
      {
        titleArabic: 'حُكْمُ نَظَرِ الرَّجُلِ إِلَى المَرْأَةِ (سَبْعَةُ أَضْرُبٍ)',
        titleMalay: '7 Jenis Hukum Pandangan Lelaki Terhadap Wanita',
        bookPage: 21,
      },
    ],
  },
  {
    chapterNumber: 6,
    numberLabel: '06',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'شُرُوْطُ عَقْدِ النِّكَاحِ، الأَوْلِيَاءُ، الخِطْبَةُ وَالإِجْبَارُ',
    malayTitle: 'Syarat Wali & Saksi, Susunan Wali, Peminangan & Ijbar',
    topicMeta: '6 Syarat Wali/Saksi · Tertib Wali · Tasrih vs Ta‘rid · Bikr vs Thayyib',
    pageRange: 'm.s. 23–28',
    startBookPage: 23,
    summaryMalay:
      "Syarat sah akad nikah berpandukan hadis 'Tiada nikah melainkan dengan wali dan dua saksi adil', 6 syarat wali dan saksi serta syarat tambahan bagi wali, tertib susunan wali, hukum peminangan (tasrih & ta'rid), dan hak ijbar bapa/datuk ke atas anak dara.",
    lessonId: 6,
    subtopics: [
      {
        titleArabic: 'شُرُوْطُ الوَلِيِّ وَالشَّاهِدَيْنِ وَتَرْتِيْبُ الأَوْلِيَاءِ',
        titleMalay: 'Syarat Wali & 2 Saksi Adil serta Susunan Tertib Wali',
        bookPage: 23,
      },
      {
        titleArabic: 'أَحْكَامُ الخِطْبَةِ (التَّصْرِيْحُ وَالتَّعْرِيْضُ)',
        titleMalay: "Hukum Peminangan Secara Terang (Tasrih) & Sindiran (Ta'rid)",
        bookPage: 26,
      },
      {
        titleArabic: 'أَحْكَامُ البِكْرِ وَالثَّيِّبِ وَشُرُوْطُ الإِجْبَارِ',
        titleMalay: 'Beza Anak Dara (Bikr) & Janda (Thayyib) serta Syarat Ijbar',
        bookPage: 27,
      },
    ],
  },
  {
    chapterNumber: 7,
    numberLabel: '07',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'المُحَرَّمَاتُ مِنَ النِّسَاءِ وَعُيُوْبُ النِّكَاحِ',
    malayTitle: '14 Wanita Haram Dikahwini & 5 Aib Fasakh Nikah',
    topicMeta: '7 Nasab · 2+7 Penyusuan · 4 Persemendaan · Haram Jam‘ · Khayar Aib',
    pageRange: 'm.s. 29–32',
    startBookPage: 29,
    summaryMalay:
      'Perincian 14 wanita yang haram dikahwini selamanya (7 sebab nasab, 2+7 sebab penyusuan, dan 4 sebab persemendaan/musaharah), larangan menghimpun dua saudara/mak cik sementara, serta 5 aib yang membolehkan suami atau isteri menuntut fasakh nikah.',
    lessonId: 7,
    subtopics: [
      {
        titleArabic: 'المُحَرَّمَاتُ بِالنَّسَبِ وَالرَّضَاعِ وَالمُصَاهَرَةِ',
        titleMalay: '14 Wanita Haram Selamanya (Nasab, Penyusuan & Musaharah)',
        bookPage: 29,
      },
      {
        titleArabic: 'المُحَرَّمَاتُ جَمْعًا (الحُرْمَةُ المُؤَقَّتَةُ)',
        titleMalay: "Haram Menghimpun Dua Wanita (Jam') Sementara Waktu",
        bookPage: 30,
      },
      {
        titleArabic: 'العُيُوْبُ المُثْبِتَةُ لِلْخِيَارِ فِي الفَسْخِ',
        titleMalay: '5 Aib Fasakh Nikah Bagi Pihak Suami & Isteri',
        bookPage: 31,
      },
    ],
  },
  {
    chapterNumber: 8,
    numberLabel: '08',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'الصَّدَاقُ (المَهْرُ) وَالوَلِيْمَةُ',
    malayTitle: 'Mahar (Mas Kahwin) & Walimatul Urus',
    topicMeta: 'Nikah Tafwid · Mahr al-Mithl · Gugur ½ Sebelum Dukhul · 9 Syarat Walimah',
    pageRange: 'm.s. 33–37',
    startBookPage: 33,
    summaryMalay:
      'Hukum sunat menyebut mahar (antara 10 hingga 500 dirham), nikah tafwid dan 3 keadaan wajib mahr al-mithl, tiada had minimum/maksimum mahar, keabsahan mahar berupa manfaat, gugur separuh sebelum dukhul, hukum walimah serta 9 syarat wajib hadir jemputan.',
    lessonId: 8,
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ الصَّدَاقِ وَمَهْرُ المِثْلِ وَالأَقَلُّ وَالأَكْثَرُ',
        titleMalay: 'Takrif Mahar, Nikah Tafwid, Mahr al-Mithl & Kadar Mahar',
        bookPage: 33,
      },
      {
        titleArabic: 'سُقُوْطُ نِصْفِ الصَّدَاقِ بِالطَّلَاقِ قَبْلَ الدُّخُوْلِ',
        titleMalay: 'Hukum Gugur Separuh Mahar Apabila Diceraikan Sebelum Dukhul',
        bookPage: 35,
      },
      {
        titleArabic: 'حُكْمُ الوَلِيْمَةِ وَشُرُوْطُ وُجُوْبِ إِجَابَتِهَا',
        titleMalay: 'Hukum Walimatul Urus & 9 Syarat Wajib Menghadirinya',
        bookPage: 36,
      },
    ],
  },
  {
    chapterNumber: 9,
    numberLabel: '09',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'القَسْمُ وَالنُّشُوْزُ وَالخُلْعُ',
    malayTitle: "Giliran Malam (Qasm), Mendidik Nushuz & Khulu' Tebus Talak",
    topicMeta: 'Keadilan Poligami · 7/3 Malam Isteri Baru · 3 Langkah Nushuz · 5 Rukun Khulu‘',
    pageRange: 'm.s. 38–44',
    startBookPage: 38,
    summaryMalay:
      "Tanggungjawab keadilan giliran malam antara isteri, hak isteri baharu 7 malam (dara) dan 3 malam (janda), 3 langkah mendidik isteri nushuz secara berperingkat tanpa kezaliman, serta pengertian, dalil, 5 rukun dan kesan talak ba'in sughra dalam khulu'.",
    lessonId: 9,
    subtopics: [
      {
        titleArabic: 'أَحْكَامُ القَسْمِ بَيْنَ الزَّوْجَاتِ وَحَقُّ الزَّوْجَةِ الجَدِيْدَةِ',
        titleMalay: 'Hukum Giliran Malam (Qasm) & Hak Isteri Baru (7/3 Malam)',
        bookPage: 38,
      },
      {
        titleArabic: 'عِلَاجُ نُشُوْزِ المَرْأَةِ عَلَى الثَّلَاثِ المَرَاحِلِ',
        titleMalay: '3 Langkah Berperingkat Mendidik Isteri Nushuz',
        bookPage: 40,
      },
      {
        titleArabic: 'تَعْرِيْفُ الخُلْعِ وَأَرْكَانُهُ وَأَحْكَامُهُ',
        titleMalay: "Takrif Khulu' (Tebus Talak), Dalil, 5 Rukun & Kesan Talak Ba'in",
        bookPage: 41,
      },
    ],
  },
  {
    chapterNumber: 10,
    numberLabel: '10',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'الطَّلَاقُ: أَنْوَاعُهُ، السُّنِّيُّ وَالبِدْعِيُّ، الاِسْتِثْنَاءُ وَالتَّعْلِيْقُ',
    malayTitle: "Talak: Sarih & Kinayah, Sunni & Bid'i, Istithna' & Ta'liq",
    topicMeta: 'Syarat Mukallaf & Paksaan · 3 Lafaz Sarih · Bilangan 3/2 · Istithna‘ & Ta‘liq',
    pageRange: 'm.s. 45–51',
    startBookPage: 45,
    summaryMalay:
      "Takrif dan dalil talak, siapa yang sah menjatuhkan talak (mukallaf, tidak terpaksa, beza mabuk sengaja), pembahagian sarih (3 lafaz) vs kinayah, talak sunni vs bid'i berserta 5 wanita terkecuali, bilangan talak (3 merdeka, 2 hamba), 3 syarat istithna' dan hukum ta'liq.",
    lessonId: 10,
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ الطَّلَاقِ، مَنْ يَقَعُ طَلَاقُهُ، وَالصَّرِيْحُ وَالكِنَايَةُ',
        titleMalay: 'Takrif Talak, Kelayakan Suami serta Lafaz Sarih & Kinayah',
        bookPage: 45,
      },
      {
        titleArabic: 'الطَّلَاقُ السُّنِّيُّ وَالبِدْعِيُّ وَعَدَدُ الطَّلَاقِ',
        titleMalay: "Talak Sunni vs Talak Bid'i serta Bilangan Talak (3 Merdeka / 2 Hamba)",
        bookPage: 47,
      },
      {
        titleArabic: 'الاِسْتِثْنَاءُ فِي الطَّلَاقِ وَالتَّعْلِيْقُ بِالصِّفَةِ وَالشَّرْطِ وَشُرُوْطُ الإِكْرَاهِ',
        titleMalay: "3 Syarat Istithna', Talak Ta'liq & 4 Syarat Paksaan (Ikrah)",
        bookPage: 49,
      },
    ],
  },
  {
    chapterNumber: 11,
    numberLabel: '11',
    unit: 'kitab_nikah',
    unitLabelMalay: 'Unit 2 · Kitab Ahkam al-Nikah (m.s. 19–56)',
    arabicTitle: 'الرَّجْعَةُ: تَعْرِيْفُهَا، أَرْكَانُهَا، صِيْغَتُهَا وَأَحْكَامُ المُحَلِّلِ',
    malayTitle: "Rujuk (Raj'ah), Rukun, Sighah & 5 Syarat Muhallil",
    topicMeta: '3 Rukun Rujuk · Iddah Talak 1/2 · Akad Baharu · 5 Syarat Kembali Talak 3',
    pageRange: 'm.s. 52–56',
    startBookPage: 52,
    summaryMalay:
      "Pengertian rujuk, dalil Surah al-Baqarah ayat 228 dan hadis Jibril meminta Nabi merujuk Hafsah r.a., 3 rukun rujuk, lafaz sarih vs kinayah, kelayakan orang mabuk dan safih, hukum tamat iddah (akad baharu), serta 5 syarat halal kembali selepas talak tiga (muhallil).",
    lessonId: 11,
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ الرَّجْعَةِ وَدَلِيْلُهَا وَأَرْكَانُهَا الثَّلَاثَةُ',
        titleMalay: 'Takrif Rujuk, Dalil & 3 Rukun Rujuk',
        bookPage: 52,
      },
      {
        titleArabic: 'صِيْغَةُ الرَّجْعَةِ وَأَحْكَامُ المُرْتَجِعِ وَانْقِضَاءُ العِدَّةِ',
        titleMalay: 'Sighah Rujuk, Kelayakan Suami & Hukum Tamat Iddah',
        bookPage: 53,
      },
      {
        titleArabic: 'شُرُوْطُ حِلِّ المُطَلَّقَةِ ثَلَاثًا لِزَوْجِهَا الأَوَّلِ',
        titleMalay: '5 Syarat Halal Berkahwin Semula Selepas Talak Tiga (Muhallil)',
        bookPage: 55,
      },
    ],
  },
];
