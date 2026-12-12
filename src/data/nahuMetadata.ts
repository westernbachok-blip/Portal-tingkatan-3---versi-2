import type { NahuSubtopicRef, NahuUnitCategory } from '../types/curriculum';

export const NAHU_BOOK_METADATA = {
  arabicSeriesTitle: 'تَوْضِيْحُ النَّحْوِ',
  arabicSubtitle:
    'شَرْحُ ابْنِ عَقِيْلٍ وَرَبْطُهُ بِالأَسَالِيْبِ الحَدِيْثَةِ وَالتَّطْبِيْقِ',
  malaySeriesTitle: 'Taudhih al-Nahwi: Syarah Ibnu Aqil (Bahagian 1)',
  levelArabic: 'مُقَرَّرُ الصَّفِّ الأَوَّلِ الثَّانَوِيِّ (عِلْمِيّ وَأَدَبِيّ)',
  levelMalay: 'Tingkatan 3 (Bahagian Pertama · Sukatan YIK)',
  authorArabic: 'الدُّكْتُورُ عَبْدُ العَزِيْزِ مُحَمَّدُ فَاخِر',
  authorMalay: 'Dr. Abdul Aziz Muhammad Fakhir (Universiti al-Azhar)',
  reviewerArabic: 'إِصْدَارُ المُؤَسَّسَةِ الإِسْلَامِيَّةِ بِكَلَنْتَان',
  publisherMalay: 'Yayasan Islam Kelantan (YIK), Nilam Puri, Kota Bharu',
  editionNote: 'Cetakan 1993 · 2007 · 2020 (240 halaman lengkap)',
  pdfPath: '/assets/aistudio/Buku_Nahu_Ting.3_924d4e18.pdf',
  totalPdfPages: 240,
  reversePageOrder: true,
  subjectIllustration: '/src/assets/images/nahu_cover_art_1796990400677.jpg',
  manuscriptHeroPhoto: '/src/assets/images/nahu_cover_art_1796990400677.jpg',
};

export function bookPageToPdfPage(bookPage: number): number {
  const clamped = Math.max(1, Math.min(NAHU_BOOK_METADATA.totalPdfPages, Math.round(bookPage)));
  return NAHU_BOOK_METADATA.totalPdfPages + 1 - clamped;
}

export const NAHU_MUQADDIMAH = {
  titleArabic: 'مُقَدِّمَةُ المُؤَلِّفِ',
  titleMalay: 'Kata Pengantar Pengarang (Muqaddimah — m.s. 3)',
  bismillahArabic: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ',
  paragraphsArabic: [
    'الحَمْدُ لِلّٰهِ رَبِّ العَالَمِيْنَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ، وَبَعْدُ:',
    'فَقَدْ لَمَسْتُ — عَنْ قُرْبٍ — الصِّعَابَ الَّتِي يُعَانِيْهَا الطُّلَّابُ فِي عِلْمِ النَّحْوِ وَالصَّرْفِ مِنْ إِجْمَالٍ يَحْتَاجُ إِلَى تَفْصِيْلٍ، وَإِبْهَامٍ يَفْتَقِرُ إِلَى تَوْضِيْحٍ وَقَوَاعِدَ تَتَطَلَّبُ التَّطْبِيْقَ وَالأَمْثِلَةَ.',
    'فَحَاوَلْتُ أَنْ أُعَالِجَ ذٰلِكَ كُلَّهُ، وَأَنْ أُوَفِّرَ عَلَى الطَّالِبِ جُهْدَهُ وَوَقْتَهُ، بِتَذْلِيْلِ الصِّعَابِ، وَتَفْصِيْلِ القَوَاعِدِ، وَتَقْدِيْمِ ابْنِ عَقِيْلٍ بِأُسْلُوْبٍ سَهْلٍ وَاضِحٍ، يَسْتَطِيْعُ الطَّالِبُ إِدْرَاكَهُ دُوْنَ سَآمَةٍ أَوْ مَلَلٍ.',
    'وَلَمَّا كَانَتْ بَعْضُ الأَبْوَابِ تَحْتَاجُ إِلَى مَزِيْدٍ مِنَ العِنَايَةِ وَضَعْتُ لَهَا مُقَدِّمَةً تَشْتَمِلُ عَلَى أَمْثِلَةٍ لِلتَّوْضِيْحِ، وَمُنَاقَشَتِهَا بِحَيْثُ مَتَى قَرَأَهَا الطَّالِبُ عَرَفَ الكَثِيْرَ عَنِ المَوْضُوْعِ قَبْلَ قِرَاءَةِ قَوَاعِدِهِ وَبِذٰلِكَ يَسْتَطِيْعُ فَهْمَهُ. وَتَثْبُتُ القَاعِدَةُ فِي ذِهْنِهِ، وَتَسْتَقِرُّ، وَنَظَرًا لِمَا لِلْإِعْرَابِ مِنْ أَهَمِّيَّةٍ لَدَى الطَّالِبِ، وَلِمَا لِلتَّطْبِيْقِ مِنْ أَثَرٍ فِي عِلْمِ النَّحْوِ، فَقَدْ أَتَيْتُ بِنَمَاذِجَ لِلْإِعْرَابِ وَبِأُخْرَى لِلتَّطْبِيْقِ وَالتَّمْرِيْنِ وَالأَسْئِلَةِ، حَتَّى يَسْتَطِيْعَ الطَّالِبُ أَنْ يَنْسِجَ عَلَى مِنْوَالِهَا.',
    'اللهَ أَسْأَلُ أَنْ يَنْفَعَ بِهِ وَيَحْفَظَنَا مِنَ الزَّلَلِ.. رَبَّنَا عَلَيْكَ تَوَكَّلْنَا وَإِلَيْكَ أَنَبْنَا وَإِلَيْكَ المَصِيْرُ...',
  ],
  paragraphsMalay: [
    'Segala puji bagi Allah Tuhan sekalian alam. Selawat dan salam ke atas junjungan kita Nabi Muhammad SAW, serta ahli keluarga dan para sahabat baginda. Adapun selepas itu:',
    'Sesungguhnya saya telah menyaksikan secara dekat kesukaran yang dihadapi oleh para pelajar dalam ilmu Nahu dan Sarf, disebabkan keterangan ringkas yang memerlukan perincian serta perkara samar yang memerlukan huraian jelas, di samping kaedah-kaedah yang menuntut aplikasi dan contoh yang nyata.',
    'Oleh itu, saya berusaha merawati segala kesukaran tersebut serta menjimatkan tenaga dan masa pelajar dengan mempermudahkan bahagian yang sukar, memperincikan kaedah, serta menyajikan Syarah Ibnu Aqil dengan gaya bahasa yang mudah dan jelas agar pelajar dapat memahaminya tanpa rasa jemu atau bosan.',
    'Memandangkan sesetengah bab memerlukan perhatian yang lebih, saya memulakannya dengan pendahuluan yang mengandungi contoh-contoh penjelas dan perbincangannya supaya pelajar mendapat gambaran awal sebelum membaca kaedahnya, lalu kaedah tersebut melekat kukuh dalam ingatannya. Mengingatkan kepentingan I\'rab serta kesan latihan amali dalam ilmu Nahu, saya turut sertakan model-model I\'rab, aplikasi (Tatbiqat), latihan, dan soalan supaya pelajar mampu mencontohi susunannya.',
    'Kepada Allah jua saya memohon agar kitab ini memberi manfaat dan memelihara kita daripada kesilapan. Wahai Tuhan kami, hanya kepada-Mu kami bertawakal, kepada-Mu kami kembali, dan kepada-Mu jualah tempat kembali.',
  ],
  signOffArabic: 'دُكْتُوْر / عَبْدُ العَزِيْزِ مُحَمَّدُ فَاخِر',
  signOffMalay:
    'Dr. Abdul Aziz Muhammad Fakhir — Profesor & Ketua Jabatan Linguistik, Universiti al-Azhar.',
};

export interface NahuTocChapterEntry {
  chapterNumber: number;
  numberLabel: string;
  unit: NahuUnitCategory;
  unitLabelMalay: string;
  arabicTitle: string;
  malayTitle: string;
  pageRange: string;
  startBookPage: number;
  summaryMalay: string;
  interactiveAvailable: boolean;
  lessonId?: number;
  subtopics: NahuSubtopicRef[];
}

export const NAHU_TOC_CHAPTERS: NahuTocChapterEntry[] = [
  {
    chapterNumber: 1,
    numberLabel: '01',
    unit: 'muqaddimah_nahu',
    unitLabelMalay: 'Unit 1 · Muqaddimat al-Nahwi',
    arabicTitle: 'الكَلَامُ وَأَقْسَامُ الكَلِمَةِ',
    malayTitle: 'Al-Kalam, Kalimah & Tanda Isim, Fiil serta Harf',
    pageRange: 'm.s. 4–23',
    startBookPage: 4,
    summaryMalay:
      'Membezakan istilah al-Kalam, al-Kalim, al-Kalimah, al-Qawl dan al-Lafz; 5 tanda khusus Isim (termasuk 4 jenis Tanwin khas isim), 4 tanda Fiil, pembahagian Fiil dan Ism Fiil, serta tanda Harf.',
    interactiveAvailable: true,
    lessonId: 1,
    subtopics: [
      { titleArabic: 'الكَلَامُ وَمَا يَتَأَلَّفُ مِنْهُ (الكَلَامُ، الكَلِمَةُ، الكَلِمُ، القَوْلُ)', titleMalay: 'Al-Kalam, al-Kalimah, al-Kalim & al-Qawl', bookPage: 4 },
      { titleArabic: 'أَقْسَامُ الكَلِمَةِ وَعَلَامَةُ كُلِّ قِسْمٍ', titleMalay: 'Pembahagian Kalimah & Tandanya', bookPage: 9 },
      { titleArabic: 'العَلَامَةُ الأُوْلَى — الجَرُّ وَالعَلَامَةُ الثَّانِيَةُ — التَّنْوِيْنُ وَأَقْسَامُهُ', titleMalay: 'Tanda Isim: Jarr & Pembahagian Tanwin', bookPage: 9 },
      { titleArabic: 'بَقِيَّةُ عَلَامَاتِ الاِسْمِ (النِّدَاءُ، أَلْ، الإِسْنَادُ إِلَيْهِ)', titleMalay: 'Nida\', Al & al-Isnad Ilayh', bookPage: 15 },
      { titleArabic: 'عَلَامَاتُ الفِعْلِ وَعَلَامَاتُ الحَرْفِ', titleMalay: 'Tanda-Tanda Fiil & Tanda Harf', bookPage: 16 },
      { titleArabic: 'أَنْوَاعُ الفِعْلِ وَعَلَامَةُ كُلِّ نَوْعٍ', titleMalay: 'Jenis Fiil (Mudari\', Madi, Amr) & Ism Fiil', bookPage: 19 },
      { titleArabic: 'أَسْئِلَةٌ وَتَمْرِيْنَاتٌ', titleMalay: 'Soalan & Latihan Bab 01', bookPage: 23 },
    ],
  },
  {
    chapterNumber: 2,
    numberLabel: '02',
    unit: 'irab_bina',
    unitLabelMalay: 'Unit 1 · Muqaddimat al-Nahwi',
    arabicTitle: 'المُعْرَبُ وَالمَبْنِيُّ وَأَنْوَاعُ الإِعْرَابِ',
    malayTitle: 'Mu\'rab, Mabni & Jenis Tanda I\'rab',
    pageRange: 'm.s. 24–42',
    startBookPage: 24,
    summaryMalay:
      'Konsep I\'rab dan Bina\'; 4 sebab keserupaan Isim dengan Harf; pembahagian Mutamakkin Amkan dan Ghayr Amkan; hukum Bina\' pada Madi, Amr, Mudari\' serta 4 jenis I\'rab dan 7 bab I\'rab Niyabah.',
    interactiveAvailable: true,
    lessonId: 2,
    subtopics: [
      { titleArabic: 'المُعْرَبُ وَالمَبْنِيُّ', titleMalay: 'Definisi Mu\'rab & Mabni', bookPage: 24 },
      { titleArabic: 'المُعْرَبُ وَالمَبْنِيُّ مِنَ الأَسْمَاءِ وَأَوْجُهُ شَبَهِ الاِسْمِ لِلْحَرْفِ', titleMalay: '4 Bentuk Keserupaan Isim kepada Harf', bookPage: 26 },
      { titleArabic: 'المُعْرَبُ وَالمَبْنِيُّ مِنَ الأَفْعَالِ', titleMalay: 'Fiil Mu\'rab & Fiil Mabni (Madi, Amr, Mudari\')', bookPage: 33 },
      { titleArabic: 'أَنْوَاعُ البِنَاءِ وَأَنْوَاعُ الإِعْرَابِ وَعَلَامَاتُهُ الأَصْلِيَّةُ وَالفَرْعِيَّةُ', titleMalay: '4 Jenis Bina\' & 4 Jenis I\'rab Asli/Far\'i', bookPage: 39 },
    ],
  },
  {
    chapterNumber: 3,
    numberLabel: '03',
    unit: 'irab_bina',
    unitLabelMalay: 'Unit 2 · Abwab al-I\'rab bil-Niyabah',
    arabicTitle: 'أَبْوَابُ الإِعْرَابِ بِالنِّيَابَةِ (١): الأَسْمَاءُ السِّتَّةُ وَالمُثَنَّى',
    malayTitle: 'Asma\' Sittah, Muthanna & Mulhaq Muthanna',
    pageRange: 'm.s. 43–55',
    startBookPage: 43,
    summaryMalay:
      'Syarat I\'rab Asma\' al-Sittah dengan huruf (Waw, Alif, Ya\') serta bahasa Itmam, Qasr dan Naqs; definisi Muthanna, syaratnya dan kata-kata Mulhaq bil-Muthanna.',
    interactiveAvailable: true,
    lessonId: 3,
    subtopics: [
      { titleArabic: 'الأَسْمَاءُ السِّتَّةُ وَإِعْرَابُهَا وَشُرُوْطُهَا', titleMalay: 'Al-Asma\' al-Sittah: I\'rab & 4+2 Syaratnya', bookPage: 43 },
      { titleArabic: 'اللُّغَاتُ الوَارِدَةُ فِي الأَسْمَاءِ السِّتَّةِ', titleMalay: '3 Bahasa dalam Asma\' Sittah: Itmam, Qasr & Naqs', bookPage: 47 },
      { titleArabic: 'المُثَنَّى وَتَعْرِيْفُهُ وَالمُلْحَقُ بِهِ', titleMalay: 'Al-Muthanna, Syarat & Mulhaq bil-Muthanna', bookPage: 51 },
      { titleArabic: 'كِلَا وَكِلْتَا وَإِعْرَابُ المُثَنَّى وَالمُلْحَقِ بِهِ', titleMalay: 'Kila, Kilta & 2 Bahasa I\'rab Muthanna', bookPage: 53 },
    ],
  },
  {
    chapterNumber: 4,
    numberLabel: '04',
    unit: 'irab_bina',
    unitLabelMalay: 'Unit 2 · Abwab al-I\'rab bil-Niyabah',
    arabicTitle: 'أَبْوَابُ الإِعْرَابِ بِالنِّيَابَةِ (٢): الجُمُوْعُ، المَمْنُوْعُ، الأَفْعَالُ الخَمْسَةُ وَالمُعْتَلُّ',
    malayTitle: 'Jam\' Mudhakkar/Mu\'annath, Mamnu\' min al-Sarf, Af\'al Khamsah & Mu\'tall',
    pageRange: 'm.s. 56–82',
    startBookPage: 56,
    summaryMalay:
      'Lima baki bab I\'rab bil-Niyabah lengkap dengan kata Mulhaq, hukum Mamnu\' min al-Sarf, Af\'al al-Khamsah, I\'rab Isim/Fiil Mu\'tall, serta himpunan Tatbiqat dan Latihan Unit 2.',
    interactiveAvailable: true,
    lessonId: 4,
    subtopics: [
      { titleArabic: 'جَمْعُ المُذَكَّرِ السَّالِمُ وَالمُلْحَقُ بِهِ وَحَرَكَةُ النُّوْنِ', titleMalay: 'Jam\' Mudhakkar Salim, Mulhaq & Baris Nun', bookPage: 56 },
      { titleArabic: 'جَمْعُ المُؤَنَّثِ السَّالِمُ وَإِعْرَابُهُ وَالمُلْحَقُ بِهِ', titleMalay: 'Jam\' Mu\'annath Salim & Mulhaqnya', bookPage: 68 },
      { titleArabic: 'المَمْنُوْعُ مِنَ الصَّرْفِ', titleMalay: 'Al-Mamnu\' min al-Sarf (Tanda Jar Fathah)', bookPage: 73 },
      { titleArabic: 'الأَفْعَالُ الخَمْسَةُ', titleMalay: 'Al-Af\'al al-Khamsah (Thubut & Hadhf Nun)', bookPage: 74 },
      { titleArabic: 'المُعْتَلُّ مِنَ الأَسْمَاءِ وَالأَفْعَالِ + أَسْئِلَةٌ وَتَطْبِيْقَاتٌ', titleMalay: 'Isim Maqsur/Manqus, Fiil Mu\'tall & Latihan Unit 2', bookPage: 75 },
    ],
  },
  {
    chapterNumber: 5,
    numberLabel: '05',
    unit: 'maarif',
    unitLabelMalay: 'Unit 3 · Al-Nakirah wal-Ma\'arif',
    arabicTitle: 'النَّكِرَةُ وَالمَعْرِفَةُ — الضَّمِيْرُ وَنُوْنُ الوِقَايَةِ',
    malayTitle: 'Nakirah & Ma\'rifah: Damir (Kata Ganti) & Nun al-Wiqayah',
    pageRange: 'm.s. 83–117',
    startBookPage: 83,
    summaryMalay:
      'Takrif Nakirah dan 6 jenis Ma\'rifah; pembahagian Damir Muttasil, Munfasil dan Mustatir; hukum bersambung atau terpisah Damir dengan amilnya; serta hukum Nun al-Wiqayah sebelum Ya\' al-Mutakallim.',
    interactiveAvailable: true,
    lessonId: 5,
    subtopics: [
      { titleArabic: 'النَّكِرَةُ وَالمَعْرِفَةُ', titleMalay: 'Nakirah & 6 Jenis Ma\'rifah', bookPage: 83 },
      { titleArabic: 'الضَّمِيْرُ: المُتَّصِلُ وَالمُنْفَصِلُ وَالمُسْتَتِرُ', titleMalay: 'Damir Muttasil, Munfasil & Mustatir', bookPage: 85 },
      { titleArabic: 'اتِّصَالُ الضَّمِيْرِ بِعَامِلِهِ وَانْفِصَالُهُ', titleMalay: 'Hukum Ittisal, Infisal & Tertib Damir', bookPage: 95 },
      { titleArabic: 'نُوْنُ الوِقَايَةِ قَبْلَ يَاءِ المُتَكَلِّمِ + تَطْبِيْقٌ وَإِعْرَابٌ', titleMalay: 'Nun al-Wiqayah & Model I\'rab', bookPage: 106 },
    ],
  },
  {
    chapterNumber: 6,
    numberLabel: '06',
    unit: 'maarif',
    unitLabelMalay: 'Unit 3 · Al-Nakirah wal-Ma\'arif',
    arabicTitle: 'العَلَمُ وَتَقْسِيْمَاتُهُ',
    malayTitle: 'Al-\'Alam (Kata Nama Khas) & Pembahagiannya',
    pageRange: 'm.s. 118–132',
    startBookPage: 118,
    summaryMalay:
      'Pembahagian Isim, Kunyah dan Laqab serta susunan dan hukum I\'rab antara keduanya; Murtajal dan Manqul; serta perbezaan \'Alam Shakhs dan \'Alam Jins.',
    interactiveAvailable: true,
    lessonId: 6,
    subtopics: [
      { titleArabic: 'العَلَمُ وَتَعْرِيْفُهُ وَتَقْسِيْمُهُ إِلَى اسْمٍ وَكُنْيَةٍ وَلَقَبٍ', titleMalay: 'Takrif al-\'Alam: Isim, Kunyah & Laqab', bookPage: 118 },
      { titleArabic: 'التَّرْتِيْبُ بَيْنَ الاِسْمِ وَالكُنْيَةِ وَاللَّقَبِ وَإِعْرَابُهَا', titleMalay: 'Susunan & I\'rab Isim, Kunyah dan Laqab', bookPage: 121 },
      { titleArabic: 'المُرْتَجَلُ وَالمَنْقُوْلُ وَالمُفْرَدُ وَالمُرَكَّبُ', titleMalay: 'Murtajal & Manqul; Mufrad & 3 Murakkab', bookPage: 124 },
      { titleArabic: 'عَلَمُ الشَّخْصِ وَعَلَمُ الجِنْسِ وَأَحْكَامُهُمَا + تَطْبِيْقٌ وَإِعْرَابٌ', titleMalay: '\'Alam Shakhs, \'Alam Jins & I\'rab', bookPage: 128 },
    ],
  },
  {
    chapterNumber: 7,
    numberLabel: '07',
    unit: 'maarif',
    unitLabelMalay: 'Unit 3 · Al-Nakirah wal-Ma\'arif',
    arabicTitle: 'اسْمُ الإِشَارَةِ',
    malayTitle: 'Ism al-Isharah (Kata Tunjuk)',
    pageRange: 'm.s. 133–139',
    startBookPage: 133,
    summaryMalay:
      'Lafaz Ism al-Isharah bagi mufrad, muthanna dan jamak; martabat dekat/sederhana/jauh (Kaf al-Khitab & Lam al-Bu\'d); serta kata tunjuk tempat (Huna, Hunaka, Thamma).',
    interactiveAvailable: true,
    lessonId: 7,
    subtopics: [
      { titleArabic: 'اسْمُ الإِشَارَةِ لِلْمُفْرَدِ وَالمُثَنَّى وَالجَمْعِ', titleMalay: 'Ism Isharah Mufrad, Muthanna & Jamak', bookPage: 133 },
      { titleArabic: 'مَرَاتِبُ المُشَارِ إِلَيْهِ (القُرْبُ وَالبُعْدُ وَالوُسْطَى)', titleMalay: 'Martabat Dekat, Sederhana & Jauh', bookPage: 135 },
      { titleArabic: 'الإِشَارَةُ إِلَى المَكَانِ (هُنَا، هُنَاكَ، ثَمَّ)', titleMalay: 'Kata Tunjuk Khusus Tempat', bookPage: 137 },
      { titleArabic: 'أَسْئِلَةٌ وَتَطْبِيْقٌ وَنَمُوْذَجٌ لِلْإِعْرَابِ', titleMalay: 'Latihan & Contoh I\'rab Isharah', bookPage: 138 },
    ],
  },
  {
    chapterNumber: 8,
    numberLabel: '08',
    unit: 'maarif',
    unitLabelMalay: 'Unit 3 · Al-Nakirah wal-Ma\'arif',
    arabicTitle: 'المَوْصُوْلُ وَأَحْكَامُ صِلَتِهِ',
    malayTitle: 'Al-Mawsul (Kata Hubung), Silah & Hadhf al-\'A\'id',
    pageRange: 'm.s. 140–175',
    startBookPage: 140,
    summaryMalay:
      'Mawsul Harfi (5 huruf) dan Mawsul Ismi (Khas & Mushtarak: Man, Ma, Al, Dhu, Dha, Ayy); syarat Silah al-Mawsul dan Damir \'A\'id; serta syarat menggugurkan \'A\'id yang marfu\', mansub atau majrur.',
    interactiveAvailable: true,
    lessonId: 8,
    subtopics: [
      { titleArabic: 'المَوْصُوْلُ الحَرْفِيُّ (أَنْ، أَنَّ، كَيْ، مَا، لَوْ)', titleMalay: 'Al-Mawsul al-Harfi (5 Huruf Masdar)', bookPage: 140 },
      { titleArabic: 'المَوْصُوْلُ الاِسْمِيُّ الخَاصُّ وَالمُشْتَرَكُ', titleMalay: 'Mawsul Ismi Khas (8) & Mushtarak (6)', bookPage: 145 },
      { titleArabic: 'صِلَةُ المَوْصُوْلِ وَشُرُوْطُهَا وَمُطَابَقَةُ العَائِدِ', titleMalay: 'Syarat Silah al-Mawsul & \'A\'id', bookPage: 160 },
      { titleArabic: 'حَذْفُ العَائِدِ المَرْفُوْعِ وَالمَنْصُوْبِ وَالمَجْرُوْرِ + إِعْرَابٌ', titleMalay: 'Hadhf al-\'A\'id, Tatbiq & Model I\'rab', bookPage: 165 },
    ],
  },
  {
    chapterNumber: 9,
    numberLabel: '09',
    unit: 'maarif',
    unitLabelMalay: 'Unit 3 · Al-Nakirah wal-Ma\'arif',
    arabicTitle: 'المُعَرَّفُ بِأَدَاةِ التَّعْرِيْفِ وَالعَلَمُ بِالغَلَبَةِ',
    malayTitle: 'Al-Mu\'arraf bi-Al (Kata Sandang Al) & \'Alam bil-Ghalabah',
    pageRange: 'm.s. 176–185',
    startBookPage: 176,
    summaryMalay:
      'Khilaf alat ta\'rif (Al-Khalil vs Sibawayh), «أَلْ» al-Mu\'arrifah (\'Ahdiyyah 3 jenis & Jinsiyyah 2 jenis), «أَلْ» al-Zaidah (lazimah & darurat syair), «أَلْ» li-Lamh al-Asl pada \'Alam Manqul, serta \'Alam bil-Ghalabah dan hukum hazafnya.',
    interactiveAvailable: true,
    lessonId: 9,
    subtopics: [
      { titleArabic: 'أَلْ المُعَرِّفَةُ: العَهْدِيَّةُ وَالجِنْسِيَّةُ وَخِلَافُ النُّحَاةِ', titleMalay: 'Khilaf Alat Ta\'rif & «أَلْ» al-Mu\'arrifah (\'Ahdiyyah & Jinsiyyah)', bookPage: 176 },
      { titleArabic: 'أَلْ الزَّائِدَةُ: اللَّازِمَةُ وَغَيْرُ اللَّازِمَةِ (الِاضْطِرَارِيَّةُ)', titleMalay: '«أَلْ» al-Zaidah Lazimah & Ghayr Lazimah', bookPage: 177 },
      { titleArabic: 'أَلْ لِلَمْحِ الأَصْلِ (الصِّفَةِ) فِيْ الأَعْلَامِ المَنْقُوْلَةِ', titleMalay: '«أَلْ» li-Lamh al-Asl pada \'Alam Manqul', bookPage: 180 },
      { titleArabic: 'العَلَمُ بِالغَلَبَةِ (المُقْتَرِنُ بِـ«أَلْ» وَالمُضَافُ) + تَطْبِيْقَاتٌ', titleMalay: '\'Alam bil-Ghalabah, Hukumnya & Tatbiqat', bookPage: 182 },
    ],
  },
  {
    chapterNumber: 10,
    numberLabel: '10',
    unit: 'jumlah_ismiyyah',
    unitLabelMalay: 'Unit 4 · Al-Jumlah al-Ismiyyah',
    arabicTitle: 'المُبْتَدَأُ وَالخَبَرُ وَأَحْكَامُهُمَا',
    malayTitle: 'Mubtada\' & Khabar, Penyesuaian, Taqdim, Hadhf & Ta\'addud',
    pageRange: 'm.s. 186–239',
    startBookPage: 186,
    summaryMalay:
      'Dua jenis Mubtada\' (lahu khabar vs fa\'il saddu masadd al-khabar); jenis Khabar (Mufrad, Jumlah, Shibh Jumlah) & syarat Rabit; Musawighat Ibtida\' bil-Nakirah; hukum wajib Taqdim/Ta\'khir, Hadhf Mubtada\'/Khabar dan Ta\'addud al-Khabar.',
    interactiveAvailable: true,
    lessonId: 10,
    subtopics: [
      { titleArabic: 'المُبْتَدَأُ قِسْمَانِ وَشُرُوْطُ المُبْتَدَأِ المُسْتَغْنِي عَنِ الخَبَرِ', titleMalay: 'Mubtada\' Berserta Khabar vs Sadda Masadda', bookPage: 186 },
      { titleArabic: 'تَطَابُقُ الوَصْفِ مَعَ مَرْفُوْعِهِ وَالعَامِلُ فِيْهِمَا', titleMalay: 'Tatabuq Wasf & \'Amil Mubtada\' Khabar', bookPage: 193 },
      { titleArabic: 'الخَبَرُ وَأَنْوَاعُهُ، الجُمْلَةُ، وَإِبْرَازُ الضَّمِيْرِ وَاسْتِتَارُهُ', titleMalay: 'Jenis Khabar & Hukum Damirnya', bookPage: 198 },
      { titleArabic: 'الإِخْبَارُ بِالظُّرُوْفِ وَالاِبْتِدَاءُ بِالنَّكِرَةِ وَمُسَوِّغَاتُهُ', titleMalay: 'Ikhbar bil-Zarf & Musawighat Nakirah', bookPage: 208 },
      { titleArabic: 'تَقْدِيْمُ الخَبَرِ وَتَأْخِيْرُهُ وُجُوْبًا', titleMalay: 'Wajib Ta\'khir & Wajib Taqdim Khabar', bookPage: 216 },
      { titleArabic: 'حَذْفُ المُبْتَدَأِ وَالخَبَرِ وَتَعَدُّدُ الخَبَرِ + تَطْبِيْقَاتٌ وَإِعْرَابٌ', titleMalay: 'Hadhf, Ta\'addud al-Khabar & Penutup', bookPage: 226 },
    ],
  },
];
