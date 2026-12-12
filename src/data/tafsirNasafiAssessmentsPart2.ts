import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

export const TAFSIR_NASAFI_EXERCISES_PART_2: TextbookExercise[] = [
  // Lesson 20: Surah Al-'Alaq (96)
  {
    id: 'tn-ex-20-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 20,
    questionNumber: "Pelajaran 20 · Soalan 1 (Surah Al-'Alaq · m.s. 114)",
    arabicQuestion:
      'ما أَوَّلُ مَا نَزَلَ مِنَ القُرْآنِ، وَمَا دَلَالَةُ الِاقْتِرَانِ بَيْنَ «القِرَاءَةِ» وَ«القَلَمِ» فِي الآيَاتِ الخَمْسِ الأُوْلَى؟',
    malayQuestion:
      "Nyatakan ayat al-Quran yang terawal turun serta jelaskan hikmah gandingan «membaca» (Iqra') dan «pena» (al-Qalam) dalam wahyu pertama.",
    modelAnswerArabic:
      'أَوَّلُ مَا نَزَلَ هُوَ خَمْسُ آيَاتٍ مِنْ صَدْرِ سُوْرَةِ العَلَقِ ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾ فِي غَارِ حِرَاءٍ. وَقَرْنُ القِرَاءَةِ بِالقَلَمِ دَلِيْلٌ عَلَى عِنَايَةِ الإِسْلَامِ بِالعِلْمِ وَالتَّدْوِيْنِ وَأَنَّ التَّعَلُّمَ يَجْمَعُ بَيْنَ الحِفْظِ وَالكِتَابَةِ بِاسْمِ اللّٰهِ.',
    modelAnswerMalay:
      'Wahyu pertama ialah lima ayat terawal Surah al-\'Alaq yang diturunkan di Gua Hira\'. Gandingan membaca (Iqra\') dan pena (al-Qalam) menegaskan Islam meletakkan pencarian ilmu, literasi serta penulisan sebagai tiang utama tamadun yang wajib diasaskan dengan nama Allah.',
    keyPoints: [
      'Ayat 1–5 Surah al-\'Alaq ialah wahyu terawal di Gua Hira\'',
      'Gabungan membaca (ilmu lisan/hafazan) & pena (penulisan/dokumentasi) berpandukan tauhid',
    ],
  },
  {
    id: 'tn-ex-20-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 20,
    questionNumber: "Pelajaran 20 · Soalan 2 (Surah Al-'Alaq · m.s. 115)",
    arabicQuestion:
      'فِيْمَنْ نَزَلَ قَوْلُهُ تَعَالَى: ﴿أَرَأَيْتَ الَّذِي يَنْهَىٰ ۞ عَبْدًا إِذَا صَلَّىٰ﴾، وَمَا مَعْنَى «الزَّبَانِيَةَ» وَ«لَنَسْفَعًا بِالنَّاصِيَةِ»؟',
    malayQuestion:
      'Siapakah yang melarang hamba Allah bersolat dalam ayat 9–10 Surah al-\'Alaq, serta jelaskan maksud «lanasfa\'an bin-nasiyah» dan «al-Zabaniyah»?',
    modelAnswerArabic:
      'نَزَلَتْ فِي أَبِي جَهْلٍ عَمْرِو بْنِ هِشَامٍ الَّذِي تَوَعَّدَ النَّبِيَّ ﷺ إِنْ صَلَّى عِنْدَ الكَعْبَةِ. وَ«لَنَسْفَعًا بِالنَّاصِيَةِ» أَيْ لَنَجُرَّنَّهُ جَرًّا عَنِيْفًا بِمُقَدَّمِ رَأْسِهِ الكَاذِبِ إِلَى النَّارِ، وَ«الزَّبَانِيَةُ» هُمُ المَلَائِكَةُ الغِلَاظُ الشِّدَادُ خَزَنَةُ جَهَنَّمَ.',
    modelAnswerMalay:
      'Ayat tersebut turun mengecam keangkuhan Abu Jahal (\'Amr bin Hisyam) yang cuba menghalang dan memijak tengkuk Rasulullah SAW ketika bersolat di Kaabah. «Lanasfa\'an bin-nasiyah» bermaksud Allah pasti merentap ubun-ubun kepalanya yang pendusta ke neraka, manakala «al-Zabaniyah» ialah para malaikat penjaga neraka yang gagah perkasa.',
    keyPoints: [
      'Abu Jahal menghalang Nabi SAW solat di sisi Kaabah',
      'Lanasfa\'an bin-nasiyah = merentap ubun-ubun ke neraka; Zabaniyah = malaikat penjaga neraka',
    ],
  },

  // Lesson 21: Surah Al-Qadr (97)
  {
    id: 'tn-ex-21-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 21,
    questionNumber: 'Pelajaran 21 · Soalan 1 (Surah Al-Qadr · m.s. 117)',
    arabicQuestion:
      'كَيْفَ نَزَلَ القُرْآنُ فِي لَيْلَةِ القَدْرِ، وَمَا مَعْنَى كَوْنِهَا «خَيْرٌ مِّنْ أَلْفِ شَهْرٍ»؟',
    malayQuestion:
      'Jelaskan bagaimana al-Quran diturunkan pada malam al-Qadr mengikut huraian Ibn Abbas RA dalam Tafsir al-Nasafi serta makna ia lebih baik daripada seribu bulan.',
    modelAnswerArabic:
      'أَنْزَلَ اللّٰهُ القُرْآنَ جُمْلَةً وَاحِدَةً مِنَ اللَّوْحِ المَحْفُوْظِ إِلَى بَيْتِ العِزَّةِ فِي السَّمَاءِ الدُّنْيَا فِي لَيْلَةِ القَدْرِ، ثُمَّ نَزَلَ مُنَجَّمًا عَلَى النَّبِيِّ ﷺ فِي ثَلَاثٍ وَعِشْرِيْنَ سَنَةً. وَمَعْنَى «خَيْرٌ مِّنْ أَلْفِ شَهْرٍ» أَنَّ العَمَلَ الصَّالِحَ فِيْهَا أَفْضَلُ ثَوَابًا مِنَ العِبَادَةِ فِي أَلْفِ شَهْرٍ (نَحْوِ ثَلَاثٍ وَثَمَانِيْنَ سَنَةً) لَيْسَتْ فِيْهَا لَيْلَةُ القَدْرِ.',
    modelAnswerMalay:
      'Allah menurunkan al-Quran secara sekaligus daripada Lawh Mahfuz ke Baytul \'Izzah di langit dunia pada malam al-Qadr, sebelum Jibril menurunkannya secara beransur-ansur kepada Nabi SAW selama 23 tahun. Ia lebih baik daripada seribu bulan bermakna amal soleh pada malam tersebut lebih tinggi pahalanya daripada ibadah selama lebih 83 tahun tanpa Laylatul Qadr.',
    keyPoints: [
      'Turun sekaligus ke Baytul \'Izzah pada malam al-Qadr, kemudian beransur 23 tahun',
      'Ibadah satu malam mengatasi pahala seribu bulan (~83 tahun 4 bulan)',
    ],
  },
  {
    id: 'tn-ex-21-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 21,
    questionNumber: 'Pelajaran 21 · Soalan 2 (Surah Al-Qadr · m.s. 118)',
    arabicQuestion:
      'مَنِ المُرَادُ بِـ«الرُّوْحُ» فِي قَوْلِهِ: ﴿تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا﴾، وَمَا السِّرُّ البَلَاغِيُّ فِي ذِكْرِهِ بَعْدَ المَلَائِكَةِ؟',
    malayQuestion:
      'Siapakah yang dimaksudkan dengan «al-Ruh» dalam ayat 4 Surah al-Qadr dan apakah rahsia balaghah menyebutnya khusus selepas «al-Mala\'ikah»?',
    modelAnswerArabic:
      '«الرُّوْحُ» هُوَ جِبْرِيْلُ عَلَيْهِ السَّلَامُ، وَذِكْرُهُ عَطْفًا عَلَى المَلَائِكَةِ مَعَ أَنَّهُ مِنْهُمْ مِنْ بَابِ «عَطْفِ الخَاصِّ عَلَى العَامِّ» تَشْرِيْفًا لِمَكَانَتِهِ وَإِظْهَارًا لِفَضْلِهِ وَأَمَانَتِهِ عَلَى الوَحْيِ.',
    modelAnswerMalay:
      'Al-Ruh ialah Malaikat Jibril AS. Walaupun Jibril tergolong dalam kalangan malaikat, baginda disebut berasingan melalui uslub balaghah «\'atf al-khas \'alal \'am» (menggandingkan yang khusus selepas umum) bagi memuliakan kedudukan Jibril sebagai ketua malaikat pembawa wahyu.',
    keyPoints: [
      'Al-Ruh = Malaikat Jibril AS',
      '\'Atf al-Khas \'alal \'Am = Pemuliaan keistimewaan Jibril AS',
    ],
  },

  // Lesson 22: Surah Al-Bayyinah (98)
  {
    id: 'tn-ex-22-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 22,
    questionNumber: 'Pelajaran 22 · Soalan 1 (Surah Al-Bayyinah · m.s. 120–121)',
    arabicQuestion:
      'مَا المُرَادُ بِـ«البَيِّنَةُ» فِي أَوَّلِ السُّوْرَةِ، وَمَا الأُصُوْلُ الثَّلَاثَةُ الَّتِي أُمِرَ بِهَا أَهْلُ الكِتَابِ فِي الآيَةِ الخَامِسَةِ؟',
    malayQuestion:
      'Apakah yang dimaksudkan dengan «al-Bayyinah» pada awal Surah al-Bayyinah dan sebutkan tiga tuntutan asas agama lurus (Din al-Qayyimah) pada ayat 5.',
    modelAnswerArabic:
      '«البَيِّنَةُ» هِيَ الحُجَّةُ الوَاضِحَةُ أَيْ رَسُوْلُ اللّٰهِ مُحَمَّدٌ ﷺ يَتْلُو صُحُفًا مُطَهَّرَةً (القُرْآنَ الكَرِيْمَ). وَالأُصُوْلُ الثَّلَاثَةُ هِيَ: (١) عِبَادَةُ اللّٰهِ مُخْلِصِيْنَ لَهُ الدِّيْنَ حُنَفَاءَ؛ (٢) إِقَامُ الصَّلَاةِ؛ (٣) إِيْتَاءُ الزَّكَاةِ — وَذٰلِكَ دِيْنُ القَيِّمَةِ.',
    modelAnswerMalay:
      'Al-Bayyinah ialah bukti nyata iaitu utusan Allah Nabi Muhammad SAW yang membacakan lembaran suci al-Quran terpelihara. Tiga prinsip agama yang lurus dalam ayat 5 ialah: (1) Menyembah Allah dengan ikhlas serta lurus menjauhi syirik (hunafa\'); (2) Mendirikan solat; dan (3) Menunaikan zakat.',
    keyPoints: [
      'Al-Bayyinah = Rasulullah SAW membacakan suhuf mutahharah (al-Quran)',
      'Tiga asas: Ikhlas beribadah secara hanif, mendirikan solat dan menunaikan zakat',
    ],
  },
  {
    id: 'tn-ex-22-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 22,
    questionNumber: 'Pelajaran 22 · Soalan 2 (Surah Al-Bayyinah · m.s. 121)',
    arabicQuestion:
      'قَارِنْ بَيْنَ «شَرُّ البَرِيَّةِ» وَ«خَيْرُ البَرِيَّةِ» مِنْ حَيْثُ الصِّفَاتُ وَالجَزَاءُ فِي خِتَامِ السُّوْرَةِ.',
    malayQuestion:
      'Bandingkan antara «Syarr al-Bariyyah» dan «Khayr al-Bariyyah» dalam ayat 6–8 Surah al-Bayyinah dari segi golongan serta balasan mereka.',
    modelAnswerArabic:
      '«شَرُّ البَرِيَّةِ» هُمُ الكَفَرَةُ مِنْ أَهْلِ الكِتَابِ وَالمُشْرِكِيْنَ الَّذِيْنَ رَفَضُوْا الحَقَّ بَعْدَ البَيِّنَةِ، وَجَزَاؤُهُمُ الخُلُوْدُ فِي نَارِ جَهَنَّمَ. وَ«خَيْرُ البَرِيَّةِ» هُمُ الَّذِيْنَ آمَنُوْا وَعَمِلُوْا الصَّالِحَاتِ، وَجَزَاؤُهُمْ جَنَّاتُ عَدْنٍ تَجْرِي مِنْ تَحْتِهَا الأَنْهَارُ خَالِدِيْنَ فِيْهَا أَبَدًا وَرِضَا اللّٰهِ عَنْهُمْ.',
    modelAnswerMalay:
      'Syarr al-Bariyyah (seburuk-buruk makhluk) ialah orang kafir Ahli Kitab dan musyrikin yang berdegil menolak kebenaran sesudah datang bukti nyata; balasan mereka ialah kekal dalam neraka Jahannam. Khayr al-Bariyyah (sebaik-baik makhluk) ialah orang beriman dan beramal soleh; balasan mereka syurga \'Adn abadi serta keredaan timbal balik antara Allah dan mereka.',
    keyPoints: [
      'Syarr al-Bariyyah: Penolak bukti nyata -> kekal dalam Jahannam',
      'Khayr al-Bariyyah: Beriman & beramal soleh -> Syurga \'Adn & Radiyallahu \'anhum',
    ],
  },

  // Lesson 23: Surah Al-Zalzalah (99)
  {
    id: 'tn-ex-23-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 23,
    questionNumber: 'Pelajaran 23 · Soalan 1 (Surah Al-Zalzalah · m.s. 123–124)',
    arabicQuestion:
      'ما المَقْصُوْدُ بِـ«أَثْقَالَهَا» وَ«تُحَدِّثُ أَخْبَارَهَا» فِي سُوْرَةِ الزَّلْزَلَةِ؟',
    malayQuestion:
      'Apakah maksud bumi mengeluarkan «athqalaha» dan menceritakan «akhbaraha» pada Hari Kiamat?',
    modelAnswerArabic:
      '«أَثْقَالَهَا» أَيْ مَا فِي بَطْنِهَا مِنَ المَوْتَى وَالأَجْسَادِ وَالكُنُوْزِ المَدْفُوْنَةِ؛ وَ«تُحَدِّثُ أَخْبَارَهَا» أَيْ تَشْهَدُ الأَرْضُ عَلَى كُلِّ عَبْدٍ وَأَمَةٍ بِمَا عَمِلَهُ عَلَى ظَهْرِهَا مِنْ خَيْرٍ أَوْ شَرٍّ فِي يَوْمٍ أَوْ يَوْمِ كَذَا بِإِذْنِ اللّٰهِ.',
    modelAnswerMalay:
      '«Athqalaha» bermaksud beban berat di perut bumi iaitu jenazah manusia dan harta khazanah terpendam. «Tuhaddithu akhbaraha» bermaksud bumi bersuara menjadi saksi atas segala perbuatan baik atau buruk yang pernah dikerjakan setiap lelaki dan perempuan di atas permukaannya berdasarkan wahyu Allah.',
    keyPoints: [
      'Athqalaha = Jenazah yang tertanam dan khazanah dalam perut bumi',
      'Tuhaddithu akhbaraha = Bumi bersaksi atas amal setiap insan pada waktunya',
    ],
  },
  {
    id: 'tn-ex-23-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 23,
    questionNumber: 'Pelajaran 23 · Soalan 2 (Surah Al-Zalzalah · m.s. 124)',
    arabicQuestion:
      'مَا الدَّلَالَةُ الإِيْمَانِيَّةُ فِي ﴿فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۞ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ﴾؟',
    malayQuestion:
      'Apakah pengajaran akidah dan moral daripada ayat 7–8 Surah al-Zalzalah mengenai balasan amalan sekecil zarah?',
    modelAnswerArabic:
      'تَدُلُّ الآيَتَانِ عَلَى كَمَالِ العَدْلِ الإِلٰهِيِّ وَشُمُوْلِ الحِسَابِ؛ فَلَا يُحْتَقَرُ قَلِيْلٌ مِنَ الخَيْرِ كَتَبَسُّمٍ أَوْ شِقِّ تَمْرَةٍ وَلَا يُسْتَهَانُ بِصَغِيْرٍ مِنَ الذُّنُوْبِ لِأَنَّ اللّٰهَ يُرِي العَبْدَ عَاقِبَةَ كُلِّ ذَلِكَ فِي صَحِيْفَتِهِ.',
    modelAnswerMalay:
      'Kedua-dua ayat ini — yang digelar oleh Nabi SAW sebagai al-Ayat al-Fadhdhah al-Jami\'ah (ayat unik merangkumi semua amal) — mengajar bahawa tiada amal kebaikan kecil patut diremehkan dan tiada maksiat kecil boleh dipandang ringan, kerana semuanya pasti diperlihatkan dan dibalas di mahkamah keadilan Allah.',
    keyPoints: [
      'Kesempurnaan keadilan Allah memeriksa hingga sekecil zarah',
      'Jangan meremehkan kebaikan kecil mahupun dosa kecil',
    ],
  },

  // Lesson 24: Surah Al-'Adiyat (100)
  {
    id: 'tn-ex-24-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 24,
    questionNumber: "Pelajaran 24 · Soalan 1 (Surah Al-'Adiyat · m.s. 126–127)",
    arabicQuestion:
      'اشْرَحْ أَلْفَاظَ القَسَمِ الخَمْسَةَ فِي صَدْرِ سُوْرَةِ العَادِيَاتِ (العَادِيَاتِ ضَبْحًا – المُوْرِيَاتِ قَدْحًا – المُغِيْرَاتِ صُبْحًا – نَقْعًا – جَمْعًا).',
    malayQuestion:
      "Jelaskan makna lima gambaran sumpah kuda perang di awal Surah al-'Adiyat mengikut Tafsir al-Nasafi.",
    modelAnswerArabic:
      'العَادِيَاتِ ضَبْحًا: خَيْلُ الجِهَادِ الَّتِي تَعْدُو فَيُسْمَعُ صَوْتُ أَنْفَاسِهَا الشَّدِيْدِ؛ المُوْرِيَاتِ قَدْحًا: تُخْرِجُ الشَّرَرَ وَالنَّارَ بِصَكِّ حَوَافِرِهَا الحِجَارَةَ؛ المُغِيْرَاتِ صُبْحًا: تَهْجُمُ عَلَى العَدُوِّ وَقْتَ الصُّبْحِ؛ فَأَثَرْنَ نَقْعًا: هَيَّجْنَ غُبَارَ المَعْرَكَةِ؛ فَوَسَطْنَ جَمْعًا: تَوَسَّطْنَ صُفُوْفَ الأَعْدَاءِ.',
    modelAnswerMalay:
      'Lima gambaran kuda jihad itu ialah: (1) Berlari kencang sambil kedengaran dengusan nafasnya (dabha); (2) Memercikkan bunga api daripada hentakan kaki ke batu (muriyat qadha); (3) Menyerang musuh di waktu subuh (mughirat subha); (4) Menerbangkan kepulan debu (naq\'a); dan (5) Menembusi ke tengah barisan musuh (wasatna jam\'a).',
    keyPoints: [
      '\'Adiyat dabha = kuda berlari berdengus; Muriyat qadha = kaki memercik api',
      'Mughirat subha = menyerang waktu subuh; Naq\'a = debu; Wasatna jam\'a = menembus tengah pasukan musuh',
    ],
  },
  {
    id: 'tn-ex-24-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 24,
    questionNumber: "Pelajaran 24 · Soalan 2 (Surah Al-'Adiyat · m.s. 127)",
    arabicQuestion:
      'ما مَعْنَى «لَكَنُوْدٌ» وَ«بُعْثِرَ مَا فِي القُبُوْرِ» وَ«حُصِّلَ مَا فِي الصُّدُوْرِ»؟',
    malayQuestion:
      'Apakah maksud sifat manusia yang «kanud», serta jelaskan dua peristiwa pada ayat 9–10 tentang kubur dan isi dada.',
    modelAnswerArabic:
      '«لَكَنُوْدٌ» أَيْ كَفُوْرٌ جَحُوْدٌ لِنِعَمِ رَبِّهِ، يَعُدُّ المَصَائِبَ وَيَنْسَى النِّعَمَ. وَ«بُعْثِرَ مَا فِي القُبُوْرِ» أَيْ أُثِيْرَ وَأُخْرِجَ المَوْتَى أَحْيَاءً، وَ«حُصِّلَ مَا فِي الصُّدُوْرِ» أَيْ جُمِعَ وَمُيِّزَ وَأُظْهِرَ مَا كَانَ مَكْنُوْنًا فِي القُلُوْبِ مِنَ الإِيْمَانِ وَالنِّيَّاتِ.',
    modelAnswerMalay:
      '«Kanud» ialah sifat kufur nikmat — manusia suka mengira-ngira musibah yang menimpa tetapi melupakan nikmat Allah yang melimpah. Pada Hari Kiamat kelak, segala mayat dalam kubur dibongkar dibangkitkan («bu\'thira») manakala segala rahsia niat dan akidah di dalam dada dikumpulkan serta didedahkan («hussila»).',
    keyPoints: [
      'Kanud = tidak bersyukur / kufur nikmat Tuhan',
      'Bu\'thira = dibongkar isi kubur; Hussila = didedahkan isi dada',
    ],
  },

  // Lesson 25: Surah Al-Qari'ah (101)
  {
    id: 'tn-ex-25-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 25,
    questionNumber: "Pelajaran 25 · Soalan 1 (Surah Al-Qari'ah · m.s. 129–130)",
    arabicQuestion:
      'لِمَاذَا سُمِّيَتِ القِيَامَةُ بِـ«القَارِعَةِ»، وَبِمَ شَبَّهَتِ السُّوْرَةُ النَّاسَ وَالجِبَالَ فِيْهَا؟',
    malayQuestion:
      "Mengapakah Hari Kiamat digelar «al-Qari'ah» dan apakah perumpamaan keadaan manusia serta gunung-ganang pada hari tersebut?",
    modelAnswerArabic:
      'سُمِّيَتْ «القَارِعَةَ» لِأَنَّهَا تَقْرَعُ القُلُوْبَ بِالهَوْلِ وَالفَزَعِ وَتَدُقُّ الكَوْنَ. وَشَبَّهَتِ النَّاسَ بِـ«الفَرَاشِ المَبْثُوْثِ» (الجَرَادِ أَوِ الفَرَاشِ المُتَفَرِّقِ الحَائِرِ) وَالجِبَالَ بِـ«العِهْنِ المَنْفُوْشِ» (الصُّوْفِ المُلَوَّنِ المُنَدَّفِ المُتَطَايِرِ فِي الهَوَاءِ).',
    modelAnswerMalay:
      'Kiamat digelar al-Qari\'ah kerana bunyi dan kedahsyatannya mengetuk serta menghentam jiwa dengan kegerunan amat hebat. Manusia pada waktu itu diumpamakan seperti anai-anai atau kupu-kupu bertaburan kebingungan («al-farasy al-mabthuth»), sementara gunung teguh hancur berterbangan bagaikan bulu bebiri berwarna yang dicarik-carik («al-\'ihn al-manfusy»).',
    keyPoints: [
      'Al-Qari\'ah = yang menghentam hati dengan kegerunan',
      'Manusia = al-farasy al-mabthuth; Gunung = al-\'ihn al-manfusy',
    ],
  },
  {
    id: 'tn-ex-25-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 25,
    questionNumber: "Pelajaran 25 · Soalan 2 (Surah Al-Qari'ah · m.s. 130)",
    arabicQuestion:
      'مَا نَتِيْجَةُ ثِقَلِ المَوَازِيْنِ وَخِفَّتِهَا، وَمَا السِّرُّ فِي قَوْلِهِ: ﴿فَأُمُّهُ هَاوِيَةٌ﴾ وَهَاءِ السَّكْتِ فِي ﴿مَا هِيَهْ﴾؟',
    malayQuestion:
      'Apakah kesudahan timbangan amal yang berat dan ringan, serta terangkan kiasan ungkapan «fa ummuhu hawiyah» dan fungsi ha\' saktah dalam «ma hiyah».',
    modelAnswerArabic:
      'مَنْ ثَقُلَتْ مَوَازِيْنُ حَسَنَاتِهِ فَهُوَ فِي عِيْشَةٍ رَاضِيَةٍ (مَرْضِيَّةٍ فِي الجَنَّةِ)، وَمَنْ خَفَّتْ مَوَازِيْنُهُ فَمَأْوَاهُ نَارُ هَاوِيَةٍ. وَسُمِّيَتْ «أُمَّهُ» اسْتِعَارَةً لِأَنَّهَا تَأْوِيْهِ وَتَضُمُّهُ كَمَا تَضُمُّ الأُمُّ وَلَدَهَا؛ وَالهَاءُ فِي «مَا هِيَهْ» هَاءُ السَّكْتِ لِحِفْظِ الوَقْفِ وَبَيَانِ التَّهْوِيْلِ.',
    modelAnswerMalay:
      'Sesiapa berat timbangan kebaikannya menikmati kehidupan bahagia di syurga («\'isyah radiyah»), manakala yang ringan timbangannya terjunam ke neraka Hawiyah. Neraka itu digelar «ummuhu» (ibunya) sebagai isti\'arah penuh sindiran kerana neraka memeluknya erat dan menjadi tempat kembali bagaikan dakapan ibu! Huruf Ha\' di akhir «ma hiyah» ialah ha\' al-saktah yang mengukuhkan jeda bunyi dan rasa gerun.',
    keyPoints: [
      'Berat Mizan -> \'Isyah Radiyah; Ringan -> Neraka Hawiyah',
      'Ummuhu = isti\'arah tempat pelukan/perlindungan; Ha\' di hujung «ma hiyah» = Ha\' al-Saktah',
    ],
  },

  // Lesson 26: Surah Al-Takathur (102)
  {
    id: 'tn-ex-26-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 26,
    questionNumber: 'Pelajaran 26 · Soalan 1 (Surah Al-Takathur · m.s. 132)',
    arabicQuestion:
      'ما مَعْنَى ﴿أَلْهَاكُمُ التَّكَاثُرُ ۞ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ﴾، وَما السِّرُّ البَلَاغِيُّ فِي لَفْظِ «زُرْتُمُ»؟',
    malayQuestion:
      'Jelaskan maksud ayat 1–2 Surah al-Takathur dan rahsia balaghah penggunaan perkataan «menziarahi kubur» («zurtum al-maqabir») untuk kematian.',
    modelAnswerArabic:
      'أَيْ شَغَلَكُمُ التَّفَاخُرُ بِكَثْرَةِ الأَمْوَالِ وَالأَوْلَادِ وَالأَعْوَانِ عَنْ طَاعَةِ اللّٰهِ حَتَّى أَدْرَكَكُمُ المَوْتُ وَدُفِنْتُمْ فِي القُبُوْرِ. وَالتَّعْبِيْرُ بِـ«زُرْتُمُ» اسْتِعَارَةٌ دَقِيْقَةٌ تُشِيْرُ إِلَى أَنَّ البَقَاءَ فِي القَبْرِ مُؤَقَّتٌ يَعْقُبُهُ البَعْثُ لَا مَحَالَةَ لِأَنَّ الزَّائِرَ مُرْتَحِلٌ لَا مُقِيْمٌ.',
    modelAnswerMalay:
      'Ayat 1–2 menegur manusia yang lalai daripada mengingati Allah kerana leka berlumba mengumpul dan bermegah dengan kekayaan serta pengaruh sehingga menemui ajal. Penggunaan kata «zurtum» (kamu menziarahi) bagi alam kubur ialah isti\'arah lembut menandakan seorang penziarah tidak tinggal kekal di kubur, sebaliknya pasti dibangkitkan menuju akhirat.',
    keyPoints: [
      'Alhakum al-takathur = dilalaikan oleh persaingan bermegah harta dan anak/pengaruh',
      'Zurtum = alam kubur hanyalah persinggahan sementara sebelum hari kebangkitan',
    ],
  },
  {
    id: 'tn-ex-26-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 26,
    questionNumber: 'Pelajaran 26 · Soalan 2 (Surah Al-Takathur · m.s. 132)',
    arabicQuestion:
      'فَرِّقْ بَيْنَ «عِلْمِ اليَقِيْنِ» وَ«عَيْنِ اليَقِيْنِ»، وَاذْكُرْ أَمْثِلَةً لِلنَّعِيْمِ الَّذِي يُسْأَلُ عَنْهُ العَبْدُ يَوْمَ القِيَامَةِ.',
    malayQuestion:
      'Bezakan antara «\'Ilmul Yaqin» dengan «\'Aynul Yaqin», serta sebutkan contoh nikmat yang bakal disoal pada Hari Kiamat berdasarkan hadis dalam kitab.',
    modelAnswerArabic:
      'عِلْمُ اليَقِيْنِ هُوَ التَّصْدِيْقُ الجَازِمُ المُسْتَفَادُ مِنَ الخَبَرِ الصَّادِقِ وَالدَّلِيْلِ، أَمَّا عَيْنُ اليَقِيْنِ فَهُوَ المُشَاهَدَةُ المُبَاشِرَةُ بِالبَصَرِ يَوْمَ القِيَامَةِ. وَمِنَ النَّعِيْمِ المَسْؤُوْلِ عَنْهُ: صِحَّةُ البَدَنِ، وَالأَمْنُ، وَالفَرَاغُ، وَشُرْبُ المَاءِ البَارِدِ وَالأَكْلُ الطَّيِّبُ.',
    modelAnswerMalay:
      '\'Ilmul Yaqin ialah keyakinan kukuh melalui ilmu dan dalil yang benar di dunia, manakala \'Aynul Yaqin ialah penyaksian terus dengan mata kepala pada Hari Kiamat. Hadis Nabi SAW menjelaskan antara nikmat yang pasti disoal kelak ialah kesihatan tubuh, keamanan hidup, air minum yang dingin dan waktu lapang.',
    keyPoints: [
      '\'Ilmul Yaqin = yakin melalui dalil/wahyu; \'Aynul Yaqin = yakin melalui penyaksian langsung',
      'Nikmat yang disoal: kesihatan, keamanan, masa lapang dan air sejuk',
    ],
  },

  // Lesson 27: Surah Al-'Asr (103)
  {
    id: 'tn-ex-27-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 27,
    questionNumber: "Pelajaran 27 · Soalan 1 (Surah Al-'Asr · m.s. 134)",
    arabicQuestion:
      'اذْكُرْ تَفْسِيْرَيْنِ لِـ«العَصْرِ»، وَعَدِّدْ شُرُوْطَ النَّجَاةِ الأَرْبَعَةَ مِنَ الخُسْرَانِ فِي سُوْرَةِ العَصْرِ.',
    malayQuestion:
      "Nyatakan dua maksud sumpah «wal-'asr» dan senaraikan empat rukun kejayaan yang menyelamatkan manusia daripada kerugian.",
    modelAnswerArabic:
      'المُرَادُ بِالعَصْرِ: الدَّهْرُ وَالزَّمَانُ الَّذِي هُوَ مَيْدَانُ عَمَلِ الإِنْسَانِ، أَوْ وَقْتُ صَلَاةِ العَصْرِ الشَّرِيْفُ. وَشُرُوْطُ النَّجَاةِ الأَرْبَعَةُ هِيَ: (١) الإِيْمَانُ الصَّادِقُ؛ (٢) العَمَلُ الصَّالِحُ؛ (٣) التَّوَاصِي بِالحَقِّ؛ (٤) التَّوَاصِي بِالصَّبْرِ.',
    modelAnswerMalay:
      'Al-\'Asr ditafsirkan sebagai peredaran masa/zaman (modal umur manusia) atau waktu solat Asar yang mulia. Empat rukun penyelamat daripada kerugian ialah: (1) Beriman benar; (2) Beramal soleh; (3) Saling berpesan dengan kebenaran; dan (4) Saling berpesan dengan kesabaran.',
    keyPoints: [
      'Al-\'Asr = Masa/zaman atau waktu Asar',
      '4 Rukun: Iman, Amal Soleh, Tawasi bil-Haq & Tawasi bil-Sabr',
    ],
  },
  {
    id: 'tn-ex-27-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 27,
    questionNumber: "Pelajaran 27 · Soalan 2 (Surah Al-'Asr · m.s. 134)",
    arabicQuestion:
      'لِمَاذَا قَالَ الإِمَامُ الشَّافِعِيُّ عَنْ سُوْرَةِ العَصْرِ: «لَوْ مَا أَنْزَلَ اللّٰهُ حُجَّةً إِلَّا هٰذِهِ السُّوْرَةَ لَكَفَتْهُمْ»؟',
    malayQuestion:
      "Mengapakah Imam al-Syafi'i memuji Surah al-'Asr sebagai surah yang sudah memadai menjadi hujah pedoman hidup sekalian manusia?",
    modelAnswerArabic:
      'لِأَنَّهَا عَلَى قِصَرِهَا جَمَعَتْ أُصُوْلَ السَّعَادَةِ الدُّنْيَوِيَّةِ وَالأُخْرَوِيَّةِ: تَكْمِيْلَ النَّفْسِ بِالعِلْمِ وَالإِيْمَانِ وَالعَمَلِ الصَّالِحِ، وَتَكْمِيْلَ الغَيْرِ بِالتَّعَاوُنِ عَلَى الحَقِّ وَالتَّصَبُّرِ فِي سَبِيْلِهِ.',
    modelAnswerMalay:
      'Kerana biarpun hanya mengandungi 3 ayat ringkas, Surah al-\'Asr merangkum kedua-dua kesempurnaan diri (iman dan amal soleh) serta tanggungjawab membimbing masyarakat (saling berpesan kepada kebenaran dan kesabaran).',
    keyPoints: [
      'Menghimpunkan penyempurnaan peribadi (iman & amal) dan masyarakat (dakwah kebenaran & sabar)',
    ],
  },

  // Lesson 28: Surah Al-Humazah (104)
  {
    id: 'tn-ex-28-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 28,
    questionNumber: 'Pelajaran 28 · Soalan 1 (Surah Al-Humazah · m.s. 136–137)',
    arabicQuestion:
      'فَرِّقْ بَيْنَ «الهُمَزَةِ» وَ«اللُّمَزَةِ»، وَبَيِّنْ دَلَالَةَ صِيْغَةِ «فُعَلَةٍ» فِيْهِمَا.',
    malayQuestion:
      'Bezakan maksud «humazah» dan «lumazah» dalam Surah al-Humazah serta jelaskan makna tatabahasa di sebalik wazan «fu\'alah».',
    modelAnswerArabic:
      'الهُمَزَةُ: مَنْ يَطْعَنُ فِي النَّاسِ وَيَسْتَهْزِئُ بِهِمْ بِالإِشَارَةِ بِالعَيْنِ أَوِ اليَدِ مُوَاجَهَةً؛ وَاللُّمَزَةُ: مَنْ يَغْتَابُهُمْ وَيَعِيْبُهُمْ بِاللِّسَانِ فِي غَيْبَتِهِمْ. وَصِيْغَةُ «فُعَلَةٍ» تَدُلُّ عَلَى الإِدْمَانِ وَالمُبَالَغَةِ وَالِاعْتِيَادِ عَلَى الأَذَى.',
    modelAnswerMalay:
      'Humazah ialah orang yang mencela atau mengejek dengan isyarat mata, tangan dan mimik muka secara berdepan, manakala Lumazah ialah orang yang mengumpat dan memburukkan di belakang. Wazan «fu\'alah» pula membawa erti sifat keji itu dilakukan berulang kali hingga menjadi tabiat sebati.',
    keyPoints: [
      'Humazah = celaan/isyarat mengejek; Lumazah = umpatan dengan lisan',
      'Wazan fu\'alah = tabiat yang kerap dilakukan dan sebati',
    ],
  },
  {
    id: 'tn-ex-28-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 28,
    questionNumber: 'Pelajaran 28 · Soalan 2 (Surah Al-Humazah · m.s. 137)',
    arabicQuestion:
      'لِمَاذَا خُصَّتِ «الأَفْئِدَةُ» بِاطِّلَاعِ نَارِ الحُطَمَةِ عَلَيْهَا، وَمَا مَعْنَى ﴿فِي عَمَدٍ مُّمَدَّدَةٍ﴾؟',
    malayQuestion:
      'Mengapakah disebut api neraka al-Hutamah naik menembusi «al-af\'idah» (lubuk hati), dan apakah maksud «fi \'amadin mumaddadah»?',
    modelAnswerArabic:
      'خُصَّتِ الأَفْئِدَةُ لِأَنَّ القَلْبَ مَرْكَزُ الكِبْرِ وَالبُخْلِ وَالنِّيَّاتِ الخَبِيْثَةِ، وَلِأَنَّهُ أَلْطَفُ أَعْضَاءِ الجَسَدِ وَأَشَدُّهَا أَلَمًا إِذَا وَصَلَتْهُ النَّارُ. وَ﴿فِي عَمَدٍ مُّمَدَّدَةٍ﴾ أَيْ أَبْوَابُ النَّارِ مُغْلَقَةٌ عَلَيْهِمْ بِأَعْمِدَةٍ مَمْدُوْدَةٍ مُوَثَّقَةٍ لَا يَخْرُجُوْنَ مِنْهَا أَبَدًا.',
    modelAnswerMalay:
      'Hati disebut secara khusus kerana ia pusat bersemayamnya sifat sombong, dengki serta tamak, selain organ paling sensitif kesakitannya apabila dijilat api. «Fi \'amadin mumaddadah» bermaksud pintu neraka itu dikunci rapat dengan tiang-tiang palang besi panjang sehingga tiada peluang melarikan diri.',
    keyPoints: [
      'Hati ialah pusat kesombongan dan bakhil serta anggota paling pedih menanggung sakit',
      'Pintu neraka dikunci rapat dengan tiang panjang (mumaddadah)',
    ],
  },

  // Lesson 29: Surah Al-Fil (105)
  {
    id: 'tn-ex-29-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 29,
    questionNumber: 'Pelajaran 29 · Soalan 1 (Surah Al-Fil · m.s. 138–139)',
    arabicQuestion:
      'مَنْ هُمْ أَصْحَابُ الفِيْلِ، وَمَا دَافِعُ أَبْرَهَةَ لِغَزْوِ الكَعْبَةِ، وَكَيْفَ أَهْلَكَهُمُ اللّٰهُ؟',
    malayQuestion:
      'Ceritakan ringkas latar belakang peristiwa Tahun Gajah, motif Abrahah menyerang Makkah dan bagaimana Allah memusnahkan angkatannya.',
    modelAnswerArabic:
      'هُمْ جَيْشُ أَبْرَهَةَ الأَشْرَمِ الحَبَشِيِّ وَالِي اليَمَنِ الَّذِي بَنَى كَنِيْسَةَ القُلَّيْسِ بِصَنْعَاءَ لِيَصْرِفَ العَرَبَ عَنْ حَجِّ الكَعْبَةِ فَلَمْ يَفْلَحْ، فَزَحَفَ بِجَيْشٍ وَفِيْلٍ عَظِيْمٍ لِهَدْمِ الكَعْبَةِ سَنَةَ مَوْلِدِ النَّبِيِّ ﷺ؛ فَأَرْسَلَ اللّٰهُ عَلَيْهِمْ طَيْرًا أَبَابِيْلَ تَرْمِيْهِمْ بِحِجَارَةِ سِجِّيْلٍ فَجَعَلَهُمْ كَعَصْفٍ مَأْكُوْلٍ.',
    modelAnswerMalay:
      'Abrahah al-Asyram gabenor Habasyah di Yaman membina gereja al-Qullays di San\'a\' bagi menyaingi Kaabah namun gagal menarik jemaah Arab. Pada tahun kelahiran Nabi SAW, beliau mara bersama tentera bergajah hendak meruntuhkan Kaabah, lalu Allah menghantar kawanan burung Ababil melontar batu tanah liat keras terbakar (sijjil) hingga pasukan itu hancur berkecai bagai daun dimakan ulat.',
    keyPoints: [
      'Abrahah mahu memindahkan tumpuan haji ke gereja al-Qullays di Yaman',
      'Dihancurkan kawanan burung Ababil membawa batu sijjil menjadi ka-\'asfin ma\'kul',
    ],
  },
  {
    id: 'tn-ex-29-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 29,
    questionNumber: 'Pelajaran 29 · Soalan 2 (Surah Al-Fil · m.s. 139)',
    arabicQuestion:
      'اشْرَحِ البَلَاغَةَ فِي ﴿أَلَمْ تَرَ﴾ وَ«طَيْرًا أَبَابِيْلَ» وَ«سِجِّيْلٍ» وَ«كَعَصْفٍ مَأْكُوْلٍ».',
    malayQuestion:
      'Huraikan nilai balaghah ungkapan «Alam tara» berserta maksud «tayran ababil», «sijjil» dan «ka-\'asfin ma\'kul».',
    modelAnswerArabic:
      '«أَلَمْ تَرَ» اسْتِفْهَامٌ تَقْرِيْرِيٌّ يَنْزِلُ الخَبَرَ المُتَوَاتِرَ مَنْزِلَةَ الرُّؤْيَةِ العَيْنِيَّةِ؛ «أَبَابِيْلَ» جَمَاعَاتٌ مُتَتَابِعَةٌ؛ «سِجِّيْلٍ» طِيْنٌ مَطْبُوْخٌ مُتَحَجِّرٌ؛ «كَـعَصْفٍ مَأْكُوْلٍ» تَشْبِيْهٌ بِوَرَقِ زَرْعٍ أَكَلَتْهُ الدَّوَابُّ أَوِ السُّوْسُ فَتَفَتَّتَ.',
    modelAnswerMalay:
      '«Alam tara» ialah pertanyaan pengakuan yang meletakkan peristiwa sejarah masyhur setaraf pandangan mata sendiri. «Ababil» bermaksud berkumpulan berduyun-duyun, «Sijjil» ialah tanah liat terbakar sekeras batu, dan «ka-\'asfin ma\'kul» ialah tasybih kehancuran bagai daun/jerami dimakan haiwan dan ulat.',
    keyPoints: [
      'Alam tara = berita mutawatir setaraf penglihatan mata',
      'Ababil = berkelompok; Sijjil = tanah liat terbakar; Ka-\'asfin ma\'kul = jerami/daun hancur',
    ],
  },

  // Lesson 30: Surah Quraysh (106)
  {
    id: 'tn-ex-30-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 30,
    questionNumber: 'Pelajaran 30 · Soalan 1 (Surah Quraysh · m.s. 141)',
    arabicQuestion:
      'وَمَا تَعَلُّقُ اللَّامِ فِي ﴿لِإِيلَافِ قُرَيْشٍ﴾، وَأَيْنَ كَانَتْ رِحْلَةُ الشِّتَاءِ وَرِحْلَةُ الصَّيْفِ؟',
    malayQuestion:
      'Jelaskan dua hubungan nahu huruf Lam pada «Li-ilafi Quraysy» serta destinasi dua rombongan dagang suku Quraisy.',
    modelAnswerArabic:
      'تَتَعَلَّقُ اللَّامُ إِمَّا بِمَا قَبْلَهَا فِي آخِرِ سُوْرَةِ الفِيْلِ (فَجَعَلَهُمْ كَعَصْفٍ مَأْكُوْلٍ لِإِيْلَافِ قُرَيْشٍ)، وَإِمَّا بِمَا بَعْدَهَا (فَلْيَعْبُدُوْا رَبَّ هٰذَا البَيْتِ لِأَجْلِ إِيْلَافِهِمْ). وَكَانَتْ رِحْلَةُ الشِّتَاءِ إِلَى اليَمَنِ لِدِفْئِهَا وَرِحْلَةُ الصَّيْفِ إِلَى الشَّامِ لِاعْتِدَالِ جَوِّهَا.',
    modelAnswerMalay:
      'Huruf Lam boleh berkait dengan penutup Surah al-Fil (Allah memusnahkan tentera bergajah demi keamanan tradisi Quraisy) atau dengan perintah selepasnya (hendaklah mereka menyembah Tuhan Kaabah sekurang-kurangnya kerana nikmat kelaziman dagang itu). Rombongan musim sejuk menuju ke Yaman dan musim panas menuju ke negeri Syam.',
    keyPoints: [
      'Kaitan erat dengan Surah al-Fil atau dengan falya\'budu',
      'Musim sejuk -> Yaman; Musim panas -> Syam',
    ],
  },
  {
    id: 'tn-ex-30-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 30,
    questionNumber: 'Pelajaran 30 · Soalan 2 (Surah Quraysh · m.s. 142)',
    arabicQuestion:
      'مَا النِّعْمَتَانِ الكُبْرَيَانِ فِي قَوْلِهِ تَعَالَى: ﴿الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ﴾؟',
    malayQuestion:
      'Apakah dua nikmat asasi kehidupan dalam ayat 4 Surah Quraysh dan mengapa perkataan «ju\'» serta «khawf» didatangkan secara nakirah?',
    modelAnswerArabic:
      'النِّعْمَتَانِ هُمَا نِعْمَةُ الرِّزْقِ وَالغِذَاءِ (أَطْعَمَهُمْ مِنْ جُوْعٍ شَدِيْدٍ كَانُوْا فِيْهِ بِوَدٍ غَيْرِ ذِي زَرْعٍ) وَنِعْمَةُ الأَمْنِ وَالِاسْتِقْرَارِ (آمَنَهُمْ مِنْ خَوْفِ العَدُوِّ وَالغَارَاتِ). وَتَنْكِيْرُهُمَا لِشُمُوْلِ النَّجَاةِ مِنْ كُلِّ جُوْعٍ وَخَوْفٍ.',
    modelAnswerMalay:
      'Dua nikmat teragung ialah kecukupan makanan (menyelamatkan daripada kebuluran di lembah tandus Makkah) dan keselamatan nyawa serta harta daripada serangan musuh. Bentuk nakirah pada «ju\'» dan «khawf» bermakna perlindungan daripada segala jenis kebuluran dan ketakutan.',
    keyPoints: [
      'Nikmat kecukupan makanan (ekonomi) & keselamatan negara',
      'Nakirah membawa maksud perlindungan menyeluruh daripada sebarang kebuluran/ketakutan',
    ],
  },

  // Lesson 31: Surah Al-Ma'un (107)
  {
    id: 'tn-ex-31-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 31,
    questionNumber: "Pelajaran 31 · Soalan 1 (Surah Al-Ma'un · m.s. 144–145)",
    arabicQuestion:
      'بَيِّنْ أَوْصَافَ المُكَذِّبِ بِالدِّيْنِ فِي صَدْرِ سُوْرَةِ المَاعُوْنِ، وَاشْرَحْ مَعْنَى «يَدُعُّ اليَتِيْمَ».',
    malayQuestion:
      'Senaraikan sifat-sifat orang yang mendustakan Hari Pembalasan dalam ayat 1–3 Surah al-Ma\'un dan terangkan maksud «yadu\'\'u al-yatim».',
    modelAnswerArabic:
      'مِنْ أَوْصَافِهِ القَسْوَةُ وَالبُخْلُ: فَهُوَ «يَدُعُّ اليَتِيْمَ» أَيْ يَدْفَعُهُ دَفْعًا عَنِيْفًا وَيَهْضِمُ حَقَّهُ وَيَزْجُرُهُ، «وَلَا يَحُضُّ عَلَى طَعَامِ المِسْكِيْنِ» أَيْ لَا يَحُثُّ نَفْسَهُ وَلَا غَيْرَهُ عَلَى إِطْعَامِ الفُقَرَاءِ.',
    modelAnswerMalay:
      'Ciri pendusta Hari Pembalasan itu ialah hati yang keras dan kedekut: mereka menolak dan mengherdik anak yatim secara kasar («yadu\'\'u al-yatim») serta menafikan haknya, malah tidak mahu mengajak keluarga atau orang lain membantu makanan fakir miskin.',
    keyPoints: [
      'Mengherdik serta menolak kasar anak yatim',
      'Enggan menggalakkan pemberian makanan kepada fakir miskin',
    ],
  },
  {
    id: 'tn-ex-31-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 31,
    questionNumber: "Pelajaran 31 · Soalan 2 (Surah Al-Ma'un · m.s. 145)",
    arabicQuestion:
      'مَا الفَرْقُ البَلَاغِيُّ وَالفِقْهِيُّ بَيْنَ السَّهْوِ «عَنِ» الصَّلَاةِ وَالسَّهْوِ «فِي» الصَّلَاةِ، وَمَا المَقْصُوْدُ بِـ«المَاعُوْنِ»؟',
    malayQuestion:
      "Jelaskan perbezaan antara lalai «daripada» solat ('an) dengan lalai «di dalam» solat (fi), serta nyatakan maksud al-Ma'un.",
    modelAnswerArabic:
      'السَّهْوُ «عَنِ» الصَّلَاةِ هُوَ التَّهَاوُنُ بِهَا وَتَأْخِيْرُهَا عَنْ أَوْقَاتِهَا أَوْ تَرْكُهَا نِفَاقًا (وَهُوَ المَذْمُوْمُ المُتَوَعَّدُ بِالوَيْلِ)، أَمَّا السَّهْوُ «فِي» الصَّلَاةِ فَهُوَ النِّسْيَانُ العَارِضُ الَّذِي يُجْبَرُ بِسُجُوْدِ السَّهْوِ. وَ«المَاعُوْنُ» هِيَ الزَّكَاةُ أَوِ الأَشْيَاءُ اليَسِيْرَةُ الَّتِي يَسْتَعِيْرُهَا الجِيْرَانُ كَالدَّلْوِ وَالقِدْرِ وَالمِلْحِ.',
    modelAnswerMalay:
      '«Sahun \'an salatihim» bermaksud lalai terhadap solat dengan melengahkan waktunya atau mencuaikan rukunnya kerana sifat munafik — inilah yang diancam «wayl». Sebaliknya terlupa rakaat di dalam solat («fi») berlaku secara manusiawi dan dirawat melalui sujud sahwi. «Al-Ma\'un» ialah zakat wajib atau barang keperluan ringan harian yang biasa dipinjam sesama jiran.',
    keyPoints: [
      '\'An salatihim = mencuaikan waktu/rukun solat; Fi salatihim = terlupa seketika dalam solat',
      'Al-Ma\'un = zakat atau barangan kecil keperluan jiran',
    ],
  },

  // Lesson 32: Surah Al-Kawthar (108)
  {
    id: 'tn-ex-32-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 32,
    questionNumber: 'Pelajaran 32 · Soalan 1 (Surah Al-Kawthar · m.s. 146–147)',
    arabicQuestion:
      'اذْكُرْ سَبَبَ نُزُوْلِ سُوْرَةِ الكَوْثَرِ، وَبَيِّنْ مَعَانِي: الكَوْثَرِ – وَانْحَرْ – شَانِئَكَ – الأَبْتَرُ.',
    malayQuestion:
      'Nyatakan Sabab Nuzul Surah al-Kawthar berserta maksud kalimah al-Kawthar, wanhar, syani\'aka dan al-abtar.',
    modelAnswerArabic:
      'نَزَلَتْ حِيْنَ مَاتَ ابْنُ النَّبِيِّ ﷺ فَسَمَّاهُ العَاصِ بْنُ وَائِلٍ «أَبْتَرَ» أَيْ مَقْطُوْعَ الذِّكْرِ وَالنَّسْلِ. وَ«الكَوْثَرُ»: الخَيْرُ الكَثِيْرُ وَنَهْرٌ فِي الجَنَّةِ؛ «وَانْحَرْ»: اذْبَحِ الأُضْحِيَةَ وَالنُّسُكَ لِلّٰهِ؛ «شَانِئَكَ»: مُبْغِضُكَ؛ «الأَبْتَرُ»: المَقْطُوْعُ ذِكْرُهُ وَبَرَكَتُهُ.',
    modelAnswerMalay:
      'Turun ketika al-\'As bin Wa\'il mengejek Nabi SAW sebagai «abtar» (putus keturunan dan sebutan) selepas kewafatan putera Baginda. Al-Kawthar bermaksud kebaikan melimpah dan sungai di syurga; wanhar ialah perintah menyembelih korban kerana Allah; syani\'aka ialah pembencimu; al-abtar ialah orang yang benar-benar terputus rahmat serta nama baiknya.',
    keyPoints: [
      'Ejekan al-\'As bin Wa\'il ketika putera Nabi SAW wafat',
      'Al-Kawthar = kebaikan melimpah & telaga syurga; Wanhar = sembelih korban kerana Allah',
    ],
  },
  {
    id: 'tn-ex-32-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 32,
    questionNumber: 'Pelajaran 32 · Soalan 2 (Surah Al-Kawthar · m.s. 147)',
    arabicQuestion:
      'مَا فَائِدَةُ ضَمِيْرِ الفَصْلِ «هُوَ» فِي قَوْلِهِ تَعَالَى: ﴿إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ﴾؟',
    malayQuestion:
      'Apakah fungsi gaya bahasa damir fasl «huwa» pada penutup Surah al-Kawthar ayat 3?',
    modelAnswerArabic:
      'يُفِيْدُ ضَمِيْرُ الفَصْلِ «هُوَ» الحَصْرَ وَالقَصْرَ وَالتَّوْكِيْدَ: أَيْ أَنَّ عَدُوَّكَ وَمُبْغِضَكَ هُوَ المَقْطُوْعُ المَخْذُوْلُ وَحْدَهُ، لَا أَنْتَ يَا مُحَمَّدُ الَّذِي يَبْقَى ذِكْرُهُ مَرْفُوْعًا فِي الدُّنْيَا وَالآخِرَةِ.',
    modelAnswerMalay:
      'Damir fasl «huwa» memberi maksud Qasr (pengkhususan dan penegasan): pembencimu itulah semata-mata yang benar-benar terputus rahmat serta sebutannya, bukannya engkau wahai Nabi SAW yang namamu terus harum di dunia dan akhirat!',
    keyPoints: [
      'Fungsi Qasr/Hasr dan penegasan memulangkan kehinaan «abtar» kepada musuh Nabi SAW',
    ],
  },

  // Lesson 33: Surah Al-Kafirun (109)
  {
    id: 'tn-ex-33-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 33,
    questionNumber: 'Pelajaran 33 · Soalan 1 (Surah Al-Kafirun · m.s. 148–149)',
    arabicQuestion:
      'ما سَبَبُ نُزُوْلِ سُوْرَةِ الكَافِرُوْنَ، وَمَا المَقْصُوْدُ بِقَوْلِهِ تَعَالَى: ﴿لَكُمْ دِينُكُمْ وَلِيَ دِينِ﴾؟',
    malayQuestion:
      'Ceritakan Sabab Nuzul Surah al-Kafirun serta terangkan makna sebenar ayat penutup «Lakum dinukum wa liya din».',
    modelAnswerArabic:
      'عَرَضَ زُعَمَاءُ قُرَيْشٍ (كَالوَلِيْدِ بْنِ المُغِيْرَةِ وَالعَاصِ بْنِ وَائِلٍ وَأُمَيَّةَ بْنِ خَلَفٍ) عَلَى النَّبِيِّ ﷺ أَنْ يَعْبُدَ آلِهَتَهُمْ سَنَةً وَيَعْبُدُوْا إِلٰهَهُ سَنَةً، فَنَزَلَتِ السُّوْرَةُ رَفْضًا قَاطِعًا لِلْمُدَاهَنَةِ. وَ﴿لَكُمْ دِينُكُمْ وَلِيَ دِينِ﴾ تَبَرُّؤٌ تَامٌّ مِنْ شِرْكِهِمْ وَقَطْعٌ لِلْمُسَاوَمَةِ فِي التَّوْحِيْدِ، لَا إِقْرَارٌ لِصِحَّةِ الكُفْرِ.',
    modelAnswerMalay:
      'Pemimpin Quraisy menawarkan kompromi bergilir menyembah berhala dan Allah selama setahun. Surah al-Kafirun diturunkan menolak sekeras-kerasnya sebarang pencampuradukan akidah. Ayat «Lakum dinukum wa liya din» bererti pengisytiharan berlepas diri (bara\'ah) daripada kesyirikan mereka tanpa paksaan memeluk Islam, bukannya mengiktiraf kebenaran agama syirik.',
    keyPoints: [
      'Penolakan tawaran pemimpin Quraisy untuk bergilir sembahan',
      'Bara\'ah (berlepas diri) daripada syirik, bukannya pengiktirafan kebenaran kekufuran',
    ],
  },
  {
    id: 'tn-ex-33-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 33,
    questionNumber: 'Pelajaran 33 · Soalan 2 (Surah Al-Kafirun · m.s. 149)',
    arabicQuestion:
      'ما السِّرُّ البَلَاغِيُّ فِي تَكْرَارِ النَّفْيِ بَيْنَ ﴿لَا أَعْبُدُ﴾ وَ﴿وَلَا أَنَا عَابِدٌ﴾ فِي السُّوْرَةِ؟',
    malayQuestion:
      'Mengapakah Surah al-Kafirun menggabungkan kata kerja «La a\'budu» dan kata nama pelaku «Wa la ana \'abidun» sehingga kelihatan berulang?',
    modelAnswerArabic:
      'لِأَنَّ الجُمْلَةَ الفِعْلِيَّةَ «لَا أَعْبُدُ» تَنْفِي العِبَادَةَ فِي الحَالِ وَالِاسْتِقْبَالِ، أَمَّا الجُمْلَةُ الاِسْمِيَّةُ «وَلَا أَنَا عَابِدٌ مَّا عَبَدْتُمْ» فَتُفِيْدُ الثُّبُوْتَ وَالدَّوَامَ فِي الدَّهْرِ كُلِّهِ؛ فَيَنْقَطِعُ طَمَعُ الكُفَّارِ فِي الحَاضِرِ وَالمُسْتَقْبَلِ مَعًا.',
    modelAnswerMalay:
      'Jumlah fi\'liyyah «La a\'budu» menafikan penyembahan berhala pada waktu semasa, manakala jumlah ismiyyah «Wa la ana \'abidun ma \'abadtum» menunjukkan sifat tetap berterusan sepanjang masa bahawa aku tidak akan sesekali mengikuti ibadah yang pernah kamu amalkan — menutup rapat peluang tawar-menawar pada hari ini dan masa hadapan.',
    keyPoints: [
      'Jumlah fi\'liyyah (semasa/berubah) vs jumlah ismiyyah (tetap berterusan sepanjang masa)',
      'Menutup sebarang ruang kompromi pada masa kini mahupun masa hadapan',
    ],
  },

  // Lesson 34: Surah Al-Nasr (110)
  {
    id: 'tn-ex-34-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 34,
    questionNumber: 'Pelajaran 34 · Soalan 1 (Surah Al-Nasr · m.s. 150–151)',
    arabicQuestion:
      'ما المُرَادُ بِـ«الفَتْحُ» وَ«أَفْوَاجًا» فِي سُوْرَةِ النَّصْرِ، وَبِمَ أَمَرَ اللّٰهُ نَبِيَّهُ عِنْدَ تَحَقُّقِ ذٰلِكَ؟',
    malayQuestion:
      'Apakah yang dimaksudkan dengan «al-Fath» dan «afwaja» dalam Surah al-Nasr, serta apakah tiga amalan yang diperintahkan tatkala kemenangan berlaku?',
    modelAnswerArabic:
      '«الفَتْحُ» هُوَ فَتْحُ مَكَّةَ المَكَرَّمَةِ فِي السَّنَةِ الثَّامِنَةِ لِلْهِجْرَةِ؛ وَ«أَفْوَاجًا» أَيْ جَمَاعَاتٍ كَثِيْرَةً مُتَتَابِعَةً مِنْ قَبَائِلِ العَرَبِ تَدْخُلُ الإِسْلَامَ. وَأُمِرَ النَّبِيُّ ﷺ عِنْدَ ذٰلِكَ بِالتَّسْبِيْحِ، وَالتَّحْمِيْدِ شُكْرًا، وَالِاسْتِغْفَارِ تَوَاضُعًا.',
    modelAnswerMalay:
      '«Al-Fath» ialah Pembukaan Kota Makkah pada tahun ke-8 Hijrah, dan «afwaja» ialah kemasukan suku-suku Arab ke dalam Islam secara beramai-ramai. Ketika itu Rasulullah SAW diperintah melakukan tiga amalan: bertasbih menyucikan Allah, bertahmid memuji-Nya dan beristighfar dengan penuh tawaduk.',
    keyPoints: [
      'Al-Fath = Fath Makkah 8H; Afwaja = berbondong-bondong memeluk Islam',
      '3 Perintah: Tasbih, Tahmid & Istighfar',
    ],
  },
  {
    id: 'tn-ex-34-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 34,
    questionNumber: 'Pelajaran 34 · Soalan 2 (Surah Al-Nasr · m.s. 151)',
    arabicQuestion:
      'كَيْفَ فَهِمَ ابْنُ عَبَّاسٍ رَضِيَ اللّٰهُ عَنْهُمَا سُوْرَةَ النَّصْرِ فِي مَجْلِسِ عُمَرَ، وَمَا الدُّعَاءُ الَّذِي أَكْثَرَ مِنْهُ النَّبِيُّ ﷺ بَعْدَ نُزُوْلِهَا؟',
    malayQuestion:
      'Apakah kefahaman mendalam Sayyidina Ibn Abbas RA di hadapan Umar al-Khattab RA mengenai Surah al-Nasr, dan apakah zikir yang diperbanyakkan Nabi SAW selepas turunnya?',
    modelAnswerArabic:
      'فَهِمَ ابْنُ عَبَّاسٍ أَنَّ السُّوْرَةَ إِعْلَامٌ بِقُرْبِ أَجَلِ رَسُوْلِ اللّٰهِ ﷺ وَانْتِهَاءِ مُهِمَّةِ التَّبْلِيْغِ بِفَتْحِ مَكَّةَ فَأَقَرَّهُ عُمَرُ. وَأَكْثَرَ النَّبِيُّ ﷺ بَعْدَهَا فِي رُكُوْعِهِ وَسُجُوْدِهِ مِنْ قَوْلِ: «سُبْحَانَكَ اللّٰهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللّٰهُمَّ اغْفِرْ لِي».',
    modelAnswerMalay:
      'Ibn Abbas RA mentafsirkan surah ini sebagai isyarat semakin dekatnya kewafatan Rasulullah SAW kerana tugas penyampaian risalah telah sempurna dengan Fath Makkah, dan Sayyidina Umar RA membenarkannya. Selepas surah ini turun, Nabi SAW sering membaca dalam rukuk dan sujudnya: «Subhanakallahumma Rabbana wa bihamdika, Allahummaghfirli».',
    keyPoints: [
      'Isyarat hampirnya ajal Nabi SAW setelah risalah sempurna dengan Fath Makkah',
      'Zikir rukuk & sujud: Subhanakallahumma Rabbana wa bihamdika, Allahummaghfirli',
    ],
  },

  // Lesson 35: Surah Al-Masad (111)
  {
    id: 'tn-ex-35-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 35,
    questionNumber: 'Pelajaran 35 · Soalan 1 (Surah Al-Masad · m.s. 153)',
    arabicQuestion:
      'ما سَبَبُ نُزُوْلِ سُوْرَةِ المَسَدِ، وَمَنِ المَقْصُوْدُ بِـ«أَبِي لَهَبٍ» وَ«حَمَّالَةِ الحَطَبِ»؟',
    malayQuestion:
      'Ceritakan Sabab Nuzul Surah al-Masad serta kenalpasti siapakah Abu Lahab dan Hammalat al-Hatab beserta perbuatan mereka.',
    modelAnswerArabic:
      'لَمَّا دَعَا النَّبِيُّ ﷺ قُرَيْشًا عَلَى جَبَلِ الصَّفَا قَالَ عَمُّهُ أَبُو لَهَبٍ (عَبْدُ العُزَّى بْنُ عَبْدِ المُطَّلِبِ): «تَبًّا لَكَ، أَلِهٰذَا جَمَعْتَنَا؟» فَنَزَلَتِ السُّوْرَةُ. وَزَوْجَتُهُ أُمُّ جَمِيْلٍ (أَرْوَى بِنْتُ حَرْبٍ) سُمِّيَتْ «حَمَّالَةَ الحَطَبِ» لِحَمْلِهَا الشَّوْكَ فِي طَرِيْقِ النَّبِيِّ ﷺ وَمَشْيِهَا بِالنَّمِيْمَةِ.',
    modelAnswerMalay:
      'Ketika Nabi SAW menyeru kaumnya di Bukit Safa, bapa saudaranya Abu Lahab (\'Abd al-\'Uzza bin \'Abd al-Muttalib) memaki: «Celakalah engkau, untuk inikah kau kumpulkan kami?». Isterinya Ummu Jamil binti Harb digelar «hammalat al-hatab» kerana memungut ranting berduri untuk ditabur di laluan Nabi SAW serta suka menyebarkan fitnah dan adu domba.',
    keyPoints: [
      'Insiden dakwah terbuka di Bukit Safa; Abu Lahab = \'Abd al-\'Uzza',
      'Ummu Jamil = penyebar fitnah (namimah) dan penabur duri di laluan Nabi SAW',
    ],
  },
  {
    id: 'tn-ex-35-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 35,
    questionNumber: 'Pelajaran 35 · Soalan 2 (Surah Al-Masad · m.s. 154)',
    arabicQuestion:
      'وَضِّحْ وَجْهَ الإِعْجَازِ الغَيْبِيِّ فِي سُوْرَةِ المَسَدِ وَالجِنَاسَ البَلَاغِيَّ فِيْهَا.',
    malayQuestion:
      'Jelaskan bukti mukjizat berita ghaib dalam Surah al-Masad serta seni Jinas balaghah yang terkandung di dalamnya.',
    modelAnswerArabic:
      'تُعَدُّ السُّوْرَةُ مُعْجِزَةً غَيْبِيَّةً لِأَنَّهَا أَخْبَرَتْ مُبَكِّرًا فِي مَكَّةَ بِمَوْتِ أَبِي لَهَبٍ وَزَوْجَتِهِ عَلَى الكُفْرِ وَعَدَمِ إِسْلَامِهِمَا، وَلَمْ يَقْدِرَا حَتَّى عَلَى ادِّعَاءِ الإِسْلَامِ كَذِبًا لِرَدِّ القُرْآنِ! وَالجِنَاسُ البَلِيْغُ وَقَعَ بَيْنَ كُنْيَتِهِ «أَبِي لَهَبٍ» وَوَعِيْدِهِ «نَارًا ذَاتَ لَهَبٍ».',
    modelAnswerMalay:
      'Surah ini membuktikan kebenaran wahyu kerana ia menetapkan sejak awal era Makkah bahawa Abu Lahab dan isterinya bakal masuk neraka — bererti mustahil mereka memeluk Islam — dan hakikatnya mereka kekal kufur hingga mati tanpa mampu walau berpura-pura Islam! Dari segi balaghah, wujud Jinas yang tajam antara gelaran «Abi Lahab» dengan «nar dhat lahab».',
    keyPoints: [
      'Ketepatan berita ghaib bahawa kedua-duanya kekal mati dalam kekufuran',
      'Jinas antara gelaran Abi Lahab dengan azab nar dhat lahab',
    ],
  },

  // Lesson 36: Surah Al-Ikhlas (112)
  {
    id: 'tn-ex-36-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 36,
    questionNumber: 'Pelajaran 36 · Soalan 1 (Surah Al-Ikhlas · m.s. 155–156)',
    arabicQuestion:
      'ما سَبَبُ نُزُوْلِ سُوْرَةِ الإِخْلَاصِ، وَما مَعْنَى ﴿أَحَدٌ﴾ وَ﴿الصَّمَدُ﴾ وَ﴿كُفُوًا أَحَدٌ﴾؟',
    malayQuestion:
      'Nyatakan Sabab Nuzul Surah al-Ikhlas dan jelaskan makna tiga sifat ketuhanan: «Ahad», «al-Samad» serta «kufuwan ahad».',
    modelAnswerArabic:
      'نَزَلَتْ جَوَابًا لِلْمُشْرِكِيْنَ أَوِ اليَهُوْدِ حِيْنَ قَالُوْا: «انْسِبْ لَنَا رَبَّكَ». وَ«أَحَدٌ»: الوَاحِدُ فِي ذَاتِهِ وَصِفَاتِهِ وَلَا يَقْبَلُ التَّجْزِئَةَ؛ «الصَّمَدُ»: السَّيِّدُ الكَامِلُ المَقْصُوْدُ فِي الحَوَائِجِ الغَنِيُّ عَنْ كُلِّ أَحَدٍ؛ «كُفُوًا أَحَدٌ»: لَا مُمَاثِلَ وَلَا نَظِيْرَ لَهُ سُبْحَانَهُ.',
    modelAnswerMalay:
      'Turun menjawab permintaan musyrikin atau Yahudi: «Terangkan keturunan Tuhanmu kepada kami!». «Ahad» bermaksud Esa mutlak pada Zat, Sifat dan Perbuatan tanpa berbilang atau terbahagi; «al-Samad» bermaksud Penguasa sempurna tempat bergantung segala makhluk; «kufuwan ahad» bermaksud tiada satu pun yang setara atau menyamai-Nya.',
    keyPoints: [
      'Menjawab soalan «Insib lana Rabbaka»',
      'Ahad = Esa mutlak; Al-Samad = tempat bergantung semua makhluk; Kufuwan = setara/sebanding',
    ],
  },
  {
    id: 'tn-ex-36-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 36,
    questionNumber: 'Pelajaran 36 · Soalan 2 (Surah Al-Ikhlas · m.s. 156)',
    arabicQuestion:
      'لِمَاذَا تَعْدِلُ سُوْرَةُ الإِخْلَاصِ ثُلُثَ القُرْآنِ الكَرِيْمِ؟',
    malayQuestion:
      'Mengapakah Rasulullah SAW bersabda bahawa Surah al-Ikhlas menyamai sepertiga al-Quran?',
    modelAnswerArabic:
      'لِأَنَّ مَوْضُوْعَاتِ القُرْآنِ الكَرِيْمِ تَدُوْرُ عَلَى ثَلَاثَةِ أُصُوْلٍ كُبْرَى: التَّوْحِيْدُ وَالعَقَائِدُ، وَالأَحْكَامُ وَالشَّرَائِعُ، وَالقَصَصُ وَالمَوَاعِظُ؛ وَقَدْ جَمَعَتْ سُوْرَةُ الإِخْلَاصِ أَصْلَ التَّوْحِيْدِ الخَالِصِ كُلَّهُ.',
    modelAnswerMalay:
      'Kerana keseluruhan isi kandungan al-Quran berkisar pada tiga tema besar iaitu: (1) Tauhid dan akidah; (2) Hukum syariat; dan (3) Kisah serta pengajaran. Surah al-Ikhlas merangkum secara padat keseluruhan asas Tauhid, menjadikannya bernilai sepertiga al-Quran.',
    keyPoints: [
      'Tiga tema besar al-Quran: Tauhid, Syariah dan Kisah',
      'Surah al-Ikhlas merangkum teras Tauhid secara sempurna',
    ],
  },

  // Lesson 37: Surah Al-Falaq (113)
  {
    id: 'tn-ex-37-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 37,
    questionNumber: 'Pelajaran 37 · Soalan 1 (Surah Al-Falaq · m.s. 157–158)',
    arabicQuestion:
      'اشْرَحْ مَعْنَى «الفَلَقِ» وَاذْكُرِ الشُّرُوْرَ الأَرْبَعَةَ المُسْتَعَاذَ مِنْهَا فِي سُوْرَةِ الفَلَقِ.',
    malayQuestion:
      'Terangkan maksud «al-Falaq» serta senaraikan empat bahaya yang diminta perlindungan dalam Surah al-Falaq.',
    modelAnswerArabic:
      '«الفَلَقُ» هُوَ الصُّبْحُ الَّذِي يَنْفَلِقُ عَنْ ظُلْمَةِ اللَّيْلِ (أَوْ جَمِيْعُ المَخْلُوْقَاتِ). وَالشُّرُوْرُ الأَرْبَعَةُ: (١) شَرُّ مَا خَلَقَ عُمُوْمًا؛ (٢) شَرُّ غَاسِقٍ إِذَا وَقَبَ (اللَّيْلُ إِذَا أَظْلَمَ وَدَخَلَ)؛ (٣) شَرُّ النَّفَّاثَاتِ فِي العُقَدِ (السَّاحِرَاتِ وَالسَّحَرَةِ)؛ (٤) شَرُّ حَاسِدٍ إِذَا حَسَدَ وَأَظْهَرَ حَسَدَهُ بِالأَذَى.',
    modelAnswerMalay:
      '«Al-Falaq» bermaksud cahaya Subuh yang membelah kegelapan malam. Empat bahaya yang diminta lindung ialah: (1) Kejahatan semua makhluk secara umum; (2) Bahaya malam apabila kelam menyelimuti («ghasiq idha waqab»); (3) Kejahatan tukang sihir yang meniup pada simpulan («al-naffathat fil-\'uqad»); dan (4) Kedengkian orang hasad apabila bertindak menzahirkannya.',
    keyPoints: [
      'Al-Falaq = cahaya fajar Subuh membelah kegelapan malam',
      '4 Bahaya: semua makhluk, kegelapan malam, sihir pada simpulan & pendengki',
    ],
  },
  {
    id: 'tn-ex-37-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 37,
    questionNumber: 'Pelajaran 37 · Soalan 2 (Surah Al-Falaq · m.s. 158)',
    arabicQuestion:
      'ما السِّرُّ البَلَاغِيُّ فِي ذِكْرِ الغَاسِقِ وَالسِّحْرِ وَالحَسَدِ بَعْدَ قَوْلِهِ ﴿مِن شَرِّ مَا خَلَقَ﴾؟',
    malayQuestion:
      'Mengapakah disebut kejahatan malam, sihir dan hasad selepas sudah merangkum «min syarri ma khalaq» (segala makhluk)?',
    modelAnswerArabic:
      'هٰذَا مِنْ «ذِكْرِ الخَاصِّ بَعْدَ العَامِّ» تَنْبِيْهًا عَلَى شِدَّةِ خَطَرِ هٰذِهِ الشُّرُوْرِ الثَّلَاثَةِ وَخَفَائِهَا؛ لِأَنَّهَا تَقَعُ غَالِبًا فِي الخَفَاءِ وَلَا يَتَفَطَّنُ لَهَا الإِنْسَانُ إِلَّا بِحِفْظِ اللّٰهِ.',
    modelAnswerMalay:
      'Ia menggunakan gaya «dhikr al-khas ba\'da al-\'am» untuk memberi amaran khusus terhadap betapa bahaya dan tersembunyinya ketiga-tiga ancaman ini (kejahatan waktu malam, ilmu sihir dan dengki) yang tidak mampu dikesan tanpa pemeliharaan Allah.',
    keyPoints: [
      'Dhikr al-Khas ba\'da al-\'Am menekankan bahaya tersembunyi tiga ancaman tersebut',
    ],
  },

  // Lesson 38: Surah Al-Nas (114)
  {
    id: 'tn-ex-38-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 38,
    questionNumber: 'Pelajaran 38 · Soalan 1 (Surah Al-Nas · m.s. 159–160)',
    arabicQuestion:
      'ما مَعْنَى «الوَسْوَاسِ الخَنَّاسِ»، وَلِمَاذَا خُتِمَتِ السُّوْرَةُ بِقَوْلِهِ: ﴿مِنَ الْجِنَّةِ وَالنَّاسِ﴾؟',
    malayQuestion:
      'Terangkan maksud «al-Waswas al-Khannas» dan jelaskan mengapa bisikan jahat dinyatakan berasal daripada kalangan «al-jinnati wal-nas».',
    modelAnswerArabic:
      '«الوَسْوَاسُ» هُوَ الشَّيْطَانُ الكَثِيْرُ الوَسْوَسَةِ وَالإِغْوَاءِ فِي القُلُوْبِ، وَ«الخَنَّاسُ» الَّذِي يَنْقَبِضُ وَيَتَأَخَّرُ هَارِبًا إِذَا ذَكَرَ العَبْدُ اللّٰهَ تَعَالَى. وَخُتِمَتْ بِـ﴿مِنَ الْجِنَّةِ وَالنَّاسِ﴾ لِلتَّنْبِيْهِ أَنَّ المُضِلِّيْنَ يَشْمَلُوْنَ شَيَاطِيْنَ الجِنِّ بِوَسْوَسَتِهِمْ الخَفِيَّةِ وَشَيَاطِيْنَ الإِنْسِ مِنْ أَصْحَابِ السُّوْءِ.',
    modelAnswerMalay:
      '«Al-Waswas» ialah pembisik keraguan dan godaan maksiat ke dalam hati, manakala «al-Khannas» bermaksud yang cepat menguncup dan lari bersembunyi apabila manusia berzikir mengingati Allah. Penutup «minal jinnati wal-nas» mengingatkan bahawa pembisik kesesatan merangkumi syaitan jin di dalam hati serta «syaitan manusia» iaitu rakan jahat yang menghasut ke arah dosa.',
    keyPoints: [
      'Al-Waswas al-Khannas = syaitan pembisik yang menguncup undur apabila manusia berzikir',
      'Berasal daripada syaitan bangsa jin dan pengajak maksiat bangsa manusia',
    ],
  },
  {
    id: 'tn-ex-38-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 38,
    questionNumber: 'Pelajaran 38 · Soalan 2 (Surah Al-Nas · m.s. 160–161)',
    arabicQuestion:
      'وَضِّحِ الأَسْرَارَ البَلَاغِيَّةَ فِي تَرْتِيْبِ الصِّفَاتِ الثَّلَاثِ (رَبِّ النَّاسِ – مَلِكِ النَّاسِ – إِلٰهِ النَّاسِ) وَتَكْرَارِ لَفْظِ «النَّاسِ».',
    malayQuestion:
      'Terangkan rahsia balaghah di sebalik susunan bertingkat tiga sifat Allah (Rabb, Malik, Ilah) serta pengulangan perkataan «al-nas» tanpa ganti nama.',
    modelAnswerArabic:
      'تَرْتِيْبُ «رَبّ ← مَلِك ← إِلٰه» تَرَقٍّ مِنَ التَّرْبِيَةِ إِلَى المُلْكِ فَالْأُلُوْهِيَّةِ العُظْمَى، وَقَدْ تَعَدَّدَتِ الصِّفَاتُ فِي النَّاسِ (ثَلَاثًا) دُوْنَ الفَلَقِ (وَاحِدَةً) لِأَنَّ شَرَّ الوَسْوَسَةِ الدِّيْنِيَّةِ أَشَدُّ خَطَرًا؛ أَمَّا إِظْهَارُ «النَّاسِ» بَدَلَ الضَّمِيْرِ (رَبِّهِمْ...) فَلِتَعْظِيْمِ شَأْنِ الإِنْسَانِ وَزِيَادَةِ الإِيْضَاحِ.',
    modelAnswerMalay:
      'Urutan Rabb -> Malik -> Ilah ialah susunan bertingkat (taraqqi) daripada Pemelihara naik kepada Raja Penguasa hingga Sembahan Yang Hak. Surah al-Nas bertawasul dengan 3 sifat agung (berbanding 1 di al-Falaq) kerana bahaya kerosakan iman akibat waswas jauh lebih berat daripada bahaya fizikal. Pengulangan kata zahir «al-nas» pula memuliakan martabat manusia agar tidak tunduk kepada tipu daya syaitan.',
    keyPoints: [
      'Taraqqin: Rabb -> Malik -> Ilah kerana bahaya rohani/iman lebih berat daripada mudarat fizikal',
      'Pengulangan kata zahir «al-nas» mengganti damir untuk pemuliaan dan kejelasan makna',
    ],
  },
];

export const TAFSIR_NASAFI_FLASHCARDS_PART_2: Flashcard[] = [
  {
    id: 'tn-fc-20-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 20,
    frontArabic: 'اقْرَأْ بِاسْمِ رَبِّكَ · عَلَّمَ بِالْقَلَمِ',
    frontHintMalay: 'Apakah dua tonggak budaya ilmu Islam dalam 5 ayat pertama wahyu di Gua Hira\'?',
    backTitleMalay: 'Membaca (Iqra\') & Penulisan (Al-Qalam) Berasaskan Tauhid',
    backExplanationMalay:
      'Wahyu pertama mewajibkan umat Islam menguasai ilmu, bacaan dan dokumentasi dengan berlandaskan nama Allah Yang Mencipta.',
    dalilRef: "Surah Al-'Alaq 96:1-5",
  },
  {
    id: 'tn-fc-20-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 20,
    frontArabic: 'لَنَسْفَعًا بِالنَّاصِيَةِ ۞ نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ',
    frontHintMalay: 'Apakah maksud «lanasfa\'an bin-nasiyah» bagi penentang solat (Abu Jahal)?',
    backTitleMalay: 'Rentap Ubun-Ubun Dahi Ke Neraka',
    backExplanationMalay:
      'Bahagian hadapan dahi yang angkuh dan berdusta akan ditarik oleh malaikat Zabaniyah sebagai hukuman kezaliman menghalang ibadah.',
    dalilRef: "Surah Al-'Alaq 96:15-18",
  },
  {
    id: 'tn-fc-21-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 21,
    frontArabic: 'خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',
    frontHintMalay: 'Berapa lamakah tempoh seribu bulan yang diatasi oleh keberkatan satu malam al-Qadr?',
    backTitleMalay: 'Melebihi 83 Tahun 4 Bulan Ibadah',
    backExplanationMalay:
      'Amalan ikhlas pada malam turunnya al-Quran ke Baytul \'Izzah ini melebihi ganjaran ibadah 1,000 bulan tanpa Laylatul Qadr.',
    dalilRef: 'Surah Al-Qadr 97:1-3',
  },
  {
    id: 'tn-fc-21-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 21,
    frontArabic: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا',
    frontHintMalay: 'Siapakah «al-Ruh» dan apakah jenis gaya bahasa penyebutannya selepas malaikat?',
    backTitleMalay: 'Jibril AS (\'Atf al-Khas \'alal \'Am)',
    backExplanationMalay:
      'Penyebutan khusus Jibril AS sesudah sekalian malaikat memuliakan darjatnya sebagai penyampai wahyu dan rahmat hingga fajar.',
    dalilRef: 'Surah Al-Qadr 97:4-5',
  },
  {
    id: 'tn-fc-22-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 22,
    frontArabic: 'دِينُ الْقَيِّمَةِ (حُنَفَاءَ)',
    frontHintMalay: 'Apakah tiga rukun agama lurus (Din al-Qayyimah) dalam Surah al-Bayyinah ayat 5?',
    backTitleMalay: 'Ikhlas Tauhid · Dirikan Solat · Tunaikan Zakat',
    backExplanationMalay:
      'Seluruh agama samawi sejati menuntut keikhlasan menyembah Allah secara lurus (hunafa\'), solat dan zakat.',
    dalilRef: 'Surah Al-Bayyinah 98:5',
  },
  {
    id: 'tn-fc-22-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 22,
    frontArabic: 'شَرُّ الْبَرِيَّةِ vs خَيْرُ الْبَرِيَّةِ',
    frontHintMalay: 'Siapakah yang dianugerahi gelaran «sebaik-baik makhluk» di akhir Surah al-Bayyinah?',
    backTitleMalay: 'Orang Beriman & Beramal Soleh',
    backExplanationMalay:
      'Mereka mendapat syurga \'Adn abadi dan keredaan Allah (Radiyallahu \'anhum wa radu \'anh), berbanding kafir penolak al-Bayyinah di Jahannam.',
    dalilRef: 'Surah Al-Bayyinah 98:6-8',
  },
  {
    id: 'tn-fc-23-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 23,
    frontArabic: 'أَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ۞ تُحَدِّثُ أَخْبَارَهَا',
    frontHintMalay: 'Apakah yang dikeluarkan bumi dan apakah kesaksian yang diceritakannya pada Hari Kiamat?',
    backTitleMalay: 'Jenazah & Khazanah Terpendam · Bersaksi Atas Amal',
    backExplanationMalay:
      'Bumi memuntahkan isi perutnya lalu bercakap menyaksikan setiap kebaikan dan maksiat yang dilakukan di atasnya.',
    dalilRef: 'Surah Al-Zalzalah 99:2-5',
  },
  {
    id: 'tn-fc-23-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 23,
    frontArabic: 'مِثْقَالَ ذَرَّةٍ خَيْرًا · مِثْقَالَ ذَرَّةٍ شَرًّا',
    frontHintMalay: 'Mengapakah Nabi SAW menggelarkan ayat 7–8 ini al-Fadhdhah al-Jami\'ah?',
    backTitleMalay: 'Tiada Amal Kecil Terlepas Dari Timbangan Keadilan',
    backExplanationMalay:
      'Sekecil-kecil kebaikan dan kejahatan tetap direkod, diperlihatkan dan dibalas oleh Allah secara adil.',
    dalilRef: 'Surah Al-Zalzalah 99:7-8',
  },
  {
    id: 'tn-fc-24-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 24,
    frontArabic: 'الْعَادِيَاتِ ضَبْحًا ۞ فَالْمُورِيَاتِ قَدْحًا',
    frontHintMalay: 'Apakah makhluk perang yang dijadikan sumpah dalam 5 ayat pertama Surah al-\'Adiyat?',
    backTitleMalay: 'Kuda Perang Mujahidin Yang Berlari Kencang',
    backExplanationMalay:
      'Dengusan nafasnya dan hentakan kukunya pada batu memercikkan api tatkala menyerang musuh pada waktu subuh.',
    dalilRef: "Surah Al-'Adiyat 100:1-5",
  },
  {
    id: 'tn-fc-24-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 24,
    frontArabic: 'لِرَبِّهِ لَكَنُودٌ · حُصِّلَ مَا فِي الصُّدُورِ',
    frontHintMalay: 'Apakah maksud «kanud» dan apakah maksud «hussila ma fil sudur»?',
    backTitleMalay: 'Kufur Nikmat · Rahsia Hati Didedahkan',
    backExplanationMalay:
      'Manusia sering melupakan nikmat Tuhan dan terlalu cintakan harta, sedangkan isi kubur serta niat tersembunyi di dada bakal dibentangkan.',
    dalilRef: "Surah Al-'Adiyat 100:6-10",
  },
  {
    id: 'tn-fc-25-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 25,
    frontArabic: 'كَالْفَرَاشِ الْمَبْثُوثِ · كَالْعِهْنِ الْمَنفُوشِ',
    frontHintMalay: 'Apakah dua tasybih gambaran manusia dan gunung pada hari al-Qari\'ah?',
    backTitleMalay: 'Kupu-Kupu Bertaburan · Bulu Berwarna Dicarik',
    backExplanationMalay:
      'Manusia berlari lintang-pukang kebingungan seperti serangga mengerumuni api, manakala gunung-ganang hancur ringan berterbangan.',
    dalilRef: "Surah Al-Qari'ah 101:4-5",
  },
  {
    id: 'tn-fc-25-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 25,
    frontArabic: 'فَأُمُّهُ هَاوِيَةٌ ۞ مَا هِيَهْ',
    frontHintMalay: 'Apakah gaya bahasa pada «fa ummuhu hawiyah» dan nama huruf «ha\'» di hujungnya?',
    backTitleMalay: 'Isti\'arah Ibu (Tempat Pelukan) & Ha\' al-Saktah',
    backExplanationMalay:
      'Neraka disamakan dengan ibu kerana menampung dan mendakap penghuninya tanpa lepas; huruf ha\' ialah ha\' saktah penegas bunyi.',
    dalilRef: "Surah Al-Qari'ah 101:9-10",
  },
  {
    id: 'tn-fc-26-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 26,
    frontArabic: 'حَتَّىٰ زُرْتُمُ الْمَقَابِرَ',
    frontHintMalay: 'Apakah isyarat akidah pada pemilihan perkataan «menziarahi» (zurtum) bagi kubur?',
    backTitleMalay: 'Kubur Tempat Singgah Sementara Sebelum Kebangkitan',
    backExplanationMalay:
      'Seorang penziarah pasti keluar meninggalkan tempat ziarah; ini menegaskan alam barzakh berakhir dengan Hari Kebangkitan.',
    dalilRef: 'Surah Al-Takathur 102:2',
  },
  {
    id: 'tn-fc-26-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 26,
    frontArabic: 'عِلْمَ الْيَقِينِ vs عَيْنَ الْيَقِينِ',
    frontHintMalay: 'Bezakan dua tahap keyakinan dalam Surah al-Takathur.',
    backTitleMalay: 'Yakin Melalui Ilmu/Dalil vs Penyaksian Mata Langsung',
    backExplanationMalay:
      '\'Ilmul Yaqin diperoleh di dunia menerusi wahyu, manakala \'Aynul Yaqin berlaku apabila melihat neraka Jahim secara langsung kelak.',
    dalilRef: 'Surah Al-Takathur 102:5-7',
  },
  {
    id: 'tn-fc-27-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 27,
    frontArabic: 'وَالْعَصْرِ ۞ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
    frontHintMalay: 'Apakah empat syarat untuk selamat daripada kerugian sebagaimana digariskan ayat 3?',
    backTitleMalay: 'Iman · Amal Soleh · Pesan Kebenaran · Pesan Sabar',
    backExplanationMalay:
      'Imam al-Syafi\'i menegaskan surah ringkas ini menghimpun pedoman keselamatan individu dan masyarakat.',
    dalilRef: "Surah Al-'Asr 103:1-3",
  },
  {
    id: 'tn-fc-27-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 27,
    frontArabic: 'وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    frontHintMalay: 'Apakah maksud wazan «tawasaw» dari segi tanggungjawab sosial?',
    backTitleMalay: 'Saling Menasihati Secara Timbal Balik',
    backExplanationMalay:
      'Setiap muslim berperanan memberi dan menerima nasihat kebenaran dengan penuh kesabaran.',
    dalilRef: "Surah Al-'Asr 103:3",
  },
  {
    id: 'tn-fc-28-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 28,
    frontArabic: 'هُمَزَةٍ لُّمَزَةٍ',
    frontHintMalay: 'Bezakan kedua-dua sifat keji ini serta wazan «fu\'alah».',
    backTitleMalay: 'Ejekan Isyarat/Berdepan vs Umpatan Belakang (Tabiat)',
    backExplanationMalay:
      'Humazah merujuk isyarat mata/mulut atau penghinaan depan; Lumazah ialah mengata dan mencela di belakang secara berulang.',
    dalilRef: 'Surah Al-Humazah 104:1',
  },
  {
    id: 'tn-fc-28-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 28,
    frontArabic: 'نَارُ اللَّهِ الْمُوقَدَةُ الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ',
    frontHintMalay: 'Mengapakah api al-Hutamah naik membakar hingga ke lubuk hati (al-af\'idah)?',
    backTitleMalay: 'Kerana Hati Sarang Sombong, Tamak & Niat Jahat',
    backExplanationMalay:
      'Bahagian tubuh paling halus ini menanggung kepedihan akibat kesombongan hati ketika menghitung harta dan merendahkan insan.',
    dalilRef: 'Surah Al-Humazah 104:6-9',
  },
  {
    id: 'tn-fc-29-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 29,
    frontArabic: 'طَيْرًا أَبَابِيلَ · حِجَارَةٍ مِّن سِجِّيلٍ',
    frontHintMalay: 'Terangkan tentera Allah yang membinasakan bala tentera bergajah Abrahah.',
    backTitleMalay: 'Kawanan Burung Berduyun · Batu Tanah Terbakar',
    backExplanationMalay:
      'Peristiwa Tahun Gajah ini menjadi tanda irhas memelihara Kaabah menjelang kelahiran Nabi Muhammad SAW.',
    dalilRef: 'Surah Al-Fil 105:1-5',
  },
  {
    id: 'tn-fc-29-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 29,
    frontArabic: 'كَعَصْفٍ مَّأْكُولٍ',
    frontHintMalay: 'Apakah maksud tasybih kehancuran tentera Abrahah di hujung Surah al-Fil?',
    backTitleMalay: 'Lumat Bagaikan Daun/Jerami Dimakan Ulat & Ternakan',
    backExplanationMalay:
      'Menggambarkan betapa lemah dan berkecainya pasukan gergasi manusia di hadapan tentera kecil Allah.',
    dalilRef: 'Surah Al-Fil 105:5',
  },
  {
    id: 'tn-fc-30-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 30,
    frontArabic: 'رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
    frontHintMalay: 'Kemanakah dua ekspedisi dagangan tahunan kaum Quraisy dalam Surah Quraysh?',
    backTitleMalay: 'Yaman (Musim Sejuk) & Syam (Musim Panas)',
    backExplanationMalay:
      'Kehormatan menjaga Kaabah membolehkan Quraisy berdagang aman sepanjang tahun ke dua wilayah tersebut.',
    dalilRef: 'Surah Quraisy 106:1-2',
  },
  {
    id: 'tn-fc-30-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 30,
    frontArabic: 'أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ',
    frontHintMalay: 'Apakah dua nikmat asas negara yang mewajibkan penyembahan Tuhan Pemilik Kaabah?',
    backTitleMalay: 'Nikmat Makanan (Rezeki) & Keamanan Awam',
    backExplanationMalay:
      'Bentuk nakirah «ju\'» dan «khawf» bermaksud terselamat daripada sebarang bentuk kebuluran dan ketakutan.',
    dalilRef: 'Surah Quraisy 106:3-4',
  },
  {
    id: 'tn-fc-31-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 31,
    frontArabic: 'الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ',
    frontHintMalay: 'Apakah rahsia huruf jar «\'an» (bukan «fi») dalam ayat ancaman solat ini?',
    backTitleMalay: 'Lalai Dari Solat (Melengahkan Waktu / Sikap Acuh Tak Acuh)',
    backExplanationMalay:
      'Berbeza dengan terlupa dalam solat («fi») yang dimaafkan melalui sujud sahwi, lalai daripada waktu dan nilai solat ialah sifat munafik.',
    dalilRef: "Surah Al-Ma'un 107:4-5",
  },
  {
    id: 'tn-fc-31-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 31,
    frontArabic: 'يَدُعُّ الْيَتِيمَ · يَمْنَعُونَ الْمَاعُونَ',
    frontHintMalay: 'Terjemahkan kedua-dua sikap tercela yang berkait pendustaan agama ini.',
    backTitleMalay: 'Mengherdik Kasar Anak Yatim · Kedekut Pinjaman Harian',
    backExplanationMalay:
      'Yadu\'\'u bererti menolak kasar hak yatim; al-Ma\'un pula zakat atau perkakas harian yang biasa dipinjam sesama jiran.',
    dalilRef: "Surah Al-Ma'un 107:2 & 7",
  },
  {
    id: 'tn-fc-32-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 32,
    frontArabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۞ فَصَلِّ لِرَبِّكَ وَانْحَرْ',
    frontHintMalay: 'Nyatakan maksud al-Kawthar dan perintah ibadah dalam ayat 2.',
    backTitleMalay: 'Kebaikan Melimpah & Telaga Syurga · Solat & Korban Ikhlas',
    backExplanationMalay:
      'Turun menghibur Nabi SAW setelah ejekan al-\'As bin Wa\'il, memerintah Baginda mendirikan solat dan berkorban hanya kerana Allah.',
    dalilRef: 'Surah Al-Kauthar 108:1-2',
  },
  {
    id: 'tn-fc-32-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 32,
    frontArabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    frontHintMalay: 'Apakah fungsi damir fasl «huwa» dan makna ayat penutup Surah al-Kawthar?',
    backTitleMalay: 'Qasr: Pembencimu Sahajalah Yang Terputus Kebaikan',
    backExplanationMalay:
      'Membuktikan nama Rasulullah SAW terus diagungkan setiap azan hingga kiamat, manakala pembenci Baginda hilang keberkatan.',
    dalilRef: 'Surah Al-Kauthar 108:3',
  },
  {
    id: 'tn-fc-33-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 33,
    frontArabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ ... وَلَا أَنَا عَابِدٌ',
    frontHintMalay: 'Mengapakah gaya penafian bertukar dari kata kerja kepada isim fa\'il?',
    backTitleMalay: 'Penafian Sekarang (Fi\'liyyah) & Kekal Selamanya (Ismiyyah)',
    backExplanationMalay:
      'Menutup terus peluang tawaran kompromi pemimpin Quraisy untuk bergilir menyembah berhala dan Allah setahun demi setahun.',
    dalilRef: 'Surah Al-Kafirun 109:2-5',
  },
  {
    id: 'tn-fc-33-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 33,
    frontArabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    frontHintMalay: 'Apakah maksud prinsip pengakhiran Surah al-Kafirun ini?',
    backTitleMalay: 'Bara\'ah (Berlepas Diri Dari Syirik) Tanpa Kompromi',
    backExplanationMalay:
      'Bukan mengiktiraf kebenaran syirik, sebaliknya menegaskan pemisahan mutlak antara akidah tauhid dan kekufuran.',
    dalilRef: 'Surah Al-Kafirun 109:6',
  },
  {
    id: 'tn-fc-34-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 34,
    frontArabic: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ',
    frontHintMalay: 'Apakah peristiwa bersejarah pada ayat 1 dan apakah tafsiran Ibn Abbas RA mengenainya?',
    backTitleMalay: 'Fath Makkah 8H · Isyarat Hampirnya Kewafatan Nabi SAW',
    backExplanationMalay:
      'Kesempurnaan dakwah setelah kabilah Arab memeluk Islam beramai-ramai (afwaja) menandakan tamatnya tempoh tugas risalah.',
    dalilRef: 'Surah Al-Nasr 110:1-3',
  },
  {
    id: 'tn-fc-34-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 34,
    frontArabic: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ',
    frontHintMalay: 'Apakah doa yang sering dibaca Nabi SAW dalam rukuk dan sujud mengamalkan ayat ini?',
    backTitleMalay: 'Subhanakallahumma Rabbana wa bihamdika, Allahummaghfirli',
    backExplanationMalay:
      'Mengajar umat Islam menyambut kemenangan dengan bertasbih, memuji Allah dan merendah diri memohon ampun.',
    dalilRef: 'Hadis Riwayat Bukhari & Muslim',
  },
  {
    id: 'tn-fc-35-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 35,
    frontArabic: 'تَبَّتْ يَدَا أَبِي لَهَبٍ ... نَارًا ذَاتَ لَهَبٍ',
    frontHintMalay: 'Apakah bukti mukjizat ghaib dan gaya bahasa Jinas dalam Surah al-Masad?',
    backTitleMalay: 'Tidak Pernah Islam Hingga Mati & Jinas «Lahab»',
    backExplanationMalay:
      'Walau hidup bertahun-tahun selepas surah turun, Abu Lahab dan isterinya langsung tidak memeluk Islam untuk membuktikan kebenaran al-Quran.',
    dalilRef: 'Surah Al-Masad 111:1-5',
  },
  {
    id: 'tn-fc-35-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 35,
    frontArabic: 'حَمَّالَةَ الْحَطَبِ · فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ',
    frontHintMalay: 'Siapakah wanita ini dan mengapa digelar pembawa kayu api?',
    backTitleMalay: 'Ummu Jamil (Penabur Duri & Pengadu Domba Fitnah)',
    backExplanationMalay:
      'Digelar pembawa kayu api kerana meletakkan duri di jalan Nabi SAW serta menyalakan api permusuhan; di lehernya tali pintalan neraka.',
    dalilRef: 'Surah Al-Masad 111:4-5',
  },
  {
    id: 'tn-fc-36-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 36,
    frontArabic: 'اللَّهُ الصَّمَدُ',
    frontHintMalay: 'Apakah maksud salah satu nama Allah paling agung dalam ayat 2 Surah al-Ikhlas ini?',
    backTitleMalay: 'Tumpuan Segala Makhluk Lagi Maha Kaya Mutlak',
    backExplanationMalay:
      'Seluruh makhluk berhajat dan bergantung kepada-Nya dalam segala keperluan, manakala Dia sempurna tanpa memerlukan sesuatupun.',
    dalilRef: 'Surah Al-Ikhlas 112:2',
  },
  {
    id: 'tn-fc-36-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 36,
    frontArabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    frontHintMalay: 'Apakah kelebihan Surah al-Ikhlas berbanding keseluruhan isi al-Quran?',
    backTitleMalay: 'Menyamai Sepertiga (1/3) Al-Quran',
    backExplanationMalay:
      'Kerana ia merumuskan seluruh dasar akidah Tauhid murni, menafikan anak, ibu bapa mahupun sekutu setara.',
    dalilRef: 'Surah Al-Ikhlas 112:4 & Hadith Muslim',
  },
  {
    id: 'tn-fc-37-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 37,
    frontArabic: 'غَاسِقٍ إِذَا وَقَبَ · النَّفَّاثَاتِ فِي الْعُقَدِ',
    frontHintMalay: 'Jelaskan kedua-dua ancaman tersembunyi dalam Surah al-Falaq ini.',
    backTitleMalay: 'Kegelapan Malam Menyeluruh & Tukang Sihir Tiup Simpulan',
    backExplanationMalay:
      'Kedua-duanya bahaya tersembunyi yang menuntut kita memohon perlindungan kepada Rabb al-Falaq (Tuhan Pemilik Fajar).',
    dalilRef: 'Surah Al-Falaq 113:3-4',
  },
  {
    id: 'tn-fc-37-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 37,
    frontArabic: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    frontHintMalay: 'Mengapakah kejahatan pendengki diikat dengan syarat «apabila ia berhasad»?',
    backTitleMalay: 'Mudarat Berlaku Apabila Hasad Dizahirkan Menjadi Tindakan',
    backExplanationMalay:
      'Dengki dalam hati masih boleh dilawan oleh mukmin, namun apabila ia dilancarkan menerusi khianat atau ain, perlindungan Allah amat diperlukan.',
    dalilRef: 'Surah Al-Falaq 113:5',
  },
  {
    id: 'tn-fc-38-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 38,
    frontArabic: 'رَبِّ النَّاسِ · مَلِكِ النَّاسِ · إِلَٰهِ النَّاسِ',
    frontHintMalay: 'Mengapakah Surah al-Nas bertawasul dengan 3 sifat agung berbanding 1 sifat dalam al-Falaq?',
    backTitleMalay: 'Taraqqin: Bahaya Waswas Iman Lebih Berat Dari Mudarat Fizikal',
    backExplanationMalay:
      'Disusun bertingkat daripada Pemelihara -> Raja -> Sembahan, serta mengulang «al-nas» untuk memuliakan darjat manusia.',
    dalilRef: 'Surah Al-Nas 114:1-3',
  },
  {
    id: 'tn-fc-38-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 38,
    frontArabic: 'الْوَسْوَاسِ الْخَنَّاسِ · مِنَ الْجِنَّةِ وَالنَّاسِ',
    frontHintMalay: 'Bagaimanakah cara menewaskan sifat «al-Khannas» pada pembisik jahat ini?',
    backTitleMalay: 'Istiqamah Zikrullah & Menjauhi Penghasut Manusia/Jin',
    backExplanationMalay:
      'Syaitan pembisik menguncup undur («yakhnis») sebaik sahaja hamba menyebut nama Allah dan memilih sahabat yang baik.',
    dalilRef: 'Surah Al-Nas 114:4-6',
  },
];

export const TAFSIR_NASAFI_QUIZZES_PART_2: QuizQuestion[] = [
  // Lesson 20
  {
    id: 'tn-q-20-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 20,
    questionMalay:
      'Apakah lima ayat pertama al-Quran yang diturunkan kepada Nabi Muhammad SAW melalui Malaikat Jibril AS di Gua Hira\'?',
    questionArabic: '﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾',
    options: [
      'Surah al-\'Alaq 96:1–5',
      'Surah al-Fatihah 1:1–5',
      'Surah al-Nasr 110:1–3',
      'Surah al-Kawthar 108:1–3',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kesepakatan ulama sebagaimana hadis Sayyidatina Aisyah RA menegaskan wahyu terawal ialah lima ayat awal Surah al-\'Alaq.',
  },
  {
    id: 'tn-q-20-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 20,
    questionMalay:
      'Apakah penawar terakhir yang disarankan kepada Rasulullah SAW pada ayat 19 menghadapi penindasan Abu Jahal?',
    options: [
      'Sujudlah dan dekatkanlah dirimu kepada Allah (wasjud waqtarib)',
      'Membalas ejekan dengan syair panjang',
      'Berhenti mendirikan solat di Masjidil Haram selama-lamanya',
      'Meminta pertolongan daripada golongan musyrikin',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat penutup (ayat sajdah) mengarahkan agar tidak mentaati Abu Jahal, sebaliknya memperbanyak sujud dan mendekatkan diri kepada Allah.',
  },
  // Lesson 21
  {
    id: 'tn-q-21-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 21,
    questionMalay:
      'Kemanakah al-Quran diturunkan secara sekaligus pada malam Laylatul Qadr sebelum diturunkan beransur-ansur selama 23 tahun?',
    options: [
      'Dari Lawh Mahfuz ke Baytul \'Izzah di langit dunia',
      'Terus ke Masjid Nabawi di Madinah dalam satu malam sahaja',
      'Ke Bukit Tur Sina di Mesir',
      'Ke Baitulmaqdis di Palestin',
    ],
    correctIndex: 0,
    explanationMalay:
      'Riwayat sahih Ibn Abbas RA menyebut al-Quran turun sekaligus ke Baytul \'Izzah di langit dunia pada malam al-Qadr, kemudian turun berperingkat mengikut peristiwa.',
  },
  {
    id: 'tn-q-21-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 21,
    questionMalay:
      'Apakah suasana alam dan kerohanian sepanjang malam al-Qadr hingga terbit fajar menurut ayat 5?',
    questionArabic: '﴿سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ﴾',
    options: [
      'Penuh kesejahteraan, rahmat dan salam penghormatan para malaikat kepada ahli ibadah',
      'Berlakunya gempa bumi dan goncangan gunung-ganang',
      'Para malaikat menutup pintu langit daripada doa hamba',
      'Hanya berlangsung selama satu minit sebelum Maghrib',
    ],
    correctIndex: 0,
    explanationMalay:
      'Malam al-Qadr ialah malam kesejahteraan daripada segala kejahatan dan penuh limpahan rahmat hingga fajar menyingsing.',
  },
  // Lesson 22
  {
    id: 'tn-q-22-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 22,
    questionMalay:
      'Apakah maksud kalimah «al-Bayyinah» dalam ayat pertama Surah al-Bayyinah?',
    questionArabic: '﴿حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ ۞ رَسُولٌ مِّنَ اللَّهِ يَتْلُو صُحُفًا مُّطَهَّرَةً﴾',
    options: [
      'Rasulullah Muhammad SAW yang membacakan lembaran suci al-Quran yang tiada kepalsuan',
      'Pedang peperangan milik tentera Rom',
      'Perjanjian dagangan musim panas di Syam',
      'Buku catatan bintang di langit',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 2 terus mentafsirkan «al-Bayyinah» sebagai seorang Rasul dari Allah iaitu Nabi Muhammad SAW yang membacakan lembaran al-Quran suci.',
  },
  {
    id: 'tn-q-22-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 22,
    questionMalay:
      'Apakah gelaran yang diberikan oleh Allah kepada golongan beriman dan beramal soleh di penghujung Surah al-Bayyinah?',
    options: [
      'Khayr al-Bariyyah (sebaik-baik makhluk)',
      'Syarr al-Bariyyah',
      'Ashab al-Fil',
      'Al-Mutaffifin',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 7 mengiktiraf orang beriman lagi beramal soleh sebagai Khayr al-Bariyyah (sebaik-baik makhluk) yang dianugerahi Syurga \'Adn dan keredaan Allah.',
  },
  // Lesson 23
  {
    id: 'tn-q-23-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 23,
    questionMalay:
      'Apakah yang dimaksudkan dengan bumi mengeluarkan «athqalaha» dalam ayat 2 Surah al-Zalzalah?',
    questionArabic: '﴿وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا﴾',
    options: [
      'Mengeluarkan jasad-jasad orang mati dan segala khazanah yang terpendam di dalamnya',
      'Menumbuhkan buah tin dan zaitun sepanjang tahun',
      'Mengumpulkan air sungai di puncak gunung',
      'Menyerap seluruh cahaya matahari dan bintang',
    ],
    correctIndex: 0,
    explanationMalay:
      'Beban berat bumi (athqalaha) merujuk mayat di dalam kubur yang dibangkitkan serta simpanan emas perak yang tertanam.',
  },
  {
    id: 'tn-q-23-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 23,
    questionMalay:
      'Bagaimanakah keadaan manusia ketika keluar dari kubur pada Hari Kiamat dalam ayat 6 («yasduru al-nasu asytata»)?',
    options: [
      'Keluar berkelompok-kelompok berasingan mengikut amal masing-masing untuk melihat balasan',
      'Tinggal kekal di dalam kubur tanpa perlu dibangkitkan',
      'Semuanya masuk ke dalam satu golongan tanpa bezanya amal',
      'Melakukan perjalanan dagangan ke Yaman dan Syam',
    ],
    correctIndex: 0,
    explanationMalay:
      'Asytata bermaksud terbahagi dan berkelompok-kelompok (golongan syurga dan neraka, setiap kaum berbeza-beza) bagi menerima catatan amal.',
  },
  // Lesson 24
  {
    id: 'tn-q-24-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 24,
    questionMalay:
      'Apakah maksud «al-muriyat qadha» dalam rangkaian sumpah awal Surah al-\'Adiyat?',
    questionArabic: '﴿فَالْمُورِيَاتِ قَدْحًا﴾',
    options: [
      'Kuda perang yang kuku kakinya menghentak batu hingga memercikkan api',
      'Burung Ababil yang membawa batu dari laut',
      'Unta bunting sepuluh bulan di padang pasir',
      'Kapal layar yang merentasi lautan luas',
    ],
    correctIndex: 0,
    explanationMalay:
      'Muriyat berasal dari awra (menyalakan api) dan qadha ialah hentakan kaki kuda pada batu keras ketika berlari pantas di medan jihad.',
  },
  {
    id: 'tn-q-24-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 24,
    questionMalay:
      'Apakah sifat negatif manusia yang ditegur dalam ayat 6–8 Surah al-\'Adiyat?',
    options: [
      'Kufur nikmat terhadap Tuhannya (kanud) dan terlalu tamak mencintai harta benda',
      'Rajin bersedekah tanpa mengira masa',
      'Sentiasa bangun solat di waktu subuh',
      'Menjaga amanah anak yatim dengan adil',
    ],
    correctIndex: 0,
    explanationMalay:
      'Inna al-insana li-Rabbihi lakanud (sangat ingkar nikmat) dan wa innahu lihubbil khayri (harta) lasyadid (amat tamak).',
  },
  // Lesson 25
  {
    id: 'tn-q-25-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 25,
    questionMalay:
      'Bagaimanakah keadaan gunung-ganang pada hari al-Qari\'ah mengikut ayat 5?',
    questionArabic: '﴿وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنفُوشِ﴾',
    options: [
      'Hancur berterbangan ringan bagaikan bulu bebiri berwarna yang dicarik-carik',
      'Bertambah tinggi dan kukuh melebihi langit ketujuh',
      'Berubah menjadi kolam air tawar yang tenang',
      'Kekal pegun tidak berubah sedikit pun',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-\'Ihn ialah bulu kambing yang dicelup warna, manakala al-manfusy ialah bulu yang dicarik halus dan ringan diterbangkan angin.',
  },
  {
    id: 'tn-q-25-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 25,
    questionMalay:
      'Apakah nasib orang yang ringan timbangan kebaikannya («khaffat mawazinuhu») pada Hari Pembalasan?',
    options: [
      'Tempat kembalinya («ummuhu») ialah neraka Hawiyah yang membakar hebat',
      'Terus memasuki kehidupan bahagia (\'isyah radiyah)',
      'Diberi kesempatan mengumpul semula harta di dunia',
      'Ditukarkan menjadi tanah bersama haiwan',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 8–11 menegaskan siapa ringan timbangan amalnya akan dicampak ke dalam neraka Hawiyah (api yang amat panas memuncak).',
  },
  // Lesson 26
  {
    id: 'tn-q-26-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 26,
    questionMalay:
      'Mengapakah Surah al-Takathur menggunakan perkataan «zurtum al-maqabir» (kamu menziarahi kubur) untuk menggambarkan kematian?',
    questionArabic: '﴿أَلْهَاكُمُ التَّكَاثُرُ ۞ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ﴾',
    options: [
      'Sebagai isyarat bahawa kubur hanyalah tempat singgah sementara sebelum dibangkitkan ke akhirat',
      'Kerana manusia tidak akan mati selama-lamanya',
      'Kerana ziarah kubur wajib dilakukan setiap jam',
      'Untuk memuji orang yang berlumba membina kubur besar',
    ],
    correctIndex: 0,
    explanationMalay:
      'Seorang penziarah tidak menetap selamanya di tempat ziarah; ini membuktikan pasti berlaku kebangkitan selepas mati.',
  },
  {
    id: 'tn-q-26-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 26,
    questionMalay:
      'Apakah persoalan pasti yang disebut pada ayat terakhir Surah al-Takathur?',
    options: [
      'Semua nikmat yang dikecapi di dunia (kesihatan, keamanan, makanan & air sejuk) pasti akan disoal',
      'Hanya golongan fakir miskin sahaja yang disoal tentang harta',
      'Segala nikmat dunia tidak perlu disyukuri',
      'Manusia hanya disoal tentang warna pakaiannya',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 8: «Thumma latus\'alunna yawma\'idhin \'anil na\'im» — setiap nikmat akan ditanya adakah disyukuri dan digunakan dalam ketaatan.',
  },
  // Lesson 27
  {
    id: 'tn-q-27-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 27,
    questionMalay:
      'Manakah antara berikut BUKAN termasuk dalam empat syarat kejayaan menyelamatkan diri daripada kerugian dalam Surah al-\'Asr?',
    options: [
      'Berlumba mengumpul harta melebihi orang lain',
      'Beriman kepada Allah dengan benar',
      'Melakukan amal soleh dengan ikhlas',
      'Saling berpesan-pesan dengan kebenaran dan kesabaran',
    ],
    correctIndex: 0,
    explanationMalay:
      'Empat syarat kejayaan ialah Iman, Amal Soleh, Tawasi bil-Haq dan Tawasi bil-Sabr.',
  },
  {
    id: 'tn-q-27-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 27,
    questionMalay:
      'Apakah bentuk penegasan balaghah dalam ayat 2 Surah al-\'Asr («Inna al-insana lafi khusr»)?',
    options: [
      'Gabungan sumpah, huruf Inna, Lam al-muzahlaqah dan jumlah ismiyyah serta nakirah «khusr» untuk menggerunkan',
      'Menggunakan ayat soal tanpa jawapan',
      'Menggugurkan semua kata nama manusia',
      'Menyamakan semua manusia telah masuk syurga',
    ],
    correctIndex: 0,
    explanationMalay:
      'Penegasan berganda ini mengingatkan betapa cepatnya modal umur menyusut menuju kerugian tanpa empat pegangan hidup tersebut.',
  },
  // Lesson 28
  {
    id: 'tn-q-28-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 28,
    questionMalay:
      'Apakah perbezaan antara sifat «humazah» dan «lumazah» dalam ayat pertama Surah al-Humazah?',
    options: [
      'Humazah mencela melalui isyarat mata/tangan secara berdepan; Lumazah mengumpat dengan lidah di belakang',
      'Kedua-duanya ialah sifat pujian bagi orang dermawan',
      'Humazah bermaksud rajin bersedekah; Lumazah bermaksud rajin berpuasa',
      'Humazah hanya berlaku kepada burung di angkasa',
    ],
    correctIndex: 0,
    explanationMalay:
      'Wazan fu\'alah pada kedua-duanya menggambarkan tabiat suka menghina secara isyarat mahupun lisan.',
  },
  {
    id: 'tn-q-28-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 28,
    questionMalay:
      'Apakah sangkaan jahil pengumpul harta yang bakhil dalam ayat 3 Surah al-Humazah?',
    questionArabic: '﴿يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ﴾',
    options: [
      'Menyangka hartanya mampu mengekalkan hayatnya di dunia daripada kematian',
      'Mengetahui harta hanya pinjaman sementara daripada Allah',
      'Menginfakkan seluruh hartanya di jalan jihad',
      'Menjadikan hartanya sebagai wakaf masjid dan sekolah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Akhladah bermaksud mengekalkannya hidup selama-lamanya di dunia, yang segera disanggah Allah dengan «Kalla» (tidak sekali-kali!).',
  },
  // Lesson 29
  {
    id: 'tn-q-29-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 29,
    questionMalay:
      'Siapakah pemimpin tentera bergajah dari Yaman yang cuba meruntuhkan Kaabah pada tahun kelahiran Nabi SAW?',
    options: [
      'Abrahah al-Asyram al-Habasyi',
      'Abu Lahab bin Abdul Muttalib',
      'Qudar bin Salif',
      'Raja Namrud dari Babylon',
    ],
    correctIndex: 0,
    explanationMalay:
      'Abrahah al-Asyram gabenor Yaman pimpinan Habasyah memimpin angkatan bergajah bagi mengalihkan jemaah ke gereja al-Qullays.',
  },
  {
    id: 'tn-q-29-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 29,
    questionMalay:
      'Apakah jenis batu yang dilemparkan burung Ababil sehingga membinasakan tentera bergajah?',
    questionArabic: '﴿تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ﴾',
    options: [
      'Batu daripada tanah liat yang terbakar keras (sijjil)',
      'Butir pasir pantai yang lembut',
      'Ketulan salji daripada musim sejuk',
      'Biji gandum dan kurma',
    ],
    correctIndex: 0,
    explanationMalay:
      'Sijjil ialah batu tanah liat terbakar yang menembusi tubuh tentera sehingga mereka lumat bagai daun dimakan ulat (ka-\'asfin ma\'kul).',
  },
  // Lesson 30
  {
    id: 'tn-q-30-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 30,
    questionMalay:
      'Kemanakah arah dua rombongan dagang tradisi kabilah Quraisy yang disebut dalam Surah Quraysh ayat 2?',
    options: [
      'Musim sejuk ke negeri Yaman dan musim panas ke negeri Syam',
      'Musim sejuk ke Mesir dan musim panas ke India',
      'Musim sejuk ke Laut Merah dan musim panas ke Baghdad',
      'Hanya di sekitar lembah Mina sepanjang tahun',
    ],
    correctIndex: 0,
    explanationMalay:
      'Musim sejuk suku Quraisy berdagang ke Yaman yang beriklim hangat, manakala musim panas mereka menuju ke Syam yang nyaman.',
  },
  {
    id: 'tn-q-30-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 30,
    questionMalay:
      'Apakah tuntutan langsung ke atas suku Quraisy sebagai membalas nikmat makanan dan keamanan dalam ayat 3?',
    options: [
      'Menyembah Tuhan Pemilik Baitullah (Kaabah) semata-mata dan meninggalkan berhala',
      'Menambah lagi jumlah berhala di sekitar Kaabah',
      'Menghalang musafir luar memasuki kota Makkah',
      'Menghentikan terus aktiviti perniagaan di pasar Ukaz',
    ],
    correctIndex: 0,
    explanationMalay:
      '«Falya\'budu Rabb hadha al-Bayt» menuntut tauhid mutlak kepada Tuhan yang menyelamatkan mereka daripada kelaparan dan ketakutan.',
  },
  // Lesson 31
  {
    id: 'tn-q-31-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 31,
    questionMalay:
      'Apakah maksud «yadu\'\'u al-yatim» dalam ayat 2 Surah al-Ma\'un?',
    questionArabic: '﴿فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ﴾',
    options: [
      'Menolak anak yatim dengan kasar, mengherdik dan menafikan haknya',
      'Menanggung nafkah dan pendidikan anak yatim dengan kasih sayang',
      'Mengajak anak yatim makan bersama keluarga',
      'Membacakan al-Quran kepada anak yatim',
    ],
    correctIndex: 0,
    explanationMalay:
      'Yadu\'\'u bererti menolak secara kasar dan menyakiti, menzahirkan kekerasan hati orang yang mendustakan Hari Pembalasan.',
  },
  {
    id: 'tn-q-31-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 31,
    questionMalay:
      'Mengapakah ayat 5 berbunyi «\'an salatihim sahun» (lalai DARIPADA solat) dan bukannya «fi salatihim»?',
    options: [
      'Kerana yang dicela ialah sikap mencuaikan dan melengahkan waktu solat, bukannya terlupa rakaat di dalam solat',
      'Kerana sujud sahwi diharamkan apabila terlupa',
      'Kerana orang munafik menunaikan solat dengan paling khusyuk',
      'Kerana solat fardu hanya diwajibkan pada hari Jumaat',
    ],
    correctIndex: 0,
    explanationMalay:
      'Imam al-Nasafi menegaskan «\'an» menunjukkan sikap tidak endah melengahkan waktu atau menunaikan solat untuk riyak, berbeza dengan terlupa seketika dalam solat («fi»).',
  },
  // Lesson 32
  {
    id: 'tn-q-32-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 32,
    questionMalay:
      'Apakah ejekan al-\'As bin Wa\'il ke atas Nabi SAW yang menjadi Sabab Nuzul Surah al-Kawthar?',
    options: [
      'Menggelar Nabi SAW sebagai «abtar» (terputus keturunan dan sebutan) selepas kewafatan putera Baginda',
      'Menuduh Nabi SAW sebagai peniaga kaya raya dari Syam',
      'Meminta Nabi SAW memindahkan Masjidil Aqsa ke Makkah',
      'Menawarkan kompromi menyembah berhala bergilir selama setahun',
    ],
    correctIndex: 0,
    explanationMalay:
      'Apabila putera Baginda wafat, al-\'As bin Wa\'il berkata Nabi SAW akan terputus zuriat dan namanya (abtar), lalu Allah menangkis bahawa pembenci Bagindalah yang terputus.',
  },
  {
    id: 'tn-q-32-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 32,
    questionMalay:
      'Apakah dua ibadah yang diperintahkan dalam ayat 2 Surah al-Kawthar sebagai tanda kesyukuran atas nikmat al-Kawthar?',
    questionArabic: '﴿فَصَلِّ لِرَبِّكَ وَانْحَرْ﴾',
    options: [
      'Mendirikan solat ikhlas kerana Tuhan dan menyembelih haiwan korban (udhiyah)',
      'Berpuasa sepanjang tahun tanpa henti',
      'Membina tembok di sekeliling Bukit Safa',
      'Berhijrah ke Habsyah bersama seluruh penduduk Makkah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Fasalli li-Rabbika (ikhlas menunaikan solat terutama Aidiladha) dan wanhar (menyembelih haiwan korban semata-mata atas nama Allah).',
  },
  // Lesson 33
  {
    id: 'tn-q-33-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 33,
    questionMalay:
      'Apakah cadangan pemimpin kafir Quraisy yang ditolak mentah-mentah oleh Surah al-Kafirun?',
    options: [
      'Tawaran bergilir menyembah tuhan Islam dan berhala Quraisy setahun demi setahun',
      'Tawaran menunaikan haji ke Kaabah tanpa berhala',
      'Permintaan mempelajari huruf jawi dan bahasa Suryani',
      'Cadangan membahagikan hasil perdagangan musim panas',
    ],
    correctIndex: 0,
    explanationMalay:
      'Pembesar Quraisy memujuk agar saling bertolak ansur bergilir menyembah tuhan masing-masing; Surah al-Kafirun memutuskan akidah tidak boleh dikompromi.',
  },
  {
    id: 'tn-q-33-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 33,
    questionMalay:
      'Apakah gelaran penting Surah al-Kafirun yang mencerminkan fungsi akidahnya?',
    options: [
      'Al-Bara\'ah min al-Syirk (Pembebasan diri daripada kesyirikan)',
      'Al-Mu\'awwidhat al-Ula',
      'Surah al-Fara\'id',
      'Surah al-Tadbir al-Madi',
    ],
    correctIndex: 0,
    explanationMalay:
      'Surah al-Kafirun mengisytiharkan pemisahan dan berlepas diri sepenuhnya daripada sebarang unsur syirik dan ibadah jahiliah.',
  },
  // Lesson 34
  {
    id: 'tn-q-34-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 34,
    questionMalay:
      'Apakah yang dilihat oleh para sahabat sebagai kesan langsung selepas Fath Makkah dalam ayat 2 Surah al-Nasr?',
    questionArabic: '﴿وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا﴾',
    options: [
      'Kabilah-kabilah Arab memeluk agama Islam beramai-ramai dan berduyun-duyun (afwaja)',
      'Penduduk Makkah terus meninggalkan Kota Makkah ke Yaman',
      'Bilangan umat Islam semakin berkurang selepas Fath Makkah',
      'Pasaran dagang Quraisy ditutup sepenuhnya',
    ],
    correctIndex: 0,
    explanationMalay:
      'Selepas Fath Makkah tahun 8H, delegasi suku-suku Arab berpusu-pusu datang berbaiah memeluk Islam secara berkelompok besar (afwaja).',
  },
  {
    id: 'tn-q-34-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 34,
    questionMalay:
      'Mengapakah Ibn Abbas RA menanggap Surah al-Nasr sebagai pemberitahuan hampirnya kewafatan Rasulullah SAW?',
    options: [
      'Kerana apabila pertolongan dan Fath Makkah tercapai, bererti misi risalah di dunia hampir selesai lalu Baginda diperintah bersiap dengan tasbih dan istighfar',
      'Kerana terdapat tarikh hijrah tertulis di dalam ayat 1',
      'Kerana Nabi SAW masih belum berhijrah ke Madinah ketika itu',
      'Kerana tiada sesiapa memeluk Islam semasa Fath Makkah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kefahaman halus Ibn Abbas RA itu dipuji oleh Sayyidina Umar al-Khattab RA dalam majlis sahabat Badar.',
  },
  // Lesson 35
  {
    id: 'tn-q-35-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 35,
    questionMalay:
      'Siapakah nama sebenar Abu Lahab dan mengapakah beliau digelar demikian sebelum turun Surah al-Masad?',
    options: [
      '\'Abd al-\'Uzza bin \'Abd al-Muttalib; digelar Abu Lahab kerana wajahnya kemerah-merahan berseri (menyala)',
      'Al-Walid bin al-Mughirah dari Bani Makhzum',
      'Abu Sufyan bin Harb di negeri Syam',
      'Al-Akhnas bin Syariq dari Taif',
    ],
    correctIndex: 0,
    explanationMalay:
      'Nama asalnya \'Abd al-\'Uzza (bapa saudara Nabi SAW), digelar Abu Lahab kerana rona kulitnya kemerahan — namun al-Quran mencipta Jinas azab «nar dhat lahab».',
  },
  {
    id: 'tn-q-35-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 35,
    questionMalay:
      'Apakah maksud «hammalat al-hatab» yang ditujukan kepada isteri Abu Lahab (Ummu Jamil)?',
    options: [
      'Pembawa kayu api berduri ke laluan Nabi SAW dan penyebar api fitnah mengadu domba (namimah)',
      'Suri rumah yang suka memasak untuk fakir miskin',
      'Penjual kayu manis di pasar Kota Madinah',
      'Penjaga kebersihan halaman Masjidil Haram',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kedua-dua maksud tercatat dalam Tafsir al-Nasafi: memikul ranting berduri menyakiti Baginda serta sifat mengadu domba menyalakan permusuhan.',
  },
  // Lesson 36
  {
    id: 'tn-q-36-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 36,
    questionMalay:
      'Apakah makna sifat «al-Samad» dalam ayat kedua Surah al-Ikhlas?',
    questionArabic: '﴿اللَّهُ الصَّمَدُ﴾',
    options: [
      'Penguasa Maha Sempurna yang menjadi tempat bergantung segala makhluk memohon hajat, manakala Dia tidak berhajat kepada sesiapa',
      'Tuhan yang memerlukan bantuan malaikat untuk mencipta',
      'Zat yang beranak dan mempunyai keturunan',
      'Sesuatu yang boleh dibahagi-bahagikan kepada tiga bahagian',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-Samad menafikan segala kekurangan dan pergantungan, sambil meletakkan Allah sebagai tumpuan tunggal doa serta keperluan sekalian makhluk.',
  },
  {
    id: 'tn-q-36-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 36,
    questionMalay:
      'Apakah ganjaran atau nilai Surah al-Ikhlas seperti diriwayatkan dalam Sahih Muslim?',
    options: [
      'Menyamai sepertiga (1/3) al-Quran',
      'Menyamai satu persepuluh (1/10) al-Quran',
      'Hanya sah dibaca sekali setahun pada Aidilfitri',
      'Tidak mempunyai kaitan dengan ilmu tauhid',
    ],
    correctIndex: 0,
    explanationMalay:
      'Surah al-Ikhlas menyamai sepertiga al-Quran kerana ia memadatkan keseluruhan asas tauhid murni (sepertiga daripada kandungan al-Quran).',
  },
  // Lesson 37
  {
    id: 'tn-q-37-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 37,
    questionMalay:
      'Apakah maksud «al-naffathat fil-\'uqad» dalam ayat 4 Surah al-Falaq?',
    questionArabic: '﴿وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ﴾',
    options: [
      'Tukang-tukang sihir yang menghembus jampi pada simpulan tali',
      'Peniup seruling di majlis perkahwinan',
      'Angin kencang yang meniup pasir di padang',
      'Para pengawal yang menjaga pintu kota pada waktu siang',
    ],
    correctIndex: 0,
    explanationMalay:
      'Naffathat fil-\'uqad ialah ahli sihir (wanita mahupun jiwa jahat) yang meniup simpulan benang untuk memudaratkan mangsa seperti peristiwa Labid bin al-A\'sam.',
  },
  {
    id: 'tn-q-37-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 37,
    questionMalay:
      'Apakah amalan sunnah yang digalakkan menggunakan 3 Qul termasuk Surah al-Falaq sebelum tidur?',
    options: [
      'Membacanya lalu meniup lembut ke dua tapak tangan dan menyapukannya ke kepala serta seluruh badan sebanyak 3 kali',
      'Menggantung ayat tersebut di dalam tangkal kulit tanpa dibaca',
      'Membacanya hanya ketika berlaku gerhana matahari sahaja',
      'Meninggalkan bacaan doa sebelum tidur sama sekali',
    ],
    correctIndex: 0,
    explanationMalay:
      'Hadis Aisyah RA menceritakan Rasulullah SAW setiap malam membaca 3 Qul lalu meniup pada kedua tapak tangan dan menyapu tubuh Baginda 3 kali.',
  },
  // Lesson 38
  {
    id: 'tn-q-38-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 38,
    questionMalay:
      'Mengapakah syaitan pembisik digelar «al-Khannas» dalam Surah al-Nas ayat 4?',
    questionArabic: '﴿مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ﴾',
    options: [
      'Kerana ia cepat menguncup, menyelinap dan berundur lari sebaik sahaja manusia berzikir mengingati Allah',
      'Kerana ia hanya wujud di dalam laut dalam',
      'Kerana ia tidak mampu membisikkan sebarang kejahatan apabila manusia lalai',
      'Kerana ia sentiasa menyuruh manusia mendirikan solat berjemaah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kata «yakhnis» bermaksud berundur dan bersembunyi; bisikan syaitan muncul tatkala hati lalai, namun segera kecut lari apabila hamba mengingati Allah.',
  },
  {
    id: 'tn-q-38-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 38,
    questionMalay:
      'Siapakah dua golongan sumber bisikan kejahatan yang disebut pada ayat terakhir al-Quran (Surah al-Nas ayat 6)?',
    options: [
      'Kalangan syaitan jin dan kalangan penghasut manusia («minal jinnati wal-nas»)',
      'Hanya haiwan buas dan tumbuhan berduri',
      'Para malaikat di langit dan gunung-ganang di bumi',
      'Golongan anak yatim dan fakir miskin',
    ],
    correctIndex: 0,
    explanationMalay:
      'Syaitan pembisik jahat datang dalam dua rupa: syaitan bangsa jin yang ghaib dan syaitan bangsa manusia iaitu rakan atau pemuka kesesatan.',
  },
];
