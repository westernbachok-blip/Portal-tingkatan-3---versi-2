import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

export const ALL_TAFSIR_ILMI_EXERCISES: TextbookExercise[] = [
  // =========================================================================
  // TOPIK 01: الرضاعة وحكمتها (m.s. 4 — 5 soalan أ–هـ)
  // =========================================================================
  {
    id: 'tafsir-ex-1-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionNumber: 'Topik 01 · Soalan أ (m.s. 4)',
    arabicQuestion:
      'هَاتِ مَعَانِي الكَلِمَاتِ الآتِيَةِ: وَصَّيْنَا – كُرْهًا – فِصَالُهُ – أَوْزِعْنِي',
    malayQuestion:
      "Nyatakan maksud perkataan Arab berikut: Wassayna (وَصَّيْنَا), Kurhan (كُرْهًا), Fisaluhu (فِصَالُهُ), dan Awzi'ni (أَوْزِعْنِي).",
    modelAnswerArabic:
      'وَصَّيْنَا: أَمَرْنَا وَأَلْزَمْنَا بِالإِحْسَانِ إِلَى الوَالِدَيْنِ؛ كُرْهًا: بِمَشَقَّةٍ وَتَعَبٍ فِي الحَمْلِ وَالوِلَادَةِ؛ فِصَالُهُ: فِطَامُهُ عَنِ الرَّضَاعَةِ وَانْتِهَاؤُهَا؛ أَوْزِعْنِي: أَلْهِمْنِي وَوَفِّقْنِي وَاجْمَعْنِي عَلَى شُكْرِ نِعْمَتِكَ.',
    modelAnswerMalay:
      "Wassayna bermaksud Kami perintahkan dan wajibkan dengan tegas; Kurhan bermaksud dengan penuh kesukaran dan kepayahan (hamil & bersalin); Fisaluhu bermaksud tempoh menceraikan susu bayi daripada ibunya; Awzi'ni bermaksud ilhamkanlah daku dan berilah aku taufik agar sentiasa bersyukur.",
    keyPoints: [
      'وَصَّيْنَا = Kami perintahkan & wajibkan',
      'كُرْهًا = Dengan penuh kepayahan dan kesukaran',
      'فِصَالُهُ = Perceraian susu bayi; أَوْزِعْنِي = Ilhamkan & berilah aku taufik',
    ],
  },
  {
    id: 'tafsir-ex-1-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionNumber: 'Topik 01 · Soalan ب (m.s. 4)',
    arabicQuestion:
      'شَكِّلْ هٰذِهِ الآيَةَ: حملته أمه كرها ووضعته كرها وحمله وفصله ثلاثون شهرا',
    malayQuestion:
      'Letakkan baris (syakal) yang lengkap dan tepat pada potongan ayat al-Quran berikut: «حملته أمه كرها ووضعته كرها وحمله وفصله ثلاثون شهرا».',
    modelAnswerArabic:
      '﴿حَمَلَتْهُ أُمُّهُ كُرْهًا وَوَضَعَتْهُ كُرْهًا ۖ وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا﴾',
    modelAnswerMalay:
      "Bacaan bersyakal lengkap mengikut Surah al-Ahqaf ayat 15 ialah: \"Hamalathu ummuhu kurhan wa wada'athu kurhan wa hamluhu wa fisaluhu thalathuna syahra\".",
    keyPoints: [
      'حَمَلَتْهُ أُمُّهُ كُرْهًا وَوَضَعَتْهُ كُرْهًا',
      'وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا',
    ],
  },
  {
    id: 'tafsir-ex-1-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionNumber: 'Topik 01 · Soalan ج (m.s. 4)',
    arabicQuestion:
      'فَسِّرْ قَوْلَهُ تَعَالَى: ﴿قَالَ رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ﴾',
    malayQuestion:
      'Tafsirkan firman Allah SWT (al-Ahqaf 46:15): «Ia berdoa: Wahai Tuhanku, ilhamkanlah daku supaya tetap bersyukur akan nikmat-Mu yang Engkau kurniakan kepadaku dan kepada ibu bapaku».',
    modelAnswerArabic:
      'أَيْ لَمَّا بَلَغَ الإِنْسَانُ سِنَّ كَمَالِ القُوَّةِ وَالعَقْلِ (الأَرْبَعِيْنَ سَنَةً) دَعَا رَبَّهُ قَائِلًا: يَا رَبِّ أَلْهِمْنِي وَوَفِّقْنِي لِأَنْ أَشْكُرَ نِعَمَكَ الدِّيْنِيَّةَ وَالدُّنْيَوِيَّةَ الَّتِي أَنْعَمْتَ بِهَا عَلَيَّ وَعَلَى وَالِدَيَّ مِنَ الإِيْمَانِ وَالهِدَايَةِ وَالرِّزْقِ وَالعَافِيَةِ.',
    modelAnswerMalay:
      'Apabila seseorang mencapai kemuncak kekuatan jasmani dan kematangan akal pada usia 40 tahun, ia merendah diri memohon kepada Allah agar mengurniakan taufik serta ilham untuk terus mensyukuri segala nikmat agama dan dunia (iman, hidayah, kesihatan serta rezeki) yang dilimpahkan kepada dirinya dan kedua ibu bapanya.',
    keyPoints: [
      'Doa hamba ketika mencapai usia matang 40 tahun',
      'Memohon taufik dan ilham agar dapat mensyukuri nikmat Allah ke atas diri serta ibu bapa',
    ],
  },
  {
    id: 'tafsir-ex-1-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionNumber: 'Topik 01 · Soalan د (m.s. 4)',
    arabicQuestion:
      'اذْكُرْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَنْبَطُ مِنَ الآيَتَيْنِ.',
    malayQuestion:
      'Nyatakan dua sahaja pengajaran (ma yustanbat) daripada kedua-dua ayat Surah al-Ahqaf 46:15–16.',
    modelAnswerArabic:
      'مِمَّا يُسْتَنْبَطُ مِنَ الآيَتَيْنِ: (١) وُجُوْبُ الإِحْسَانِ إِلَى الوَالِدَيْنِ وَبِرِّهِمَا وَتَقْدِيْمُ الأُمِّ لِمَشَقَّةِ الحَمْلِ وَالوِلَادَةِ وَالرَّضَاعَةِ؛ (٢) أَقَلُّ مُدَّةِ الحَمْلِ سِتَّةُ أَشْهُرٍ بِجَمْعِ الآيَةِ مَعَ قَوْلِهِ تَعَالَى: ﴿وَفِصَالُهُ فِي عَامَيْنِ﴾.',
    modelAnswerMalay:
      'Dua pengajaran utama: (1) Kewajipan berbakti dan berbuat ihsan kepada kedua ibu bapa, khususnya ibu yang menanggung kepayahan hamil, melahirkan dan menyusukan; (2) Tempoh minimum kehamilan ialah 6 bulan hasil gabungan tempoh 30 bulan dengan tempoh penyusuan 24 bulan.',
    keyPoints: [
      'Wajib berbakti kepada ibu bapa terutama menghargai pengorbanan ibu',
      'Istidlal Sayyidina Ali RA bahawa tempoh minimum kehamilan ialah 6 bulan',
    ],
  },
  {
    id: 'tafsir-ex-1-5',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionNumber: 'Topik 01 · Soalan هـ (m.s. 4)',
    arabicQuestion:
      'مَا هُوَ الإِعْجَازُ العِلْمِيُّ فِي الآيَتَيْنِ؟',
    malayQuestion:
      "Apakah I'jaz 'Ilmi (kemukjizatan sains) yang terkandung dalam kedua-dua ayat Surah al-Ahqaf 46:15–16?",
    modelAnswerArabic:
      'أَثْبَتَ الطِّبُّ الحَدِيْثُ أَنَّ لَبَنَ الأُمِّ غِذَاءٌ مِثَالِيٌّ نَقِيٌّ مُعَقَّمٌ، حَرَارَتُهُ مُلَائِمَةٌ، وَتَتَغَيَّرُ نِسَبُ مَوَادِّهِ تِلْقَائِيًّا وَفْقَ حَاجَةِ الرَّضِيْعِ، وَيَقِيْهِ مِنَ الأَمْرَاضِ وَالحَسَاسِيَّةِ وَيَزِيْدُ ذَكَاءَهُ؛ كَمَا يُفْرِزُ الرَّضَاعُ هَرْمُوْنَ البُرُوْلَاكْتِيْن (Prolactin) الَّذِي يُنَظِّمُ المُبَاعَدَةَ بَيْنَ الحَمْلِ طَبِيْعِيًّا وَيَحْمِي الأُمَّ مِنْ سَرَطَانِ الثَّدْيِ، وَلِذٰلِكَ أَوْصَتْ مُنَظَّمَةُ الصِّحَّةِ العَالَمِيَّةُ (WHO) بِالرَّضَاعَةِ عَامَيْنِ.',
    modelAnswerMalay:
      'Perubatan moden membuktikan susu ibu adalah makanan terbaik yang steril, bersuhu tepat, komposisi zatnya berubah automatik mengikut tumbesaran bayi, mencegah alahan serta meningkatkan kecerdasan (IQ). Penyusuan juga merangsang hormon Prolactin yang menjarakkan kehamilan secara semula jadi dan menurunkan risiko kanser payudara — sejajar dengan saranan WHO menyusukan bayi selama 2 tahun.',
    keyPoints: [
      'Susu ibu steril, bersuhu sesuai & komposisi nutrisinya berubah automatik',
      'Hormon Prolactin menjarakkan kehamilan & melindungi ibu daripada kanser payudara',
      'Disokong saranan WHO/UNICEF 2 tahun dan kajian jurnal Pediatric Clinics of North America (Februari 2001)',
    ],
  },

  // =========================================================================
  // TOPIK 02: أطوار خلق الإنسان (m.s. 8 — 5 soalan أ–هـ)
  // =========================================================================
  {
    id: 'tafsir-ex-2-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionNumber: 'Topik 02 · Soalan أ (m.s. 8)',
    arabicQuestion:
      'هَاتِ مَعَانِي الكَلِمَاتِ الآتِيَةِ: سُلَالَةٍ – نُطْفَةً – قَرَارٍ مَّكِينٍ – عَلَقَةً',
    malayQuestion:
      "Nyatakan maksud perkataan-perkataan berikut: Sulalah (سُلَالَةٍ), Nutfah (نُطْفَةً), Qarar Makin (قَرَارٍ مَّكِينٍ), dan 'Alaqah (عَلَقَةً).",
    modelAnswerArabic:
      'سُلَالَةٍ: خُلَاصَةُ الطِّيْنِ وَصَفْوُهُ؛ نُطْفَةً: مَنِيًّا مَعْدُوْدًا أَوْ قَطْرَةً مِنَ المَاءِ المَهِيْنِ؛ قَرَارٍ مَّكِينٍ: الرَّحِمُ الحَرِيْزُ المُتَمَكِّنُ فِي البَطْنِ؛ عَلَقَةً: الدَّمُ الجَامِدُ الغَلِيْظُ المُتَعَلِّقُ بِجِدَارِ الرَّحِمِ.',
    modelAnswerMalay:
      "Sulalah bermaksud saripati atau pati yang disaring daripada tanah; Nutfah bermaksud setitis air mani; Qarar Makin bermaksud tempat simpanan kukuh lagi terpelihara iaitu rahim ibu; 'Alaqah bermaksud segumpal darah beku yang melekat pada dinding rahim.",
    keyPoints: [
      'سُلَالَةٍ = Saripati tanah; نُطْفَةً = Setitis air mani',
      'قَرَارٍ مَكِينٍ = Rahim yang kukuh lagi terlindung',
      'عَلَقَةً = Segumpal darah beku yang melekat',
    ],
  },
  {
    id: 'tafsir-ex-2-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionNumber: 'Topik 02 · Soalan ب (m.s. 8)',
    arabicQuestion:
      'اذْكُرْ سَبَبَ نُزُوْلِ الآيَةِ: ﴿فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ﴾',
    malayQuestion:
      "Nyatakan sebab turunnya (Sabab Nuzul) penutup ayat 14 Surah al-Mu'minun: «Maka Maha Berkat Allah sebaik-baik Pencipta».",
    modelAnswerArabic:
      'رَوَى أَحْمَدُ وَالنَّسَائِيُّ وَابْنُ أَبِي حَاتِمٍ عَنْ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللّٰهُ عَنْهُ أَنَّ عُمَرَ بْنَ الخَطَّابِ رَضِيَ اللّٰهُ عَنْهُ قَالَ: لَمَّا نَزَلَتْ ﴿وَلَقَدْ خَلَقْنَا الْإِنسَانَ مِن سُلَالَةٍ مِّن طِينٍ﴾ إِلَى قَوْلِهِ: ﴿ثُمَّ أَنشَأْنَاهُ خَلْقًا آخَرَ﴾، قُلْتُ: فَتَبَارَكَ اللّٰهُ أَحْسَنُ الخَالِقِيْنَ، فَنَزَلَتْ: ﴿فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ﴾ مُوَافِقَةً لِقَوْلِهِ.',
    modelAnswerMalay:
      "Daripada Anas bin Malik RA, Sayyidina Umar al-Khattab RA menceritakan bahawa apabila turun ayat tentang fasa penciptaan manusia sehingga firman Allah «kemudian Kami bentuk ia menjadi makhluk yang lain», beliau pun berkata: \"Fatabarakallahu ahsanul khaliqin!\" Lalu turunlah ayat penutup Surah al-Mu'minun 23:14 menepati ucapan beliau itu.",
    keyPoints: [
      'Muwafaqat Sayyidina Umar al-Khattab RA dalam riwayat Anas bin Malik RA',
      'Ucapan Umar menepati ayat al-Quran yang diturunkan selepas itu',
    ],
  },
  {
    id: 'tafsir-ex-2-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionNumber: 'Topik 02 · Soalan ج (m.s. 8)',
    arabicQuestion:
      'مَا المُرَادُ بِالإِنْسَانِ فِي قَوْلِهِ تَعَالَى: ﴿وَلَقَدْ خَلَقْنَا الْإِنسَانَ مِن سُلَالَةٍ مِّن طِينٍ﴾؟',
    malayQuestion:
      "Apakah yang dimaksudkan dengan perkataan «al-insan» (manusia) dalam firman Allah SWT (al-Mu'minun 23:12)?",
    modelAnswerArabic:
      'المُرَادُ بِالإِنْسَانِ أَبُو البَشَرِ آدَمُ عَلَيْهِ السَّلَامُ الَّذِي خُلِقَ مِنْ سُلَالَةِ الطِّيْنِ، أَوْ جِنْسُ الإِنْسَانِ؛ حَيْثُ يَتَغَذَّى ذُرِّيَّتُهُ مِمَّا يَنْبُتُ مِنَ الأَرْضِ وَيَتَكَوَّنُ مِنْهُ المَنِيُّ الَّذِي يَخْرُجُ مِنْهُ النَّسْلُ.',
    modelAnswerMalay:
      'Yang dimaksudkan dengan «al-insan» ialah Nabi Adam AS selaku bapa manusia yang dicipta daripada saripati tanah, serta meliputi jenis keturunan manusia seluruhnya kerana benih manusia berpunca daripada zat makanan yang berasal dari bumi.',
    keyPoints: [
      'Merujuk kepada Nabi Adam AS atau seluruh jenis keturunan manusia',
      'Unsur nutrisi pembentuk air mani zuriat manusia berasal daripada hasil bumi/tanah',
    ],
  },
  {
    id: 'tafsir-ex-2-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionNumber: 'Topik 02 · Soalan د (m.s. 8)',
    arabicQuestion:
      'اسْتَخْرِجْ اثْنَيْنِ فَقَطْ مِمَّا يُؤْخَذُ مِنَ الآيَاتِ.',
    malayQuestion:
      "Keluarkan dua sahaja pengajaran yang dapat diambil daripada ayat-ayat Surah al-Mu'minun 23:12–14.",
    modelAnswerArabic:
      '(١) إِقْرَارُ الإِنْسَانِ بِضَعْفِ أَصْلِهِ مِنْ مَاءٍ مَهِيْنٍ فَيَتَوَاضَعُ لِلّٰهِ وَيَبْتَعِدُ عَنِ الكِبْرِ؛ (٢) كَمَالُ قُدْرَةِ اللّٰهِ وَبَدِيْعُ صُنْعِهِ فِي نَقْلِ الجَنِيْنِ عَبْرَ سَبْعَةِ أَطْوَارٍ حَتَّى نَفْخِ الرُّوْحِ فِيْهِ.',
    modelAnswerMalay:
      '(1) Menyedari asal kejadian diri yang lemah daripada saripati tanah dan setitis air mani agar terhindar daripada sifat sombong; (2) Menginsafi kesempurnaan kudrat Allah yang membentuk janin secara tertib melalui tujuh fasa sehingga sempurna ditiupkan roh.',
    keyPoints: [
      'Menghilangkan sifat takbur dengan mengingati asal kejadian daripada tanah & nutfah',
      'Mengagumi kudrat Allah yang mengatur tujuh fasa perkembangan janin',
    ],
  },
  {
    id: 'tafsir-ex-2-5',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionNumber: 'Topik 02 · Soalan هـ (m.s. 8)',
    arabicQuestion:
      'مَا هُوَ الإِعْجَازُ العِلْمِيُّ فِي الآيَاتِ؟',
    malayQuestion:
      "Apakah I'jaz 'Ilmi (kemukjizatan sains embriologi) yang terkandung dalam ayat-ayat Surah al-Mu'minun 23:12–14?",
    modelAnswerArabic:
      'تَطَابُقُ التَّرْتِيْبِ القُرْآنِيِّ مَعَ عِلْمِ الأَجِنَّةِ الحَدِيْثِ: اسْتِقْرَارُ النُّطْفَةِ فِي الرَّحِمِ المَحْمِيِّ (القَرَارُ المَكِيْنُ)، ثُمَّ تَعَلُّقُ العَلَقَةِ، ثُمَّ طَوْرُ المُضْغَةِ الَّذِي تَتَشَكَّلُ مِنْ طَبَقَتِهِ الوُسْطَى (المِيْزُوْدِيْرْم - Mesoderm) الغَضَارِيْفُ وَالعِظَامُ أَوَّلًا وَبِدَايَةُ العَمُوْدِ الفِقْرِيِّ، ثُمَّ تَجَمُّعُ خَلَايَا العَضَلَاتِ لِتَكْسُوَ العِظَامَ لَحْمًا قَبْلَ الإِنْشَاءِ خَلْقًا آخَرَ.',
    modelAnswerMalay:
      "Ketepatan urutan kejadian janin menurut ilmu embriologi moden: nutfah terpelihara di dalam rahim (Qarar Makin), bertukar menjadi 'alaqah yang melekat, kemudian fasa mudghah di mana lapisan tengah (mesoderm) membentuk rawan, tulang dan alur tulang belakang terlebih dahulu sebelum sel-sel otot berkumpul membaluti tulang dengan daging.",
    keyPoints: [
      'Tulang terbentuk lebih dahulu daripada lapisan mesoderm sebelum dibaluti otot dan daging',
      'Rahim berfungsi sebagai "Qarar Makin" yang dilindungi rangka pelvis dan otot',
    ],
  },

  // =========================================================================
  // TOPIK 03: سرّ قيام الليل (m.s. 11 — 4 soalan أ–د)
  // =========================================================================
  {
    id: 'tafsir-ex-3-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    questionNumber: 'Topik 03 · Soalan أ (m.s. 11)',
    arabicQuestion:
      'هَاتِ مَعَانِي المُفْرَدَاتِ الآتِيَةِ: جَنَّات – يَهْجَعُوْن – الأَسْحَار – تُبْصِرُوْن',
    malayQuestion:
      "Nyatakan maksud kalimah berikut: Jannat (جَنَّات), Yahja'un (يَهْجَعُوْن), al-Ashar (الأَسْحَار), dan Tubsirun (تُبْصِرُوْن).",
    modelAnswerArabic:
      'جَنَّات: بَسَاتِيْنُ النَّعِيْمِ فِي الجَنَّةِ؛ يَهْجَعُوْن: يَنَامُوْنَ مِنَ اللَّيْلِ (أَيْ كَانُوْا قَلِيْلًا مَا يَنَامُوْنَ)؛ الأَسْحَار: أَوَاخِرُ اللَّيْلِ قُبَيْلَ الفَجْرِ؛ تُبْصِرُوْن: تَرَوْنَ وَتَتَدَبَّرُوْنَ بِبَصَائِرِكُمْ.',
    modelAnswerMalay:
      "Jannat bermaksud taman-taman syurga; Yahja'un bermaksud mereka tidur pada waktu malam; al-Ashar bermaksud penghujung malam sebelum masuk waktu subuh (waktu sahur); Tubsirun bermaksud kamu melihat dan memerhati dengan mata hati serta keinsafan.",
    keyPoints: [
      'جَنَّات = Taman-taman syurga; يَهْجَعُوْن = Mereka tidur malam',
      'الأَسْحَار = Penghujung malam sebelum fajar; تُبْصِرُوْن = Kamu melihat & memerhati',
    ],
  },
  {
    id: 'tafsir-ex-3-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    questionNumber: 'Topik 03 · Soalan ب (m.s. 11)',
    arabicQuestion:
      'اذْكُرْ ثَلَاثَةً فَقَطْ مِنْ صِفَاتِ المُؤْمِنِيْنَ المُحْسِنِيْنَ.',
    malayQuestion:
      'Sebutkan tiga sahaja daripada sifat orang-orang beriman yang berbuat kebaikan (al-muhsinin) dalam Surah al-Dhariyat 51:15–19.',
    modelAnswerArabic:
      'مِنْ صِفَاتِ المُؤْمِنِيْنَ المُحْسِنِيْنَ: (١) قِلَّةُ النَّوْمِ فِي اللَّيْلِ لِإِحْيَائِهِ بِالصَّلَاةِ وَالتَّهَجُّدِ؛ (٢) كَثْرَةُ الاِسْتِغْفَارِ بِالأَسْحَارِ فِي أَوَاخِرِ اللَّيْلِ؛ (٣) إِخْرَاجُ الزَّكَاةِ وَالصَّدَقَةِ مِنْ أَمْوَالِهِمْ لِلسَّائِلِ وَالمَحْرُوْمِ.',
    modelAnswerMalay:
      "Tiga sifat orang beriman al-muhsinin ialah: (1) Sedikit tidur pada waktu malam kerana bangun beribadah dan solat tahajud; (2) Memperbanyakkan istighfar pada waktu sahur sebelum fajar; (3) Membelanjakan sebahagian harta mereka bagi membantu golongan peminta (al-sa'il) dan orang susah yang tidak meminta (al-mahrum).",
    keyPoints: [
      'Sedikit tidur malam kerana menunaikan qiyamullail',
      'Beristighfar pada waktu sahur di penghujung malam',
      "Menginfakkan harta kepada al-sa'il dan al-mahrum",
    ],
  },
  {
    id: 'tafsir-ex-3-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    questionNumber: 'Topik 03 · Soalan ج (m.s. 11)',
    arabicQuestion:
      'مَا هِيَ الإِعْجَازُ العِلْمِيُّ فِي مَشْرُوْعِيَّةِ قِيَامِ اللَّيْلِ؟',
    malayQuestion:
      "Apakah I'jaz 'Ilmi (hikmah perubatan moden) di sebalik pensyariatan ibadah qiyamullail?",
    modelAnswerArabic:
      'تُظْهِرُ الأَبْحَاثُ الطِّبِّيَّةُ أَنَّ القِيَامَ لَيْلًا وَالوُضُوْءَ وَالتَّحَرُّكَ لِلصَّلَاةِ يَقْطَعُ النَّوْمَ الطَّوِيْلَ الَّذِي قَدْ يُؤَدِّي إِلَى تَرَسُّبِ الدُّهُوْنِ وَتَبَاطُؤِ النَّبْضِ فِي مَرْحَلَةِ الحُلْمِ (REM)، فَيُنَشِّطُ الدَّوْرَةَ الدَّمَوِيَّةَ وَالتَّنَفُّسَ، وَيُفْرِزُ مَوَادَّ الدِّيْزِيْكُوْلِيْن لِلتَّخَفُّفِ مِنَ القَلَقِ وَالأَلَمِ، وَيَحْمِي القَلْبَ وَالدِّمَاغَ.',
    modelAnswerMalay:
      'Kajian perubatan membuktikan bangun tidur seketika pada malam hari untuk berwuduk dan bersolat memutuskan kitaran tidur lama yang berisiko menyumbang kepada mendapan lemak dan perlambatan denyutan jantung semasa fasa mimpi (REM). Ia melancarkan peredaran darah, merangsang sistem pernafasan serta mengurangkan stres dan risiko serangan jantung atau strok.',
    keyPoints: [
      'Memecahkan risiko tidur panjang yang melambatkan denyutan nadi dalam fasa mimpi (REM)',
      'Wuduk dan gerakan solat menyegarkan peredaran darah serta menjaga kesihatan jantung dan saraf',
    ],
  },
  {
    id: 'tafsir-ex-3-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    questionNumber: 'Topik 03 · Soalan د (m.s. 11)',
    arabicQuestion:
      'اسْتَخْرِجْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَفَادُ مِنَ الآيَاتِ.',
    malayQuestion:
      'Keluarkan dua sahaja faedah atau pengajaran daripada ayat-ayat Surah al-Dhariyat 51:15–21.',
    modelAnswerArabic:
      '(١) الحَثُّ عَلَى إِحْيَاءِ اللَّيْلِ بِالتَّهَجُّدِ وَالاِسْتِغْفَارِ بِالأَسْحَارِ لِنَيْلِ رِضَا اللّٰهِ وَجَنَّاتِهِ؛ (٢) العِنَايَةُ بِالمُحْتَاجِيْنَ مِنَ السَّائِلِيْنَ وَالمَحْرُوْمِيْنَ، مَعَ الإِيْمَانِ بِأَنَّ الشَّرْعَ يَجْلِبُ الصِّحَّةَ الجَسَدِيَّةَ وَالطُّمَأْنِيْنَةَ النَّفْسِيَّةَ.',
    modelAnswerMalay:
      '(1) Galakan melatih diri bangun bersolat tahajud dan beristighfar pada waktu sahur; (2) Mengambil berat kebajikan fakir miskin sama ada yang meminta atau yang menahan diri (al-mahrum), di samping meyakini syariat ibadah turut menjaga kesihatan tubuh.',
    keyPoints: [
      'Istiqamah bangun tahajud & istighfar sebelum subuh',
      "Membantu golongan al-sa'il dan al-mahrum serta meyakini hikmah kesihatan ibadah",
    ],
  },

  // =========================================================================
  // TOPIK 04: أضرار مخالطة النساء في المحيض (m.s. 15 — 5 soalan أ–هـ)
  // =========================================================================
  {
    id: 'tafsir-ex-4-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionNumber: 'Topik 04 · Soalan أ (m.s. 15)',
    arabicQuestion:
      'مَا المَقْصُوْدُ بِـ «المَحِيْض»؟',
    malayQuestion:
      'Apakah yang dimaksudkan dengan «al-mahid» (المَحِيْض) dari sudut bahasa dan istilah syarak?',
    modelAnswerArabic:
      'المَحِيْضُ فِي اللُّغَةِ: السَّيَلَانُ؛ وَفِي الشَّرْعِ: دَمٌ مَخْصُوْصٌ خَبِيْثٌ يَخْرُجُ مِنْ أَقْصَى رَحِمِ المَرْأَةِ مَرَّةً كُلَّ شَهْرٍ، أَوْ زَمَنُ الحَيْضِ وَمَكَانُهُ.',
    modelAnswerMalay:
      'Dari sudut bahasa, al-Mahid bermaksud aliran atau saliran. Dari sudut istilah syarak pula, ia ialah darah kotor yang keluar secara berkala dari hujung rahim wanita sebulan sekali (atau merujuk kepada masa dan tempat berlakunya haid).',
    keyPoints: [
      'Bahasa: aliran/saliran',
      'Syarak: darah kotor yang keluar dari hujung rahim wanita setiap bulan (serta waktu haid)',
    ],
  },
  {
    id: 'tafsir-ex-4-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionNumber: 'Topik 04 · Soalan ب (m.s. 15)',
    arabicQuestion:
      'مَا مَعَانِي الكَلِمَاتِ الآتِيَةِ: أَذًى – وَلَا تَقْرَبُوْهُنَّ – حَرْثٌ لَّكُمْ – أَنَّى شِئْتُمْ',
    malayQuestion:
      "Apakah maksud kalimah-kalimah berikut: Adhan (أَذًى), Wa la taqrabuhunna (وَلَا تَقْرَبُوْهُنَّ), Harthun lakum (حَرْثٌ لَّكُمْ), dan Anna syi'tum (أَنَّى شِئْتُمْ)?",
    modelAnswerArabic:
      'أَذًى: قَذَرٌ أَوْ مَوْضِعُ قَذَرٍ وَضَرَرٍ؛ وَلَا تَقْرَبُوْهُنَّ: وَلَا تَجَامِعُوْهُنَّ حَتَّى يَطْهُرْنَ؛ حَرْثٌ لَّكُمْ: مَوْضِعُ زَرْعِكُمْ وَنَسْلِكُمْ (القُبُلُ)؛ أَنَّى شِئْتُمْ: كَيْفَ شِئْتُمْ وَبِأَيِّ هَيْئَةٍ شِئْتُمْ مَا دَامَ فِي القُبُلِ.',
    modelAnswerMalay:
      "Adhan bermaksud kotoran atau sesuatu yang memudaratkan; Wa la taqrabuhunna bermaksud dan janganlah kamu menyetubuhi mereka sehingga suci; Harthun lakum bermaksud tempat menyemai benih keturunan kamu (qubul); Anna syi'tum bermaksud bagaimana sahaja cara yang kamu sukai selagi pada tempat yang halal (qubul).",
    keyPoints: [
      'أَذًى = Kotoran yang memudaratkan; وَلَا تَقْرَبُوْهُنَّ = Jangan menyetubuhi mereka',
      'حَرْثٌ لَّكُمْ = Tempat menyemai zuriat (qubul)',
      'أَنَّى شِئْتُمْ = Dengan apa jua cara yang diingini pada qubul yang halal',
    ],
  },
  {
    id: 'tafsir-ex-4-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionNumber: 'Topik 04 · Soalan ج (m.s. 15)',
    arabicQuestion:
      'امْلَأْ الفَرَاغَاتِ مُسْتَعِيْنًا بِالكَلِمَاتِ الآتِيَةِ: حَرَج – القُبُل – نِسَاءَكُمْ – حَرْثٌ لَكُمْ («نِسَاؤُكُمْ مَكَانُ زَرْعِكُمْ وَمَوْضِعُ _________، فَأْتُوْا _________ بِلَا _________ بِأَيِّ كَيْفِيَّةٍ شِئْتُمْ، مَا دَامَ الإِتْيَانُ فِي _________ وَلَا الدُّبُرِ.»)',
    malayQuestion:
      "Isikan tempat kosong dalam petikan tafsir berikut berpandukan pilihan kata: حَرَج (kesukaran), القُبُل (qubul), نِسَاءَكُمْ (isteri-isteri kamu), dan حَرْثٌ لَكُمْ (ladang tanaman kamu).",
    modelAnswerArabic:
      'التَّرْتِيْبُ بِالكَلِمَاتِ المُعْطَاةِ: «نِسَاؤُكُمْ مَكَانُ زَرْعِكُمْ وَمَوْضِعُ (حَرْثٌ لَكُمْ / حَرْثِكُمْ)، فَأْتُوْا (نِسَاءَكُمْ) بِلَا (حَرَجٍ) بِأَيِّ كَيْفِيَّةٍ شِئْتُمْ، مَا دَامَ الإِتْيَانُ فِي (القُبُلِ) وَلَا الدُّبُرِ.» — وَفِي التَّفْسِيْرِ ص ١٣: «وَمَوْضِعُ نَسْلِكُمْ فَأْتُوْا حَرْثَكُمْ بِلَا حَرَجٍ... فِي القُبُلِ وَلَا الدُّبُرِ».',
    modelAnswerMalay:
      'Susunan jawapan mengikut pilihan kata soalan: (1) حَرْثٌ لَكُمْ (tempat zuriat/tanaman kamu), (2) نِسَاءَكُمْ (isteri-isteri kamu), (3) حَرَج (tanpa rasa berdosa/kesukaran), dan (4) القُبُل (melalui qubul dan bukan dubur).',
    keyPoints: [
      'Tempat kosong 1: حَرْثٌ لَكُمْ (bermakna tempat zuriat/benih)',
      'Tempat kosong 2: نِسَاءَكُمْ | Tempat kosong 3: حَرَج | Tempat kosong 4: القُبُل',
    ],
  },
  {
    id: 'tafsir-ex-4-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionNumber: 'Topik 04 · Soalan د (m.s. 15)',
    arabicQuestion:
      'اذْكُرْ وَاحِدًا مِنَ الإِعْجَازِ العِلْمِيِّ لِلْآيَتَيْنِ.',
    malayQuestion:
      "Sebutkan satu daripada I'jaz 'Ilmi (kemukjizatan perubatan) bagi kedua-dua ayat dalam Topik 04 (al-Baqarah 2:222–223).",
    modelAnswerArabic:
      'أَثْبَتَ الطِّبُّ الحَدِيْثُ أَنَّ جِمَاعَ الحَائِضِ يُحْدِثُ آلَامًا فِي أَعْضَاءِ التَّنَاسُلِ لِلْمَرْأَةِ، كَمَا أَنَّ دُخُوْلَ مَوَادِّ الحَيْضِ فِي عُضْوِ التَّنَاسُلِ عِنْدَ الرَّجُلِ قَدْ يُسَبِّبُ الْتِهَابًا صَدِيْدِيًّا يُشْبِهُ السَّيَلَانَ وَرُبَّمَا يَمْتَدُّ إِلَى الخُصْيَتَيْنِ فَيُؤْذِيْهِمَا.',
    modelAnswerMalay:
      'Perubatan moden membuktikan persetubuhan ketika haid menimbulkan kesakitan pada organ pembiakan wanita, dan kemasukan darah haid ke dalam saluran pembiakan lelaki boleh menyebabkan keradangan bernanah menyerupai penyakit kelamin (al-sayalan) yang berisiko merebak ke kedua-dua buah zakar.',
    keyPoints: [
      'Menyebabkan kesakitan alat kelamin wanita',
      'Risiko radang bernanah menyerupai al-sayalan pada lelaki yang boleh merebak ke buah zakar',
    ],
  },
  {
    id: 'tafsir-ex-4-5',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionNumber: 'Topik 04 · Soalan هـ (m.s. 15)',
    arabicQuestion:
      'اسْتَخْرِجْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَنْبَطُ مِنَ الآيَتَيْنِ.',
    malayQuestion:
      'Keluarkan dua sahaja hukum atau pengajaran yang diistinbatkan daripada Surah al-Baqarah 2:222–223.',
    modelAnswerArabic:
      'مِمَّا يُسْتَنْبَطُ مِنَ الآيَتَيْنِ: (١) تَحْرِيْمُ جِمَاعِ المَرْأَةِ أَثْنَاءَ زَمَنِ الحَيْضِ؛ (٢) تَحْرِيْمُ إِتْيَانِ الزَّوْجَةِ فِي الدُّبُرِ حُرْمَةً قَطْعِيَّةً؛ (٣) لَا يَجُوْزُ الوَطْءُ بَعْدَ انْقِطَاعِ الدَّمِ إِلَّا بَعْدَ الغُسْلِ وَالتَّطَهُّرِ.',
    modelAnswerMalay:
      'Dua hukum utama daripada ayat: (1) Haram menyetubuhi isteri yang sedang dalam keadaan haid; (2) Haram mendatangi isteri melalui dubur; serta tidak harus menyetubuhinya walaupun darah sudah berhenti sehinggalah isteri mandi wajib.',
    keyPoints: [
      'Haram bersetubuh ketika haid dan sebelum mandi wajib',
      'Haram mendatangi isteri melalui dubur secara mutlak',
    ],
  },

  // =========================================================================
  // TOPIK 05: الظلمات الثلاث (m.s. 19 — 4 soalan أ–د)
  // =========================================================================
  {
    id: 'tafsir-ex-5-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    questionNumber: 'Topik 05 · Soalan أ (m.s. 19)',
    arabicQuestion:
      'هَاتِ مَعَانِي المُفْرَدَاتِ الآتِيَةِ: يُكَوِّر – سَخَّر – ثَمَانِيَةَ أَزْوَاج – فِي ظُلُمَاتٍ ثَلَاث',
    malayQuestion:
      'Berikan maksud kalimah-kalimah berikut: Yukawwiru (يُكَوِّر), Sakhkhara (سَخَّر), Thamaniyata azwaj (ثَمَانِيَةَ أَزْوَاج), dan Fi zulumatin thalath (فِي ظُلُمَاتٍ ثَلَاث).',
    modelAnswerArabic:
      'يُكَوِّرُ: يُدْخِلُ وَيَلُفُّ أَحَدَهُمَا عَلَى الآخَرِ كَالْعِمَامَةِ عَلَى الرَّأْسِ؛ سَخَّرَ: ذَلَّلَ وَيَسَّرَ الشَّمْسَ وَالقَمَرَ لِسَيْرِهِمَا؛ ثَمَانِيَةَ أَزْوَاجٍ: أَرْبَعَةَ أَزْوَاجٍ (ذَكَرٌ وَأُنْثَى) مِنَ الإِبِلِ وَالبَقَرِ وَالضَّأْنِ وَالمَعْزِ؛ فِي ظُلُمَاتٍ ثَلَاثٍ: ظُلْمَةُ البَطْنِ، وَظُلْمَةُ الرَّحِمِ، وَظُلْمَةُ المَشِيْمَةِ (الأَغْشِيَةُ الجَنِيْنِيَّةُ).',
    modelAnswerMalay:
      'Yukawwiru bermaksud melingkarkan satu ke atas yang lain seperti serban; Sakhkhara bermaksud menundukkan dan memudahkan perjalanan matahari serta bulan; Thamaniyata azwaj bermaksud empat pasang haiwan ternakan iaitu unta, lembu, biri-biri dan kambing (jantan-betina = 8 ekor); Fi zulumatin thalath bermaksud tiga kegelapan iaitu dinding perut, dinding rahim dan selaput janin.',
    keyPoints: [
      'يُكَوِّر = Melingkar seperti serban; سَخَّر = Menundukkan',
      'ثَمَانِيَةَ أَزْوَاج = Unta, lembu, biri-biri & kambing (8 ekor / 4 pasang)',
      'فِي ظُلُمَاتٍ ثَلَاث = Dinding perut, dinding rahim & selaput janin',
    ],
  },
  {
    id: 'tafsir-ex-5-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    questionNumber: 'Topik 05 · Soalan ب (m.s. 19)',
    arabicQuestion:
      'فَسِّرْ قَوْلَهُ تَعَالَى: ﴿وَأَنزَلَ لَكُم مِّنَ الْأَنْعَامِ ثَمَانِيَةَ أَزْوَاجٍ﴾',
    malayQuestion:
      'Tafsirkan firman Allah SWT (al-Zumar 39:6): «Dan Ia mengadakan untuk kamu binatang-binatang ternak delapan ekor (empat pasangan)».',
    modelAnswerArabic:
      'أَيْ أَخْرَجَ وَخَلَقَ لَكُمْ مِنْ رَحْمَتِهِ أَصْنَافَ الأَنْعَامِ الأَرْبَعَةَ ذَكَرًا وَأُنْثَى، وَهِيَ: الإِبِلُ وَالبَقَرُ وَالضَّأْنُ وَالمَعْزُ، فَتَكُوْنُ ثَمَانِيَةَ أَزْوَاجٍ (أَفْرَادٍ مُتَزَاوِجَةٍ) لِتَنْتَفِعُوْا بِلُحُوْمِهَا وَأَلْبَانِهَا وَأَصْوَافِهَا وَحَمْلِ أَثْقَالِكُمْ.',
    modelAnswerMalay:
      'Allah menciptakan dan mengurniakan kepada manusia empat jenis haiwan ternakan berpasangan jantan dan betina — iaitu unta, lembu, biri-biri dan kambing — berjumlah lapan ekor semuanya supaya manusia mengambil manfaat daripada daging, susu, bulu dan tenaganya.',
    keyPoints: [
      'Menciptakan dan menurunkan rahmat 4 jenis ternakan jantan-betina (8 ekor)',
      'Unta, lembu, biri-biri dan kambing untuk makanan dan kegunaan hidup',
    ],
  },
  {
    id: 'tafsir-ex-5-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    questionNumber: 'Topik 05 · Soalan ج (m.s. 19)',
    arabicQuestion:
      'بَيِّنِ الإِعْجَازَ العِلْمِيَّ الَّذِي يُسْتَفَادُ مِنَ الآيَتَيْنِ السَّابِقَتَيْنِ.',
    malayQuestion:
      "Jelaskan I'jaz 'Ilmi (kemukjizatan sains) yang dapat diambil daripada kedua-dua ayat Surah al-Zumar 39:5–6.",
    modelAnswerArabic:
      'أَوَّلًا فِي الفَلَكِ: لَفْظُ ﴿يُكَوِّرُ﴾ يُثْبِتُ كُرَوِيَّةَ الأَرْضِ وَدَوَرَانَهَا حَوْلَ نَفْسِهَا فَيَلْتَفُّ اللَّيْلُ وَالنَّهَارُ عَلَيْهَا. ثَانِيًا فِي عِلْمِ الأَجِنَّةِ: جُمْلَةُ ﴿فِي ظُلُمَاتٍ ثَلَاثٍ﴾ تُطَابِقُ مَا أَثْبَتَهُ التَّشْرِيْحُ الحَدِيْثُ مِنْ جِدَارِ البَطْنِ، وَجِدَارِ الرَّحِمِ، وَثَلَاثَةِ أَغْشِيَةٍ جَنِيْنِيَّةٍ (الأَمْنِيُوْن وَالكُوْرِيُوْن وَالدِّسِيْدْيُوَا) الَّتِي تَحْجُبُ الضَّوْءَ تَمَامًا لِيَنْمُوَ الجَنِيْنُ بِسَلَامٍ كَمَا أَكَّدَتْهُ أَبْحَاثُ أَطْفَالِ الأَنَابِيْبِ.',
    modelAnswerMalay:
      'Pertama (Falak): Perkataan "yukawwiru" menggambarkan bumi berbentuk sfera dan berputar pada paksinya hingga siang dan malam saling melingkari. Kedua (Embriologi): "Zulumat thalath" menepati anatomi tiga lapisan pelindung cahaya — dinding perut, dinding rahim dan tiga selaput janin (Amnion, Chorion & Decidua) — dan kajian bayi tabung uji (IVF) mengesahkan embrio memerlukan kegelapan mutlak.',
    keyPoints: [
      'يُكَوِّرُ membuktikan bentuk sfera dan putaran bumi',
      'ظُلُمَاتٍ ثَلَاثٍ = Dinding perut, dinding rahim & selaput janin (dibuktikan kajian IVF)',
    ],
  },
  {
    id: 'tafsir-ex-5-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    questionNumber: 'Topik 05 · Soalan د (m.s. 19)',
    arabicQuestion:
      'اذْكُرْ اثْنَيْنِ مِمَّا يُسْتَنْبَطُ مِنَ الآيَاتِ.',
    malayQuestion:
      'Sebutkan dua perkara yang diistinbatkan daripada ayat-ayat Surah al-Zumar 39:5–6.',
    modelAnswerArabic:
      '(١) إِثْبَاتُ كَمَالِ قُدْرَةِ اللّٰهِ وَوَحْدَانِيَّتِهِ فِي تَدْبِيْرِ السَّمَاوَاتِ وَالأَرْضِ وَخَلْقِ الجَنِيْنِ فِي بُطُوْنِ الأُمَّهَاتِ؛ (٢) وُجُوْبُ شُكْرِ اللّٰهِ عَلَى نِعَمِهِ مِنَ الأَنْعَامِ وَالأَفْلَاكِ وَتَجَنُّبُ الاِنْصِرَافِ عَنْ تَوْحِيْدِهِ.',
    modelAnswerMalay:
      '(1) Mengakui keesaan dan kesempurnaan kudrat Allah yang mentadbir alam angkasa serta melindungi janin dalam rahim; (2) Mensyukuri nikmat haiwan ternakan halal dan meneguhkan akidah tauhid tanpa berpaling kepada kesesatan.',
    keyPoints: [
      'Meneguhkan tauhid melalui bukti alam semesta dan penciptaan janin',
      'Mensyukuri nikmat haiwan ternakan kurniaan Allah',
    ],
  },

  // =========================================================================
  // TOPIK 06: كمية المياه (m.s. 23 — 4 soalan ١–٤)
  // =========================================================================
  {
    id: 'tafsir-ex-6-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    questionNumber: 'Topik 06 · Soalan ١ (m.s. 23)',
    arabicQuestion:
      'هَاتِ مَعَانِي الكَلِمَاتِ الآتِيَةِ: غَافِلِيْنَ – شَجَرَةً – بِالدُّهْنِ – صِبْغٍ لِلْآكِلِيْنَ',
    malayQuestion:
      'Nyatakan maksud perkataan Arab berikut: Ghafilin (غَافِلِيْنَ), Syajarah (شَجَرَةً), Bid-duhn (بِالدُّهْنِ), dan Sibghin lil-akilin (صِبْغٍ لِلْآكِلِيْنَ).',
    modelAnswerArabic:
      'غَافِلِيْنَ: سَاهِيْنَ لَاهِيْنَ عَنْ خَلْقِنَا؛ شَجَرَةً: المُرَادُ بِهَا شَجَرَةُ الزَّيْتُوْنِ الَّتِي تَخْرُجُ مِنْ طُوْرِ سَيْنَاءَ؛ بِالدُّهْنِ: أَيْ فِي ثَمَرِهَا الزَّيْتُ الَّذِي يُنْتَفَعُ بِهِ؛ صِبْغٍ لِلْآكِلِيْنَ: إِدَامٍ وَغِمَاسٍ يَغْمِسُ بِهِ الآكِلُ خُبْزَهُ لِلْأَكْلِ.',
    modelAnswerMalay:
      "Ghafilin bermaksud lalai atau mengabaikan urusan makhluk; Syajarah merujuk kepada pokok zaitun di Gunung Tur Sina; Bid-duhn bermaksud buahnya mengandungi minyak (minyak zaitun); Sibghin lil-akilin bermaksud lauk atau bahan pencicah tempat mencelup roti bagi orang yang makan.",
    keyPoints: [
      'غَافِلِيْنَ = Lalai atau mengabaikan urusan makhluk',
      'شَجَرَةً = Pokok zaitun dari Tur Sina; بِالدُّهْنِ = Mengandungi minyak',
      'صِبْغٍ لِلْآكِلِيْنَ = Lauk atau bahan pencicah roti bagi orang yang makan',
    ],
  },
  {
    id: 'tafsir-ex-6-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    questionNumber: 'Topik 06 · Soalan ٢ (m.s. 23)',
    arabicQuestion:
      'فَسِّرْ قَوْلَهُ تَعَالَى: ﴿وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ﴾',
    malayQuestion:
      "Tafsirkan firman Allah SWT (al-Mu'minun 23:18): \"Dan Kami menurunkan air hujan dari langit menurut kadar yang tertentu, lalu Kami tempatkan air itu tersimpan di dalam bumi\".",
    modelAnswerArabic:
      'أَيْ أَنْزَلْنَا المَطَرَ مِنَ السَّمَاءِ بِمِقْدَارٍ مَعْلُوْمٍ مَضْبُوْطٍ بِحَسَبِ الحَاجَةِ وَالمَصْلَحَةِ لَا يُهْلِكُ بِطُوْفَانٍ وَلَا يَقِلُّ فَيُجْدِبُ، ثُمَّ خَزَنَّاهُ وَأَسْكَنَّاهُ فِي طَبَقَاتِ الأَرْضِ لِيَتَكَوَّنَ مِنْهُ المَاءُ الجَوْفِيُّ وَاليَنَابِيْعُ وَالآبَارُ وَالأَنْهَارُ كَمَا أَثْبَتَتْهُ أَبْحَاثُ كُلُوْد بِيرُو وَإِدْمِي مَارْيُوْت.',
    modelAnswerMalay:
      'Allah menurunkan hujan dari langit mengikut sukatan yang tepat berdasarkan keperluan makhluk — tidak terlalu lebat sehingga menenggelamkan bumi dan tidak terlalu sedikit hingga kemarau — lalu menyimpannya di dalam lapisan bumi sebagai air bawah tanah, mata air, telaga dan punca sungai (sebagaimana dibuktikan oleh kajian Claude Perrault dan Edme Mariotte).',
    keyPoints: [
      'بِقَدَرٍ = Mengikut ukuran keperluan dan kemaslahatan makhluk',
      'فَأَسْكَنَّاهُ فِي الأَرْضِ = Disimpan di dalam lapisan bumi sebagai mata air & air bawah tanah',
    ],
  },
  {
    id: 'tafsir-ex-6-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    questionNumber: 'Topik 06 · Soalan ٣ (m.s. 23)',
    arabicQuestion:
      'لِمَاذَا سُمِّيَتِ السَّمَاوَاتُ بِـ «طَرَائِق»؟',
    malayQuestion:
      "Mengapakah tujuh langit dinamakan sebagai \"Tara'iq\" (طَرَائِق) dalam ayat 17 Surah al-Mu'minun?",
    modelAnswerArabic:
      'سُمِّيَتِ السَّمَاوَاتُ السَّبْعُ بِـ «طَرَائِقَ» (جَمْعُ طَرِيْقَةٍ) لِأَنَّ بَعْضَهَا فَوْقَ بَعْضٍ بِشَكْلٍ مُتَنَاسِقٍ مُتَّزِنٍ مُتَطَابِقٍ، وَلِأَنَّهَا مَسَالِكُ وَطُرُقٌ لِلْمَلَائِكَةِ وَالأَفْلَاكِ.',
    modelAnswerMalay:
      "Tujuh langit dinamakan \"tara'iq\" (jamak bagi tariqah) kerana kedudukannya bertingkat-tingkat antara satu sama lain dengan susunan yang seimbang, teratur dan rapi, serta menjadi laluan bagi para malaikat dan jasad samawi.",
    keyPoints: [
      "Tara'iq ialah jamak bagi tariqah (lapisan / jalan bertingkat)",
      'Kerana sebahagian langit berada di atas sebahagian yang lain dengan susunan seimbang dan teratur',
    ],
  },
  {
    id: 'tafsir-ex-6-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    questionNumber: 'Topik 06 · Soalan ٤ (m.s. 23)',
    arabicQuestion:
      'اذْكُرْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَنْبَطُ مِنَ الآيَاتِ.',
    malayQuestion:
      "Sebutkan dua sahaja pengajaran yang diistinbatkan daripada ayat-ayat Surah al-Mu'minun 23:17–20 (m.s. 23).",
    modelAnswerArabic:
      '(١) تُثْبِتُ الآيَاتُ كَمَالَ عِلْمِ اللّٰهِ تَعَالَى وَحِكْمَتِهِ (عَلِيْمٌ حَكِيْمٌ)؛ (٢) إِنْزَالُ المَطَرِ نِعْمَةٌ عَظِيْمَةٌ يَجِبُ شُكْرُهَا وَتَقْدِيْرُهَا دُوْنَ إِسْرَافٍ، مَعَ الإِقْرَارِ بِأَنَّ شَجَرَةَ الزَّيْتُوْنِ شَجَرَةٌ مُبَارَكَةٌ أَصْلُهَا بِطُوْرِ سَيْنَاءَ.',
    modelAnswerMalay:
      '(1) Ayat membuktikan Allah bersifat sempurna ilmu dan kebijaksanaan-Nya (Alim Hakim); (2) Penurunan air hujan ialah nikmat agung yang wajib disyukuri dan dihargai tanpa pembaziran (di samping pohon zaitun sebagai pohon berkat yang asal tumbuhnya di Gunung Tur Sina).',
    keyPoints: [
      'Allah bersifat sempurna ilmu dan kebijaksanaan-Nya (Alim Hakim)',
      'Hujan ialah nikmat agung yang wajib disyukuri dan dijaga tanpa pembaziran',
    ],
  },

  // =========================================================================
  // TOPIK 07: طاقة البحار (m.s. 26 — 4 soalan أ–د)
  // =========================================================================
  {
    id: 'tafsir-ex-7-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    questionNumber: 'Topik 07 · Soalan أ (m.s. 26)',
    arabicQuestion:
      'اشْرَحِ الكَلِمَاتِ الآتِيَةَ: سَخَّرَ لَكُمُ – لِتَجْرِيَ الفُلْكُ – يَتَفَكَّرُوْنَ – أَيَّامَ اللّٰهِ',
    malayQuestion:
      'Huraikan maksud perkataan Arab berikut: Sakhkhara lakum (سَخَّرَ لَكُمُ), Litajriya al-fulk (لِتَجْرِيَ الفُلْكُ), Yatafakkarun (يَتَفَكَّرُوْنَ), dan Ayyamallah (أَيَّامَ اللّٰهِ).',
    modelAnswerArabic:
      'سَخَّرَ لَكُمُ: ذَلَّلَ وَيَسَّرَ لِمَنَافِعِكُمْ؛ لِتَجْرِيَ الفُلْكُ: لِتَسِيْرَ السُّفُنُ وَالمَرَاكِبُ فِي البَحْرِ؛ يَتَفَكَّرُوْنَ: يَتَأَمَّلُوْنَ وَيَنْظُرُوْنَ بِعُمْقٍ فِي آيَاتِ اللّٰهِ؛ أَيَّامَ اللّٰهِ: أَيَّامَ نِعَمِهِ وَنَصْرِهِ فِي الجَنَّةِ وَعَذَابِهِ وَحِسَابِهِ يَوْمَ القِيَامَةِ.',
    modelAnswerMalay:
      'Sakhkhara lakum bermaksud menundukkan dan memudahkan untuk kegunaan kamu; Litajriya al-fulk bermaksud supaya kapal-kapal dan bahtera dapat belayar di lautan; Yatafakkarun bermaksud mereka memerhati dan merenung dengan mendalam; Ayyamallah bermaksud hari-hari nikmat dan kemenangan di syurga serta hari pembalasan Allah SWT.',
    keyPoints: [
      'سَخَّرَ لَكُمُ = Menundukkan & memudahkan; لِتَجْرِيَ الفُلْكُ = Supaya kapal belayar',
      'يَتَفَكَّرُوْنَ = Memerhati dan merenung dengan mendalam',
      'أَيَّامَ اللّٰهِ = Hari-hari nikmat/kemenangan di syurga serta hari pembalasan Allah',
    ],
  },
  {
    id: 'tafsir-ex-7-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    questionNumber: 'Topik 07 · Soalan ب (m.s. 26)',
    arabicQuestion:
      'فَسِّرْ قَوْلَهُ تَعَالَى: ﴿وَسَخَّرَ لَكُم مَّا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ جَمِيعًا مِّنْهُ﴾',
    malayQuestion:
      'Tafsirkan firman Allah SWT (al-Jathiyah 45:13): "Dan Ia telah memudahkan untuk kamu segala yang ada di langit dan yang ada di bumi, kesemuanya sebagai rahmat daripada-Nya".',
    modelAnswerArabic:
      'أَيْ ذَلَّلَ اللّٰهُ لِمَصْلَحَةِ الإِنْسَانِ وَحَيَاتِهِ كُلَّ مَا فِي السَّمَاوَاتِ مِنَ الشَّمْسِ وَالقَمَرِ وَالنُّجُوْمِ وَالسَّحَابِ، وَكُلَّ مَا فِي الأَرْضِ مِنَ البِحَارِ وَالأَنْهَارِ وَالجِبَالِ وَالنَّبَاتِ وَالأَنْعَامِ وَالمَعَادِنِ؛ وَذٰلِكَ كُلُّهُ فَضْلٌ وَرَحْمَةٌ مِنْهُ تَعَالَى لِكَيْ يَتَفَكَّرَ العُقَلَاءُ وَيَشْكُرُوْهُ.',
    modelAnswerMalay:
      'Allah menundukkan demi maslahat kehidupan manusia seluruh makhluk di langit — seperti matahari, bulan, bintang dan awan — serta seluruh isi bumi — seperti lautan, sungai, gunung-ganang, tumbuhan, haiwan ternakan dan galian. Kesemuanya adalah anugerah rahmat daripada Allah supaya golongan yang berfikir merenung kebesaran-Nya dan bersyukur.',
    keyPoints: [
      'Penundukan makhluk langit (matahari, bulan, bintang) & bumi (laut, gunung, tumbuhan, galian)',
      'Kesemuanya adalah rahmat dan kurniaan Allah bagi kaum yang berfikir',
    ],
  },
  {
    id: 'tafsir-ex-7-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    questionNumber: 'Topik 07 · Soalan ج (m.s. 26)',
    arabicQuestion:
      'مَا هُوَ الإِعْجَازُ العِلْمِيُّ فِي قَوْلِهِ تَعَالَى: ﴿اللَّهُ الَّذِي سَخَّرَ لَكُمُ الْبَحْرَ لِتَجْرِيَ الْفُلْكُ فِيهِ بِأَمْرِهِ﴾',
    malayQuestion:
      "Apakah I'jaz 'Ilmi (kemukjizatan sains) dalam firman Allah SWT (al-Jathiyah 45:12): \"Allah yang memudahkan laut bagi kegunaan kamu, supaya kapal-kapal belayar padanya dengan perintah-Nya\"?",
    modelAnswerArabic:
      'يَتَجَلَّى الإِعْجَازُ العِلْمِيُّ فِي «قَانُوْنِ الدَّفْعِ نَحْوَ الأَعْلَى» الَّذِي أَوْدَعَهُ اللّٰهُ فِي المَاءِ لِتَطْفُوَ السُّفُنُ العِمْلَاقَةُ، وَفِي ثَرْوَةِ البِحَارِ العَظِيْمَةِ؛ إِذْ تَحْتَوِي عَلَى ٨٥ عُنْصُرًا طَبِيْعِيًّا، وَفِي كُلِّ ١ كِيْلُوْمِتْرٍ مُكَعَّبٍ مِنْ مَاءِ البَحْرِ ١.٥ مِلْيُوْنِ طَنٍّ مِنَ المَنْغَنِيْزِ وَ١٧ كِيْلُوْغِرَامًا مِنَ الذَّهَبِ، مَعَ ١١ تَيَّارًا دَافِئًا تَعْدِلُ مَنَاخَ الأَقْطَابِ، وَ١٥ أَلْفَ بُرْكَانٍ فِي القَاعِ، وَسِلْسِلَةٍ جَبَلِيَّةٍ تَحْتَ المَاءِ بِطُوْلِ ٦٠ أَلْفَ كِيْلُوْمِتْرٍ.',
    modelAnswerMalay:
      "Kemukjizatan sains terzahir pada hukum \"Qanun al-Daf' nahwa al-a'la\" (daya apungan ke atas) yang membolehkan kapal besi gergasi belayar di lautan, serta kekayaan oseanografi: air laut mengandungi 85 unsur kimia semula jadi, setiap 1 km³ menyimpan 1.5 juta tan mangan dan 17 kg emas, terdapat 11 arus panas pengimbang iklim kutub, 15,000 gunung berapi dasar laut, dan banjaran gunung bawah laut sepanjang 60,000 km.",
    keyPoints: [
      "قَانُوْنُ الدَّفْعِ نَحْوَ الأَعْلَى (hukum daya apungan ke atas) bagi pelayaran kapal",
      '85 unsur kimia, 1.5 juta tan mangan & 17 kg emas per 1 km³ air laut',
      '11 arus panas, 15,000 gunung berapi dasar laut & 60,000 km banjaran bawah laut',
    ],
  },
  {
    id: 'tafsir-ex-7-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    questionNumber: 'Topik 07 · Soalan د (m.s. 26)',
    arabicQuestion:
      'اذْكُرْ ثَلَاثَةً فَقَطْ مِمَّا يُسْتَنْبَطُ مِنَ الآيَاتِ.',
    malayQuestion:
      'Sebutkan tiga sahaja perkara yang diistinbatkan daripada ayat-ayat Surah al-Jathiyah 45:12–15.',
    modelAnswerArabic:
      '(١) شُكْرُ اللّٰهِ تَعَالَى عَلَى نِعْمَةِ تَسْخِيْرِ البِحَارِ وَثَرَوَاتِهَا وَحِفْظُ بِيْئَتِهَا؛ (٢) الِاهْتِمَامُ بِالعُلُوْمِ البَحْرِيَّةِ وَالفِيْزِيَاءِ لِتَحْقِيْقِ الِانْتِفَاعِ الرَّشِيْدِ؛ (٣) التَّحَلِّي بِالصَّفْحِ وَالعَفْوِ عَنْ أَذَى الجَاهِلِيْنَ مَعَ الإِيْمَانِ بِعَدَالَةِ الجَزَاءِ يَوْمَ القِيَامَةِ.',
    modelAnswerMalay:
      '(1) Memanfaatkan sumber laut dengan penuh kesyukuran tanpa merosakkan ekosistem marin; (2) Menghayati disiplin ilmu fizik dan oseanografi sebagai wasilah membangunkan tamadun maritim umat Islam; (3) Bersikap pemaaf dan berhikmah terhadap provokasi serta meyakini keadilan balasan amal pada hari akhirat.',
    keyPoints: [
      'Mensyukuri nikmat lautan dan memelihara ekosistemnya',
      'Menguasai ilmu fizik dan sains marin untuk manfaat ummah',
      'Sifat pemaaf sambil yakin kepada balasan amal di akhirat',
    ],
  },

  // =========================================================================
  // TOPIK 08: البرق وقوته (m.s. 30 — 4 soalan أ–د)
  // =========================================================================
  {
    id: 'tafsir-ex-8-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    questionNumber: 'Topik 08 · Soalan أ (m.s. 30)',
    arabicQuestion:
      'هَاتِ مَعَانِي المُفْرَدَاتِ الآتِيَةِ: البَرْق – الرَّعْد – الصَّوَاعِق – المَحَال',
    malayQuestion:
      "Nyatakan maksud perkataan Arab berikut: Al-Barq (البَرْق), Al-Ra'd (الرَّعْد), Al-Sawa'iq (الصَّوَاعِق), dan Al-Mahal (المَحَال).",
    modelAnswerArabic:
      'البَرْق: الضَّوْءُ اللَّامِعُ الَّذِي يَخْرُجُ عِنْدَ تَجَمُّعِ السَّحَابِ وَنُزُوْلِ المَطَرِ؛ الرَّعْد: الصَّوْتُ الشَّدِيْدُ الَّذِي يُسْمَعُ مِنَ السَّحَابِ؛ الصَّوَاعِق: جَمْعُ صَاعِقَةٍ وَهِيَ نَارُ البَرْقِ المُهْلِكَةُ الَّتِي تَنْزِلُ مَعَ الرَّعْدِ الشَّدِيْدِ؛ المَحَال: الحِيْلَةُ وَالقُوَّةُ وَالكَيْدُ وَالتَّدْبِيْرُ الشَّدِيْدُ.',
    modelAnswerMalay:
      "Al-Barq bermaksud kilauan cahaya yang memancar ketika awan berkumpul dan turun hujan; Al-Ra'd bermaksud bunyi dentuman guruh dari awan; Al-Sawa'iq (jamak sa'iqah) bermaksud api petir dahsyat yang menyambar ketika guruh berdentum; Al-Mahal bermaksud kekuatan, perencanaan dan pembalasan Allah yang amat keras.",
    keyPoints: [
      'البَرْق = Kilauan cahaya di awan; الرَّعْد = Bunyi dentuman guruh',
      'الصَّوَاعِق = Api petir dahsyat yang menyambar; المَحَال = Kekuatan & pembalasan yang keras',
    ],
  },
  {
    id: 'tafsir-ex-8-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    questionNumber: 'Topik 08 · Soalan ب (m.s. 30)',
    arabicQuestion:
      'فَسِّرْ قَوْلَهُ تَعَالَى: ﴿وَيُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ﴾',
    malayQuestion:
      "Tafsirkan firman Allah SWT (al-Ra'd 13:13): \"Dan guruh bertasbih dengan memuji-Nya, demikian pula para malaikat kerana takut kepada-Nya\".",
    modelAnswerArabic:
      'أَيْ يُنَزِّهُ الرَّعْدُ (أَوِ المَلَكُ المُوَكَّلُ بِالسَّحَابِ، وَقِيْلَ صَوْتُهُ الدَّالُّ عَلَى عَظَمَتِهِ) اللّٰهَ تَعَالَى وَيَحْمَدُهُ، وَكَذٰلِكَ تُسَبِّحُ المَلَائِكَةُ بِحَمْدِ اللّٰهِ وَتُعَظِّمُهُ خَشْيَةً وَإِجْلَالًا لِجَبَرُوْتِهِ وَعَظَمَتِهِ.',
    modelAnswerMalay:
      'Guruh — sama ada malaikat yang ditugaskan menggerakkan awan mahupun suara dentuman guruh itu sendiri sebagai bukti keagungan Pencipta — sentiasa bertasbih menyucikan Allah serta memuji-Nya, demikian juga para malaikat bertasbih dengan penuh rasa gerun dan takzim terhadap kehebatan Allah SWT.',
    keyPoints: [
      'Tasbih guruh (atau malaikat penjaga awan) memuji dan menyucikan Allah',
      'Para malaikat bertasbih kerana rasa takut dan takzim akan keagungan-Nya',
    ],
  },
  {
    id: 'tafsir-ex-8-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    questionNumber: 'Topik 08 · Soalan ج (m.s. 30)',
    arabicQuestion:
      'اذْكُرِ الإِعْجَازَ العِلْمِيَّ مِنْ قَوْلِهِ تَعَالَى: ﴿هُوَ الَّذِي يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا وَيُنشِئُ السَّحَابَ الثِّقَالَ﴾',
    malayQuestion:
      "Nyatakan I'jaz 'Ilmi (kemukjizatan sains) daripada firman Allah SWT (al-Ra'd 13:12): \"Dialah yang memperlihatkan kilat kepada kamu, untuk menakutkan dan memberi harapan, dan Ia menjadikan awan yang berat\".",
    modelAnswerArabic:
      'أَثْبَتَتِ الفِيْزِيَاءُ الحَدِيْثَةُ حَقِيْقَةَ الكَهْرَبَاءِ الجَوِّيَّةِ فِي البَرْقِ وَالصَّوَاعِقِ؛ إِذْ تَبْلُغُ القُوَّةُ الضَّوْئِيَّةُ النَّاتِجَةُ عَنِ البَرْقِ نَحْوَ خَمْسِيْنَ مِلْيُوْنَ وَاط (٥٠,٠٠٠,٠٠٠ Watt)، وَتَبْعَثُ وَمَضَاتُهُ مَوْجَاتٍ كَهْرُوْمِغْنَاطِيْسِيَّةً قَدْ تُعَطِّلُ الآلَاتِ الإِلِكْتُرُوْنِيَّةَ وَالشَّبَكَاتِ الكَهْرَبَائِيَّةَ فِي دَائِرَةٍ قُطْرُهَا كِيْلُوْمِتْرٌ وَاحِدٌ، وَتَقْتُلُ الصَّوَاعِقُ نَحْوَ ٢٠٠ شَخْصٍ سَنَوِيًّا فِي الوِلَايَاتِ المُتَّحِدَةِ، وَفِي خِلَالِ جُزْءٍ مِنَ المِلْيُوْنِ مِنَ الثَّانِيَةِ تَرْتَفِعُ حَرَارَةُ مَكَانِ البَرْقِ إِلَى ٢٧,٠٠٠ دَرَجَةٍ مِئَوِيَّةٍ.',
    modelAnswerMalay:
      'Fizik moden membuktikan dahsyatnya tenaga elektrik dalam kilat: kuasa cahayanya mencecah sekitar 50 juta watt, gelombang elektromagnetiknya mampu mengganggu peralatan elektronik dan grid elektrik dalam bulatan berdiameter 1 km, panahan petir mengorbankan sekitar 200 orang setahun di Amerika Syarikat, dan dalam tempoh sepersejuta saat sahaja suhu di tempat berlakunya kilat melonjak hingga 27,000°C.',
    keyPoints: [
      'Kuasa cahaya kilat 50 juta watt & gangguan elektromagnet dalam bulatan berdiameter 1 km',
      'Kira-kira 200 kematian setahun akibat panahan petir di Amerika Syarikat',
      'Suhu melonjak ke 27,000°C dalam tempoh sepersejuta saat',
    ],
  },
  {
    id: 'tafsir-ex-8-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    questionNumber: 'Topik 08 · Soalan د (m.s. 30)',
    arabicQuestion:
      'اسْتَخْرِجْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَنْبَطُ مِنَ الآيَاتِ.',
    malayQuestion:
      "Keluarkan dua sahaja pengajaran yang diistinbatkan daripada ayat-ayat Surah al-Ra'd 13:12–14 (m.s. 29).",
    modelAnswerArabic:
      '(١) إِثْبَاتُ كَمَالِ قُدْرَةِ اللّٰهِ تَعَالَى مِنْ خِلَالِ ظَوَاهِرِ البَرْقِ وَالسَّحَابِ الثِّقَالِ وَالرَّعْدِ وَالصَّوَاعِقِ؛ (٢) أَنَّ جَمِيْعَ المَخْلُوْقَاتِ مِنَ الإِنْسَانِ وَالحَيَوَانِ وَالنَّبَاتِ وَالجَمَادِ وَالجِنِّ وَالمَلَائِكَةِ تُسَبِّحُ بِحَمْدِ اللّٰهِ، وَأَنَّ دُعَاءَ الأَصْنَامِ غَيْرُ مُسْتَجَابٍ لِأَنَّ مَا فِي السَّمَاوَاتِ وَالأَرْضِ يُسَبِّحُ لِلّٰهِ وَحْدَهُ.',
    modelAnswerMalay:
      '(1) Menyatakan kesempurnaan kudrat Allah melalui kejadian kilat, awan berat, guruh dan petir; (2) Semua makhluk (insan, haiwan, tumbuhan, objek beku, jin dan malaikat) bertasbih memuji Allah — manakala sembahan selain Allah yang dipuja golongan kafir tidak mampu menunaikan sebarang hajat.',
    keyPoints: [
      'Kesempurnaan kudrat Allah melalui fenomena kilat, awan berat, guruh dan petir',
      'Semua makhluk bertasbih kepada Allah dan kesia-siaan berdoa kepada berhala',
    ],
  },

  // =========================================================================
  // TOPIK 09: جريان الشمس (m.s. 34 — 4 soalan أ–د)
  // =========================================================================
  {
    id: 'tafsir-ex-9-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    questionNumber: 'Topik 09 · Soalan أ (m.s. 34)',
    arabicQuestion:
      'هَاتِ مَعَانِي الكَلِمَاتِ الآتِيَةِ: تَجْرِي – العَلِيْمُ – يَسْبَحُوْنَ – سَابِقُ النَّهَارِ',
    malayQuestion:
      "Nyatakan maksud perkataan Arab berikut: Tajri (تَجْرِي), Al-'Alim (العَلِيْمُ), Yasbahun (يَسْبَحُوْنَ), dan Sabiqu al-nahar (سَابِقُ النَّهَارِ).",
    modelAnswerArabic:
      'تَجْرِي: تَسِيْرُ وَتَتَحَرَّكُ بِسُرْعَةٍ مُنْتَظِمَةٍ؛ العَلِيْمُ: الَّذِي يَعْلَمُ كُلَّ المَعْلُوْمَاتِ وَيُحِيْطُ عِلْمُهُ بِكُلِّ شَيْءٍ؛ يَسْبَحُوْنَ: يَدُوْرُوْنَ وَيَسِيْرُوْنَ فِي مَدَارَاتِهِمْ بِسُهُوْلَةٍ وَيُسْرٍ؛ سَابِقُ النَّهَارِ: يَتَقَدَّمُ عَلَى آيَةِ النَّهَارِ (الشَّمْسِ) فَيُخَالِفُ نِظَامَ التَّعَاقُبِ.',
    modelAnswerMalay:
      "Tajri bermaksud berlari atau bergerak pantas dengan teratur; Al-'Alim bermaksud Yang Maha Meliputi ilmu-Nya terhadap segala maklumat; Yasbahun bermaksud berputar dan beredar dalam orbitnya dengan mudah; Sabiqu al-nahar bermaksud mendahului tanda siang (iaitu matahari).",
    keyPoints: [
      "تَجْرِي = Bergerak pantas teratur; العَلِيْمُ = Maha Meliputi ilmu-Nya",
      'يَسْبَحُوْنَ = Berputar dan beredar dalam orbit dengan mudah',
      'سَابِقُ النَّهَارِ = Mendahului tanda siang (iaitu matahari)',
    ],
  },
  {
    id: 'tafsir-ex-9-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    questionNumber: 'Topik 09 · Soalan ب (m.s. 34)',
    arabicQuestion:
      'مَا المَقْصُوْدُ بِقَوْلِهِ تَعَالَى: ﴿وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ﴾',
    malayQuestion:
      'Apakah maksud firman Allah SWT (Yasin 36:38): "Dan matahari itu beredar menuju ke tempat penetapannya; demikian itulah ketetapan Tuhan Yang Maha Perkasa lagi Maha Mengetahui"?',
    modelAnswerArabic:
      'المَقْصُوْدُ أَنَّ الشَّمْسَ لَيْسَتْ ثَابِتَةً، بَلْ تَتَحَرَّكُ وَتَدُوْرُ فِي مَدَارِهَا المُحَدَّدِ بِأَمْرِ اللّٰهِ وَتَقْدِيْرِهِ الدَّقِيْقِ نَحْوَ مُسْتَقَرِّهَا؛ فَقَدْ كَشَفَتِ المَرَاصِدُ الحَدِيْثَةُ أَنَّهَا تَجْرِي بِسُرْعَةِ ١٩ كم/ث نَحْوَ بُرْجِ هِرَقْلَ قُرْبَ نَجْمِ النَّسْرِ الوَاقِعِ (Vega)، وَتَدُوْرُ حَوْلَ مَرْكَزِ دَرْبِ التَّبَّانَةِ بِسُرْعَةِ ٢٣٠ كم/ث، وَتَنْدَفِعُ مَعَ المَجَرَّةِ بِسُرْعَةِ ٦٠٠ كم/ث نَحْوَ الجَاذِبِ العَظِيْمِ.',
    modelAnswerMalay:
      'Maksudnya matahari tidak pegun, sebaliknya sentiasa beredar dalam laluannya menuju destinasi penetapannya hasil takdir Tuhan Yang Maha Perkasa lagi Maha Mengetahui. Astronomi moden membuktikan matahari bergerak dalam tiga gerakan: 19 km/s ke arah bintang Vega (buruj Hercules), 230 km/s mengorbit pusat Bima Sakti (>225 juta tahun per pusingan) secara beralun, dan 600 km/s bersama galaksi menuju The Great Attractor.',
    keyPoints: [
      'Matahari aktif beredar menuju destinasinya menurut takdir Allah Yang Maha Perkasa lagi Maha Mengetahui',
      'Halaju kosmik: 19 km/s ke arah Vega, 230 km/s mengelilingi Bima Sakti, dan 600 km/s ke Great Attractor',
    ],
  },
  {
    id: 'tafsir-ex-9-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    questionNumber: 'Topik 09 · Soalan ج (m.s. 34)',
    arabicQuestion:
      'مَا المُرَادُ بِـ «لِمُسْتَقَرٍّ لَّهَا»؟',
    malayQuestion:
      'Apakah yang dimaksudkan dengan ungkapan "limustaqarrin laha" (لِمُسْتَقَرٍّ لَّهَا) dalam ayat 38 Surah Yasin?',
    modelAnswerArabic:
      'ذَكَرَ العُلَمَاءُ مَعْنَيَيْنِ لِـ«مُسْتَقَرٍّ لَهَا»: (١) مَكَانُ سُجُوْدِهَا تَحْتَ العَرْشِ حَيْثُ تَسْتَأْذِنُ رَبَّهَا كَمَا فِي حَدِيْثِ أَبِي ذَرٍّ رَضِيَ اللّٰهُ عَنْهُ؛ (٢) نِهَايَةُ أَجَلِ سَيْرِهَا وَوَقْتُ انْقِضَائِهِ عِنْدَ قِيَامِ السَّاعَةِ، وَيُوافِقُهُ فَلَكِيًّا اتِّجَاهُ الشَّمْسِ نَحْوَ النُّقْطَةِ المُسَمَّاةِ «مُسْتَقَرَّ الشَّمْسِ» (Solar Apex) قُرْبَ نَجْمِ النَّسْرِ الوَاقِعِ (Vega).',
    modelAnswerMalay:
      'Para ulama menyatakan dua tafsiran bagi «mustaqarr» matahari: (1) tempat sujudnya di bawah Arasy yang menghadap bumi mengikut hadis riwayat Abu Zar RA; dan (2) batas akhir perjalanannya apabila berlakunya Hari Kiamat — yang turut selari dari sudut falak dengan titik hala tuju matahari (Solar Apex) berhampiran bintang Vega.',
    keyPoints: [
      'Tafsiran 1: Tempat sujud matahari di bawah Arasy mengikut hadis Abu Zar RA',
      'Tafsiran 2: Batas akhir perjalanannya pada Hari Kiamat (selari dengan konsep Solar Apex berhampiran Vega)',
    ],
  },
  {
    id: 'tafsir-ex-9-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    questionNumber: 'Topik 09 · Soalan د (m.s. 34)',
    arabicQuestion:
      'اذْكُرْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَفَادُ مِنَ الآيَاتِ.',
    malayQuestion:
      'Sebutkan dua sahaja faedah/pengajaran yang diambil daripada ayat-ayat Surah Yasin 36:38–40 (m.s. 33–34).',
    modelAnswerArabic:
      '(١) إِثْبَاتُ جَرَيَانِ الشَّمْسِ الدَّائِمِ فِي مَدَارِهَا بِقُدْرَةِ اللّٰهِ تَعَالَى وَتَقْدِيْرِهِ؛ (٢) كَمَالُ قُدْرَةِ اللّٰهِ وَجَمَالُ صُنْعِهِ فِي إِضَاءَةِ الشَّمْسِ نَهَارًا وَإِنَارَةِ القَمَرِ لَيْلًا بِمَنَازِلَ مُقَدَّرَةٍ، مَعَ تَفْسِيْرِ «المُسْتَقَرِّ» بِالسُّجُوْدِ تَحْتَ العَرْشِ أَوْ نِهَايَةِ الأَجَلِ يَوْمَ القِيَامَةِ.',
    modelAnswerMalay:
      '(1) Matahari sentiasa beredar pada laluan terarah dalam orbitnya dengan kekuasaan Allah Taala; (2) Kekuasaan serta keindahan cahaya matahari pada waktu siang dan kekuasaan bulan pada waktu malam melalui 28 manzil saling melengkapi sebagai tanda keagungan Allah.',
    keyPoints: [
      'Matahari sentiasa beredar pada laluan terarah dengan kekuasaan Allah Taala',
      'Keindahan saling lengkap antara cahaya matahari siang dan 28 fasa bulan pada malam hari',
    ],
  },

  // =========================================================================
  // TOPIK 10: العروج إلى السماء (m.s. 38 — 4 soalan أ–د)
  // =========================================================================
  {
    id: 'tafsir-ex-10-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    questionNumber: 'Topik 10 · Soalan أ (m.s. 38)',
    arabicQuestion:
      'اذْكُرْ مَعَانِي المُفْرَدَاتِ الآتِيَةِ: الحَكِيْمُ – الخَبِيْرُ – مَا يَلِجُ فِي الأَرْضِ – وَمَا يَعْرُجُ',
    malayQuestion:
      "Sebutkan maksud perkataan Arab berikut: Al-Hakim (الحَكِيْمُ), Al-Khabir (الخَبِيْرُ), Ma yaliju fil-ard (مَا يَلِجُ فِي الأَرْضِ), dan Wa ma ya'ruju (وَمَا يَعْرُجُ).",
    modelAnswerArabic:
      'الحَكِيْمُ: المُتْقِنُ لِأَفْعَالِهِ وَأَقْوَالِهِ وَتَدْبِيْرِهِ؛ الخَبِيْرُ: العَالِمُ بِبَوَاطِنِ الأُمُوْرِ وَأَحْوَالِ عِبَادِهِ؛ مَا يَلِجُ فِي الأَرْضِ: مَا يَدْخُلُ فِيْهَا كَالمَطَرِ وَالبُذُوْرِ وَالمَوْتَى؛ وَمَا يَعْرُجُ: مَا يَصْعَدُ فِي مَسَارٍ مُنْحَنٍ إِلَى السَّمَاءِ مِنَ المَلَائِكَةِ وَالأَعْمَالِ الصَّالِحَةِ وَالأَرْوَاحِ.',
    modelAnswerMalay:
      "Al-Hakim bermaksud Yang Maha Bijaksana dalam segala perbuatan dan ketetapan-Nya; Al-Khabir bermaksud Yang Maha Mengetahui secara mendalam keadaan hamba-Nya; Ma yaliju fil-ard bermaksud segala yang masuk ke dalam bumi seperti air hujan dan biji benih; Wa ma ya'ruju bermaksud segala yang naik melengkung ke langit terdiri daripada para malaikat dan amalan.",
    keyPoints: [
      'الحَكِيْمُ = Maha Bijaksana; الخَبِيْرُ = Maha Mengetahui secara mendalam',
      'مَا يَلِجُ فِي الأَرْضِ = Yang masuk ke dalam bumi (hujan, benih, jenazah)',
      'وَمَا يَعْرُجُ = Yang naik melengkung ke langit (malaikat, doa, amal soleh)',
    ],
  },
  {
    id: 'tafsir-ex-10-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    questionNumber: 'Topik 10 · Soalan ب (m.s. 38)',
    arabicQuestion:
      'فَسِّرْ قَوْلَهُ تَعَالَى: ﴿يَعْلَمُ مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا﴾',
    malayQuestion:
      "Tafsirkan firman Allah SWT (Saba' 34:2): \"Ia mengetahui apa yang masuk ke dalam bumi serta apa yang keluar daripadanya\".",
    modelAnswerArabic:
      'أَيْ يُحِيْطُ عِلْمُ اللّٰهِ تَعَالَى بِكُلِّ قَطْرَةِ مَطَرٍ أَوْ بَذْرَةٍ أَوْ كَنْزٍ أَوْ مَيِّتٍ يَدْخُلُ فِي جَوْفِ الأَرْضِ، وَبِكُلِّ نَبَاتٍ أَوْ يَنْبُوْعٍ أَوْ مَعْدِنٍ أَوْ بَعْثٍ يَخْرُجُ مِنْهَا، لَا يَخْفَى عَلَيْهِ مِثْقَالُ ذَرَّةٍ فِي السَّمَاوَاتِ وَلَا فِي الأَرْضِ، وَمَعَ هٰذَا العِلْمِ الشَّامِلِ فَهُوَ الرَّحِيْمُ الغَفُوْرُ.',
    modelAnswerMalay:
      'Ilmu Allah SWT meliputi setiap butir perkara yang masuk ke dalam perut bumi seperti titisan hujan, biji benih, harta simpanan dan jasad manusia yang dikebumikan, serta setiap perkara yang keluar daripadanya seperti tumbuhan, mata air, hasil galian dan manusia yang dibangkitkan semula — tiada satu zarah pun tersembunyi daripada pengetahuan-Nya.',
    keyPoints: [
      'Ilmu Allah meliputi apa yang masuk ke bumi (hujan, benih, khazanah, jenazah)',
      'Serta apa yang keluar daripadanya (tumbuhan, mata air, galian, kebangkitan)',
    ],
  },
  {
    id: 'tafsir-ex-10-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    questionNumber: 'Topik 10 · Soalan ج (m.s. 38)',
    arabicQuestion:
      'اشْرَحِ الإِعْجَازَ العِلْمِيَّ مِنَ الآيَاتِ بِاخْتِصَارٍ.',
    malayQuestion:
      "Huraikan secara ringkas I'jaz 'Ilmi (kemukjizatan sains) daripada ayat 1–2 Surah Saba'.",
    modelAnswerArabic:
      'اسْتَعْمَلَ القُرْآنُ فِعْلَ «يَعْرُجُ» بَدَلًا مِنْ «يَصْعَدُ»، لِأَنَّ «العُرُوْجَ» لُغَةً هُوَ السَّيْرُ فِي خَطٍّ مُنْحَنٍ وَمُتَعَرِّجٍ؛ وَقَدْ أَثْبَتَتِ الفِيْزِيَاءُ الحَدِيْثَةُ أَنَّ الأَجْسَامَ وَالصَّوَارِيْخَ وَالأَقْمَارَ الصِّنَاعِيَّةَ لَا تَصْعَدُ فِي الفَضَاءِ بِخَطٍّ مُسْتَقِيْمٍ، بَلْ تَسْلُكُ مَسَارًا مُنْحَنِيًا بِسَبَبِ تَوْزِيْعِ المَادَّةِ وَالطَّاقَةِ وَقُوَى الجَاذِبِيَّةِ وَالطَّرْدِ المَرْكَزِيِّ.',
    modelAnswerMalay:
      "Al-Quran memilih kata kerja \"ya'ruju\" dan bukan \"yas'adu\" kerana \"'uruj\" dari sudut bahasa bermaksud naik mengikut lintasan melengkung. Fizik moden mengesahkan bahawa roket, satelit dan cahaya tidak pernah bergerak ke ruang angkasa dalam garis lurus mutlak disebabkan taburan jirim-tenaga serta pengaruh daya graviti dan daya emparan, lalu wajib dilancarkan mengikut trajektori melengkung.",
    keyPoints: [
      "Makna bahasa 'Uruj = pergerakan dalam lintasan melengkung, bukan garis lurus",
      'Graviti, daya emparan & taburan jirim-tenaga melengkungkan laluan roket dan satelit',
    ],
  },
  {
    id: 'tafsir-ex-10-4',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    questionNumber: 'Topik 10 · Soalan د (m.s. 38)',
    arabicQuestion:
      'اسْتَخْرِجْ اثْنَيْنِ فَقَطْ مِمَّا يُسْتَنْبَطُ مِنَ الآيَاتِ الكَرِيْمَةِ.',
    malayQuestion:
      "Keluarkan dua sahaja pengajaran yang diistinbatkan daripada ayat-ayat mulia Surah Saba' 34:1–2.",
    modelAnswerArabic:
      '(١) إِثْبَاتُ شُمُوْلِ عِلْمِ اللّٰهِ الحَكِيْمِ الخَبِيْرِ وَتَدَبُّرُ الإِعْجَازِ اللُّغَوِيِّ وَالعِلْمِيِّ فِي لَفْظِ «يَعْرُجُ»؛ (٢) حُسْنُ الظَّنِّ بِرَحْمَةِ اللّٰهِ وَمَغْفِرَتِهِ (الرَّحِيْمُ الغَفُوْرُ) مَعَ الإِخْلَاصِ فِي العَمَلِ الصَّالِحِ الَّذِي يَعْرُجُ إِلَى السَّمَاءِ.',
    modelAnswerMalay:
      '(1) Menghayati keluasan ilmu Allah Yang Maha Bijaksana dan ketepatan pemilihan istilah sains al-Quran seperti «ya\'ruju»; (2) Sentiasa bersangka baik dengan rahmat serta keampunan Allah (al-Rahim al-Ghafur) sambil memperbanyak amal soleh yang diangkat ke langit.',
    keyPoints: [
      "Keluasan ilmu Allah & ketepatan istilah sains seperti «ya'ruju»",
      'Pengharapan pada rahmat serta keampunan Allah dalam setiap amal soleh dan doa',
    ],
  },
];

export const ALL_TAFSIR_ILMI_FLASHCARDS: Flashcard[] = [
  // Topik 1
  {
    id: 'tafsir-fc-1-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    frontArabic: 'وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُوْنَ شَهْرًا',
    frontHintMalay: 'Berapakah tempoh minimum kehamilan yang disimpulkan oleh Sayyidina Ali RA?',
    backTitleMalay: '6 Bulan (30 bulan - 24 bulan susuan)',
    backExplanationMalay:
      'Apabila jumlah 30 bulan (Al-Ahqaf 46:15) ditolak 2 tahun penuh susuan (Luqman 31:14 & Al-Baqarah 2:233), baki minimum kehamilan ialah 6 bulan.',
    dalilRef: 'Surah Al-Ahqaf 46:15',
  },
  {
    id: 'tafsir-fc-1-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    frontArabic: 'هَرْمُوْنُ البُرُوْلَاكْتِيْن (Prolactin)',
    frontHintMalay: 'Apakah kesan hormon ini kepada ibu yang menyusukan bayi?',
    backTitleMalay: 'Menjarakkan Kehamilan Secara Semula Jadi',
    backExplanationMalay:
      'Rembesan Prolactin semasa menyusu menghalang ovulasi sementara dan melindungi kesihatan ibu termasuk mengurangkan risiko kanser payudara.',
    dalilRef: 'Topik 01 · m.s. 3',
  },
  {
    id: 'tafsir-fc-1-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    frontArabic: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ',
    frontHintMalay: 'Apakah maksud «أَوْزِعْنِي» pada usia kematangan 40 tahun?',
    backTitleMalay: 'Ilhamkan & Berilah Aku Taufik',
    backExplanationMalay:
      'Doa yang diajar al-Quran apabila insan mencapai puncak akal pada umur 40 tahun agar tetap bersyukur, beramal soleh dan mendidik zuriat.',
    dalilRef: 'Surah Al-Ahqaf 46:15',
  },
  // Topik 2
  {
    id: 'tafsir-fc-2-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    frontArabic: 'قَرَارٍ مَكِيْنٍ',
    frontHintMalay: 'Merujuk kepada organ manakah istilah al-Quran ini?',
    backTitleMalay: 'Rahim Ibu yang Kukuh & Terlindung',
    backExplanationMalay:
      'Terletak jauh di bahagian dalam pelvis, dikelilingi tulang punggung, otot dan ligamen untuk melindungi janin daripada hentakan luar.',
    dalilRef: "Surah Al-Mu'minun 23:13",
  },
  {
    id: 'tafsir-fc-2-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    frontArabic: 'فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا',
    frontHintMalay: 'Lapisan janin manakah yang membentuk tulang dahulu sebelum otot?',
    backTitleMalay: 'Lapisan Tengah (Mesoderm)',
    backExplanationMalay:
      'Dalam embriologi, tulang rawan dan alur tulang belakang terbentuk dahulu daripada lapisan tengah (mesoderm) sebelum sel-sel otot membalutinya.',
    dalilRef: "Surah Al-Mu'minun 23:14",
  },
  {
    id: 'tafsir-fc-2-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    frontArabic: 'فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ',
    frontHintMalay: 'Sahabat manakah yang ucapannya bertepatan dengan penutup ayat 14 ini?',
    backTitleMalay: 'Sayyidina Umar bin al-Khattab RA',
    backExplanationMalay:
      'Apabila mendengar 7 peringkat kejadian insan, Umar menyebut pujian ini dan wahyu pun turun menyamai ungkapannya (Muwafaqat Umar).',
    dalilRef: 'Sabab Nuzul · m.s. 5',
  },
  // Topik 3
  {
    id: 'tafsir-fc-3-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    frontArabic: 'لِلسَّائِلِ وَالْمَحْرُومِ',
    frontHintMalay: 'Apakah perbezaan antara al-Sa\'il dengan al-Mahrum?',
    backTitleMalay: 'Meminta Bantuan vs Menjaga Maruah',
    backExplanationMalay:
      'Al-Sa\'il ialah orang miskin yang meminta bantuan; al-Mahrum ialah orang susah yang menahan diri daripada meminta sehingga disangka berkecukupan.',
    dalilRef: 'Surah Al-Dhariyat 51:19',
  },
  {
    id: 'tafsir-fc-3-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    frontArabic: 'وَمَطْرَدَةٌ لِلدَّاءِ عَنِ الجَسَدِ',
    frontHintMalay: 'Bagaimanakah Qiyamullail menjaga jantung semasa tidur REM?',
    backTitleMalay: 'Memutuskan Lonjakan Tekanan Darah Malam',
    backExplanationMalay:
      'Bangun berwuduk dan bersolat memutuskan fasa tidur bermimpi (REM) yang panjang dan mengurangkan risiko strok atau serangan jantung waktu subuh.',
    dalilRef: 'Hadis Tirmidhi · m.s. 10',
  },
  {
    id: 'tafsir-fc-3-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    frontArabic: 'الْإِفْرَازَاتُ الحَمْضِيَّةُ (HCl)',
    frontHintMalay: 'Mengapakah bangun tahajud dan bersahur menjaga kesihatan perut?',
    backTitleMalay: 'Mencegah Hakisan Asid & Ulser Perut',
    backExplanationMalay:
      'Perembesan asid hidroklorik (HCl) memuncak di tengah malam; gerakan bangun solat mengurangkan kesan hakisan asid pada dinding perut kosong.',
    dalilRef: 'Topik 03 · m.s. 11',
  },
  // Topik 4
  {
    id: 'tafsir-fc-4-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    frontArabic: 'حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ',
    frontHintMalay: 'Apakah beza dua lafaz bersuci dalam Surah al-Baqarah 2:222?',
    backTitleMalay: 'Berhenti Darah vs Mandi Wajib',
    backExplanationMalay:
      'Yathurna = darah haid berhenti keluar sepenuhnya; Tatahhurna = telah selesai mandi wajib membersihkan diri sebelum dibolehkan jimak.',
    dalilRef: 'Surah Al-Baqarah 2:222',
  },
  {
    id: 'tafsir-fc-4-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    frontArabic: 'اصْنَعُوْا كُلَّ شَيْءٍ إِلَّا النِّكَاحَ',
    frontHintMalay: 'Apakah adat kaum Yahudi yang dibatalkan oleh hadis ini?',
    backTitleMalay: 'Adat Mengasingkan Wanita Haid',
    backExplanationMalay:
      'Yahudi Madinah enggan makan bersama atau tinggal serumah dengan isteri yang haid; Islam hanya melarang persetubuhan demi kebajikan bersama.',
    dalilRef: 'Hadis Muslim · m.s. 12',
  },
  {
    id: 'tafsir-fc-4-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    frontArabic: 'نِسَاؤُكُمْ حَرْثٌ لَّكُمْ',
    frontHintMalay: 'Apakah batas syariat yang ditegaskan daripada ungkapan ini?',
    backTitleMalay: 'Hanya Qubul yang Halal, Haram Dubur',
    backExplanationMalay:
      'Harth bermaksud tempat menyemai benih zuriat (qubul); mendatangi isteri melalui dubur adalah dosa besar yang diharamkan secara mutlak.',
    dalilRef: 'Surah Al-Baqarah 2:223',
  },
  // Topik 5
  {
    id: 'tafsir-fc-5-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    frontArabic: 'يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ',
    frontHintMalay: 'Apakah isyarat astronomi dalam perkataan «يُكَوِّرُ»?',
    backTitleMalay: 'Bumi Sfera & Berputar Pada Paksi',
    backExplanationMalay:
      'Takwir bermaksud membalutkan serban di sekeliling kepala yang bulat — menyifatkan malam dan siang melingkari permukaan bumi yang bulat.',
    dalilRef: 'Surah Al-Zumar 39:5',
  },
  {
    id: 'tafsir-fc-5-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    frontArabic: 'فِي ظُلُمَاتٍ ثَلَاثٍ',
    frontHintMalay: 'Sebutkan tiga lapisan kegelapan janin menurut Prof. Keith Moore.',
    backTitleMalay: 'Dinding Perut, Rahim & Selaput Janin',
    backExplanationMalay:
      'Terdiri daripada: (1) dinding abdomen, (2) dinding uterus, dan (3) selaput plasenta janin (Amnion, Chorion dan Decidua).',
    dalilRef: 'Surah Al-Zumar 39:6',
  },
  {
    id: 'tafsir-fc-5-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    frontArabic: 'ثَمَانِيَةَ أَزْوَاجٍ',
    frontHintMalay: 'Apakah empat jenis haiwan ternakan yang dimaksudkan (4x2=8)?',
    backTitleMalay: 'Unta, Lembu, Biri-Biri & Kambing',
    backExplanationMalay:
      'Merujuk kepada pasangan jantan dan betina bagi keempat-empat ternakan halal utama (al-an\'am) yang disebut terperinci dalam Surah al-An\'am.',
    dalilRef: 'Surah Al-Zumar 39:6',
  },
  // Topik 6
  {
    id: 'tafsir-fc-6-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    frontArabic: 'مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ',
    frontHintMalay: 'Saintis manakah membuktikan air sungai berasal daripada hujan pada tahun 1670?',
    backTitleMalay: 'Claude Perrault & Edme Mariotte',
    backExplanationMalay:
      'Mereka mengukur curahan hujan berbanding aliran Sungai Seine dan mengesahkan punca air bawah tanah ialah hujan dari langit.',
    dalilRef: "Surah Al-Mu'minun 23:18",
  },
  {
    id: 'tafsir-fc-6-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    frontArabic: 'سَبْعَ طَرَائِقَ',
    frontHintMalay: 'Apakah makna frasa ini dalam ayat 17 Surah al-Mu\'minun?',
    backTitleMalay: 'Tujuh Lapisan Langit Bertingkat',
    backExplanationMalay:
      'Dinamakan tara\'iq (jalan/tingkatan) kerana setiap lapisan langit berada di atas lapisan yang lain dengan susunan teratur dan menjadi laluan malaikat.',
    dalilRef: "Surah Al-Mu'minun 23:17",
  },
  {
    id: 'tafsir-fc-6-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    frontArabic: 'وَصِبْغٍ لِّلْآكِلِينَ',
    frontHintMalay: 'Apakah maksud frasa berkaitan pohon zaitun Tur Sina ini?',
    backTitleMalay: 'Lauk Pencicah Roti (Minyak Zaitun)',
    backExplanationMalay:
      'Minyak zaitun bukan sekadar sumber cahaya dan ubatan, malah menjadi makanan pencicah roti yang menyelerakan dan menyihatkan.',
    dalilRef: "Surah Al-Mu'minun 23:20",
  },
  // Topik 7
  {
    id: 'tafsir-fc-7-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    frontArabic: 'قَانُوْنُ الدَّفْعِ نَحْوَ الأَعْلَى',
    frontHintMalay: 'Bagaimanakah hukum fizik ini menzahirkan ayat 12 Surah al-Jathiyah?',
    backTitleMalay: 'Daya Apungan Membolehkan Kapal Belayar',
    backExplanationMalay:
      'Air menolak objek ke atas seberat isipadu air yang disesarkan sehingga kapal besi beratus ribu tan terapung dan bergerak dengan izin Allah.',
    dalilRef: 'Surah Al-Jathiyah 45:12',
  },
  {
    id: 'tafsir-fc-7-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    frontArabic: '٨٥ عُنْصُرًا طَبِيْعِيًّا وَ١٧ كغ ذَهَب',
    frontHintMalay: 'Berapakah kandungan mangan dan emas dalam 1 km³ air laut?',
    backTitleMalay: '1.5 Juta Tan Mangan & 17 kg Emas',
    backExplanationMalay:
      'Laut juga menyimpan 85 unsur kimia termasuk garam, iodin, kalsium dan sulfur di samping 11 arus panas dan 15,000 gunung berapi dasar laut.',
    dalilRef: 'Topik 07 · m.s. 25–26',
  },
  {
    id: 'tafsir-fc-7-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    frontArabic: 'لَا يَرْجُونَ أَيَّامَ اللَّهِ',
    frontHintMalay: 'Apakah maksud «أَيَّامَ اللّٰهِ» dalam ayat 14 Surah al-Jathiyah?',
    backTitleMalay: 'Hari-Hari Pembalasan & Azab Allah',
    backExplanationMalay:
      'Orang kafir yang tidak takutkan pembalasan Allah disuruh dihadapi dengan kesabaran oleh orang beriman kerana Allah pasti membalas setiap amal.',
    dalilRef: 'Surah Al-Jathiyah 45:14',
  },
  // Topik 8
  {
    id: 'tafsir-fc-8-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    frontArabic: '٥٠ مِلْيُوْنَ وَاط وَ٢٧,٠٠٠°C',
    frontHintMalay: 'Nyatakan kuasa cahaya kilat, diameter gangguan gelombang dan suhunya.',
    backTitleMalay: '50 Juta Watt · Diameter 1 km · 27,000°C',
    backExplanationMalay:
      'Kilat menghasilkan 50 juta watt, mengganggu elektronik dalam bulatan berdiameter 1 km serta memanaskan udara ke 27,000°C dalam sepersejuta saat.',
    dalilRef: "Surah Al-Ra'd 13:12-13",
  },
  {
    id: 'tafsir-fc-8-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    frontArabic: 'خَوْفًا وَطَمَعًا',
    frontHintMalay: 'Apakah dua emosi manusia apabila melihat pancaran kilat?',
    backTitleMalay: 'Takut Akan Petir & Harap Akan Hujan',
    backExplanationMalay:
      'Mengimbangi antara gerun menghadapi bala panahan halilintar («syadidul mihal») dan pengharapan rahmat hujan yang menyuburkan.',
    dalilRef: "Surah Al-Ra'd 13:12",
  },
  {
    id: 'tafsir-fc-8-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    frontArabic: 'كَبَاسِطِ كَفَّيْهِ إِلَى الْمَاءِ لِيَبْلُغَ فَاهُ',
    frontHintMalay: 'Siapakah yang digambarkan dengan perumpamaan yang mustahil ini?',
    backTitleMalay: 'Doa Penyembah Berhala Selain Allah',
    backExplanationMalay:
      'Memohon pertolongan daripada sembahan yang tidak bernyawa adalah sia-sia ibarat menghulur tangan ke perigi dari jauh mengharap air naik ke mulut.',
    dalilRef: "Surah Al-Ra'd 13:14",
  },
  // Topik 9
  {
    id: 'tafsir-fc-9-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    frontArabic: '١٩ كم/ث · ٢٣٠ كم/ث · ٦٠٠ كم/ث',
    frontHintMalay: 'Apakah tiga kelajuan kosmik peredaran matahari?',
    backTitleMalay: 'Ke Vega · Mengelilingi Bima Sakti · Ke Great Attractor',
    backExplanationMalay:
      '19 km/s ke bintang Vega (Hercules), 230 km/s mengelilingi Bima Sakti (>225 juta tahun pusingan) secara berayun dan 600 km/s ke Great Attractor.',
    dalilRef: 'Surah Yasin 36:38',
  },
  {
    id: 'tafsir-fc-9-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    frontArabic: 'كَالْعُرْجُونِ الْقَدِيمِ',
    frontHintMalay: 'Fasa bulan apakah yang diserupakan dengan tangkai tandan kurma kering ini?',
    backTitleMalay: 'Anak Bulan (Hilal) di Penghujung Bulan Qamariah',
    backExplanationMalay:
      'Selepas melalui 28 manzil daripada purnama, cahaya bulan menyusut hingga nipis, pucat kekuningan dan melengkung seperti tangkai kurma tua.',
    dalilRef: 'Surah Yasin 36:39',
  },
  {
    id: 'tafsir-fc-9-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    frontArabic: 'لِمُسْتَقَرٍّ لَّهَا',
    frontHintMalay: 'Nyatakan dua tafsiran ulama terhadap destinasi matahari ini.',
    backTitleMalay: 'Di Bawah Arasy & Batas Hari Kiamat',
    backExplanationMalay:
      'Pertama, sujud di bawah Arasy setiap malam mengikut hadis Abu Zar RA; kedua, batas akhir perjalanan matahari apabila tibanya Kiamat (atau Solar Apex).',
    dalilRef: 'Surah Yasin 36:38',
  },
  // Topik 10
  {
    id: 'tafsir-fc-10-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    frontArabic: 'وَمَا يَعْرُجُ فِيهَا',
    frontHintMalay: 'Mengapakah al-Quran memilih kalimah «يَعْرُجُ» dan bukan «يَصْعَدُ»?',
    backTitleMalay: 'Gerakan Angkasa Sentiasa Melengkung',
    backExplanationMalay:
      '\'Uruj bermaksud naik dalam lintasan melengkung akibat daya graviti, daya emparan dan taburan jirim — asas pelancaran roket dan satelit.',
    dalilRef: "Surah Saba' 34:2",
  },
  {
    id: 'tafsir-fc-10-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    frontArabic: 'مَا يَلِجُ فِي الْأَرْضِ وَمَا يَخْرُجُ مِنْهَا',
    frontHintMalay: 'Berikan dua contoh bagi benda yang masuk dan keluar dari bumi.',
    backTitleMalay: 'Hujan/Benih/Jenazah vs Tumbuhan/Air/Galian',
    backExplanationMalay:
      'Semua yang masuk menembusi tanah (yaliju) dan segala yang muncul daripadanya (yakhruju) berada di bawah ilmu Allah Yang Maha Khabir.',
    dalilRef: "Surah Saba' 34:2",
  },
  {
    id: 'tafsir-fc-10-3',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    frontArabic: 'وَهُوَ الرَّحِيمُ الْغَفُورُ',
    frontHintMalay: 'Apakah hikmah ayat 2 Surah Saba\' ditutup dengan dua nama Allah ini?',
    backTitleMalay: 'Meluaskan Harapan Rahmat & Keampunan',
    backExplanationMalay:
      'Meskipun Allah mengetahui setiap amal kecil dan besar di langit mahupun di bumi, Dia mengampuni hamba yang bertaubat dengan penuh rahmat.',
    dalilRef: "Surah Saba' 34:2",
  },
];

export const ALL_TAFSIR_ILMI_QUIZZES: QuizQuestion[] = [
  // Topik 1
  {
    id: 'tafsir-q-1-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionMalay:
      'Bagaimanakah Sayyidina Ali RA menyimpulkan tempoh minimum kehamilan ialah 6 bulan berdasarkan Surah al-Ahqaf 46:15 dan Luqman 31:14?',
    questionArabic: 'وَحَمْلُهُ وَفِصَالُهُ ثَلَاثُونَ شَهْرًا',
    options: [
      'Menolak tempoh penyusuan 24 bulan (2 tahun) daripada jumlah 30 bulan',
      'Membahagikan 30 bulan kepada 5 fasa janin',
      'Menolak usia 40 tahun daripada tempoh dua tahun',
      'Menambah 3 bulan iddah dengan 3 bulan kelahiran',
    ],
    correctIndex: 0,
    explanationMalay:
      'Surah al-Ahqaf 46:15 menyebut jumlah hamil dan susuan ialah 30 bulan, manakala Luqman 31:14 dan al-Baqarah 2:233 menyebut susuan sempurna ialah 2 tahun (24 bulan). Baki 30 - 24 = 6 bulan.',
  },
  {
    id: 'tafsir-q-1-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 1,
    questionMalay:
      'Apakah fungsi hormon Prolactin yang dirembeskan secara semula jadi semasa ibu menyusukan bayinya?',
    options: [
      'Meningkatkan risiko tekanan darah rendah secara kekal',
      'Mengatur jarak kehamilan secara semula jadi dan membantu mencegah kanser payudara',
      'Menggantikan keperluan air mineral bagi kanak-kanak berumur 10 tahun',
      'Menghentikan pertumbuhan tulang bayi selepas 6 bulan',
    ],
    correctIndex: 1,
    explanationMalay:
      'Hormon Prolactin menjarakkan kehamilan secara tabii serta membantu mengurangkan risiko kanser payudara di samping merangsang penghasilan susu.',
  },
  // Topik 2
  {
    id: 'tafsir-q-2-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionMalay:
      'Dalam embriologi moden, daripada lapisan tisu manakah tulang rawan dan tulang belakang mula terbentuk pada peringkat mudghah?',
    questionArabic: 'فَخَلَقْنَا الْمُضْغَةَ عِظَامًا',
    options: [
      'Lapisan luar kulit sahaja',
      'Lapisan tengah (Mesoderm)',
      'Lapisan luaran plasenta (Decidua)',
      'Cecair amnion selepas bulan ketujuh',
    ],
    correctIndex: 1,
    explanationMalay:
      'Pada fasa mudghah, lapisan tengah (mesoderm) membentuk struktur tulang rawan dan alur tulang belakang dahulu sebelum dibaluti otot dan daging.',
  },
  {
    id: 'tafsir-q-2-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 2,
    questionMalay:
      'Siapakah sahabat yang ucapannya bertepatan dengan penutup Surah al-Mu\'minun ayat 14 («فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ»)?',
    options: [
      'Sayyidina Uthman bin Affan RA',
      'Sayyidina Umar bin al-Khattab RA',
      'Sayyidina Abu Bakar al-Siddiq RA',
      'Sayyidina Mu\'adz bin Jabal RA',
    ],
    correctIndex: 1,
    explanationMalay:
      'Hadis Anas bin Malik RA meriwayatkan Sayyidina Umar RA mengucapkan kalimat pujian tersebut setelah mendengar urutan penciptaan manusia, lalu turun ayat menyambungnya persis sama.',
  },
  // Topik 3
  {
    id: 'tafsir-q-3-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    questionMalay:
      'Apakah perbezaan antara golongan «السَّائِلِ» dan «الْمَحْرُومِ» dalam Surah al-Dhariyat ayat 19?',
    questionArabic: 'وَفِي أَمْوَالِهِمْ حَقٌّ لِّلسَّائِلِ وَالْمَحْرُومِ',
    options: [
      'Kedua-duanya ialah golongan kaya yang memberi sedekah',
      'Al-Sa\'il meminta bantuan kerana keperluan, manakala al-Mahrum orang miskin yang menjaga maruah dengan tidak meminta-minta',
      'Al-Sa\'il ialah musafir manakala al-Mahrum ialah petani berjaya',
      'Al-Mahrum ialah orang yang menolak zakat wajib',
    ],
    correctIndex: 1,
    explanationMalay:
      'Al-Sa\'il meminta kerana terdesak, manakala al-Mahrum menjaga kehormatan diri tidak meminta meskipun kehidupannya susah dan terhalang daripada kesenangan.',
  },
  {
    id: 'tafsir-q-3-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 3,
    questionMalay:
      'Manakah antara berikut BUKAN manfaat perubatan qiyamullail yang dijelaskan dalam Topik 03?',
    options: [
      'Memutuskan tidur fasa REM yang berisiko menaikkan tekanan darah dan mencetuskan strok',
      'Istinsyaq wuduk membersihkan saluran pernafasan daripada alahan/resdung',
      'Mengurangkan hakisan asid gastrik (HCl) waktu malam pada perut kosong',
      'Menghapuskan keperluan minum air kosong sepanjang hari siang',
    ],
    correctIndex: 3,
    explanationMalay:
      'Qiyamullail melindungi jantung, saluran pernafasan dan mengurangkan kesan hakisan asid gastrik (HCl), bukannya menghilangkan keperluan minum air.',
  },
  // Topik 4
  {
    id: 'tafsir-q-4-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionMalay:
      'Apakah syarat lengkap bagi suami untuk kembali menyetubuhi isteri selepas tamat haid menurut Surah al-Baqarah 2:222?',
    questionArabic: 'وَلَا تَقْرَبُوهُنَّ حَتَّىٰ يَطْهُرْنَ ۖ فَإِذَا تَطَهَّرْنَ',
    options: [
      'Darah haid berhenti keluar dan isteri telah mandi wajib bersuci',
      'Memadai menunggu tiga hari walaupun darah masih keluar',
      'Sekadar berwuduk tanpa menunggu darah berhenti',
      'Berpuasa satu hari sebelum waktu maghrib',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kalimah «hatta yathurna» (berhenti darah) disusuli «fa idha tatahhurna» (apabila sudah mandi wajib) menuntut kedua-dua syarat dipenuhi.',
  },
  {
    id: 'tafsir-q-4-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 4,
    questionMalay:
      'Apakah penyakit utama yang berisiko menyerang lelaki jika berlaku persetubuhan semasa isteri dalam keadaan haid?',
    options: [
      'Rabun jauh secara mengejut',
      'Jangkitan bernanah salur kencing (purulent urethritis) menyerupai gonorea yang boleh merebak ke testis',
      'Asma akibat kekurangan oksigen',
      'Gastritis atau pedih ulu hati',
    ],
    correctIndex: 1,
    explanationMalay:
      'Bakteria daripada darah haid boleh menyebabkan radang bernanah pada salur kencing lelaki dan merebak sehingga menjejaskan buah zakar.',
  },
  // Topik 5
  {
    id: 'tafsir-q-5-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    questionMalay:
      'Apakah tiga selaput janin yang membentuk kegelapan ketiga mengelilingi janin menurut ilmu anatomi?',
    questionArabic: 'فِي ظُلُمَاتٍ ثَلَاثٍ',
    options: [
      'Amnion (ghisya\' al-sali), Chorion dan Decidua',
      'Kornea, Retina dan Sklera',
      'Epidermis, Dermis dan Melanin',
      'Bronkus, Alveolus dan Pleura',
    ],
    correctIndex: 0,
    explanationMalay:
      'Tiga kegelapan tersebut ialah dinding perut, dinding rahim dan selaput janin yang terdiri daripada Amnion, Chorion dan Decidua.',
  },
  {
    id: 'tafsir-q-5-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 5,
    questionMalay:
      'Apakah isyarat saintifik yang terkandung dalam lafaz «يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ»?',
    options: [
      'Bumi rata dan tidak bergerak',
      'Bentuk bumi yang sfera dan sentiasa berputar',
      'Bulan lebih besar daripada matahari',
      'Siang hanya berlaku di kawasan khatulistiwa',
    ],
    correctIndex: 1,
    explanationMalay:
      'Takwir bermaksud melingkar di sekeliling permukaan bulat seperti melilit serban, menandakan bentuk bumi adalah sfera dan berputar.',
  },
  // Topik 6
  {
    id: 'tafsir-q-6-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    questionMalay:
      'Siapakah dua saintis Perancis pada abad ke-17 yang membuktikan secara matematik bahawa sungai dan mata air berpunca daripada air hujan?',
    questionArabic: 'وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ',
    options: [
      'Galileo Galilei dan Johannes Kepler',
      'Claude Perrault dan Edme Mariotte',
      'Louis Pasteur dan Marie Curie',
      'Isaac Newton dan Michael Faraday',
    ],
    correctIndex: 1,
    explanationMalay:
      'Claude Perrault (1670) dan Edme Mariotte mengukur jumlah hujan dan aliran Sungai Seine lalu mengesahkan air bawah tanah datang daripada hujan.',
  },
  {
    id: 'tafsir-q-6-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 6,
    questionMalay:
      'Apakah maksud «سَبْعَ طَرَائِقَ» dan «شَجَرَةً تَخْرُجُ مِن طُورِ سَيْنَاءَ» dalam Surah al-Mu\'minun 23:17–20?',
    options: [
      'Tujuh lapisan langit & pokok zaitun di Gunung Tur Sina',
      'Tujuh benua daratan & pokok kurma di Madinah',
      'Tujuh lautan & pohon delima di Syam',
      'Tujuh sungai syurga & pohon tin di Yaman',
    ],
    correctIndex: 0,
    explanationMalay:
      'Sab\'a tara\'iq merujuk kepada 7 lapisan langit bertingkat, manakala pokok di Tur Sina menghasilkan minyak zaitun berkhasiat.',
  },
  // Topik 7
  {
    id: 'tafsir-q-7-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    questionMalay:
      'Mengikut data oseanografi dalam Topik 07, berapakah anggaran kandungan emas dan unsur semula jadi di dalam lautan?',
    options: [
      '10 unsur kimia & 1 kg emas per km³',
      '85 unsur semula jadi & sekitar 17 kg emas per 1 km³ air laut',
      '20 unsur sahaja tanpa sebarang logam',
      '100 tan emas di permukaan sahaja',
    ],
    correctIndex: 1,
    explanationMalay:
      'Air laut mengandungi 85 unsur kimia semula jadi; 1 km³ air laut menyimpan sekitar 1.5 juta tan mangan dan 17 kg emas.',
  },
  {
    id: 'tafsir-q-7-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 7,
    questionMalay:
      'Apakah hukum fizik yang membolehkan kapal-kapal keluli besar terapung di lautan menurut huraian Topik 07?',
    questionArabic: 'لِتَجْرِيَ الْفُلْكُ فِيهِ بِأَمْرِهِ',
    options: [
      'Hukum daya apungan ke atas (Qanun al-Daf\' nahwa al-a\'la)',
      'Hukum pembiasan cahaya dalam atmosfera',
      'Tarikan medan magnet kutub utara sahaja',
      'Hukum pantulan bunyi gema sonar',
    ],
    correctIndex: 0,
    explanationMalay:
      'Prinsip daya apungan ke atas (Archimedes) membolehkan kapal terapung seberat air laut yang disesarkannya.',
  },
  // Topik 8
  {
    id: 'tafsir-q-8-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    questionMalay:
      'Berapakah kuasa cahaya kilat dan lonjakan suhu udara pada laluan kilat menurut fakta fizik dalam Topik 08?',
    questionArabic: 'هُوَ الَّذِي يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا',
    options: [
      '500 watt & suhu 100°C',
      '50 juta watt & suhu mencecah 27,000°C',
      '5,000 watt & suhu 37°C',
      '1 juta watt & suhu 1,000°C',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kuasa cahaya kilat mencecah 50 juta watt, mengganggu elektronik dalam bulatan berdiameter 1 km dan menaikkan suhu udara ke 27,000°C dalam sepersejuta saat.',
  },
  {
    id: 'tafsir-q-8-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 8,
    questionMalay:
      'Apakah maksud perumpamaan «كَبَاسِطِ كَفَّيْهِ إِلَى الْمَاءِ لِيَبْلُغَ فَاهُ» dalam Surah al-Ra\'d ayat 14?',
    options: [
      'Kelebihan orang yang memberi air minum kepada musafir',
      'Sia-sianya doa kepada berhala kerana ia langsung tidak mampu menyahut seruan',
      'Kaedah memohon hujan ketika kemarau',
      'Cara mengambil wuduk dengan air yang sedikit',
    ],
    correctIndex: 1,
    explanationMalay:
      'Sepertimana air tidak akan naik ke mulut orang yang sekadar menghulur tangan dari jauh, demikian juga sembahan selain Allah tidak mampu memperkenankan doa.',
  },
  // Topik 9
  {
    id: 'tafsir-q-9-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    questionMalay:
      'Berapakah kelajuan matahari mengelilingi pusat Galaksi Bima Sakti dan ke arah Great Attractor?',
    questionArabic: 'وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا',
    options: [
      '5 km/s & 20 km/s',
      '230 km/s (mengelilingi Bima Sakti) & 600 km/s (ke arah Great Attractor)',
      '1,000 km/s mengelilingi bulan',
      'Matahari berada dalam keadaan pegun sepenuhnya',
    ],
    correctIndex: 1,
    explanationMalay:
      'Matahari bergerak 19 km/s ke arah bintang Vega, 230 km/s mengelilingi Bima Sakti (>225 juta tahun sepusingan) dan 600 km/s bersama galaksi ke arah Great Attractor.',
  },
  {
    id: 'tafsir-q-9-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 9,
    questionMalay:
      'Apakah maksud «كَالْعُرْجُونِ الْقَدِيمِ» yang dijadikan tamsilan bagi bentuk bulan di akhir kitaran 28 manzil?',
    options: [
      'Bintang yang bercahaya sepanjang tahun',
      'Tangkai tandan kurma tua yang kering dan melengkung',
      'Awan putih yang menutup bulan purnama',
      'Gunung batu tinggi di padang pasir',
    ],
    correctIndex: 1,
    explanationMalay:
      'Al-\'Urjun al-Qadim ialah tangkai tandan kurma tua yang kering dan bengkok, menyamai rupa hilal halus di hujung bulan qamariah.',
  },
  // Topik 10
  {
    id: 'tafsir-q-10-1',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    questionMalay:
      'Mengapakah Surah Saba\' ayat 2 menggunakan perkataan «يَعْرُجُ» untuk menggambarkan pergerakan naik ke langit?',
    questionArabic: 'وَمَا يَنزِلُ مِنَ السَّمَاءِ وَمَا يَعْرُجُ فِيهَا',
    options: [
      'Kerana setiap gerak di ruang angkasa mengikuti lintasan melengkung akibat daya graviti dan emparan, bukan garis lurus',
      'Kerana manusia tidak dapat melihat bintang waktu siang',
      'Kerana langit tidak mempunyai sebarang graviti atau jirim',
      'Kerana kapal terbang bergerak lurus dari barat ke timur',
    ],
    correctIndex: 0,
    explanationMalay:
      '\'Uruj bermaksud naik secara melengkung/condong; taburan jirim, tenaga, graviti dan daya emparan memastikan semua roket, satelit dan cahaya di angkasa bergerak dalam laluan melengkung.',
  },
  {
    id: 'tafsir-q-10-2',
    subjectId: 'tafsir-ilmi',
    lessonId: 10,
    questionMalay:
      'Manakah antara pasangan berikut menepati maksud «مَا يَلِجُ فِي الْأَرْضِ» dan «مَا يَخْرُجُ مِنْهَا»?',
    options: [
      'Masuk ke bumi: hujan, benih & jenazah; Keluar: tumbuhan, mata air & galian',
      'Masuk ke bumi: bintang dan bulan; Keluar: matahari',
      'Masuk ke bumi: malaikat langit sahaja; Keluar: awan mendung',
      'Masuk ke bumi: kilat; Keluar: pelangi',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ilmu Allah meliputi segala sesuatu yang menembusi perut bumi (air hujan, biji benih, jenazah, harta) serta segala yang keluar daripadanya (tanaman, mata air, logam galian, kebangkitan).',
  },
];
