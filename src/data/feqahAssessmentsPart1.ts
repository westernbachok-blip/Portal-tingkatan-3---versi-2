import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

// Bahagian 1: Kitab Ahkam al-Zakah (Pelajaran 01–04 · Termasuk Soalan Rasmi Kitab m.s. 13 & m.s. 15)
export const FEQAH_EXERCISES_PART_1: TextbookExercise[] = [
  {
    id: 'feqah-ex-1-1',
    subjectId: 'feqah',
    lessonId: 1,
    questionNumber: 'Latihan 01 (m.s. 1–2)',
    arabicQuestion:
      'عَرِّفِ الزَّكَاةَ لُغَةً وَشَرْعًا، وَاذْكُرْ خَمْسَةً مِنَ الأَمْوَالِ الَّتِي تَجِبُ فِيْهَا الزَّكَاةُ.',
    malayQuestion:
      'Nyatakan takrif zakat pada bahasa dan syarak, serta sebutkan 5 jenis harta yang wajib dizakatkan.',
    modelAnswerArabic:
      'الزَّكَاةُ لُغَةً: النَّمَاءُ وَالتَّطْهِيْرُ وَالبَرَكَةُ. وَشَرْعًا: اسْمٌ لِمَا يُخْرَجُ مِنْ مَالٍ أَوْ بَدَنٍ عَلَى وَجْهٍ مَخْصُوْصٍ. وَالأَمْوَالُ الخَمْسَةُ هِيَ: المَوَاشِي، وَالأَثْمَانُ، وَالزُّرُوْعُ، وَالثِّمَارُ، وَعُرُوْضُ التِّجَارَةِ.',
    modelAnswerMalay:
      'Bahasa: subur, bertambah, berkat dan menyucikan. Syarak: kadar tertentu daripada harta atau badan yang wajib dikeluarkan menurut syarat khusus. Lima jenis harta: Ternakan (Mawashi), Mata wang/Emas Perak (Athman), Tanaman makanan asasi (Zuru‘), Buah kurma dan anggur (Thimar), serta Harta Perniagaan (‘Urud al-Tijarah).',
    keyPoints: [
      'Takrif bahasa (subur/suci) & takrif syarak',
      '5 jenis harta zakat: Mawashi, Athman, Zuru‘, Thimar, ‘Urud Tijarah',
    ],
  },
  {
    id: 'feqah-ex-1-2',
    subjectId: 'feqah',
    lessonId: 1,
    questionNumber: 'Latihan 02 (m.s. 3–5)',
    arabicQuestion:
      'بَيِّنْ شُرُوْطَ وُجُوْبِ الزَّكَاةِ فِي الأَثْمَانِ وَالزُّرُوْعِ وَعُرُوْضِ التِّجَارَةِ.',
    malayQuestion:
      'Terangkan perbezaan syarat wajib zakat antara Athman (mata wang), Zuru‘ (tanaman), dan ‘Urud al-Tijarah (barang perniagaan).',
    modelAnswerArabic:
      'تَجِبُ الزَّكَاةُ فِي الأَثْمَانِ بِخَمْسَةِ شُرُوْطٍ: الإِسْلَامُ، وَالحُرِّيَّةُ، وَالمِلْكُ التَّامُّ، وَالنِّصَابُ، وَالحَوْلُ. وَفِي الزُّرُوْعِ بِأَنْ يَزْرَعَهَا الآدَمِيُّ وَتَكُوْنَ قُوْتًا مُدَّخَرًا وَتَبْلُغَ خَمْسَةَ أَوْسُقٍ بِلَا حَوْلٍ. وَفِي العُرُوْضِ بِشُرُوْطِ الأَثْمَانِ مَعَ نِيَّةِ التِّجَارَةِ عِنْدَ التَّمَلُّكِ بِمُعَاوَضَةٍ.',
    modelAnswerMalay:
      'Athman mempunyai 5 syarat (Islam, merdeka, milik sempurna, nisab dan haul 1 tahun). Zuru‘ tidak memerlukan syarat haul tetapi wajib ditanam manusia, merupakan makanan asasi yang disimpan dan cukup nisab 5 awsuq. ‘Urud Tijarah pula memakai 5 syarat Athman ditambah syarat niat berniaga ketika memilikinya secara pertukaran.',
    keyPoints: [
      'Athman: 5 syarat termasuk haul',
      'Zuru‘: tiada syarat haul, makanan asasi tahan disimpan, 5 awsuq',
      '‘Urud Tijarah: 5 syarat Athman + niat berniaga semasa pertukaran',
    ],
  },
  {
    id: 'feqah-ex-2-1',
    subjectId: 'feqah',
    lessonId: 2,
    questionNumber: 'Latihan 03 (m.s. 6–8)',
    arabicQuestion:
      'مَا نِصَابُ الإِبِلِ مِنَ الخَمْسِ إِلَى الخَمْسِ وَالعِشْرِيْنَ؟ وَمَا الوَقَصُ؟ وَمَا الوَاجِبُ فِي سَبْعِيْنَ بَقَرَةً وَفِي مِائَةٍ وَخَمْسِيْنَ شَاةً؟',
    malayQuestion:
      'Nyatakan kadar zakat unta dari 5 hingga 25 ekor, maksud Waqas, serta kadar zakat bagi 70 ekor lembu dan 150 ekor kambing.',
    modelAnswerArabic:
      'فِي ٥ مِنَ الإِبِلِ شَاةٌ، وَفِي ١٠ شَاتَانِ، وَفِي ١٥ ثَلَاثُ شِيَاهٍ، وَفِي ٢٠ أَرْبَعُ شِيَاهٍ، وَفِي ٢٥ بِنْتُ مَخَاضٍ. وَالوَقَصُ مَا بَيْنَ الفَرِيْضَتَيْنِ وَلَا شَيْءَ فِيْهِ. وَفِي ٧٠ بَقَرَةً تَبِيْعٌ وَمُسِنَّةٌ. وَفِي ١٥٠ شَاةً شَاتَانِ.',
    modelAnswerMalay:
      'Unta: 5 = 1 kambing, 10 = 2 kambing, 15 = 3 kambing, 20 = 4 kambing, 25 = 1 bint makhad. Waqas ialah angka pertengahan antara dua had nisab yang dikecualikan tambahan zakat. Bagi 70 ekor lembu = 1 tabi‘ (1 thn) + 1 musinnah (2 thn). Bagi 150 ekor kambing = 2 ekor kambing (julat 121–200).',
    keyPoints: [
      'Unta 5–20 (1–4 kambing) dan 25 (bint makhad)',
      '70 lembu = 1 tabi‘ + 1 musinnah',
      '150 kambing = 2 ekor kambing',
    ],
  },
  {
    id: 'feqah-ex-2-2',
    subjectId: 'feqah',
    lessonId: 2,
    questionNumber: 'Latihan 04 (m.s. 9)',
    arabicQuestion:
      'اذْكُرْ شُرُوْطَ زَكَاةِ الخُلْطَةِ السَّبْعَةَ، وَمَثِّلْ لِلتَّخْفِيْفِ وَالتَّثْقِيْلِ فِيْهَا.',
    malayQuestion:
      'Sebutkan 7 syarat sah Zakat al-Khultah serta berikan contoh kesan Takhfif (meringankan) dan Tathqil (memberatkan).',
    modelAnswerArabic:
      'شُرُوْطُ الخُلْطَةِ سَبْعَةٌ: اتِّحَادُ المُرَاحِ، وَالمَسْرَحِ، وَالمَرْعَى، وَالرَّاعِي، وَالفَحْلِ، وَالمَشْرَبِ، وَمَوْضِعِ الحَلْبِ وَالحَالِبِ. مِثَالُ التَّخْفِيْفِ: شَرِيْكَانِ مَلَكَا مِائَتَيْ شَاةٍ فَتَجِبُ شَاةٌ وَاحِدَةٌ بَدَلَ شَاتَيْنِ. وَالتَّثْقِيْلُ: مَلَكَ كُلٌّ مِنْهُمَا عِشْرِيْنَ شَاةً فَخُلِطَتْ فَصَارَتْ أَرْبَعِيْنَ فَتَجِبُ شَاةٌ وَاحِدَةٌ.',
    modelAnswerMalay:
      '7 syarat sama: kandang tidur (murah), tempat lepas pagi (masrah), padang ragut, penggembala, baka jantan (fahl), tempat minum air, serta pemerah & tempat perah susu. Contoh Takhfif: 2 rakan kongsi 200 kambing bayar 1 kambing sahaja berbanding 2 ekor jika berasingan (100+100). Contoh Tathqil: masing-masing ada 20 kambing (bawah nisab), bila campur jadi 40 ekor lalu wajib 1 kambing.',
    keyPoints: [
      '7 syarat kebersamaan Khultah',
      'Takhfif: 200 kambing berkongsi = 1 kambing',
      'Tathqil: 20 + 20 kambing = cukup nisab 40 -> wajib 1 kambing',
    ],
  },
  {
    id: 'feqah-ex-3-1',
    subjectId: 'feqah',
    lessonId: 3,
    questionNumber: 'Soalan Kitab ص ١٣ · س١–س٢',
    arabicQuestion:
      'مَا نِصَابُ كُلٍّ مِنَ الذَّهَبِ وَالفِضَّةِ وَالمِقْدَارُ الوَاجِبُ فِيْهِمَا؟ وَمَا حُكْمُ حُلِيِّ المَرْأَةِ المُبَاحِ وَغَيْرِ المُبَاحِ؟',
    malayQuestion:
      'Soalan Rasmi Kitab (m.s. 13): Nyatakan nisab emas dan perak berserta kadar wajibnya, serta apakah hukum barang kemas wanita yang harus berbanding perhiasan haram?',
    modelAnswerArabic:
      'نِصَابُ الذَّهَبِ عِشْرُوْنَ مِثْقَالًا (٩٣.٦ غِرَامًا مِصْرِيًّا) وَنِصَابُ الفِضَّةِ مِائَتَا دِرْهَمٍ إِسْلَامِيٍّ (٤١٨ دِرْهَمًا مِصْرِيًّا)، وَالوَاجِبُ فِيْهِمَا رُبُعُ العُشْرِ (٢.٥٪). وَلَا زَكَاةَ فِي حُلِيِّ المَرْأَةِ المُبَاحِ، وَتَجِبُ فِي الحُلِيِّ المُحَرَّمِ وَالمُتَّخَذِ لِلْكَنْزِ.',
    modelAnswerMalay:
      'Nisab emas: 20 mithqal (93.6 g sukatan Mesir / ~85 g moden); nisab perak: 200 dirham Islami (418 dirham Mesir); kadar wajib kedua-duanya 2.5% (¼ al-‘ushr). Perhiasan wanita yang dipakai secara harus tidak wajib zakat, manakala perhiasan haram atau simpanan harta wajib dizakatkan.',
    keyPoints: [
      '20 mithqal emas / 200 dirham perak',
      'Kadar wajib 2.5% (¼ al-‘ushr)',
      'Perhiasan wanita halal dikecualikan, haram/simpanan wajib zakat',
    ],
  },
  {
    id: 'feqah-ex-3-2',
    subjectId: 'feqah',
    lessonId: 3,
    questionNumber: 'Soalan Kitab ص ١٣ · س٣–س٦',
    arabicQuestion:
      'مَا نِصَابُ الزُّرُوْعِ وَالثِّمَارِ وَقَدْرُ الوَاجِبِ فِيْهَا؟ وَكَيْفَ تُقَوَّمُ عُرُوْضُ التِّجَارَةِ؟ وَمَا الفَرْقُ بَيْنَ المَعْدِنِ وَالرِّكَازِ؟',
    malayQuestion:
      'Soalan Rasmi Kitab (m.s. 13): Nyatakan nisab dan kadar zakat tanaman, cara menaksir harta perniagaan, serta perbezaan kadar antara Ma‘din dan Rikaz.',
    modelAnswerArabic:
      'نِصَابُ الزُّرُوْعِ وَالثِّمَارِ خَمْسَةُ أَوْسُقٍ (١,٦٠٠ رِطْلٍ بَغْدَادِيٍّ)، يَجِبُ فِيْهَا العُشْرُ (١٠٪) إِنْ سُقِيَتْ بِلَا مُؤْنَةٍ، وَنِصْفُ العُشْرِ (٥٪) بِمُؤْنَةٍ، وَثَلَاثَةُ أَرْبَاعِ العُشْرِ (٧.٥٪) بِهِمَا. تُقَوَّمُ عُرُوْضُ التِّجَارَةِ آخِرَ الحَوْلِ بِمَا اشْتُرِيَتْ بِهِ فَفِيْهَا ٢.٥٪. وَالمَعْدِنُ فِيْهِ ٢.٥٪، أَمَّا الرِّكَازُ فَفِيْهِ الخُمُسُ (٢٠٪).',
    modelAnswerMalay:
      'Tanaman/buah: nisab 5 awsuq (1,600 ratl Baghdadi); kadar 10% (tanpa kos), 5% (berkos alat) dan 7.5% (campuran). Harta perniagaan dinilai di akhir haul dengan mata wang belian -> 2.5%. Ma‘din (galian emas/perak) kadarnya 2.5%, manakala Rikaz (harta tertanam jahiliah) kadarnya 20% (khumus).',
    keyPoints: [
      'Tanaman: 5 awsuq -> 10%, 5% atau 7.5%',
      'Perniagaan: taksir akhir haul -> 2.5%',
      'Ma‘din 2.5% vs Rikaz 20% tanpa haul',
    ],
  },
  {
    id: 'feqah-ex-4-1',
    subjectId: 'feqah',
    lessonId: 4,
    questionNumber: 'Soalan Kitab ص ١٥ · س١–س٣',
    arabicQuestion:
      'اذْكُرْ شُرُوْطَ وُجُوْبِ زَكَاةِ الفِطْرِ، وَمِقْدَارَهَا، وَمَتَى تَجِبُ، وَمَتَى يُسَنُّ أَوْ يَحْرُمُ إِخْرَاجُهَا؟',
    malayQuestion:
      'Soalan Rasmi Kitab (m.s. 15): Nyatakan 3 syarat wajib Zakat Fitrah, kadarnya (1 sa‘), bilakah ia mula wajib, dan bilakah waktu sunat serta haram mengeluarkannya?',
    modelAnswerArabic:
      'تَجِبُ بِثَلَاثَةِ شُرُوْطٍ: الإِسْلَامُ، وَغُرُوْبُ الشَّمْسِ مِنْ آخِرِ يَوْمٍ مِنْ رَمَضَانَ، وَوُجُوْدُ الفَضْلِ عَنْ قُوْتِهِ وَقُوْتِ عِيَالِهِ يَوْمَ العِيْدِ وَلَيْلَتَهُ. وَمِقْدَارُهَا صَاعٌ (٥ رِطْلٍ وَثُلُثٌ عِرَاقِيًّا / قَدَحَانِ مِصْرِيَّانِ). وَالأَفْضَلُ قَبْلَ صَلَاةِ العِيْدِ، وَيَحْرُمُ تَأْخِيْرُهَا عَنْ يَوْمِ العِيْدِ بِلَا عُذْرٍ.',
    modelAnswerMalay:
      '3 syarat: Islam, hidup ketika terbenam matahari akhir Ramadan, dan mempunyai lebihan keperluan makan malam serta hari raya. Kadarnya 1 sa‘ (5⅓ ratl Iraqi / 2 qadah Mesir) makanan asasi. Afdal dikeluarkan sebelum solat raya (harus sejak awal Ramadan) dan haram melewatkannya melepasi hari raya tanpa uzur.',
    keyPoints: [
      '3 syarat wajib fitrah (Islam, maghrib akhir Ramadan, lebihan belanja)',
      '1 sa‘ makanan asasi',
      'Waktu afdal sebelum solat raya & haram melepasi hari raya tanpa uzur',
    ],
  },
  {
    id: 'feqah-ex-4-2',
    subjectId: 'feqah',
    lessonId: 4,
    questionNumber: 'Latihan 05 (m.s. 16–18)',
    arabicQuestion:
      'فَرِّقْ بَيْنَ الفَقِيْرِ وَالمِسْكِيْنِ، وَاذْكُرِ الأَصْنَافَ الخَمْسَةَ الَّتِي لَا يَجُوْزُ دَفْعُ الزَّكَاةِ إِلَيْهَا.',
    malayQuestion:
      'Bezakan antara Fakir dan Miskin, serta sebutkan 5 golongan yang haram menerima zakat.',
    modelAnswerArabic:
      'الفَقِيْرُ مَنْ لَا مَالَ لَهُ وَلَا كَسْبَ يَسُدُّ حَاجَتَهُ (دُوْنَ النِّصْفِ)، وَالمِسْكِيْنُ مَنْ يَمْلِكُ مَا لَا يَكْفِيْهِ (النِّصْفَ فَأَكْثَرَ). وَالأَصْنَافُ الخَمْسَةُ المَمْنُوْعَةُ: الغَنِيُّ بِمَالٍ أَوْ كَسْبٍ، وَالعَبْدُ، وَبَنُو هَاشِمٍ وَبَنُو المُطَّلِبِ وَمَوَالِيْهِمْ، وَالكَافِرُ، وَمَنْ تَلْزَمُ المُزَكِّيَ نَفَقَتُهُ.',
    modelAnswerMalay:
      'Fakir ialah orang yang tiada harta/usaha mencukupi separuh keperluannya; Miskin pula ada pendapatan tetapi tidak mencukupi seluruh keperluannya. 5 golongan haram menerima zakat: (1) Orang kaya harta/usaha, (2) Hamba, (3) Bani Hashim & Bani al-Muttalib serta mawali mereka, (4) Kafir, dan (5) Orang yang wajib ditanggung nafkahnya oleh pembayar zakat.',
    keyPoints: [
      'Beza Fakir vs Miskin dalam mazhab Syafi‘i',
      '5 golongan terlarang: Kaya, Hamba, Bani Hashim/Muttalib, Kafir, Tanggungan nafkah wajib',
    ],
  },
];

export const FEQAH_FLASHCARDS_PART_1: Flashcard[] = [
  {
    id: 'feqah-fc-1-1',
    lessonId: 1,
    frontArabic: 'السَّوْمُ فِي المَوَاشِي',
    frontHintMalay: 'Salah satu daripada 6 syarat wajib zakat ternakan',
    backTitleMalay: 'Ternakan Meragut Bebas Di Padang Terbuka',
    backExplanationMalay:
      'Haiwan ternakan makan rumput di padang ragut bebas tanpa kos makanan berbayar sepanjang kebanyakan tahun.',
    dalilRef: 'm.s. 3',
  },
  {
    id: 'feqah-fc-1-2',
    lessonId: 1,
    frontArabic: 'نِصَابُ الزُّرُوْعِ وَالثِّمَارِ (٥ أَوْسُقٍ)',
    frontHintMalay: 'Syarat kuantiti & tempoh haul tanaman/buah',
    backTitleMalay: '5 Awsuq Tanpa Syarat Haul',
    backExplanationMalay:
      'Tanaman makanan asasi dan buah (kurma/anggur) tidak memerlukan haul setahun; zakat wajib sejurus dituai apabila cukup 5 awsuq bersih.',
    dalilRef: 'm.s. 4–5',
  },
  {
    id: 'feqah-fc-2-1',
    lessonId: 2,
    frontArabic: 'الوَقَصُ فِي المَوَاشِي',
    frontHintMalay: 'Istilah penting dalam jadual zakat unta/lembu/kambing',
    backTitleMalay: 'Angka Pertengahan Antara Dua Had Nisab',
    backExplanationMalay:
      'Bilangan ternakan antara dua kadar wajib (misalnya 6–9 unta atau 31–39 lembu) yang tidak dikenakan tambahan zakat.',
    dalilRef: 'm.s. 8',
  },
  {
    id: 'feqah-fc-2-2',
    lessonId: 2,
    frontArabic: 'زَكَاةُ الخُلْطَةِ (٧ شُرُوْطٍ)',
    frontHintMalay: 'Percampuran ternakan dua pemilik atau lebih',
    backTitleMalay: '7 Syarat Kebersamaan Khultah',
    backExplanationMalay:
      'Berkongsi murah (kandang), masrah, padang ragut, penggembala, baka jantan (fahl), tempat minum air, dan pemerah/tempat perah susu.',
    dalilRef: 'm.s. 9',
  },
  {
    id: 'feqah-fc-3-1',
    lessonId: 3,
    frontArabic: 'نِصَابُ الذَّهَبِ وَالفِضَّةِ',
    frontHintMalay: 'Had minimum dan kadar zakat mata wang',
    backTitleMalay: '20 Mithqal Emas & 200 Dirham Perak (2.5%)',
    backExplanationMalay:
      'Emas 20 mithqal (93.6 g Mesir) & Perak 200 dirham (418 dirham Mesir); wajib dikeluarkan seperempat puluh (2.5%) selepas cukup haul.',
    dalilRef: 'm.s. 10',
  },
  {
    id: 'feqah-fc-3-2',
    lessonId: 3,
    frontArabic: 'المَعْدِنُ وَالرِّكَازُ',
    frontHintMalay: 'Bandingkan kadar zakat kedua-dua hasil bumi ini',
    backTitleMalay: 'Galian Ma‘din 2.5% vs Harta Karun Rikaz 20%',
    backExplanationMalay:
      'Kedua-duanya tidak disyaratkan haul: galian emas/perak wajib 2.5% manakala harta tertanam jahiliah (rikaz) wajib 20% (khumus).',
    dalilRef: 'm.s. 12',
  },
  {
    id: 'feqah-fc-4-1',
    lessonId: 4,
    frontArabic: 'غُرُوْبُ الشَّمْسِ مِنْ آخِرِ رَمَضَانَ',
    frontHintMalay: 'Penentu waktu wajib Zakat Fitrah',
    backTitleMalay: 'Masuk Maghrib Malam Raya Aidilfitri',
    backExplanationMalay:
      'Bayi yang lahir sebelum terbenam matahari akhir Ramadan wajib fitrah; jika lahir selepas maghrib, tidak wajib.',
    dalilRef: 'm.s. 14',
  },
  {
    id: 'feqah-fc-4-2',
    lessonId: 4,
    frontArabic: 'بَنُو هَاشِمٍ وَبَنُو المُطَّلِبِ',
    frontHintMalay: 'Salah satu daripada 5 golongan haram menerima zakat',
    backTitleMalay: 'Keturunan Keluarga Mulia Rasulullah SAW',
    backExplanationMalay:
      'Diharamkan menerima zakat bersama mawali mereka sebagai pemuliaan terhadap darjat ahli bait Nabi SAW.',
    dalilRef: 'm.s. 17',
  },
];

export const FEQAH_QUIZZES_PART_1: QuizQuestion[] = [
  {
    id: 'feqah-qz-1-1',
    lessonId: 1,
    questionMalay: 'Manakah antara harta berikut yang TIDAK disyaratkan haul (setahun qamariah) untuk wajib zakat?',
    questionArabic: 'أَيُّ الأَمْوَالِ الآتِيَةِ لَا يُشْتَرَطُ فِيْهَا الحَوْلُ؟',
    options: [
      'Zakat emas dan perak simpanan',
      'Zakat barang dagangan perniagaan',
      'Zakat tanaman makanan asasi dan buah kurma/anggur',
      'Zakat binatang ternakan unta, lembu dan kambing',
    ],
    correctIndex: 2,
    explanationMalay:
      'Tanaman (Zuru‘) dan buah-buahan (Thimar) wajib dizakatkan sejurus selesai dituai/masak apabila cukup nisab 5 awsuq tanpa syarat haul.',
  },
  {
    id: 'feqah-qz-1-2',
    lessonId: 1,
    questionMalay: 'Apakah maksud "al-Milk al-Tam" (المِلْكُ التَّامُّ) dalam syarat wajib zakat?',
    options: [
      'Harta itu disimpan di dalam bank negara',
      'Pemilikan penuh dan kuasa mutlak mengurus harta tanpa sekatan',
      'Harta tersebut diwarisi daripada ibu bapa',
      'Harta bernilai melebihi 100 mithqal',
    ],
    correctIndex: 1,
    explanationMalay:
      'Milik sempurna bermaksud harta dimiliki sepenuhnya dan pemilik bebas menggunakan serta menguruskannya.',
  },
  {
    id: 'feqah-qz-2-1',
    lessonId: 2,
    questionMalay: 'Berapakah kadar zakat wajib bagi seorang penternak yang memiliki 70 ekor lembu cukup syarat?',
    questionArabic: 'مَا الوَاجِبُ فِي سَبْعِيْنَ بَقَرَةً؟',
    options: [
      '2 ekor tabi‘ (1 tahun)',
      '2 ekor musinnah (2 tahun)',
      '1 ekor tabi‘ (1 tahun) dan 1 ekor musinnah (2 tahun)',
      '3 ekor kambing',
    ],
    correctIndex: 2,
    explanationMalay:
      'Bagi 70 ekor lembu dibahagi kepada 30 (1 tabi‘) + 40 (1 musinnah), maka zakatnya ialah 1 tabi‘ dan 1 musinnah.',
  },
  {
    id: 'feqah-qz-2-2',
    lessonId: 2,
    questionMalay: 'Berapakah nisab zakat unta yang mewajibkan 1 ekor "Bint Labun" (berumur 2 tahun)?',
    options: ['25–35 ekor', '36–45 ekor', '46–60 ekor', '61–75 ekor'],
    correctIndex: 1,
    explanationMalay:
      '25 ekor = bint makhad (1 thn); 36–45 ekor = bint labun (2 thn); 46–60 ekor = hiqqah (3 thn); 61–75 ekor = jadha‘ah (4 thn).',
  },
  {
    id: 'feqah-qz-3-1',
    lessonId: 3,
    questionMalay: 'Berapakah kadar zakat tanaman padi jika ia diairi dengan kos pam air dan jentera separuh, serta air hujan separuh lagi?',
    options: ['10% (al-‘ushr)', '7.5% (3/4 al-‘ushr)', '5% (nisf al-‘ushr)', '2.5% (rubu‘ al-‘ushr)'],
    correctIndex: 1,
    explanationMalay:
      'Jika pengairan bercampur separuh tanpa kos (hujan/sungai) dan separuh berkos (pam/alat), kadarnya ialah 7.5%.',
  },
  {
    id: 'feqah-qz-3-2',
    lessonId: 3,
    questionMalay: 'Apakah kadar zakat bagi harta karun jahiliah (al-Rikaz) yang dijumpai tertanam di dalam tanah?',
    questionArabic: 'مَا القَدْرُ الوَاجِبُ فِي الرِّكَازِ؟',
    options: ['2.5%', '5%', '10%', '20% (al-khumus)'],
    correctIndex: 3,
    explanationMalay:
      'Sabda Nabi SAW: "Wa fi al-rikaz al-khumus" — harta karun tinggalan jahiliah wajib dikeluarkan 1/5 atau 20% serta-merta.',
  },
  {
    id: 'feqah-qz-4-1',
    lessonId: 4,
    questionMalay: 'Manakah antara berikut BUKAN tergolong dalam 5 golongan yang haram menerima zakat?',
    options: [
      'Keturunan Bani Hashim dan Bani al-Muttalib',
      'Orang kaya berharta atau berpendapatan cukup',
      'Musafir yang terputus bekalan dalam perjalanan halal (Ibn al-Sabil)',
      'Anak atau isteri yang wajib ditanggung nafkah oleh pembayar zakat',
    ],
    correctIndex: 2,
    explanationMalay:
      'Ibn al-Sabil merupakan salah satu daripada 8 asnaf yang berhak menerima zakat dalam Surah al-Tawbah ayat 60.',
  },
  {
    id: 'feqah-qz-4-2',
    lessonId: 4,
    questionMalay: 'Bilakah hukumnya HARAM mengeluarkan Zakat Fitrah?',
    options: [
      'Pada awal bulan Ramadan',
      'Pada malam Hari Raya Aidilfitri',
      'Pagi Hari Raya sebelum solat sunat Aidilfitri',
      'Melewatkannya selepas terbenam matahari Hari Raya tanpa keuzuran',
    ],
    correctIndex: 3,
    explanationMalay:
      'Haram melewatkan bayaran zakat fitrah melangkaui hari raya tanpa uzur syar‘i dan wajib segera diqadakan.',
  },
];
