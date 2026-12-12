import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

// Bahagian 2: Pelajaran 11–17 (Biografi 7 Sahabat Agung & Soalan Rasmi Kitab س١٧–س٢٢ pada m.s. 77–79)
export const SIRAH_EXERCISES_PART_2: TextbookExercise[] = [
  // PELAJARAN 11: عبد الله بن عباس رضي الله عنهما (س١٧ m.s. 77)
  {
    id: 'sirah-ex-11-1',
    subjectId: 'sirah',
    lessonId: 11,
    questionNumber: 'Soalan Kitab س١٧ (m.s. 77)',
    arabicQuestion:
      'لِمَاذَا لُقِّبَ ابْنُ عَبَّاسٍ بِحَبْرِ الأُمَّةِ؟ وَكَيْفَ كَانَ تَوَاضُعُهُ لِلْعُلَمَاءِ وَجِهَادُهُ فِي سَبِيْلِ اللّٰهِ؟',
    malayQuestion:
      'Mengapakah Abdullah bin Abbas r.a. digelar Habr al-Ummah? Ceritakan ketawadukannya terhadap para ulama serta penyertaannya dalam jihad.',
    modelAnswerArabic:
      'لُقِّبَ بِحَبْرِ الأُمَّةِ وَتَرْجُمَانِ القُرْآنِ لِسَعَةِ عِلْمِهِ بِالتَّفْسِيْرِ وَالفِقْهِ وَرِوَايَتِهِ ١,٦٧٠ حَدِيْثًا بِبَرَكَةِ دُعَاءِ النَّبِيِّ ﷺ: «اللّٰهُمَّ فَقِّهْهُ فِي الدِّيْنِ وَعَلِّمْهُ التَّأْوِيْلَ». وَمِنْ تَوَاضُعِهِ أَخْذُهُ بِرِكَابِ زَيْدِ بْنِ ثَابِتٍ، وَتَوَسُّدُهُ رِدَاءَهُ عِنْدَ بَابِ الصَّحَابِيِّ، كَمَا شَارَكَ فِي فَتْحِ إِفْرِيْقِيَّةَ وَطَبَرِسْتَانَ وَالقُسْطَنْطِيْنِيَّةِ.',
    modelAnswerMalay:
      'Beliau digelar Habr al-Ummah dan Tarjuman al-Quran kerana keluasan ilmunya dalam tafsir, fikah dan meriwayatkan 1,670 hadis berkat doa khusus Nabi SAW. Ketawadukannya terserlah apabila beliau memegang tali tunggangan Zayd bin Thabit dan sanggup menunggu sambil beralas selendang di depan pintu rumah sahabat demi hadis. Beliau turut berjihad di Afrika Utara (27H), Tabaristan/Jurjan (30H) dan Konstantinopel (48H).',
    keyPoints: [
      'Doa Nabi SAW: "Allahumma faqqihhu fil-din wa \'allimhu al-ta\'wil"',
      'Adab terhadap Zayd bin Thabit & kesabaran menuntut ilmu',
      'Jihad luar negara: Afrika Utara, Parsi & Konstantinopel',
    ],
  },

  // PELAJARAN 12: عبد الله بن مسعود رضي الله عنه (س١٨ m.s. 77)
  {
    id: 'sirah-ex-12-1',
    subjectId: 'sirah',
    lessonId: 12,
    questionNumber: 'Soalan Kitab س١٨ (m.s. 77)',
    arabicQuestion:
      'تَحَدَّثْ عَنْ إِسْلَامِ عَبْدِ اللّٰهِ بْنِ مَسْعُوْدٍ، وَمَوْقِفِهِ الجَرِيْءِ عِنْدَ الكَعْبَةِ، وَقَوْلِ النَّبِيِّ ﷺ فِي سَاقَيْهِ.',
    malayQuestion:
      'Ceritakan kisah pengislaman Abdullah bin Mas\'ud r.a., keberaniannya membaca al-Quran di Kaabah, serta sabda Nabi SAW mengenai betisnya.',
    modelAnswerArabic:
      'أَسْلَمَ حِيْنَ رَأَى مُعْجِزَةَ دَرِّ لَبَنِ شَاةٍ حَائِلٍ بَعْدَ أَمَانَتِهِ فِي رَعْيِ غَنَمِ عُقْبَةَ بْنِ أَبِي مُعَيْطٍ. وَكَانَ أَوَّلَ مُسْلِمٍ بَعْدَ النَّبِيِّ ﷺ يَجْهَرُ بِالقُرْآنِ (سُوْرَةِ الرَّحْمٰنِ) عِنْدَ الكَعْبَةِ فَضَرَبَتْهُ قُرَيْشٌ وَلَمْ يَهَبْهُمْ. وَقَالَ النَّبِيُّ ﷺ حِيْنَ ضَحِكُوْا مِنْ دِقَّةِ سَاقَيْهِ: «لَهُمَا أَثْقَلُ فِي المِيْزَانِ مِنْ أُحُدٍ».',
    modelAnswerMalay:
      'Beliau memeluk Islam setelah menyaksikan mukjizat susu daripada kambing mandul yang diusap Nabi SAW ketika beliau menjaga amanah majikannya Uqbah bin Abi Mu\'ayt. Beliau merupakan Muslim pertama yang membaca Surah al-Rahman secara lantang di Kaabah walaupun dipukul Quraisy. Ketika sahabat tertawa melihat betisnya yang kurus, Nabi SAW bersabda kedua betis itu lebih berat daripada Bukit Uhud di neraca akhirat.',
    keyPoints: [
      'Amanah penggembala kambing & mukjizat susu',
      'Membaca Surah al-Rahman secara lantang di Maqam Ibrahim',
      'Hadis: Kedua betisnya lebih berat daripada Bukit Uhud',
    ],
  },

  // PELAJARAN 13: زيد بن ثابت رضي الله عنه (س١٩ m.s. 78)
  {
    id: 'sirah-ex-13-1',
    subjectId: 'sirah',
    lessonId: 13,
    questionNumber: 'Soalan Kitab س١٩ (m.s. 78)',
    arabicQuestion:
      'مَا الدَّوْرُ التَّارِيْخِيُّ الَّذِي نَهَضَ بِهِ زَيْدُ بْنُ ثَابِتٍ فِي تَعَلُّمِ اللُّغَةِ وَجَمْعِ القُرْآنِ الكَرِيْمِ؟',
    malayQuestion:
      'Apakah peranan bersejarah Zayd bin Thabit r.a. dalam penguasaan bahasa dan pengumpulan al-Quran al-Karim?',
    modelAnswerArabic:
      'تَعَلَّمَ كِتَابَ يَهُوْدَ فِي ١٥ يَوْمًا بِأَمْرِ النَّبِيِّ ﷺ، وَكَانَ مِنْ أَكْبَرِ كُتَّابِ الوَحْيِ وَأَفْرَضِ الأُمَّةِ. وَفِي عَهْدِ أَبِي بَكْرٍ تَرَأَّسَ جَمْعَ القُرْآنِ بَعْدَ اليَمَامَةِ بِشَرْطِ الشَّاهِدَيْنِ العَدْلَيْنِ، ثُمَّ تَرَأَّسَ لَجْنَةَ نَسْخِ المَصَاحِفِ فِي عَهْدِ عُثْمَانَ رَضِيَ اللّٰهُ عَنْهُ.',
    modelAnswerMalay:
      'Atas arahan Nabi SAW, Zayd menguasai tulisan dan bahasa kaum Yahudi dalam tempoh 15 hari untuk menjadi jurutulis rasmi selain menjadi penulis wahyu dan pakar faraid. Pada zaman Abu Bakar r.a. beliau mengetuai pengumpulan al-Quran dengan prinsip verifikasi dua saksi adil, dan pada zaman Uthman r.a. beliau mengetuai penyalinan mushaf rasmi untuk seluruh wilayah Islam.',
    keyPoints: [
      'Menguasai tulisan Yahudi dalam 15 hari & pakar Faraid',
      'Ketua pengumpulan al-Quran zaman Abu Bakar & penyalinan mushaf zaman Uthman',
    ],
  },

  // PELAJARAN 14: عمرو بن العاص رضي الله عنه (س٢٠ m.s. 78)
  {
    id: 'sirah-ex-14-1',
    subjectId: 'sirah',
    lessonId: 14,
    questionNumber: 'Soalan Kitab س٢٠ (m.s. 78)',
    arabicQuestion:
      'اذْكُرْ قِصَّةَ إِسْلَامِ عَمْرِو بْنِ العَاصِ، وَأَهَمَّ فُتُوْحَاتِهِ وَأَعْمَالِهِ الإِصْلَاحِيَّةِ فِي مِصْرَ.',
    malayQuestion:
      'Ceritakan kisah pengislaman Amr bin al-\'As r.a., pembukaan wilayah kendaliannya serta sumbangan pembangunannya di Mesir.',
    modelAnswerArabic:
      'أَسْلَمَ مَعَ خَالِدٍ وَعُثْمَانَ بْنِ طَلْحَةَ سَنَةَ ٨ هـ بَعْدَ تَأَمُّلِهِ وَحِوَارِهِ مَعَ النَّجَاشِيِّ. قَادَ ذَاتَ السَّلَاسِلِ وَدَعَا مَلِكَي عُمَانَ، وَهَزَمَ أَرْطَبُوْنَ بِفِلَسْطِيْنَ، ثُمَّ فَتَحَ مِصْرَ (١٩–٢١ هـ) وَبَنَى الفُسْطَاطَ وَجَامِعَ عَمْرٍو وَحَفَرَ خَلِيْجَ أَمِيْرِ المُؤْمِنِيْنَ وَضَمِنَ حُرِّيَّةَ الأَقْبَاطِ.',
    modelAnswerMalay:
      'Beliau memeluk Islam pada tahun 8H bersama Khalid dan Uthman bin Talhah setelah dialognya dengan al-Najashi membuka matanya. Beliau memimpin Sariyyah Dhat al-Salasil, mengislamkan raja Oman, menewaskan Artabun di Palestin serta membuka Mesir (19–21H). Di Mesir beliau membangunkan Kota Fustat, membina Masjid Amr, menggali semula terusan Khalij Amir al-Mu\'minin serta menjamin keadilan bagi penduduk Qibti.',
    keyPoints: [
      'Pengislaman 8H bersama Khalid & Uthman bin Talhah',
      'Misi Oman, Palestin (Artabun) & pembukaan Mesir',
      'Kota Fustat, Masjid Amr & Terusan Nil–Laut Merah',
    ],
  },

  // PELAJARAN 15: خالد بن الوليد رضي الله عنه (س٢١ m.s. 78–79)
  {
    id: 'sirah-ex-15-1',
    subjectId: 'sirah',
    lessonId: 15,
    questionNumber: 'Soalan Kitab س٢١ (m.s. 78–79)',
    arabicQuestion:
      'مَا رُؤْيَا خَالِدِ بْنِ الوَلِيْدِ قَبْلَ إِسْلَامِهِ؟ وَبِمَ لُقِّبَ فِي مُؤْتَةَ؟ وَكَيْفَ كَانَتْ طَاعَتُهُ لِعُمَرَ وَكَلِمَتُهُ عِنْدَ الوَفَاةِ؟',
    malayQuestion:
      'Apakah mimpi Khalid bin al-Walid sebelum Islam, apakah gelarannya di Mu\'tah, bagaimanakah sikapnya terhadap keputusan Umar dan ucapannya ketika wafat?',
    modelAnswerArabic:
      'رَأَى فِي مَنَامِهِ أَنَّهُ خَرَجَ مِنْ أَرْضٍ ضَيِّقَةٍ جَدْبَةٍ إِلَى أَرْضٍ وَاسِعَةٍ خَضْرَاءَ، وَشَجَّعَتْهُ رِسَالَةُ أَخِيْهِ الوَلِيْدِ فَأَسْلَمَ ٨ هـ. لُقِّبَ فِي مُؤْتَةَ بـ«سَيْفِ اللّٰهِ المَسْلُوْلِ» بَعْدَ كَسْرِ ٩ أَسْيَافٍ. وَلَمَّا عَزَلَهُ عُمَرُ أَطَاعَهُ قَائِلًا: «أُقَاتِلُ لِرَبِّ عُمَرَ»، وَمَاتَ بِحِمْصَ ٢١ هـ قَائِلًا: «فَلَا نَامَتْ أَعْيُنُ الجُبَنَاءِ».',
    modelAnswerMalay:
      'Beliau bermimpi keluar dari bumi sempit tandus menuju padang luas hijau subur dan terdorong oleh surat saudaranya al-Walid. Di Mu\'tah beliau digelar Sayf Allah al-Maslul selepas 9 bilah pedangnya patah. Apabila digantikan oleh Umar, beliau taat penuh tawaduk kerana berjuang demi Allah; dan sebelum wafat di Homs (21H) walaupun memiliki lebih 100 luka perang beliau berkata: "Janganlah mata para pengecut itu lena tidur!"',
    keyPoints: [
      'Surat al-Walid & mimpi padang hijau subur',
      '9 pedang di Mu\'tah -> Sayf Allah al-Maslul',
      'Ketaatan tanpa rajuk terhadap Khalifah Umar r.a.',
    ],
  },

  // PELAJARAN 16: سعد بن أبي وقاص رضي الله عنه (س٢٢ bahagian A m.s. 79)
  {
    id: 'sirah-ex-16-1',
    subjectId: 'sirah',
    lessonId: 16,
    questionNumber: 'Soalan Kitab س٢٢ (أ) (m.s. 79)',
    arabicQuestion:
      'بَيِّنْ مَوْقِفَ سَعْدِ بْنِ أَبِي وَقَّاصٍ مِنْ إِضْرَابِ أُمِّهِ عَنِ الطَّعَامِ، وَمَنَاقِبَهُ يَوْمَ أُحُدٍ وَفِي القَادِسِيَّةِ.',
    malayQuestion:
      'Jelaskan pendirian Sa\'d bin Abi Waqqas terhadap mogok lapar ibunya, keistimewaannya pada Perang Uhud serta peranannya dalam Perang al-Qadisiyyah.',
    modelAnswerArabic:
      'رَغْمَ بِرِّهِ بِأُمِّهِ ثَبَتَ عَلَى دِيْنِهِ قَائِلًا: «لَوْ كَانَتْ لَكِ مِائَةُ نَفْسٍ مَا تَرَكْتُ دِيْنِي»، فَنَزَلَتْ سُوْرَةُ العَنْكَبُوْتِ الآيَةُ ٨. وَهُوَ أَوَّلُ مَنْ رَمَى بِسَهْمٍ فِي سَبِيْلِ اللّٰهِ، وَقَالَ لَهُ ﷺ بِأُحُدٍ: «ارْمِ فِدَاكَ أَبِي وَأُمِّي». ثُمَّ قَادَ جَيْشَ القَادِسِيَّةِ (١٥ هـ) وَهَزَمَ رُسْتُمَ وَفَتَحَ المَدَائِنَ وَأَسَّسَ الكُوْفَةَ.',
    modelAnswerMalay:
      'Walaupun tetap berbakti, beliau bertegas tidak akan murtad walau ibunya mempunyai 100 nyawa lalu turun Surah al-Ankabut ayat 8. Beliau pemanah pertama di jalan Allah dan satu-satunya sahabat yang ditebus ibu bapa oleh Nabi SAW di Uhud ("Irmi fidaka abi wa ummi"). Beliau kemudian menumpaskan Rustam di al-Qadisiyyah (15H), menakluk ibu kota Parsi al-Mada\'in dan mengasaskan Kota Kufah.',
    keyPoints: [
      'Surah al-Ankabut: 8 mengenai bakti kepada ibu bapa tanpa syirik',
      'Pujian Nabi SAW di Uhud & doa makbul',
      'Kemenangan Qadisiyyah, pembukaan Mada\'in & Kota Kufah',
    ],
  },

  // PELAJARAN 17: أبو عبيدة بن الجراح رضي الله عنه (س٢٢ bahagian B m.s. 79)
  {
    id: 'sirah-ex-17-1',
    subjectId: 'sirah',
    lessonId: 17,
    questionNumber: 'Soalan Kitab س٢٢ (ب) (m.s. 79)',
    arabicQuestion:
      'مَا اللَّقَبُ الَّذِي مَنَحَهُ النَّبِيُّ ﷺ لِأَبِي عُبَيْدَةَ بْنِ الجَرَّاحِ؟ وَمَا بُطُوْلَتُهُ فِي أُحُدٍ وَزُهْدُهُ بِالشَّامِ وَشَهَادَتُهُ؟',
    malayQuestion:
      'Apakah gelaran yang dikurniakan Nabi SAW kepada Abu Ubaydah bin al-Jarrah? Terangkan keberaniannya di Uhud, kezuhudannya di Syam serta kesyahidannya.',
    modelAnswerArabic:
      'لَقَّبَهُ ﷺ بِـ«أَمِيْنِ هٰذِهِ الأُمَّةِ». وَفِي أُحُدٍ انْتَزَعَ حَلْقَتَيِ المِغْفَرِ مِنْ وَجْنَةِ النَّبِيِّ ﷺ بِأَسْنَانِهِ فَسَقَطَتْ ثَنِيَّتَاهُ. وَقادَ فُتُوْحَ الشَّامِ، وَلَمْ يَجِدْ عُمَرُ فِي بَيْتِهِ إِلَّا سَيْفَهُ وَتُرْسَهُ وَرَحْلَهُ، ثُمَّ أَصَرَّ عَلَى البَقَاءِ مَعَ جُنُوْدِهِ فِي طَاعُوْنِ عَمْوَاسَ سَنَةَ ١٨ هـ فَاسْتُشْهِدَ عَنْ ٥٨ سَنَةً.',
    modelAnswerMalay:
      'Nabi SAW menggelarnya "Amin Hadhihi al-Ummah" (Pemegang Amanah Umat Ini). Di Uhud, beliau mencabut dua gelangan besi topi perang dari pipi Baginda dengan giginya hingga patah dua gigi seri. Beliau memimpin pembukaan Syam namun hidup sangat sederhana hanya berbekal pedang, perisai dan pelana tunggangan. Dalam Wabak Taun Amwas tahun 18H, beliau memilih kekal merawat tenteranya lalu wafat syahid dalam usia 58 tahun.',
    keyPoints: [
      'Gelaran Amin Hadhihi al-Ummah & ayat Badar al-Mujadalah: 22',
      'Mencabut besi mighfar di Uhud hingga patah dua gigi seri',
      'Zuhud di Syam & syahid Taun Amwas 18H',
    ],
  },
];

export const SIRAH_FLASHCARDS_PART_2: Flashcard[] = [
  {
    id: 'sirah-fc-11-1',
    subjectId: 'sirah',
    lessonId: 11,
    frontArabic: 'حَبْرُ الأُمَّةِ وَتَرْجُمَانُ القُرْآنِ',
    frontHintMalay: 'Gelaran agung Abdullah bin Abbas r.a.',
    backTitleMalay: 'Doa Kenabian & 1,670 Hadis (m.s. 46–49)',
    backExplanationMalay:
      'Dilahirkan 3 tahun sebelum Hijrah di Syi\'b Abi Talib. Doa Nabi SAW menjadikannya tokoh terulung tafsir & fikah; wafat di Ta\'if 68H.',
    dalilRef: 'm.s. 46–49',
  },
  {
    id: 'sirah-fc-11-2',
    subjectId: 'sirah',
    lessonId: 11,
    frontArabic: 'هٰكَذَا أُمِرْنَا أَنْ نَفْعَلَ بِعُلَمَائِنَا',
    frontHintMalay: 'Adab Ibnu Abbas terhadap Zayd bin Thabit',
    backTitleMalay: 'Menjaga Maruah Guru & Ahli Ilmu',
    backExplanationMalay:
      'Ibnu Abbas memegang tali kenderaan Zayd dan sanggup berbaring menunggu di pintu rumah guru demi mendengar satu hadis.',
    dalilRef: 'm.s. 48',
  },
  {
    id: 'sirah-fc-12-1',
    subjectId: 'sirah',
    lessonId: 12,
    frontArabic: 'أَوَّلُ مَنْ جَهَرَ بِالقُرْآنِ عِنْدَ الكَعْبَةِ',
    frontHintMalay: 'Keberanian Abdullah bin Mas\'ud r.a.',
    backTitleMalay: 'Membaca Surah al-Rahman di Maqam Ibrahim',
    backExplanationMalay:
      'Walaupun kurus dan tiada pelindung kabilah besar, beliau membacakan al-Quran lantang di depan Quraisy serta menewaskan Abu Jahal di Badar.',
    dalilRef: 'm.s. 50–52',
  },
  {
    id: 'sirah-fc-12-2',
    subjectId: 'sirah',
    lessonId: 12,
    frontArabic: 'لَهُمَا أَثْقَلُ فِي المِيْزَانِ مِنْ أُحُدٍ',
    frontHintMalay: 'Sabda Nabi SAW tentang betis Ibnu Mas\'ud',
    backTitleMalay: 'Neraca Kemuliaan Di Akhirat',
    backExplanationMalay:
      'Tubuh kurus yang ditertawakan oleh sebahagian orang menjadi jauh lebih berat timbangannya daripada Gunung Uhud kerana iman dan khidmatnya.',
    dalilRef: 'm.s. 52',
  },
  {
    id: 'sirah-fc-13-1',
    subjectId: 'sirah',
    lessonId: 13,
    frontArabic: 'تَعَلَّمَ كِتَابَ يَهُوْدَ فِي ١٥ يَوْمًا',
    frontHintMalay: 'Kecerdasan luar biasa Zayd bin Thabit r.a.',
    backTitleMalay: 'Penulis Wahyu & Pakar Faraid (m.s. 53–56)',
    backExplanationMalay:
      'Berusia 11 tahun ketika Hijrah; mahir tulisan/bahasa Yahudi dalam setengah bulan dan mengetuai pengumpulan serta penyalinan Mushaf al-Quran.',
    dalilRef: 'm.s. 53–56',
  },
  {
    id: 'sirah-fc-14-1',
    subjectId: 'sirah',
    lessonId: 14,
    frontArabic: 'فَاتِحُ مِصْرَ وَبَانِي الفُسْطَاطِ',
    frontHintMalay: 'Sumbangan agung Amr bin al-\'As r.a.',
    backTitleMalay: 'Dahi al-Arab & Pembina Peradaban Islam Mesir',
    backExplanationMalay:
      'Memeluk Islam tahun 8H, menewaskan Artabun di Palestin, membuka Mesir (19–21H) dan menggali semula Terusan Khalij Amir al-Mu\'minin.',
    dalilRef: 'm.s. 57–59',
  },
  {
    id: 'sirah-fc-15-1',
    subjectId: 'sirah',
    lessonId: 15,
    frontArabic: 'سَيْفُ اللّٰهِ المَسْلُوْلُ',
    frontHintMalay: 'Gelaran Khalid bin al-Walid r.a.',
    backTitleMalay: 'Tidak Pernah Tewas Dalam 100 Medan',
    backExplanationMalay:
      '9 bilah pedang patah di Mu\'tah; menumpaskan golongan murtad, menakluki Iraq & Yarmuk, taat kepada Khalifah Umar dan wafat di Homs 21H.',
    dalilRef: 'm.s. 60–63',
  },
  {
    id: 'sirah-fc-16-1',
    subjectId: 'sirah',
    lessonId: 16,
    frontArabic: 'ارْمِ سَعْدُ، فِدَاكَ أَبِي وَأُمِّي',
    frontHintMalay: 'Pujian eksklusif kepada Sa\'d bin Abi Waqqas',
    backTitleMalay: 'Pemanah Pertama & Panglima Qadisiyyah',
    backExplanationMalay:
      'Teguh iman meski ibunya mogok lapar (al-Ankabut: 8), memiliki doa makbul, menumbangkan empayar Parsi di Qadisiyyah & pengasas Kufah.',
    dalilRef: 'Al-\'Ankabut 29:8 · m.s. 64–66',
  },
  {
    id: 'sirah-fc-17-1',
    subjectId: 'sirah',
    lessonId: 17,
    frontArabic: 'أَمِيْنُ هٰذِهِ الأُمَّةِ',
    frontHintMalay: 'Gelaran mulia Abu Ubaydah bin al-Jarrah',
    backTitleMalay: 'Pemegang Amanah Umat & Syahid Amwas (18H)',
    backExplanationMalay:
      'Mencabut besi mighfar di Uhud dengan giginya hingga patah dua gigi seri; memimpin Syam dalam penuh kezuhudan sebelum syahid akibat wabak Taun Amwas.',
    dalilRef: 'Al-Mujadalah 58:22 · m.s. 67–71',
  },
];

export const SIRAH_QUIZZES_PART_2: QuizQuestion[] = [
  {
    id: 'sirah-q-11-1',
    subjectId: 'sirah',
    lessonId: 11,
    questionMalay:
      'Apakah tujuan khusus doa Rasulullah SAW buat sepupunya Abdullah bin Abbas r.a. ("Allahumma faqqihhu fil-din wa \'allimhu al-ta\'wil")?',
    options: [
      'Agar dikurniakan kekayaan emas di Makkah',
      'Agar dikurniakan kefahaman mendalam dalam agama dan ilmu tafsir al-Quran',
      'Agar menjadi panglima perang laut yang pertama',
      'Agar mahir menulis bahasa Suryani dalam 15 hari',
    ],
    correctIndex: 1,
    explanationMalay:
      'Berkat doa agung Baginda itu, Ibnu Abbas menjadi tokoh ulung ilmu tafsir dan fikah sehingga digelar Habr al-Ummah dan Tarjuman al-Quran.',
  },
  {
    id: 'sirah-q-11-2',
    subjectId: 'sirah',
    lessonId: 11,
    questionMalay:
      'Bagaimanakah reaksi Sayyidina Zayd bin Thabit r.a. apabila melihat Ibnu Abbas memegang tali tunggangannya kerana hormat kepada guru?',
    options: [
      'Zayd membiarkannya berjalan di belakang kerana masih muda',
      'Zayd mencium tangan Ibnu Abbas sambil berkata: Beginilah kami diperintah memuliakan keluarga Nabi kami',
      'Zayd menyuruhnya pulang ke Basrah segera',
      'Zayd menguji hafalan Surah al-Nasr terlebih dahulu',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kisah indah saling memuliakan antara ilmu dengan ahli keluarga Nabi SAW (m.s. 48) menjadi contoh adab pelajar dan guru sepanjang zaman.',
  },
  {
    id: 'sirah-q-12-1',
    subjectId: 'sirah',
    lessonId: 12,
    questionMalay:
      'Surah apakah yang dibacakan dengan lantang oleh Abdullah bin Mas\'ud r.a. di sisi Kaabah di hadapan pembesar Quraisy?',
    options: [
      'Surah al-Fatihah',
      'Surah Yasin',
      'Surah al-Rahman',
      'Surah al-Nasr',
    ],
    correctIndex: 2,
    explanationMalay:
      'Ibnu Mas\'ud berdiri di Maqam Ibrahim lalu membaca awal Surah al-Rahman dengan suara lantang sehingga dipukul oleh pembesar Quraisy.',
  },
  {
    id: 'sirah-q-12-2',
    subjectId: 'sirah',
    lessonId: 12,
    questionMalay:
      'Apakah tugas perkhidmatan peribadi Abdullah bin Mas\'ud r.a. di sisi Rasulullah SAW di Madinah?',
    options: [
      'Penjaga mohor surat raja-raja',
      'Sahib al-Siwak wal-Na\'layn (pemegang siwak, kasut dan air wuduk Baginda)',
      'Ketua pembawa panji Bani al-Najjar',
      'Penggali terusan air di Madinah',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kerana amanah dan ketulusan hatinya, beliau menjadi pembantu setia yang sentiasa membawa siwak, terompah dan air wuduk Nabi SAW.',
  },
  {
    id: 'sirah-q-13-1',
    subjectId: 'sirah',
    lessonId: 13,
    questionMalay:
      'Berapa lamakah tempoh yang diambil oleh Zayd bin Thabit r.a. untuk menguasai tulisan dan bahasa kaum Yahudi atas arahan Rasulullah SAW?',
    options: [
      '3 hari',
      '15 hari (setengah bulan)',
      '2 bulan',
      '1 tahun',
    ],
    correctIndex: 1,
    explanationMalay:
      'Dengan ketekunan dan kepintarannya, remaja Ansar ini hanya memerlukan 15 hari untuk mahir membaca dan menulis surat dalam bahasa Yahudi.',
  },
  {
    id: 'sirah-q-13-2',
    subjectId: 'sirah',
    lessonId: 13,
    questionMalay:
      'Pada ayat al-Quran manakah Zayd bin Thabit r.a. berasa amat teliti mencari bukti catatan sahabat hingga akhirnya menemuinya pada Abi Khuzaymah al-Ansari?',
    options: [
      'Awal Surah al-Baqarah',
      'Dua ayat akhir Surah al-Tawbah (Laqad ja\'akum rasulun min anfusikum...)',
      'Ayat Kursi',
      'Surah al-Fath ayat 1',
    ],
    correctIndex: 1,
    explanationMalay:
      'Beliau menemui dua ayat terakhir Surah al-Tawbah pada Abi Khuzaymah al-Ansari (m.s. 55) sebagai bukti ketelitian menjaga keaslian al-Quran.',
  },
  {
    id: 'sirah-q-14-1',
    subjectId: 'sirah',
    lessonId: 14,
    questionMalay:
      'Apakah projek infrastruktur besar yang diusahakan Amr bin al-\'As di Mesir bagi menghubungkan Sungai Nil dengan Laut Merah untuk menghantar bekalan makanan ke Madinah?',
    options: [
      'Masjid Dirar',
      'Terusan Khalij Amir al-Mu\'minin',
      'Kubu al-Qamus',
      'Lembah al-Watir',
    ],
    correctIndex: 1,
    explanationMalay:
      'Amr menggali semula terusan Khalij Amir al-Mu\'minin selain mengasaskan Kota Fustat dan membina Masjid Amr bin al-\'As.',
  },
  {
    id: 'sirah-q-14-2',
    subjectId: 'sirah',
    lessonId: 14,
    questionMalay:
      'Bersama siapakah Amr bin al-\'As berhijrah ke Madinah untuk memeluk Islam pada tahun 8 Hijrah?',
    options: [
      'Abu Sufyan dan Ikrimah',
      'Khalid bin al-Walid dan Uthman bin Talhah',
      'Sa\'d bin Abi Waqqas dan Abu Ubaydah',
      'Hatib bin Abi Balta\'ah dan Dihyah al-Kalbi',
    ],
    correctIndex: 1,
    explanationMalay:
      'Ketiga-tiga tokoh Quraisy itu — Khalid bin al-Walid, Amr bin al-\'As dan Uthman bin Talhah — tiba serentak memeluk Islam sebelum Pembukaan Makkah.',
  },
  {
    id: 'sirah-q-15-1',
    subjectId: 'sirah',
    lessonId: 15,
    questionMalay:
      'Pada datuk keberapakah pertemuan nasab antara Khalid bin al-Walid r.a. dengan nasab Rasulullah SAW?',
    options: [
      'Datuk ke-2 (Hashim)',
      'Datuk ke-4 (Qusayy)',
      'Datuk ke-6 (Murrah bin Ka\'b)',
      'Datuk ke-8 (Ghalib)',
    ],
    correctIndex: 2,
    explanationMalay:
      'Salasilah Khalid bin al-Walid al-Makhzumi bertemu dengan keturunan Nabi SAW pada datuk keenam iaitu Murrah bin Ka\'b (m.s. 60).',
  },
  {
    id: 'sirah-q-15-2',
    subjectId: 'sirah',
    lessonId: 15,
    questionMalay:
      'Apakah jawapan mulia Khalid bin al-Walid apabila Khalifah Umar r.a. menukarkan jawatan panglima agung Syam daripadanya kepada Abu Ubaydah?',
    options: [
      'Beliau mengundurkan diri ke Makkah dan enggan berperang lagi',
      'Beliau terus taat berjuang sambil berkata: Aku bukan berperang kerana Umar, aku berperang kerana Tuhan Umar',
      'Beliau menuntut ghanimah tambahan dari Madinah',
      'Beliau berpindah menguruskan terusan di Mesir',
    ],
    correctIndex: 1,
    explanationMalay:
      'Sikap tidak mementingkan pangkat ini membuktikan keikhlasan tertinggi Khalid bin al-Walid dalam mempertahankan agama Allah.',
  },
  {
    id: 'sirah-q-16-1',
    subjectId: 'sirah',
    lessonId: 16,
    questionMalay:
      'Apakah peperangan agung yang dipimpin oleh Sa\'d bin Abi Waqqas r.a. pada tahun 15H sehingga menewaskan panglima Parsi Rustam dan membuka jalan ke al-Mada\'in?',
    options: [
      'Peperangan Yarmuk',
      'Peperangan al-Qadisiyyah',
      'Peperangan Ajnadayn',
      'Peperangan al-Yamamah',
    ],
    correctIndex: 1,
    explanationMalay:
      'Walaupun sedang uzur akibat bisul, Sa\'d memimpin strategi kemenangan mutlak Perang al-Qadisiyyah (15H) diikuti pembukaan ibu kota Parsi, al-Mada\'in.',
  },
  {
    id: 'sirah-q-16-2',
    subjectId: 'sirah',
    lessonId: 16,
    questionMalay:
      'Ayat al-Quran manakah yang diturunkan berhubung ujian mogok lapar ibu Sa\'d bin Abi Waqqas agar beliau meninggalkan Islam?',
    options: [
      'Surah al-Mujadalah ayat 22',
      'Surah al-Ankabut ayat 8',
      'Surah al-Tawbah ayat 118',
      'Surah al-Ma\'idah ayat 3',
    ],
    correctIndex: 1,
    explanationMalay:
      'Surah al-Ankabut ayat 8 memerintahkan berbuat baik kepada kedua ibu bapa namun tidak mentaati mereka jika mendesak melakukan syirik.',
  },
  {
    id: 'sirah-q-17-1',
    subjectId: 'sirah',
    lessonId: 17,
    questionMalay:
      'Bagaimanakah keadaan gigi Abu Ubaydah bin al-Jarrah r.a. selepas peristiwa beliau menyelamatkan Rasulullah SAW dalam Perang Uhud?',
    options: [
      'Tidak terjejas langsung',
      'Patah dua batang gigi serinya selepas menggigit keluar dua gelangan besi topi perang daripada pipi Nabi SAW',
      'Seluruh giginya rosak ketika menyertai Khandaq',
      'Beliau patah tangan kanan ketika memegang panji',
    ],
    correctIndex: 1,
    explanationMalay:
      'Abu Ubaydah mencabut dua gelangan besi mighfar menggunakan giginya demi mengelakkan kesakitan lebih teruk kepada Nabi SAW hingga gugur dua gigi serinya.',
  },
  {
    id: 'sirah-q-17-2',
    subjectId: 'sirah',
    lessonId: 17,
    questionMalay:
      'Dalam peristiwa apakah Abu Ubaydah bin al-Jarrah r.a. wafat syahid pada tahun 18 Hijrah dalam usia 58 tahun?',
    options: [
      'Pertempuran Fahl melawan tentera Rum',
      'Wabak Taun Amwas di bumi Syam ketika memilih kekal merawat tenteranya',
      'Perang Siffin di Iraq',
      'Pelayaran ke Konstantinopel',
    ],
    correctIndex: 1,
    explanationMalay:
      'Beliau enggan meninggalkan tenteranya ketika wabak Taun Amwas melanda demi tanggungjawab kepimpinan dan keredaan terhadap takdir Allah.',
  },
];
