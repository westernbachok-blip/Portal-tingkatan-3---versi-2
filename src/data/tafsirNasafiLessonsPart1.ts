import type { Lesson } from '../types/curriculum';

export const TAFSIR_NASAFI_LESSONS_PART_1: Lesson[] = [
  // =========================================================================
  // PELAJARAN 01: Muqaddimah 'Ulum al-Quran & Manhaj Tafsir (m.s. 3–18)
  // =========================================================================
  {
    id: 1,
    subjectId: 'tafsir-nasafi',
    numberLabel: '01',
    arabicTitle: 'مُقَدِّمَةٌ فِي عُلُوْمِ القُرْآنِ الكَرِيْمِ وَأَنْوَاعِ التَّفْسِيْرِ',
    malayTitle: "Muqaddimah 'Ulum al-Quran & Manhaj Tafsir",
    category: 'ulum_al_quran',
    pageRange: 'm.s. 3–18',
    pdfPages: 'PDF hlm. 4–19',
    startBookPage: 3,
    summaryMalay:
      "Mengupas mabadi' 'Ulum al-Quran, takrif al-Quran, nama serta 7 maqasid utamanya, ayat pertama dan terakhir diturunkan, pembahagian Makki dan Madani (82 Makki, 20 Madani, 12 Mukhtalaf), hikmah nuzul beransur-ansur, tafsir bil-ma'thur serta tafsir bil-ra'yi, dan ketokohan Imam al-Nasafi.",
    visualImage: '',
    visualCaption:
      "Pelajaran 01 (m.s. 3–18): Pengantar 'Ulum al-Quran, sejarah pentafsiran dan metodologi kitab Madarik al-Tanzil oleh Imam al-Nasafi.",
    subtopics: [
      { titleArabic: 'مَبَادِئُ عُلُوْمِ القُرْآنِ وَتَعْرِيْفُهُ وَمَقَاصِدُهُ', titleMalay: "Mabadi' 'Ulum al-Quran, Takrif & Maqasid al-Quran (m.s. 4–7)", bookPage: 4 },
      { titleArabic: 'أَوَّلُ وَآخِرُ مَا نَزَلَ وَالمَكِّيُّ وَالمَدَنِيُّ', titleMalay: 'Ayat Awal/Akhir Turun, Makki-Madani & Nuzul Munajjaman (m.s. 7–12)', bookPage: 7 },
      { titleArabic: 'أَنْوَاعُ التَّفْسِيْرِ وَالإِمَامُ النَّسَفِيُّ', titleMalay: "Tafsir bil-Ma'thur, Tafsir bil-Ra'yi & Imam al-Nasafi (m.s. 12–18)", bookPage: 12 },
    ],
    sections: [
      {
        id: 'tn1-ulum-quran-mabadi',
        headingArabic: 'تَعْرِيْفُ القُرْآنِ وَأَسْمَاؤُهُ وَمَقَاصِدُهُ (ص ٤–٧)',
        headingMalay: '1. Takrif al-Quran, Nama-Nama & Tujuh Maqasid Utamanya (m.s. 4–7)',
        arabicParagraphs: [
          'القُرْآنُ الكَرِيْمُ هُوَ كَلَامُ اللّٰهِ المُعْجِزُ المُنَزَّلُ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ، المَكْتُوْبُ فِي المَصَاحِفِ، المَنْقُوْلُ إِلَيْنَا بِالتَّوَاتُرِ، المُتَعَبَّدُ بِتِلَاوَتِهِ، المَبْدُوْءُ بِسُوْرَةِ الفَاتِحَةِ وَالمَخْتُوْمُ بِسُوْرَةِ النَّاسِ.',
          'وَمِنْ أَشْهَرِ أَسْمَائِهِ: القُرْآنُ وَالفُرْقَانُ وَالكِتَابُ وَالذِّكْرُ وَالتَّنْزِيْلُ. وَأَهَمُّ مَقَاصِدِهِ السَّبْعَةِ: هِدَايَةُ النَّاسِ كَافَّةً، وَإِثْبَاتُ تَوْحِيْدِ اللّٰهِ وَأُلُوْهِيَّتِهِ، وَإِصْلَاحُ النُّفُوْسِ وَالمُجْتَمَعِ، وَتَقْرِيْرُ العِبَادَاتِ وَالمُعَامَلَاتِ، وَتَذْكِيْرُ النَّاسِ بِالبَعْثِ وَالجَزَاءِ، وَقَصَصُ الأَنْبِيَاءِ لِلْعِبْرَةِ، وَتَحَدِّي البَشَرِ بِإِعْجَازِهِ الخَالِدِ.',
        ],
        malayParagraphs: [
          'Para ulama mentakrifkan al-Quran sebagai kalam Allah yang bersifat mukjizat, diturunkan kepada Nabi Muhammad SAW, tertulis dalam mashaf, diriwayatkan secara mutawatir, membacanya dikira sebagai ibadah, dimulakan dengan Surah al-Fatihah dan diakhiri dengan Surah al-Nas. Ilmu \'Ulum al-Quran membahaskan segala aspek penurunan, pengumpulan, qiraat, i\'jaz dan pentafsirannya.',
          'Al-Quran memiliki nama-nama agung seperti al-Quran, al-Furqan (pemisah hak dan batil), al-Kitab, al-Dhikr dan al-Tanzil. Kitab ini juga menggariskan tujuh maqasid al-Quran: membawa hidayah sejagat, menegakkan akidah tauhid, membina akhlak serta keadilan masyarakat, menyusun hukum ibadah dan muamalat, mengingatkan Hari Kebangkitan, mengambil ibrah kisah umat terdahulu dan menzahirkan mukjizat abadi.',
        ],
      },
      {
        id: 'tn1-makki-madani-nuzul',
        headingArabic: 'أَوَّلُ وَآخِرُ مَا نَزَلَ وَالمَكِّيُّ وَالمَدَنِيُّ وَالتَّنْجِيْمُ (ص ٧–١٢)',
        headingMalay: '2. Ayat Awal & Akhir Turun, Makki-Madani dan Hikmah Nuzul Beransur (m.s. 7–12)',
        arabicParagraphs: [
          'أَوَّلُ مَا نَزَلَ مُطْلَقًا خَمْسُ آيَاتٍ مِنْ صَدْرِ سُوْرَةِ العَلَقِ: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾، وَأَمَّا آخِرُ مَا نَزَلَ عَلَى الرَّاجِحِ فَقَوْلُهُ تَعَالَى: ﴿وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ﴾ (البَقَرَةُ ٢٨١). وَيَنْقَسِمُ القُرْآنُ بِاعْتِبَارِ زَمَنِ النُّزُوْلِ إِلَى: مَكِّيٍّ (مَا نَزَلَ قَبْلَ الهِجْرَةِ وَعَدَدُ سُوَرِهِ ٨٢ سُوْرَةً)، وَمَدَنِيٍّ (مَا نَزَلَ بَعْدَ الهِجْرَةِ وَعَدَدُهُ ٢٠ سُوْرَةً)، وَمُخْتَلَفٍ فِيْهِ (١٢ سُوْرَةً).',
          'وَقَدْ نَزَلَ القُرْآنُ مُنَجَّمًا (مُفَرَّقًا) عَلَى ثَلَاثٍ وَعِشْرِيْنَ سَنَةً لِحِكَمٍ عَظِيْمَةٍ؛ مِنْهَا تَثْبِيْتُ فُؤَادِ النَّبِيِّ ﷺ، وَالتَّدَرُّجُ فِي التَّشْرِيْعِ وَتَرْبِيَةِ الأُمَّةِ، وَمُسَايَرَةُ الحَوَادِثِ وَالإِجَابَةُ عَنْ أَسْئِلَةِ السَّائِلِيْنَ، وَتَيْسِيْرُ الحِفْظِ وَالفَهْمِ، وَالدَّلَالَةُ القَاطِعَةُ عَلَى أَنَّهُ تَنْزِيْلٌ مِنْ حَكِيْمٍ حَمِيْدٍ.',
        ],
        malayParagraphs: [
          'Wahyu pertama yang diturunkan secara mutlak ialah lima ayat awal Surah al-\'Alaq di Gua Hira\', manakala ayat terakhir menurut pendapat terkuat ialah Surah al-Baqarah ayat 281 tentang hari kembali kepada Allah. Dari sudut masa penurunan, al-Quran terbahagi kepada Makki (turun sebelum Hijrah — 82 surah, berciri ayat pendek, sumpah dan fokus tauhid serta hari akhirat) dan Madani (turun selepas Hijrah — 20 surah, menumpukan syariat, muamalat dan perbahasan Ahli Kitab), serta 12 surah yang diperselisihkan (mukhtalaf fiha).',
          'Penurunan al-Quran secara beransur-ansur (munajjaman) sepanjang 23 tahun mengandungi hikmah besar (m.s. 10–12): meneguhkan hati Rasulullah SAW menghadapi tentangan Quraisy, mendidik umat secara bertahap (tadarruj) seperti pengharaman arak secara berperingkat, menjawab persoalan semasa yang timbul, memudahkan hafazan serta kefahaman, dan membuktikan kesatuan susunan al-Quran datang daripada Allah Yang Maha Bijaksana.',
        ],
      },
      {
        id: 'tn1-manhaj-tafsir-nasafi',
        headingArabic: 'أَنْوَاعُ التَّفْسِيْرِ وَمَنْهَجُ الإِمَامِ النَّسَفِيِّ (ص ١٢–١٨)',
        headingMalay: "3. Tafsir bil-Ma'thur, Tafsir bil-Ra'yi & Keistimewaan Tafsir al-Nasafi (m.s. 12–18)",
        arabicParagraphs: [
          'يَنْقَسِمُ التَّفْسِيْرُ إِلَى قِسْمَيْنِ رَئِيْسَيْنِ: (١) التَّفْسِيْرُ بِالمَأْثُوْرِ، وَهُوَ تَفْسِيْرُ القُرْآنِ بِالقُرْآنِ أَوْ بِالسُّنَّةِ النَّبَوِيَّةِ أَوْ بِأَقْوَالِ الصَّحَابَةِ وَالتَّابِعِيْنَ، وَمِنْ أَشْهَرِ كُتُبِهِ: جَامِعُ البَيَانِ لِابْنِ جَرِيْرٍ الطَّبَرِيِّ وَتَفْسِيْرُ ابْنِ كَثِيْرٍ؛ (٢) التَّفْسِيْرُ بِالرَّأْيِ، وَهُوَ التَّفْسِيْرُ بِالِاجْتِهَادِ المُعْتَمِدِ عَلَى أُصُوْلِ اللُّغَةِ وَالشَّرِيْعَةِ؛ وَهُوَ مَحْمُوْدٌ إِنْ وَافَقَ الضَّوَابِطَ، وَمَذْمُوْمٌ إِنْ صَدَرَ عَنْ جَهْلٍ أَوْ هَوًى.',
          'وَكِتَابُ «مَدَارِكِ التَّنْزِيْلِ وَحَقَائِقِ التَّأْوِيْلِ» لِلْإِمَامِ أَبِي البَرَكَاتِ عَبْدِ اللّٰهِ بْنِ أَحْمَدَ النَّسَفِيِّ (ت ٧١٠هـ) مِنَ الكُتُبِ الجَامِعَةِ المُعْتَمَدَةِ الَّتِي تَمَيَّزَتْ بِالاِعْتِدَالِ، وَالإِيْجَازِ البَلِيْغِ، وَالعِنَايَةِ بِالأَسْرَارِ البَلَاغِيَّةِ، وَتَجَنُّبِ الإِسْرَائِيْلِيَّاتِ المُرْفُوْضَةِ وَالحَشْوِ الطَّوِيْلِ.',
        ],
        malayParagraphs: [
          'Ilmu tafsir terbahagi kepada dua aliran utama: Tafsir bil-Ma\'thur (menafsirkan al-Quran dengan al-Quran, hadis Nabi SAW, kata-kata sahabat dan tabi\'in — seperti Tafsir al-Tabari dan Tafsir Ibn Kathir) dan Tafsir bil-Ra\'yi (pentafsiran berasaskan ijtihad yang terbahagi kepada Mahmud/terpuji apabila memenuhi 15 syarat ilmu bahasa serta usul syariat seperti Mafatih al-Ghayb oleh al-Razi dan Tafsir al-Nasafi, serta Madhmum/tercela apabila menafsir tanpa ilmu atau mengikut hawa nafsu).',
          'Imam Abu al-Barakat al-Nasafi (wafat 710H) menyusun karya agung Madarik al-Tanzil wa Haqa\'iq al-Ta\'wil sebagai kitab tafsir pertengahan yang padat dengan maksud tepat, jauh daripada kisah Isra\'iliyyat yang batil, kaya dengan qiraat mutawatirah serta amat menonjol dalam menghuraikan al-Asrar al-Balaghiyyah (kehalusan sastera al-Quran).',
        ],
        bulletPointsArabic: [
          'مَجْمُوْعُ سُوَرِ القُرْآنِ ١١٤ سُوْرَةً: ٨٢ مَكِّيَّةً، ٢٠ مَدَنِيَّةً، وَ١٢ مُخْتَلَفًا فِيْهَا.',
          'جُزْءُ عَمَّ يَضُمُّ ٣٧ سُوْرَةً تَبْدَأُ بِسُوْرَةِ النَّبَإِ (٧٨) وَتُخْتَمُ بِسُوْرَةِ النَّاسِ (١١٤).',
          'أَهْدَافُ الدِّرَاسَةِ (ص ١٨): إِدْرَاكُ عَظَمَةِ القُرْآنِ وَبَلَاغَتِهِ وَتَدَبُّرُ مَعَانِيْهِ وَالعَمَلُ بِهَدْيِهِ.',
        ],
        bulletPointsMalay: [
          'Bilangan keseluruhan surah al-Quran ialah 114 surah: 82 Makkiyyah, 20 Madaniyyah dan 12 Mukhtalaf fiha.',
          'Juzuk \'Amma merangkumi 37 surah daripada Surah al-Naba\' (78) hingga Surah al-Nas (114).',
          'Objektif pengajian (m.s. 18): memahami mufradat & tafsiran sahih, menghayati Asrar Balaghiyyah dan mengamalkan tuntutan surah.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn1-ev-1',
        type: 'quran',
        arabicText: '﴿وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ وَنَزَّلْنَاهُ تَنزِيلًا﴾',
        sourceArabic: 'سُوْرَةُ الإِسْرَاءِ ١٧:١٠٦',
        sourceMalay: "Surah Al-Isra' 17:106",
        malayTranslation: 'Dan al-Quran itu Kami bahagi-bahagikan (turunnya sedikit demi sedikit) supaya engkau membacakannya kepada manusia dengan lambat tenang; dan Kami menurunkannya beransur-ansur.',
        takeawayMalay: 'Dalil al-Quran bahawa penurunan wahyu secara munajjaman bertujuan memudahkan bacaan, penghafalan dan penghayatan umat.',
      },
      {
        id: 'tn1-ev-2',
        type: 'quran',
        arabicText: '﴿إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ﴾',
        sourceArabic: 'سُوْرَةُ يُوْسُفَ ١٢:٢',
        sourceMalay: 'Surah Yusuf 12:2',
        malayTranslation: 'Sesungguhnya Kami menurunkan kitab itu sebagai Quran yang berbahasa Arab, supaya kamu (menggunakan akal untuk) memahaminya.',
        takeawayMalay: 'Menegaskan kepentingan menguasai bahasa Arab dan balaghah sebagai syarat utama Tafsir bil-Ra\'yi al-Mahmud.',
      },
    ],
    glossary: [
      { termArabic: 'عُلُوْمُ القُرْآنِ', transliteration: '\'Ulum al-Quran', meaningMalay: 'Himpunan ilmu yang membahaskan selok-belok al-Quran dari sudut penurunan, pengumpulan, qiraat & tafsir' },
      { termArabic: 'التَّنْجِيْمُ', transliteration: 'Al-Tanjim', meaningMalay: 'Penurunan al-Quran secara berperingkat mengikut peristiwa sepanjang 23 tahun' },
      { termArabic: 'المَكِّيُّ وَالمَدَنِيُّ', transliteration: 'Al-Makki wal-Madani', meaningMalay: 'Surah yang turun sebelum Hijrah Nabi SAW (Makki) dan sesudah Hijrah (Madani)' },
      { termArabic: 'التَّفْسِيْرُ بِالمَأْثُوْرِ', transliteration: 'Tafsir bil-Ma\'thur', meaningMalay: 'Tafsir berdasarkan nas al-Quran, hadis, kata sahabat dan tabi\'in' },
      { termArabic: 'التَّفْسِيْرُ بِالرَّأْيِ المَحْمُوْدِ', transliteration: 'Tafsir bil-Ra\'yi al-Mahmud', meaningMalay: 'Tafsir secara ijtihad yang menepati kaedah bahasa Arab, usul syariat dan akidah sahih' },
      { termArabic: 'الأَسْرَارُ البَلَاغِيَّةُ', transliteration: 'Al-Asrar al-Balaghiyyah', meaningMalay: 'Kehalusan gaya bahasa, majaz, isti\'arah dan susunan sastera al-Quran yang menjadi fokus Imam al-Nasafi' },
    ],
    practicalReflection: {
      titleMalay: "Penghayatan Pengantar 'Ulum al-Quran",
      pointsMalay: [
        'Memelihara adab dalam memahami al-Quran dengan merujuk kitab tafsir muktabar seperti Tafsir al-Nasafi.',
        'Menjauhi penafsiran tanpa ilmu bahasa Arab dan dalil syarak (al-tafsir bil-ra\'yi al-madhmum).',
        'Menghargai kegigihan ulama mengumpul dan mensyarahkan al-Quran bagi membimbing generasi pelajar.',
      ],
      actionPromptMalay: 'Catat 3 perbezaan utama antara ciri-ciri Surah Makkiyyah dan Madaniyyah dalam buku nota anda.',
    },
    tutorPrompts: [
      'Apakah takrif al-Quran al-Karim dan apakah tujuh maqasid utamanya menurut kitab ini?',
      'Terangkan empat hikmah penurunan al-Quran secara beransur-ansur (munajjaman).',
      'Apakah perbezaan antara Tafsir bil-Ma\'thur dengan Tafsir bil-Ra\'yi Mahmud dan Madhmum?',
    ],
  },

  // =========================================================================
  // PELAJARAN 02: Surah Al-Naba' (78) · m.s. 19–26
  // =========================================================================
  {
    id: 2,
    subjectId: 'tafsir-nasafi',
    numberLabel: '02',
    arabicTitle: 'سُوْرَةُ النَّبَإِ (مَكِّيَّةٌ · ٤٠ آيَةً)',
    malayTitle: "Surah Al-Naba' (78)",
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 19–26',
    pdfPages: 'PDF hlm. 20–27',
    startBookPage: 19,
    summaryMalay:
      'Membahaskan persoalan golongan musyrikin tentang berita besar (Hari Kebangkitan), sembilan bukti kekuasaan Allah pada penciptaan bumi, gunung, manusia dan alam, peristiwa Yawm al-Fasl, balasan taghin di Jahannam serta nikmat muttaqin di syurga.',
    visualImage: '',
    visualCaption: "Pelajaran 02 (m.s. 19–26): Tafsir Surah Al-Naba' — Berita besar Hari Kebangkitan dan dalil kekuasaan Allah.",
    subtopics: [
      { titleArabic: 'مَوْقِفُ المُشْرِكِيْنَ مِنَ البَعْثِ وَدَلَائِلُ القُدْرَةِ (١–١٦)', titleMalay: 'Persoalan Hari Kebangkitan & 9 Bukti Kekuasaan Allah (1–16)', bookPage: 19 },
      { titleArabic: 'يَوْمُ الفَصْلِ وَمَصِيْرُ الطَّاغِيْنَ وَالمُتَّقِيْنَ (١٧–٤٠)', titleMalay: 'Hari Pemutusan, Azab Taghin & Nikmat Syurga (17–40)', bookPage: 21 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ مِنَ السُّوْرَةِ (ص ٢٤–٢٥)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 24–25)', bookPage: 24 },
    ],
    sections: [
      {
        id: 'tn2-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ النَّبَإِ: البَعْثُ وَدَلَائِلُ القُدْرَةِ وَالجَزَاءُ (ص ١٩–٢٤)',
        headingMalay: "1. Tafsir Surah Al-Naba': Persoalan Kiamat, Dalil Alam & Balasan (m.s. 19–24)",
        arabicParagraphs: [
          'بَدَأَتِ السُّوْرَةُ بِاِسْتِفْهَامِ تَعْجِيْبٍ وَتَهْوِيْلٍ عَنْ تَسَاؤُلِ المُشْرِكِيْنَ: ﴿عَمَّ يَتَسَاءَلُونَ ۞ عَنِ النَّبَإِ الْعَظِيمِ﴾ وَهُوَ يَوْمُ البَعْثِ وَالقُرْآنُ الَّذِي يُنْبِئُ عَنْهُ، فَقَدِ اخْتَلَفُوْا فِيْهِ بَيْنَ مُصَدِّقٍ وَمُكْذِّبٍ. ثُمَّ أَتْبَعَ ذٰلِكَ بِالتَّهْدِيْدِ: ﴿كَلَّا سَيَعْلَمُونَ﴾، ثُمَّ سَاقَ تِسْعَةَ دَلَائِلَ عَلَى قُدْرَةِ اللّٰهِ تَعَالَى: تَمْهِيْدُ الأَرْضِ كَالْمِهَادِ، وَجَعْلُ الجِبَالِ أَوْتَادًا تَثْبُتُ بِهَا الأَرْضُ، وَخَلْقُ الإِنْسَانِ أَزْوَاجًا، وَجَعْلُ النَّوْمِ سُبَاتًا لِلرَّاحَةِ، وَاللَّيْلِ لِبَاسًا سَاتِرًا، وَالنَّهَارِ مَعَاشًا، وَبِنَاءُ سَبْعٍ شِدَادٍ، وَجَعْلُ الشَّمْسِ سِرَاجًا وَهَّاجًا، وَإِنْزَالُ المَاءِ الثَّجَّاجِ مِنَ المُعْصِرَاتِ لِإِخْرَاجِ الحَبِّ وَالنَّبَاتِ وَجَنَّاتٍ أَلْفَافًا.',
          'ثُمَّ وَصَفَ السُّوْرَةُ يَوْمَ الفَصْلِ (يَوْمَ القِيَامَةِ) الَّذِي يَفْصِلُ اللّٰهُ فِيْهِ بَيْنَ الخَلَائِقِ؛ إِذْ يُنْفَخُ فِي الصُّوْرِ فَيَأْتِي النَّاسُ أَفْوَاجًا، وَتُفَتَّحُ السَّمَاءُ أَبْوَابًا، وَتُسَيَّرُ الجِبَالُ فَتَصِيْرُ سَرَابًا. وَتَرْصُدُ جَهَنَّمُ الطَّاغِيْنَ المُتَجَاوِزِيْنَ الحُدُوْدَ مَآبًا لَا يَذُوْقُوْنَ فِيْهَا بَرْدًا وَلَا شَرَابًا إِلَّا حَمِيْمًا مُغْلًى وَغَسَّاقًا، أَمَّا المُتَّقُوْنَ فَلَهُمْ مَفَازٌ وَحَدَائِقُ وَأَعْنَابٌ وَكَأْسٌ دِهَاقٌ مَمْلُوْءَةٌ لَا لَغْوَ فِيْهَا وَلَا كِذَّابَ، وَفِي الخِتَامِ يَتَمَنَّى الكَافِرُ أَنْ يَكُوْنَ تُرَابًا يَوْمَ يَنْظُرُ المَرْءُ مَا قَدَّمَتْ يَدَاهُ.',
        ],
        malayParagraphs: [
          'Surah al-Naba\' dimulakan dengan pertanyaan bernada takjub dan amaran terhadap golongan Quraisy yang saling berdebat tentang "al-Naba\' al-\'Azim" — iaitu berita besar Hari Kebangkitan dan kebenaran al-Quran. Allah menegaskan penolakan mereka dengan ancaman berganda «Kalla saya\'lamun» (Kelak mereka pasti mengetahui hakikatnya!).',
          'Bagi membuktikan kekuasaan menghidupkan semula manusia yang telah mati, Allah membentangkan sembilan bukti alam yang dapat disaksikan setiap hari (ayat 6–16): bumi dihamparkan bagaikan buaian (mihad), gunung-ganang dipasakkan sebagai pasak bumi (awtad), penciptaan berpasang-pasangan, tidur sebagai kerehatan tubuh (subat), malam ibarat pakaian yang menutupi, siang untuk mencari rezeki, tujuh petala langit yang kukuh, matahari sebagai pelita menyala terang (sirajan wahhaja), serta hujan lebat (ma\' thajjaj) dari awan mendung (al-mu\'sirat) yang menumbuhkan biji-bijian dan kebun rimbun (alfaf).',
          'Bahagian akhir surah (ayat 17–40) menggambarkan kedahsyatan Hari Pemutusan (Yawm al-Fasl): tiupan sangkakala, langit terbelah menjadi banyak pintu, gunung melayang menjadi fatamorgana (sarab). Neraka Jahannam sedia mengintai golongan melampaui batas (taghin) dengan minuman hamim (air mendidih) dan ghassaq (nanah sejuk ahli neraka). Sebaliknya orang bertakwa memperoleh kemenangan (mafaz), kebun buah-buahan, piala penuh (ka\'san dihaqa) tanpa ucapan sia-sia, lalu diakhiri penyesalan orang kafir yang berharap dirinya menjadi tanah apabila semua haiwan selesai diqisas lalu bertukar menjadi debu.',
        ],
      },
      {
        id: 'tn2-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ مِنَ السُّوْرَةِ (ص ٢٤–٢٥)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 24–25)',
        arabicParagraphs: [
          'تَزْخَرُ السُّوْرَةُ بِالتَّشْبِيْهَاتِ البَلِيْغَةِ كَتَشْبِيْهِ الأَرْضِ بِالمِهَادِ وَالجِبَالِ بِالأَوْتَادِ وَاللَّيْلِ بِاللِّبَاسِ وَالجِبَالِ المُتَفَتِّتَةِ بِالسَّرَابِ؛ وَفِي التَّكْرَارِ: ﴿كَلَّا سَيَعْلَمُونَ ۞ ثُمَّ كَلَّا سَيَعْلَمُونَ﴾ إِيْذَانٌ بِتَأْكِيْدِ الوَعِيْدِ وَتَهْوِيْلِهِ.',
        ],
        malayParagraphs: [
          'Dari sudut balaghah Tafsir al-Nasafi, penggunaan tasybih baligh amat ketara ketika menyamakan bumi dengan hamparan katil bayi, gunung dengan pasak khemah, malam dengan pakaian yang membaluti, dan gunung yang hancur pada Hari Kiamat dengan bayangan fatamorgana (sarab). Pengulangan ungkapan «Kalla saya\'lamun» disusuli «Thumma kalla saya\'lamun» memberi penegasan berganda terhadap ancaman azab.',
        ],
        bulletPointsArabic: [
          'اسْتِفْهَامُ التَّعْجِيْبِ وَالتَّفْخِيْمِ فِي ﴿عَمَّ يَتَسَاءَلُونَ﴾ وَتَهْوِيْلُ النَّبَإِ العَظِيْمِ.',
          'التَّشْبِيْهُ البَلِيْغُ فِي «الأَرْضَ مِهَادًا» وَ«الجِبَالَ أَوْتَادًا» وَ«اللَّيْلَ لِبَاسًا» وَ«كَانَتْ سَرَابًا».',
          'إِثْبَاتُ البَعْثِ بِالقِيَاسِ عَلَى إِحْيَاءِ الأَرْضِ المَيْتَةِ بِالمَاءِ الثَّجَّاجِ وَتَنْوِيْعِ الجَزَاءِ بِالعَدْلِ.',
        ],
        bulletPointsMalay: [
          'Istifham takjub dan tasybih baligh mengukuhkan kehebatan ciptaan Allah sebagai dalil Kiamat.',
          'Pengulangan «Kalla saya\'lamun» berfungsi sebagai amaran berat terhadap pengingkar Hari Kebangkitan.',
          'Pengajaran utama: merenung tanda kekuasaan Allah mengukuhkan iman kepada Hari Akhirat serta mendorong ketaatan.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn2-ev-1',
        type: 'quran',
        arabicText:
          '﴿عَمَّ يَتَسَاءَلُونَ ۞ عَنِ النَّبَإِ الْعَظِيمِ ۞ الَّذِي هُمْ فِيهِ مُخْتَلِفُونَ ۞ كَلَّا سَيَعْلَمُونَ ۞ ثُمَّ كَلَّا سَيَعْلَمُونَ ۞ أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا ۞ وَالْجِبَالَ أَوْتَادًا﴾',
        sourceArabic: 'سُوْرَةُ النَّبَإِ ٧٨:١–٧',
        sourceMalay: "Surah Al-Naba' 78:1-7",
        malayTranslation:
          'Tentang apakah mereka bertanya-tanya? Tentang berita yang besar (Hari Kebangkitan), yang mereka berselisih faham tentangnya. Jangan sekali-kali (bersikap demikian)! Mereka akan mengetahui kelak (akibatnya). Sekali lagi jangan sekali-kali! Mereka akan mengetahui kelak. Bukankah Kami telah menjadikan bumi sebagai hamparan, dan gunung-ganang sebagai pasak?',
        takeawayMalay: 'Menghubungkan persoalan musyrikin tentang Kiamat terus kepada bukti penciptaan bumi dan pasak gunung.',
      },
      {
        id: 'tn2-ev-2',
        type: 'quran',
        arabicText:
          '﴿إِنَّ لِلْمُتَّقِينَ مَفَازًا ۞ حَدَائِقَ وَأَعْنَابًا ۞ وَكَوَاعِبَ أَتْرَابًا ۞ وَكَأْسًا دِهَاقًا ۞ لَّا يَسْمَعُونَ فِيهَا لَغْوًا وَلَا كِذَّابًا﴾',
        sourceArabic: 'سُوْرَةُ النَّبَإِ ٧٨:٣١–٣٥',
        sourceMalay: "Surah Al-Naba' 78:31-35",
        malayTranslation:
          'Sesungguhnya orang-orang yang bertakwa disediakan tempat kejayaan (syurga), iaitu taman-taman buah-buahan dan anggur; serta bidadari-bidadari sebaya; dan piala-piala yang penuh melimpah. Mereka tidak mendengar di dalamnya perkataan sia-sia mahupun dusta.',
        takeawayMalay: 'Balasan ketenangan rohani dan jasmani bagi golongan muttaqin.',
      },
    ],
    glossary: [
      { termArabic: 'النَّبَإِ العَظِيْمِ', transliteration: 'Al-Naba\' al-\'Azim', meaningMalay: 'Berita yang amat besar iaitu Hari Kebangkitan (atau al-Quran)' },
      { termArabic: 'مِهَادًا', transliteration: 'Mihada', meaningMalay: 'Hamparan rata lagi selesa didiami bagai buaian' },
      { termArabic: 'أَوْتَادًا', transliteration: 'Awtada', meaningMalay: 'Pasak-pasak yang mengukuhkan bumi agar tidak bergoncang' },
      { termArabic: 'سُبَاتًا', transliteration: 'Subata', meaningMalay: 'Kerehatan bagi tubuh daripada kepenatan gerak kerja' },
      { termArabic: 'المُعْصِرَاتِ', transliteration: 'Al-Mu\'sirat', meaningMalay: 'Awan mendung yang sarat dengan wap air sedia menurunkan hujan' },
      { termArabic: 'حَمِيْمًا وَغَسَّاقًا', transliteration: 'Hamiman wa ghassaqa', meaningMalay: 'Air menggelegak panas dan nanah sejuk meloyakan ahli neraka' },
      { termArabic: 'مَفَازًا', transliteration: 'Mafaza', meaningMalay: 'Kejayaan dan tempat kemenangan (Syurga)' },
    ],
    practicalReflection: {
      titleMalay: "Penghayatan Surah Al-Naba'",
      pointsMalay: [
        'Memerhati keajaiban bumi, malam dan siang sebagai latihan tafakkur mengagungkan Allah.',
        'Menjauhi sikap melampaui batas syariat (tughyan) yang membawa penyesalan di Yawm al-Fasl.',
        'Melazimi amalan bertakwa agar layak menikmati ketenangan syurga yang bebas daripada kata sia-sia.',
      ],
      actionPromptMalay: 'Senaraikan 9 nikmat penciptaan alam dalam Surah al-Naba\' ayat 6–16 dan syukuri setiap satunya.',
    },
    tutorPrompts: [
      'Apakah maksud «al-Naba\' al-\'Azim» dan mengapa ayat 4–5 mengulang «Kalla saya\'lamun»?',
      'Huraikan maksud mihad, awtad, subat, mu\'sirat dan ghassaq menurut Tafsir al-Nasafi.',
      'Apakah rahsia balaghah di sebalik tasybih gunung dengan pasak dan fatamorgana dalam Surah al-Naba\'?',
    ],
  },

  // =========================================================================
  // PELAJARAN 03: Surah Al-Nazi'at (79) · m.s. 27–34
  // =========================================================================
  {
    id: 3,
    subjectId: 'tafsir-nasafi',
    numberLabel: '03',
    arabicTitle: 'سُوْرَةُ النَّازِعَاتِ (مَكِّيَّةٌ · ٤٦ آيَةً)',
    malayTitle: "Surah Al-Nazi'at (79)",
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 27–34',
    pdfPages: 'PDF hlm. 28–35',
    startBookPage: 27,
    summaryMalay:
      'Membahaskan sumpah Allah dengan lima sifat malaikat, kepastian tiupan sangkakala (al-Rajifah dan al-Radifah), kisah Nabi Musa AS berdakwah kepada Firaun yang mendabik dada sebagai tuhan, perbandingan penciptaan langit dan bumi, serta tempat kembali bagi yang melampaui batas berbanding yang takut akan kebesaran Allah.',
    visualImage: '',
    visualCaption: "Pelajaran 03 (m.s. 27–34): Tafsir Surah Al-Nazi'at — Malaikat pencabut nyawa, kisah Musa-Firaun dan Hari al-Tammah al-Kubra.",
    subtopics: [
      { titleArabic: 'القَسَمُ بِالمَلَائِكَةِ وَالبَعْثُ (١–١٤)', titleMalay: 'Sumpah Malaikat & Jawapan Terhadap Pengingkar Kebangkitan (1–14)', bookPage: 27 },
      { titleArabic: 'قِصَّةُ مُوْسَى مَعَ فِرْعَوْنَ وَخَلْقُ السَّمَاءِ وَالجَزَاءُ (١٥–٤٦)', titleMalay: 'Kisah Musa AS & Firaun, Penciptaan Alam & Waktu Kiamat (15–46)', bookPage: 29 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٣٢–٣٣)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 32–33)', bookPage: 32 },
    ],
    sections: [
      {
        id: 'tn3-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ النَّازِعَاتِ (ص ٢٧–٣٢)',
        headingMalay: "1. Tafsir Surah Al-Nazi'at: Sumpah Malaikat, Kisah Musa AS & Hari al-Tammah (m.s. 27–32)",
        arabicParagraphs: [
          'أَقْسَمَ اللّٰهُ بِالمَلَائِكَةِ الخَمْسَةِ: النَّازِعَاتِ غَرْقًا (تَنْزِعُ أَرْوَاحَ الكُفَّارِ بِشِدَّةٍ)، وَالنَّاشِطَاتِ نَشْطًا (تَسُلُّ أَرْوَاحَ المُؤْمِنِيْنَ بِرِفْقٍ)، وَالسَّابِحَاتِ سَبْحًا، وَالسَّابِقَاتِ سَبْقًا، وَالمُدَبِّرَاتِ أَمْرًا بِأَمْرِ اللّٰهِ؛ عَلَى أَنَّ النَّاسَ يُبْعَثُوْنَ حَتْمًا يَوْمَ تَرْجُفُ الرَّاجِفَةُ (النَّفْخَةُ الأُوْلَى) تَتْبَعُهَا الرَّادِفَةُ (النَّفْخَةُ الثَّانِيَةُ)؛ فَإِذَا هُمْ بِالسَّاهِرَةِ أَيْ عَلَى وَجْهِ الأَرْضِ أَحْيَاءً بَعْدَ أَنْ كَانُوْا فِي بُطُوْنِ القُبُوْرِ.',
          'ثُمَّ ذَكَرَ قِصَّةَ مُوْسَى عَلَيْهِ السَّلَامُ فِي الوَادِي المُقَدَّسِ طُوًى حِيْنَ أُمِرَ بِدَعْوَةِ فِرْعَوْنَ بِقَوْلٍ لَيِّنٍ: «هَلْ لَكَ إِلَى أَنْ تَزَكَّى»؛ فَأَرَاهُ الآيَةَ الكُبْرَى (العَصَا وَاليَدَ)، لٰكِنَّ فِرْعَوْنَ حَشَرَ السَّحَرَةَ وَادَّعَى «أَنَا رَبُّكُمُ الأَعْلَى» فَأَخَذَهُ اللّٰهُ نَكَالَ الآخِرَةِ وَالأُوْلَى. ثُمَّ ذَكَّرَ البَشَرَ بِأَنَّ خَلْقَهُمْ أَهْوَنُ مِنْ خَلْقِ السَّمَاءِ وَالأَرْضِ الَّتِي دَحَاهَا وَأَخْرَجَ مِنْهَا مَاءَهَا وَمَرْعَاهَا وَأَرْسَى جِبَالَهَا؛ وَخَتَمَ بِأَنَّ الفَائِزَ مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الهَوَى.',
        ],
        malayParagraphs: [
          'Allah bersumpah dengan lima tugas malaikat (ayat 1–5): menarik nyawa orang kafir dengan keras (al-nazi\'at gharqa), mencabut roh orang mukmin dengan lembut (al-nashitat nashta), meluncur pantas melaksanakan titah (al-sabihat), berlumba mendahului dalam ketaatan (al-sabiqat) serta mentadbir urusan alam (al-mudabbirat). Sumpah ini menegaskan kepastian Kiamat apabila berlakunya tiupan pertama (al-rajifah) yang mematikan segala makhluk dan tiupan kedua (al-radifah) yang menghidupkan manusia di padang datar bumi (al-sahirah).',
          'Sebagai pengajaran bagi pengingkar wahyu di Makkah, Allah menukilkan kisah Nabi Musa AS yang diseru di lembah suci Tuwa agar mendakwahi Firaun dengan ungkapan paling halus: «Mahukah engkau membersihkan diri daripada syirik?». Walaupun diperlihatkan mukjizat besar tongkat dan tangan bercahaya, Firaun tetap mengumpul penyihir lalu mengisytiharkan «Akulah tuhanmu yang tertinggi!», sehingga Allah menimpakan ke atasnya hukuman akhirat dan dunia (nakal al-akhirah wal-ula).',
          'Menjawab kemusykilan orang kafir tentang bagaimana tulang hancur dihidupkan kembali, Allah mengingatkan bahawa mencipta langit yang tinggi, mengatur malam-siang dan menghamparkan bumi (dahaha) berserta punca air, tumbuhan serta gunung-ganang jauh lebih besar. Apabila datang malapetaka besar al-Tammah al-Kubra, golongan yang melampaui batas akan ke Jahim, sedangkan orang yang takut berdiri di hadapan Allah dan menahan hawa nafsu akan mewarisi syurga sebagai tempat tinggal.',
        ],
      },
      {
        id: 'tn3-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٣٢–٣٣)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 32–33)',
        arabicParagraphs: [
          'مِنْ أَبْرَزِ الأَسْرَارِ: المَفْعُوْلُ المُطْلَقُ المُبَيِّنُ لِلنَّوْعِ فِي ﴿نَزْعًا/غَرْقًا﴾ وَ﴿نَشْطًا﴾، وَحَذْفُ جَوَابِ القَسَمِ لِلتَّهْوِيْلِ، وَالِاسْتِفْهَامُ التَّوْبِيْخِيُّ فِي «أَأَنْتُمْ أَشَدُّ خَلْقًا أَمِ السَّمَاءُ»، وَالوَصْلُ اللَّطِيْفُ فِي دَعْوَةِ فِرْعَوْنَ «هَلْ لَكَ إِلَى أَنْ تَزَكَّى» بَدَلًا مِنَ التَّعْنِيْفِ.',
        ],
        malayParagraphs: [
          'Tafsir al-Nasafi menyerlahkan balaghah ayat ini: pengguguran jawab sumpah selepas ayat 1–5 meluaskan imaginasi pendengar betapa dahsyatnya kebangkitan; pendekatan dialog lemah-lembut Nabi Musa AS («Hal laka ila an tazakka») mendidik etika dakwah; dan soalan retorik membandingkan penciptaan manusia dengan tujuh lapis langit mematahkan keraguan akal kafir secara tuntas.',
        ],
        bulletPointsArabic: [
          'حَذْفُ جَوَابِ القَسَمِ بَعْدَ الآيَاتِ الخَمْسِ الأُوْلَى يَدُلُّ عَلَى عِظَمِ يَوْمِ البَعْثِ.',
          'أُسْلُوْبُ التَّلَطُّفِ فِي دَعْوَةِ الطُّغَاةِ: ﴿هَل لَّكَ إِلَىٰ أَن تَزَكَّىٰ﴾.',
          'مِفْتَاحُ النَّجَاةِ: خَوْفُ مَقَامِ اللّٰهِ وَمُخَالَفَةُ هَوَى النَّفْسِ (الآيَةُ ٤٠).',
        ],
        bulletPointsMalay: [
          'Pengguguran jawab qasam meningkatkan rasa gerun akan kepastian Hari Kebangkitan.',
          'Dakwah perlu bermula dengan tutur kata lemah-lembut sekalipun berhadapan pemerintah zalim seperti Firaun.',
          'Kunci ke syurga: takutkan keagungan Allah dan mengekang hawa nafsu daripada maksiat.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn3-ev-1',
        type: 'quran',
        arabicText:
          '﴿يَوْمَ تَرْجُفُ الرَّاجِفَةُ ۞ تَتْبَعُهَا الرَّادِفَةُ ۞ قُلُوبٌ يَوْمَئِذٍ وَاجِفَةٌ ۞ أَبْصَارُهَا خَاشِعَةٌ﴾',
        sourceArabic: 'سُوْرَةُ النَّازِعَاتِ ٧٩:٦–٩',
        sourceMalay: "Surah Al-Nazi'at 79:6-9",
        malayTranslation:
          'Pada hari berlakunya tiupan sangkakala pertama yang menggoncang alam, diiringi tiupan kedua yang menyusulinya. Hati manusia pada hari itu berdebar-debar gementar, pandangan mereka tunduk ketakutan.',
        takeawayMalay: 'Menjelaskan dua tiupan sangkakala dan keadaan jiwa orang yang pernah mendustakan Hari Kiamat.',
      },
      {
        id: 'tn3-ev-2',
        type: 'quran',
        arabicText: '﴿وَأَمَّا مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الْهَوَىٰ ۞ فَإِنَّ الْجَنَّةَ هِيَ الْمَأْوَىٰ﴾',
        sourceArabic: 'سُوْرَةُ النَّازِعَاتِ ٧٩:٤٠–٤١',
        sourceMalay: "Surah Al-Nazi'at 79:40-41",
        malayTranslation: 'Dan adapun orang yang takut akan kebesaran kedudukan Tuhannya serta menahan jiwanya daripada menurut hawa nafsu, maka sesungguhnya syurgalah tempat kediamannya.',
        takeawayMalay: 'Prinsip mujahadah al-nafs sebagai tangga menuju Syurga al-Ma\'wa.',
      },
    ],
    glossary: [
      { termArabic: 'النَّازِعَاتِ غَرْقًا', transliteration: 'Al-Nazi\'at gharqa', meaningMalay: 'Malaikat yang mencabut nyawa orang kafir dengan keras dan mendalam' },
      { termArabic: 'النَّاشِطَاتِ نَشْطًا', transliteration: 'Al-Nashitat nashta', meaningMalay: 'Malaikat yang mencabut nyawa orang mukmin dengan lembut dan mudah' },
      { termArabic: 'الرَّاجِفَةُ وَالرَّادِفَةُ', transliteration: 'Al-Rajifah wal-Radifah', meaningMalay: 'Tiupan sangkakala pertama (mematikan) dan kedua (menghidupkan)' },
      { termArabic: 'السَّاهِرَةِ', transliteration: 'Al-Sahirah', meaningMalay: 'Permukaan bumi rata tempat manusia berkumpul di Padang Mahsyar' },
      { termArabic: 'نَكَالَ الآخِرَةِ وَالأُوْلَى', transliteration: 'Nakal al-akhirah wal-ula', meaningMalay: 'Hukuman pengajaran atas ucapan kufur Firaun dahulu dan terakhir' },
      { termArabic: 'الطَّامَّةُ الكُبْرَى', transliteration: 'Al-Tammah al-Kubra', meaningMalay: 'Bencana agung Hari Kiamat yang melanda dan mengatasi segala bahaya' },
    ],
    practicalReflection: {
      titleMalay: "Penghayatan Surah Al-Nazi'at",
      pointsMalay: [
        'Menginsafi saat sakaratul maut yang berbeza antara orang beriman dengan orang kufur.',
        'Melatih diri mengawal dorongan nafsu harian dengan mengingati pertemuan di hadapan Allah.',
        'Menghindari sifat sombong akan kuasa, pangkat atau kecerdasan sebagaimana kejatuhan Firaun.',
      ],
      actionPromptMalay: 'Amalkan muhasabah malam sebelum tidur dengan menimbang amal hari ini berpandukan ayat 40 Surah al-Nazi\'at.',
    },
    tutorPrompts: [
      'Terangkan maksud lima sifat malaikat pada awal Surah al-Nazi\'at ayat 1–5.',
      'Apakah pengajaran dakwah daripada cara Nabi Musa AS menegur Firaun dalam ayat 18–19?',
      'Mengapakah ilmu tentang bila berlakunya Kiamat (ayyana mursaha) dirahsiakan oleh Allah?',
    ],
  },

  // =========================================================================
  // PELAJARAN 04: Surah 'Abasa (80) · m.s. 35–40
  // =========================================================================
  {
    id: 4,
    subjectId: 'tafsir-nasafi',
    numberLabel: '04',
    arabicTitle: 'سُوْرَةُ عَبَسَ (مَكِّيَّةٌ · ٤٢ آيَةً)',
    malayTitle: "Surah 'Abasa (80)",
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 35–40',
    pdfPages: 'PDF hlm. 36–41',
    startBookPage: 35,
    summaryMalay:
      'Mengisahkan teguran kasih sayang Allah apabila Rasulullah SAW bermasam muka terhadap sahabat buta Abdullah ibn Ummi Maktum RA ketika melayani pembesar Quraisy, kemuliaan al-Quran yang dipikul malaikat safarah, peringatan asal kejadian insan dan nikmat makanannya, serta hari al-Sakhkhah ketika setiap insan lari daripada keluarga terdekatnya.',
    visualImage: '',
    visualCaption: "Pelajaran 04 (m.s. 35–40): Tafsir Surah 'Abasa — Keadilan dakwah tanpa memilih darjat, nikmat rezeki dan wajah hari al-Sakhkhah.",
    subtopics: [
      { titleArabic: 'قِصَّةُ ابْنِ أُمِّ مَكْتُوْمٍ وَمَكَانَةُ القُرْآنِ (١–١٦)', titleMalay: 'Sabab Nuzul Ibn Ummi Maktum RA & Kemuliaan al-Quran (1–16)', bookPage: 35 },
      { titleArabic: 'نِعْمَةُ الطَّعَامِ وَأَهْوَالُ الصَّاخَّةِ (١٧–٤٢)', titleMalay: 'Nikmat Makanan Insan-Haiwan & Wajah Hari Kiamat (17–42)', bookPage: 37 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٣٩–٤٠)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 39–40)', bookPage: 39 },
    ],
    sections: [
      {
        id: 'tn4-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ عَبَسَ (ص ٣٥–٣٩)',
        headingMalay: "1. Tafsir Surah 'Abasa: Ihsan Terhadap Ibn Ummi Maktum RA & Peristiwa al-Sakhkhah (m.s. 35–39)",
        arabicParagraphs: [
          'سَبَبُ النُّزُوْلِ: جَاءَ عَبْدُ اللّٰهِ بْنُ أُمِّ مَكْتُوْمٍ الأَعْمَى رَضِيَ اللّٰهُ عَنْهُ يَسْأَلُ النَّبِيَّ ﷺ: «عَلِّمْنِي مِمَّا عَلَّمَكَ اللّٰهُ»، وَكَانَ النَّبِيُّ ﷺ يَتَأَلَّفُ قُلُوْبَ صَنَادِيْدِ قُرَيْشٍ كَعُتْبَةَ بْنِ رَبِيْعَةَ وَأَبِي جَهْلٍ وَأُمَيَّةَ بْنِ خَلَفٍ رَجَاءَ إِسْلَامِهِمْ، فَعَبَسَ فِي وَجْهِ ابْنِ أُمِّ مَكْتُوْمٍ وَأَعْرَضَ عَنْهُ؛ فَنَزَلَ العِتَابُ اللّٰطِيْفُ بِلَفْظِ الغَيْبَةِ تَكْرِيْمًا لَهُ ﷺ: ﴿عَبَسَ وَتَوَلَّىٰ ۞ أَن جَاءَهُ الْأَعْمَىٰ﴾؛ ثُمَّ التَفَتَ إِلَيْهِ بِالخِطَابِ مُبَيِّنًا أَنَّ التَّذْكِرَةَ تُوْجَهُ لِمَنْ يَخْشَى وَيَتَزَكَّى، وَلَيْسَ عَلَى الدَّاعِي إِلَّا البَلَاغُ.',
          'وَبَيَّنَتِ السُّوْرَةُ كُفْرَانَ الإِنْسَانِ بِرَغْمِ خَلْقِهِ مِنْ نُطْفَةٍ وَتَيْسِيْرِ سَبِيْلِهِ، ثُمَّ دَعَتْهُ إِلَى النَّظَرِ فِي طَعَامِهِ الَّذِي أَنْبَتَهُ اللّٰهُ بِالمَاءِ مِنْ شَقِّ الأَرْضِ: حَبًّا وَعِنَبًا وَقَضْبًا وَزَيْتُوْنًا وَنَخْلًا وَحَدَائِقَ غُلْبًا وَفَاكِهَةً وَأَبًّا مَتَاعًا لِلنَّاسِ وَأَنْعَامِهِمْ. وَفِي الخِتَامِ تَأْتِي الصَّاخَّةُ — الصَّيْحَةُ الَّتِي تَصُخُّ الأَسْمَاعَ — فَيَفِرُّ المَرْءُ مِنْ أَخِيْهِ وَأُمِّهِ وَأَبِيْهِ وَصَاحِبَتِهِ وَبَنِيْهِ لِانْشِغَالِ كُلِّ امْرِئٍ بِشَأْنِهِ، فَتَتَمَيَّزُ وُجُوْهٌ مُسْفِرَةٌ ضَاحِكَةٌ مُسْتَبْشِرَةٌ عَنْ وُجُوْهٍ عَلَيْهَا غَبَرَةٌ تَرْهَقُهَا قَتَرَةٌ.',
        ],
        malayParagraphs: [
          'Sabab Nuzul Surah \'Abasa berlaku ketika Rasulullah SAW sedang bersungguh-sungguh berdakwah kepada pembesar Quraisy (seperti \'Utbah bin Rabi\'ah, Abu Jahal dan Umayyah bin Khalaf) dengan harapan keislaman mereka menarik ramai pengikut. Tiba-tiba sahabat yang buta, Abdullah ibn Ummi Maktum RA, datang berulang kali meminta diajar al-Quran. Kerana bimbang terputusnya tumpuan pembesar tersebut, Baginda bermasam muka dan berpaling. Allah segera menurunkan teguran penuh beradab — dimulakan dengan kata ganti ketiga («\'Abasa wa tawalla» sebagai tanda penghormatan) sebelum bertukar kepada kata ganti kedua («Wa ma yudrika»): insan yang datang dalam keadaan takutkan Allah lebih utama disantuni berbanding hartawan yang berasa serba cukup.',
          'Sejak turunnya ayat ini, setiap kali bertemu Abdullah ibn Ummi Maktum RA, Rasulullah SAW memuliakannya dengan ucapan: «Selamat datang wahai orang yang kerananya Tuhanku menegurku!». Allah turut memperingatkan asal-usul manusia dari setitis nutfah dan rezeki makanan harian — biji-bijian, anggur, sayur-sayuran (qadba), zaitun, kurma, kebun lebat (ghulba), buah-buahan dan rumput ternakan (abban) — agar manusia bersyukur.',
          'Sepuluh ayat terakhir membentangkan detik al-Sakhkhah (pekikan Kiamat yang memekakkan telinga): setiap manusia berlari menjauhi saudara, ibu bapa, isteri dan anak kerana sibuk memikirkan nasib sendiri. Pada saat itu terbahagi dua rupa wajah: wajah ahli syurga yang berseri-seri ketawa gembira (musfirah dahikah mustabsyirah) dan wajah orang kafir yang berdebu lagi diselubungi kehitaman kehinaan (ghabarah qatarah).',
        ],
      },
      {
        id: 'tn4-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٣٩–٤٠)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 39–40)',
        arabicParagraphs: [
          'فِي بِدَايَةِ السُّوْرَةِ الِالْتِفَاتُ البَدِيْعُ مِنَ الغَيْبَةِ ﴿عَبَسَ وَتَوَلَّىٰ﴾ إِلَى الخِطَابِ ﴿وَمَا يُدْرِيكَ﴾ تَلَطُّفًا بِالنَّبِيِّ ﷺ؛ وَالتَّدَرُّجُ فِي التَّبَرُّؤِ مِنَ الأَقْرَبِيْنَ يَوْمَ الصَّاخَّةِ مِنَ الأَبْعَدِ ثُمَّ الأَقْرَبِ حَتَّى الصَّاحِبَةِ وَالبَنِيْنَ.',
        ],
        malayParagraphs: [
          'Keindahan Iltifat dalam Tafsir al-Nasafi terserlah apabila Allah memulakan teguran menggunakan ganti nama ketiga sebelum beralih kepada ganti nama kedua sebagai bentuk kasih sayang kepada Rasulullah SAW. Manakala susunan orang yang dijauhi pada Hari Kiamat bermula daripada saudara, ibu bapa hingga isteri dan anak memberi kesan klimaks betapa dahsyatnya suasana Hari Pembalasan.',
        ],
        bulletPointsArabic: [
          'الِالْتِفَاتُ مِنَ الغَيْبَةِ إِلَى الخِطَابِ (آيَة ١–٣) لُطْفًا وَتَكْرِيْمًا لِرَسُوْلِ اللّٰهِ ﷺ.',
          'مِيْزَانُ الكَرَامَةِ فِي الإِسْلَامِ هُوَ التَّقْوَى وَطَلَبُ الهُدَى لَا الثَّرْوَةُ وَالجَاهُ.',
          'تَدَرُّجُ الفِرَارِ يَوْمَ الصَّاخَّةِ يُبْرِزُ شِدَّةَ الهَوْلِ وَيَقْطَعُ أَوْهَامَ الشَّفَاعَةِ الدُّنْيَوِيَّةِ.',
        ],
        bulletPointsMalay: [
          'Iltifat daripada ganti nama ketiga ke kedua melambangkan teguran penuh adab kepada Rasul-Nya.',
          'Nilai seseorang di sisi Allah diukur dengan ketakwaan dan kesungguhan menuntut ilmu, bukan pangkat atau kekurangan fizikal.',
          'Setiap insan bertanggungjawab terhadap amalnya sendiri pada hari berlakunya al-Sakhkhah.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn4-ev-1',
        type: 'quran',
        arabicText:
          '﴿عَبَسَ وَتَوَلَّىٰ ۞ أَن جَاءَهُ الْأَعْمَىٰ ۞ وَمَا يُدْرِيكَ لَعَلَّهُ يَزَّكَّىٰ ۞ أَوْ يَذَّكَّرُ فَتَنفَعَهُ الذِّكْرَىٰ﴾',
        sourceArabic: 'سُوْرَةُ عَبَسَ ٨٠:١–٤',
        sourceMalay: "Surah 'Abasa 80:1-4",
        malayTranslation:
          'Ia memasamkan muka dan berpaling, kerana ia didatangi oleh orang buta. Dan apakah yang memberitahumu (wahai Muhammad), barangkali ia mahu membersihkan dirinya (daripada dosa), atau ia mahu mendapat pengajaran lalu pengajaran itu memberi manfaat kepadanya.',
        takeawayMalay: 'Menjadi bukti ketelusan al-Quran dan kesetaraan darjat antara golongan lemah serta pembesar dalam dakwah.',
      },
      {
        id: 'tn4-ev-2',
        type: 'quran',
        arabicText:
          '﴿يَوْمَ يَفِرُّ الْمَرْءُ مِنْ أَخِيهِ ۞ وَأُمِّهِ وَأَبِيهِ ۞ وَصَاحِبَتِهِ وَبَنِيهِ ۞ لِكُلِّ امْرِئٍ مِّنْهُمْ يَوْمَئِذٍ شَأْنٌ يُغْنِيهِ﴾',
        sourceArabic: 'سُوْرَةُ عَبَسَ ٨٠:٣٤–٣٧',
        sourceMalay: "Surah 'Abasa 80:34-37",
        malayTranslation:
          'Pada hari seseorang itu lari daripada saudaranya, ibunya dan bapanya, serta isterinya dan anak-anaknya. Setiap orang daripada mereka pada hari itu mempunyai urusan yang cukup menyibukkannya.',
        takeawayMalay: 'Mengingatkan pelajar agar menyediakan bekalan amal sendiri sebelum berhadapan hari perhisaban.',
      },
    ],
    glossary: [
      { termArabic: 'عَبَسَ وَتَوَلَّى', transliteration: '\'Abasa wa tawalla', meaningMalay: 'Bermasam muka (berkerut dahi) lalu memalingkan wajah' },
      { termArabic: 'سَفَرَةٍ كِرَامٍ بَرَرَةٍ', transliteration: 'Safaratin kiramin bararah', meaningMalay: 'Para malaikat penyalin wahyu yang mulia lagi sangat taat' },
      { termArabic: 'قَضْبًا', transliteration: 'Qadba', meaningMalay: 'Sayur-sayuran hijau yang dituai segar berulang kali' },
      { termArabic: 'غُلْبًا', transliteration: 'Ghulba', meaningMalay: 'Taman-taman yang rendang lagi lebat pepohonannya' },
      { termArabic: 'أَبًّا', transliteration: 'Abba', meaningMalay: 'Rumput dan makanan tumbuh-tumbuhan bagi haiwan ternakan' },
      { termArabic: 'الصَّاخَّةُ', transliteration: 'Al-Sakhkhah', meaningMalay: 'Pekikan Hari Kiamat yang amat kuat hingga memekakkan telinga' },
      { termArabic: 'وُجُوْهٌ مُسْفِرَةٌ', transliteration: 'Wujuhun musfirah', meaningMalay: 'Wajah orang beriman yang cerah bersinar penuh kegembiraan' },
    ],
    practicalReflection: {
      titleMalay: "Penghayatan Surah 'Abasa",
      pointsMalay: [
        'Melayan golongan OKU, orang miskin dan penuntut ilmu yang rendah hati dengan penuh hormat dan perhatian.',
        'Mensyukuri kepelbagaian tumbuhan, buah-buahan dan makanan harian yang disusun Allah untuk manusia dan haiwan.',
        'Berusaha agar wajah kita kelak termasuk dalam golongan «musfirah dahikah mustabsyirah».',
      ],
      actionPromptMalay: 'Amalkan menyantuni rakan tanpa memandang status sosial, dan syukuri nikmat makanan pada setiap hidangan.',
    },
    tutorPrompts: [
      'Ceritakan Sabab Nuzul Surah \'Abasa dan mengapakah ayat 1 menggunakan ganti nama ketiga sebelum beralih ke kata ganti kedua?',
      'Apakah maksud qadba, ghulba dan abban dalam nikmat makanan ayat 28–32?',
      'Huraikan perbezaan sifat wajah ahli syurga dan ahli neraka pada ayat 38–42.',
    ],
  },

  // =========================================================================
  // PELAJARAN 05: Surah Al-Takwir (81) · m.s. 41–46
  // =========================================================================
  {
    id: 5,
    subjectId: 'tafsir-nasafi',
    numberLabel: '05',
    arabicTitle: 'سُوْرَةُ التَّكْوِيْرِ (مَكِّيَّةٌ · ٢٩ آيَةً)',
    malayTitle: 'Surah Al-Takwir (81)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 41–46',
    pdfPages: 'PDF hlm. 42–47',
    startBookPage: 41,
    summaryMalay:
      'Memaparkan 12 peristiwa perubahan alam dan hisab pada Hari Kiamat (matahari digulung, bintang gugur, gunung bergerak, lautan menyala, bayi perempuan ditanam hidup-hidup disoal), diikuti sumpah Allah tentang kesahihan wahyu yang disampaikan oleh Malaikat Jibril AS kepada Rasulullah SAW.',
    visualImage: '',
    visualCaption: 'Pelajaran 05 (m.s. 41–46): Tafsir Surah Al-Takwir — 12 tanda kehancuran kosmos dan pengiktirafan kemuliaan Jibril AS serta Nabi SAW.',
    subtopics: [
      { titleArabic: 'أَهْوَالُ القِيَامَةِ فِي اثْنَيْ عَشَرَ شَرْطًا (١–١٤)', titleMalay: '12 Peristiwa Kosmos Menjelang Kiamat & Catatan Amal (1–14)', bookPage: 41 },
      { titleArabic: 'شَرَفُ جِبْرِيْلَ وَصِدْقُ النَّبِيِّ ﷺ (١٥–٢٩)', titleMalay: 'Sumpah Bintang & Pembelaan Terhadap Jibril AS dan Nabi SAW (15–29)', bookPage: 43 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٤٥)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 45)', bookPage: 45 },
    ],
    sections: [
      {
        id: 'tn5-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ التَّكْوِيْرِ (ص ٤١–٤٥)',
        headingMalay: '1. Tafsir Surah Al-Takwir: 12 Peristiwa Kiamat & Kemuliaan Wahyu (m.s. 41–45)',
        arabicParagraphs: [
          'افتَتَحَتِ السُّوْرَةُ بِاثْنَيْ عَشَرَ شَرْطًا مُتَتَالِيًا لِتَصْوِيْرِ انْقِلَابِ العَالَمِ عِنْدَ القِيَامَةِ، سِتَّةٌ مِنْهَا قَبْلَ البَعْثِ (تَكْوِيْرُ الشَّمْسِ وَلَفُّهَا، انْكِدَارُ النُّجُوْمِ وَتَنَاثُرُهَا، تَسْيِيْرُ الجِبَالِ، تَعْطِيْلُ العِشَارِ النَّفِيْسَةِ، حَشْرُ الوُحُوْشِ، وَتَسْجِيْرُ البِحَارِ نَارًا)، وَسِتَّةٌ عِنْدَ البَعْثِ وَالحِسَابِ (تَزْوِيْجُ النُّفُوْسِ بِأَجْسَادِهَا أَوْ قُرَنَائِهَا، سُؤَالُ المَوْؤُوْدَةِ بِأَيِّ ذَنْبٍ قُتِلَتْ، نَشْرُ الصُّحُفِ، كَشْطُ السَّمَاءِ، تَسْعِيْرُ الجَحِيْمِ، وَإِزْلَافُ الجَنَّةِ). وَجَوَابُ كُلِّ ذٰلِكَ: ﴿عَلِمَتْ نَفْسٌ مَّا أَحْضَرَتْ﴾.',
          'ثُمَّ أَقْسَمَ اللّٰهُ بِالكَوَاكِبِ الخُنَّسِ الجَوَارِي الكُنَّسِ (الَّتِي تَخْنِسُ نَهَارًا وَتَجْرِي وَتَسْتَتِرُ فِي أَبْرَاجِهَا)، وَبِاللَّيْلِ إِذَا عَسْعَسَ وَالصُّبْحِ إِذَا تَنَفَّسَ، عَلَى أَنَّ القُرْآنَ قَوْلُ رَسُوْلٍ كَرِيْمٍ وَهُوَ جِبْرِيْلُ عَلَيْهِ السَّلَامُ ذِي القُوَّةِ عِنْدَ ذِي العَرْشِ مَكِيْنٍ مُطَاعٍ ثَمَّ أَمِيْنٍ؛ وَأَنَّ النَّبِيَّ مُحَمَّدًا ﷺ لَيْسَ بِمَجْنُوْنٍ بَلْ رَآهُ بِالأُفُقِ المُبِيْنِ وَلَيْسَ عَلَى الغَيْبِ بِضَنِيْنٍ (بَخِيْلٍ)، وَلَا هُوَ بِقَوْلِ شَيْطَانٍ رَجِيْمٍ، بَلْ هُوَ ذِكْرٌ لِلْعَالَمِيْنَ بِمَشِيْئَةِ اللّٰهِ.',
        ],
        malayParagraphs: [
          'Surah al-Takwir dibuka dengan rentetan 12 syarat («Idha...») yang menggambarkan kejatuhan sistem alam: 6 tanda sebelum manusia dibangkitkan — matahari digulung hingga padam cahayanya (kuwwirat), bintang berguguran (inkadarat), gunung tercabut berterbangan, unta bunting sepuluh bulan (al-\'ishar) terbiar tanpa tuannya kerana dahsyatnya ketakutan, haiwan liar dikumpulkan untuk qisas, dan lautan meluap menjadi api menyala (sujjirat). Diikuti 6 peristiwa pada hari hisab — roh dipertemukan dengan jasad dan golongannya, bayi perempuan yang ditanam hidup-hidup pada zaman Jahiliyah (al-maw\'udah) ditanya dengan penuh kemurkaan kepada pembunuhnya: atas dosa apakah dia dibunuh?, buku amalan dibuka, langit dikupas, neraka dinyalakan dan syurga didekatkan buat muttaqin. Kesemuanya membawa kepada jawapan syarat tunggal: setiap jiwa mengetahui apa yang dibawa bersama.',
          'Bahagian kedua (ayat 15–29) menampilkan sumpah dengan planet-planet beredar yang tersembunyi siang hari dan bersinar malam hari (al-khunnas al-jawari al-kunnas), malam yang datang/pergi (\'as\'as) dan subuh yang menyingsing seakan bernafas (tanaffas) demi membuktikan bahawa al-Quran dibawa oleh utusan mulia iaitu Jibril AS — yang perkasa, tinggi kedudukan di sisi Pemilik Arasy, ditaati para malaikat dan amat amanah. Baginda Nabi SAW juga bukan orang gila, bahkan telah menyaksikan Jibril di ufuk nyata serta menyampaikan wahyu tanpa menyembunyikan sedikit pun (ghayru danin).',
        ],
      },
      {
        id: 'tn5-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٤٥)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 45)',
        arabicParagraphs: [
          'طُوْلُ التَّمَهُّلِ بِذِكْرِ اثْنَيْ عَشَرَ شَرْطًا قَبْلَ الجَوَابِ «عَلِمَتْ نَفْسٌ مَا أَحْضَرَتْ» يُحْدِثُ تَرَقُّبًا وَرَهْبَةً عَظِيْمَةً؛ وَالِاسْتِعَارَةُ اللّٰطِيْفَةُ فِي ﴿وَالصُّبْحِ إِذَا تَنَفَّسَ﴾ تُشَبِّهُ انْبِلَاجَ الضِّيَاءِ بِخُرُوْجِ النَّفَسِ الرَّطْبِ المُحْيِي بَعْدَ ظُلْمَةِ اللَّيْلِ.',
        ],
        malayParagraphs: [
          'Dari sudut balaghah Tafsir al-Nasafi, penangguhan jawab syarat sepanjang 13 ayat mewujudkan ketegangan dramatik dan memaksa hati pendengar menginsafi hakikat amal masing-masing. Gambaran «wal-subhi idha tanaffas» pula merupakan isti\'arah yang indah kerana mengumpamakan terbit fajar dengan nafas segar yang menghidupkan alam selepas kepekatan malam.',
        ],
        bulletPointsArabic: [
          'سُؤَالُ المَوْؤُوْدَةِ تَبْكِيْتٌ وَتَقْرِيْعٌ شَدِيْدٌ لِلقَاتِلِ الجَاهِلِيِّ.',
          'اجْتِمَاعُ خَمْسِ صِفَاتٍ كَرِيْمَةٍ لِجِبْرِيْلَ عَلَيْهِ السَّلَامُ يُثْبِتُ حِفْظَ الوَحْيِ.',
          'الاِسْتِعَارَةُ فِي «وَالصُّبْحِ إِذَا تَنَفَّسَ» وَجَمْعُ الشُّرُوْطِ الاِثْنَيْ عَشَرَ قَبْلَ الجَوَابِ.',
        ],
        bulletPointsMalay: [
          'Menanyakan bayi yang ditanam hidup-hidup merupakan penghinaan berat terhadap kezaliman pembunuhnya.',
          'Lima sifat terpuji Malaikat Jibril AS menjamin ketulenan penyampaian al-Quran tanpa campur tangan syaitan.',
          'Kehendak manusia menuju kebenaran sentiasa bergantung kepada taufik dan kehendak Allah Rabbul \'Alamin.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn5-ev-1',
        type: 'quran',
        arabicText:
          '﴿إِذَا الشَّمْسُ كُوِّرَتْ ۞ وَإِذَا النُّجُومُ انكَدَرَتْ ۞ وَإِذَا الْجِبَالُ سُيِّرَتْ ۞ وَإِذَا الْعِشَارُ عُطِّلَتْ ۞ وَإِذَا الْوُحُوشُ حُشِرَتْ ۞ وَإِذَا الْبِحَارُ سُجِّرَتْ﴾',
        sourceArabic: 'سُوْرَةُ التَّكْوِيْرِ ٨١:١–٦',
        sourceMalay: 'Surah Al-Takwir 81:1-6',
        malayTranslation:
          'Apabila matahari digulung (hilang cahayanya), apabila bintang-bintang gugur bertaburan, apabila gunung-ganang diterbangkan, apabila unta bunting sepuluh bulan dibiarkan terbiar, apabila binatang liar dihimpunkan, dan apabila lautan dipanaskan meluap menjadi api.',
        takeawayMalay: 'Enam tanda awal perubahan alam semesta sebelum manusia dibangkitkan.',
      },
      {
        id: 'tn5-ev-2',
        type: 'quran',
        arabicText: '﴿إِنَّهُ لَقَوْلُ رَسُولٍ كَرِيمٍ ۞ ذِي قُوَّةٍ عِندَ ذِي الْعَرْشِ مَكِينٍ ۞ مُّطَاعٍ ثَمَّ أَمِينٍ﴾',
        sourceArabic: 'سُوْرَةُ التَّكْوِيْرِ ٨١:١٩–٢١',
        sourceMalay: 'Surah Al-Takwir 81:19-21',
        malayTranslation: 'Sesungguhnya al-Quran itu adalah firman Allah yang dibawa oleh utusan yang mulia (Jibril), yang memiliki kekuatan lagi berkedudukan tinggi di sisi Tuhan pemilik Arasy, yang ditaati di kalangan malaikat lagi amat dipercayai.',
        takeawayMalay: 'Menolak tuduhan musyrikin terhadap sumber wahyu al-Quran.',
      },
    ],
    glossary: [
      { termArabic: 'كُوِّرَتْ', transliteration: 'Kuwwirat', meaningMalay: 'Digulung seperti serban hingga hilang dan padam cahayanya' },
      { termArabic: 'انْكَدَرَتْ', transliteration: 'Inkadarat', meaningMalay: 'Terjatuh bertaburan dan malap cahayanya' },
      { termArabic: 'العِشَارُ عُطِّلَتْ', transliteration: 'Al-\'ishar \'uttilat', meaningMalay: 'Unta bunting 10 bulan yang amat berharga ditinggalkan terbiar tanpa gembala' },
      { termArabic: 'سُجِّرَتْ', transliteration: 'Sujjirat', meaningMalay: 'Lautan dipanaskan dan dinyalakan menjadi lautan api' },
      { termArabic: 'المَوْؤُوْدَةُ', transliteration: 'Al-Maw\'udah', meaningMalay: 'Anak perempuan yang ditanam hidup-hidup pada zaman Jahiliyah' },
      { termArabic: 'الخُنَّسِ الجَوَارِ الكُنَّسِ', transliteration: 'Al-Khunnas al-jawari al-kunnas', meaningMalay: 'Bintang dan planet yang beredar, tersembunyi di siang hari dan bersinar di malam hari' },
      { termArabic: 'ضَنِيْنٍ', transliteration: 'Danin', meaningMalay: 'Kedekut (Nabi SAW tidak bakhil menyembunyikan wahyu yang diturunkan)' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Takwir',
      pointsMalay: [
        'Menghargai kesucian nyawa setiap insan termasuk anak perempuan sebagai amanah Allah yang dilarang dizalimi.',
        'Menyakini kesahihan al-Quran sebagai wahyu suci yang dipelihara daripada sebarang gangguan syaitan.',
        'Sentiasa berdoa memohon ketetapan hati menuju jalan istiqamah (ayat 28–29).',
      ],
      actionPromptMalay: 'Kenal pasti dan hafaz maksud lima sifat mulia Malaikat Jibril AS dalam Surah al-Takwir ayat 19–21.',
    },
    tutorPrompts: [
      'Kelompokkan 12 peristiwa Kiamat dalam Surah al-Takwir kepada 6 tanda alam dan 6 tanda hisab.',
      'Apakah tujuan pertanyaan kepada bayi yang ditanam hidup-hidup (al-Maw\'udah) dalam ayat 8–9?',
      'Huraikan maksud al-khunnas al-jawari al-kunnas serta rahsia balaghah «wal-subhi idha tanaffas».',
    ],
  },

  // =========================================================================
  // PELAJARAN 06: Surah Al-Infitar (82) · m.s. 47–50
  // =========================================================================
  {
    id: 6,
    subjectId: 'tafsir-nasafi',
    numberLabel: '06',
    arabicTitle: 'سُوْرَةُ الانْفِطَارِ (مَكِّيَّةٌ · ١٩ آيَةً)',
    malayTitle: 'Surah Al-Infitar (82)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 47–50',
    pdfPages: 'PDF hlm. 48–51',
    startBookPage: 47,
    summaryMalay:
      'Menggambarkan pecahnya langit dan pembongkaran kubur pada Hari Kiamat, teguran penuh kasih sayang terhadap kealpaan insan yang tertipu dengan kemurahan Tuhan Yang Mencipta dan menyempurnakan bentuknya, peranan malaikat pencatat amal Kiraman Katibin, serta pemisahan muktamad antara al-Abrar di syurga dan al-Fujjar di neraka Jahim.',
    visualImage: '',
    visualCaption: 'Pelajaran 06 (m.s. 47–50): Tafsir Surah Al-Infitar — Teguran «Ma gharraka bi Rabbika al-Karim» dan malaikat Kiraman Katibin.',
    subtopics: [
      { titleArabic: 'تَبَدُّلُ الكَوْنِ وَعِتَابُ الإِنْسَانِ (١–٨)', titleMalay: 'Alam Terbelah & Teguran kepada Insan Terpedaya (1–8)', bookPage: 47 },
      { titleArabic: 'الكِرَامُ الكَاتِبُوْنَ وَمَصِيْرُ الأَبْرَارِ وَالفُجَّارِ (٩–١٩)', titleMalay: 'Malaikat Pencatat Amal & Hari Pembalasan Tanpa Pembantu (9–19)', bookPage: 48 },
    ],
    sections: [
      {
        id: 'tn6-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ الانْفِطَارِ (ص ٤٧–٤٩)',
        headingMalay: '1. Tafsir Surah Al-Infitar: Kehancuran Alam, Penciptaan Insan & Kiraman Katibin (m.s. 47–49)',
        arabicParagraphs: [
          'تُعْلِنُ السُّوْرَةُ عَنْ أَرْبَعِ عَلَامَاتٍ لِلْقِيَامَةِ: انْفِطَارُ السَّمَاءِ (انْشِقَاقُهَا)، انْتِثَارُ الكَوَاكِبِ، تَفْجِيْرُ البِحَارِ وَاخْتِلَاطُ مَائِهَا، وَبَعْثَرَةُ القُبُوْرِ وَإِخْرَاجُ مَنْ فِيْهَا؛ فَحِيْنَئِذٍ تَعْلَمُ كُلُّ نَفْسٍ مَا قَدَّمَتْ مِنْ خَيْرٍ وَمَا أَخَّرَتْ مِنْ سُنَّةٍ وَأَثَرٍ.',
          'ثُمَّ عَاتَبَ اللّٰهُ الإِنْسَانَ: ﴿يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ﴾ الَّذِي خَلَقَكَ فَسَوَّاكَ مُسْتَقِيْمًا مُعْتَدِلَ الخِلْقَةِ فِي أَيِّ صُوْرَةٍ شَاءَ رَكَّبَكَ؛ فَلَا يَلِيْقُ بِكَ أَنْ تَجْحَدَ بَعْدَ هٰذِهِ النِّعَمِ وَتُكَذِّبَ بِالدِّيْنِ مَعَ أَنَّ عَلَيْكُمْ حَافِظِيْنَ كِرَامًا كَاتِبِيْنَ يَعْلَمُوْنَ مَا تَفْعَلُوْنَ. وَيَخْلُصُ السِّيَاقُ إِلَى أَنَّ الأَبْرَارَ الصَّادِقِيْنَ فِي نَعِيْمِ الجَنَّةِ وَالفُجَّارَ الكَافِرِيْنَ فِي جَحِيْمِ يَوْمِ الدِّيْنِ حَيْثُ لَا تَمْلِكُ نَفْسٌ لِنَفْسٍ شَيْئًا وَالأَمْرُ يَوْمَئِذٍ لِلّٰهِ وَحْدَهُ.',
        ],
        malayParagraphs: [
          'Empat alamat besar dalam ayat 1–4 — langit terbelah (infatarat), planet gugur berserakan (intatharat), lautan meluap bercampur baur (fujjirat) dan isi kubur dibongkar (bu\'thirat) — memastikan setiap jiwa menyedari seluruh amal yang telah dikerjakannya dahulu serta kesan amalan yang ditinggalkannya (ma qaddamat wa akhkharat).',
          'Ayat 6–8 merupakan antara teguran paling menyentuh kalbu dalam al-Quran: «Wahai manusia, apakah yang memperdayakanmu (sehingga berani ingkar) terhadap Tuhanmu Yang Maha Pemurah?». Dia telah menciptakanmu, menyempurnakan anggota dan meluruskan bentuk badanmu (fa sawwaka fa \'adalak) dalam rupa paling seimbang dan indah. Justeru, mendustakan hari pembalasan amatlah tidak patut, lebih-lebih lagi setiap hamba diawasi malaikat pengawas mulia yang mencatat (kiraman katibin). Golongan al-Abrar yang taat bakal berada dalam nikmat berkekalan, manakala al-Fujjar dihumban ke dalam api Jahim pada hari tiada siapa mampu membantu orang lain kerana segala kuasa mutlak milik Allah.',
        ],
      },
      {
        id: 'tn6-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٤٩–٥٠)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 49–50)',
        arabicParagraphs: [
          'اِفْتِتَاحُ الآيَةِ السَّادِسَةِ بِالِاسْتِفْهَامِ الإِنْكَارِيِّ وَوْصْفُ الرَّبِّ بِـ«الكَرِيْمِ» يَحْمِلُ عِتَابًا مُشْفِقًا وَتَعْرِيْضًا بِأَنَّهُ كَانَ يَنْبَغِي شُكْرُ كَرَمِهِ لَا الِاغْتِرَارُ بِحِلْمِهِ؛ وَفِي «مَا قَدَّمَتْ وَأَخَّرَتْ» وَ«الأَبْرَارِ وَالفُجَّارِ» طِبَاقٌ بَدِيْعٌ.',
        ],
        malayParagraphs: [
          'Imam al-Nasafi menegaskan kehalusan pemilihan sifat «al-Karim» dalam soalan «Ma gharraka bi Rabbika al-Karim» — ia memberi peringatan bahawa kemurahan dan sifat pemaaf Allah sepatutnya melahirkan rasa malu untuk bermaksiat, bukannya mendorong manusia leka dan terpedaya. Terdapat juga gaya tibaq (kontras) pada pasangan «qaddamat-akhkharat» serta «al-Abrar-al-Fujjar».',
        ],
        bulletPointsArabic: [
          'الِاسْتِفْهَامُ الإِنْكَارِيُّ التَّوْبِيْخِيُّ فِي «مَا غَرَّكَ بِرَبِّكَ الكَرِيْمِ».',
          'الطِّبَاقُ البَدِيْعُ بَيْنَ «قَدَّمَتْ وَأَخَّرَتْ» وَبَيْنَ «الأَبْرَارِ وَالفُجَّارِ».',
          'إِثْبَاتُ مَرَاقَبَةِ المَلَائِكَةِ الكِرَامِ الكَاتِبِيْنَ لِجَمِيْعِ أَقْوَالِ العِبَادِ وَأَفْعَالِهِمْ.',
        ],
        bulletPointsMalay: [
          'Sifat al-Karim tidak wajar disalahgunakan sebagai alasan untuk leka bermaksiat.',
          'Keindahan tibaq menyerlahkan beza antara amalan langsung, amal jariyah, golongan taat dan golongan derhaka.',
          'Kesedaran terhadap catatan malaikat Kiraman Katibin membentuk sifat muraqabah dalam diri pelajar.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn6-ev-1',
        type: 'quran',
        arabicText:
          '﴿يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ ۞ الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ ۞ فِي أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ﴾',
        sourceArabic: 'سُوْرَةُ الانْفِطَارِ ٨٢:٦–٨',
        sourceMalay: 'Surah Al-Infitar 82:6-8',
        malayTranslation:
          'Wahai manusia! Apakah yang memperdayakanmu (berbuat derhaka) terhadap Tuhanmu Yang Maha Pemurah? Yang telah menciptakanmu lalu menyempurnakan kejadianmu dan menjadikan susunan tubuhmu seimbang; dalam bentuk apa sahaja yang Dia kehendaki, Dia menyusun kejadianmu.',
        takeawayMalay: 'Mengingatkan nikmat kesempurnaan fizikal dan roh sebagai sebab utama untuk bersyukur dan patuh.',
      },
      {
        id: 'tn6-ev-2',
        type: 'quran',
        arabicText: '﴿وَإِنَّ عَلَيْكُمْ لَحَافِظِينَ ۞ كِرَامًا كَاتِبِينَ ۞ يَعْلَمُونَ مَا تَفْعَلُونَ﴾',
        sourceArabic: 'سُوْرَةُ الانْفِطَارِ ٨٢:١٠–١٢',
        sourceMalay: 'Surah Al-Infitar 82:10-12',
        malayTranslation: 'Padahal sesungguhnya ada malaikat-malaikat yang menjaga dan mengawasimu, yang mulia di sisi Allah lagi mencatat segala amalmu; mereka mengetahui apa yang kamu lakukan.',
        takeawayMalay: 'Menanam keyakinan bahawa setiap perbuatan zahir dan batin direkod secara teliti.',
      },
    ],
    glossary: [
      { termArabic: 'انْفَطَرَتْ', transliteration: 'Infatarat', meaningMalay: 'Terbelah dan pecah' },
      { termArabic: 'بُعْثِرَتْ', transliteration: 'Bu\'thirat', meaningMalay: 'Dibongkar keluar segala isi dalamnya dari perut bumi' },
      { termArabic: 'مَا غَرَّكَ', transliteration: 'Ma gharraka', meaningMalay: 'Apakah yang menipu dan mendorongmu berani ingkar?' },
      { termArabic: 'فَسَوَّاكَ فَعَدَلَكَ', transliteration: 'Fa sawwaka fa \'adalak', meaningMalay: 'Menjadikan anggota tubuhmu lengkap sempurna lagi seimbang' },
      { termArabic: 'كِرَامًا كَاتِبِيْنَ', transliteration: 'Kiraman katibin', meaningMalay: 'Para malaikat mulia yang ditugaskan menulis catatan amal manusia' },
      { termArabic: 'الأَبْرَارُ وَالفُجَّارُ', transliteration: 'Al-Abrar wal-Fujjar', meaningMalay: 'Golongan beriman yang banyak berbuat baik (Abrar) lawan penderhaka (Fujjar)' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Infitar',
      pointsMalay: [
        'Menjaga akhlak walaupun ketika bersendirian kerana sentiasa diawasi malaikat Kiraman Katibin.',
        'Meninggalkan perbuatan dosa dengan mengingati sifat pemurah Allah dan nikmat tubuh badan yang sempurna.',
        'Beramal dengan amal kebaikan berterusan agar catatan «ma qaddamat wa akhkharat» memberatkan mizan.',
      ],
      actionPromptMalay: 'Tuliskan dua nikmat kesempurnaan tubuh badan anda hari ini sebagai tanda syukur kepada al-Khaliq.',
    },
    tutorPrompts: [
      'Apakah maksud «ma qaddamat wa akhkharat» pada ayat 5 Surah al-Infitar?',
      'Mengapakah Allah menyebut sifat-Nya «al-Karim» ketika menegur manusia yang terpedaya dalam ayat 6?',
      'Apakah bukti kekuasaan Allah pada Hari Kiamat sebagaimana ditegaskan dalam ayat penutup surah ini?',
    ],
  },

  // =========================================================================
  // PELAJARAN 07: Surah Al-Mutaffifin (83) · m.s. 51–57
  // =========================================================================
  {
    id: 7,
    subjectId: 'tafsir-nasafi',
    numberLabel: '07',
    arabicTitle: 'سُوْرَةُ المُطَفِّفِيْنَ (مَكِّيَّةٌ · ٣٦ آيَةً)',
    malayTitle: 'Surah Al-Mutaffifin (83)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 51–57',
    pdfPages: 'PDF hlm. 52–58',
    startBookPage: 51,
    summaryMalay:
      'Menegur keras golongan penipu sukatan dan timbangan (al-Mutaffifin), menerangkan kitab catatan Sijjin buat golongan jahat serta kesan dosa yang menutupi hati (al-ran), membandingkannya dengan kitab catatan \'Illiyyin dan minuman Rahiq Makhtum di syurga, serta membalas ejekan orang kafir dengan ketawa bahagia ahli syurga di atas pelamin.',
    visualImage: '',
    visualCaption: 'Pelajaran 07 (m.s. 51–57): Tafsir Surah Al-Mutaffifin — Amanah sukatan timbangan, Sijjin vs \'Illiyyin dan karat dosa di hati.',
    subtopics: [
      { titleArabic: 'الوَيْلُ لِلْمُطَفِّفِيْنَ وَكِتَابُ سِجِّيْنٍ (١–١٧)', titleMalay: 'Ancaman Penipu Timbangan, Sijjin & Karat Hati (1–17)', bookPage: 51 },
      { titleArabic: 'عِلِّيُّوْنَ وَالرَّحِيْقُ المَخْتُوْمُ وَجَزَاءُ السَّاخِرِيْنَ (١٨–٣٦)', titleMalay: "Kitab 'Illiyyin, Syurga Rahiq Makhtum & Pembalasan Ejekan (18–36)", bookPage: 53 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٥٥–٥٦)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 55–56)', bookPage: 55 },
    ],
    sections: [
      {
        id: 'tn7-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ المُطَفِّفِيْنَ (ص ٥١–٥٥)',
        headingMalay: "1. Tafsir Surah Al-Mutaffifin: Kejujuran Muamalat, Karat Dosa & 'Illiyyin (m.s. 51–55)",
        arabicParagraphs: [
          'تَوَعَّدَ اللّٰهُ بِالوَيْلِ (شِدَّةِ العَذَابِ أَوْ وَادٍ فِي جَهَنَّمَ) المُطَفِّفِيْنَ الَّذِيْنَ إِذَا اكْتَالُوْا عَلَى النَّاسِ يَسْتَوْفُوْنَ، وَإِذَا كَالُوْهُمْ أَوْ وَزَنُوْهُمْ يُخْسِرُوْنَ، مُذَكِّرًا إِيَّاهُمْ بِعَظَمَةِ يَوْمِ البَعْثِ. وَذَكَرَ أَنَّ كِتَابَ الفُجَّارِ فِي سِجِّيْنٍ (مَوْضِعٍ ضَيِّقٍ سُفْلِيٍّ) مَرْقُوْمٍ كَالْوَسْمِ؛ وَسَبَبُ تَكْذِيْبِهِمْ مَا تَرَاكَمَ عَلَى قُلُوْبِهِمْ مِنَ الرَّانِ بِسَبَبِ الذُّنُوْبِ: ﴿كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم مَّا كَانُوا يَكْسِبُونَ﴾ فَهُمْ عَنْ رُؤْيَةِ رَبِّهِمْ مَحْجُوْبُوْنَ.',
          'أَمَّا كِتَابُ الأَبْرَارِ فَفِي عِلِّيِّيْنَ (مَقَامٍ عَالٍ) يَشْهَدُهُ المُقَرَّبُوْنَ مِنَ المَلَائِكَةِ، وَالأَبْرَارُ فِي نَعِيْمٍ عَلَى الأَرَائِكِ يَنْظُرُوْنَ، يُسْقَوْنَ مِنْ رَحِيْقٍ مَخْتُوْمٍ خِتَامُهُ مِسْكٌ وَيُمَزَّجُ مِنْ عَيْنِ تَسْنِيْمٍ؛ وَفِي النِّهَايَةِ يَضْحَكُ المُؤْمِنُوْنَ مِنَ الكُفَّارِ جَزَاءً وِفَاقًا عَلَى سُخْرِيَةِ المُجْرِمِيْنَ بِهِمْ فِي الدُّنْيَا وَغَمْزِهِمْ بِالأَعْيُنِ.',
        ],
        malayParagraphs: [
          'Surah al-Mutaffifin dimulakan dengan amaran keras «Waylun lil-mutaffifin» terhadap peniaga yang menuntut sukatan penuh ketika membeli daripada manusia, tetapi mengurangkan sukatan serta timbangan ketika menjual kepada orang lain. Allah menegur sifat tamak mereka kerana melupakan hari mereka bakal berdiri mengadap Tuhan sekalian alam.',
          'Catatan golongan derhaka dihimpunkan dalam kitab Sijjin (berasal dari sijn iaitu tempat sempit lagi hina), sedangkan penghalang utama mereka menerima wahyu adalah dosa berterusan yang menjadi karat hitam menutup hati («Kalla bal rana \'ala qulubihim»), menyebabkan mereka terhijab daripada melihat Allah di akhirat dan masuk ke neraka Jahim.',
          'Sebaliknya catatan golongan taat ditempatkan di \'Illiyyin (darjat tertinggi) yang disaksikan malaikat muqarrabin. Mereka berehat di atas pelamin indah dengan wajah berseri, diberi minum Rahiq Makhtum (minuman syurga paling murni yang dimeterai baunya dengan kasturi) dicampuri mata air Tasnim. Di penghujung surah, keadaan berbalik sepenuhnya: mukminin pula ketawa puas melihat nasib penjahat yang dahulu mentertawakan, mengenyit mata mengejek (yataghamazun) dan menyifatkan mukminin sebagai sesat (daallun).',
        ],
      },
      {
        id: 'tn7-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٥٥–٥٦)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 55–56)',
        arabicParagraphs: [
          'مِنْ رَوَائِعِ البَلَاغَةِ: السَّكْتَةُ اللَّطِيْفَةُ عَلَى «بَلْ ۜ رَانَ» وَالِاسْتِعَارَةُ فِي «رَانَ» إِشَارَةً إِلَى غِشَاوَةِ القَلْبِ بِالصَّدَإِ، وَالطِّبَاقُ المَعْنَوِيُّ بَيْنَ «سِجِّيْنٍ» السُّفْلِيِّ وَ«عِلِّيِّيْنَ» العُلْوِيِّ، وَاسْتِخْدَامُ الجُمْلَةِ الفِعْلِيَّةِ «يَضْحَكُوْنَ» مُقَابِلَ «كَانُوْا يَضْحَكُوْنَ».',
        ],
        malayParagraphs: [
          'Tafsir al-Nasafi menekankan isti\'arah yang tajam pada lafaz «rana» — menyamakan dosa yang bertimbun di hati bagaikan karat yang menutup cermin sehingga gagal memantulkan cahaya kebenaran. Di samping itu terdapat kontras bermakna antara Sijjin (kehinaan bawah) dan \'Illiyyin (kemuliaan atas), serta balasan sepadan (al-jaza\' min jins al-\'amal) antara tertawa di dunia dengan tertawa di akhirat.',
        ],
        bulletPointsArabic: [
          'تَحْرِيْمُ التَّطْفِيْفِ وَالغَشِّ فِي الكَيْلِ وَالوَزْنِ وَسَائِرِ المُعَامَلَاتِ.',
          'أَثَرُ الذُّنُوْبِ فِي قَسْوَةِ القَلْبِ وَتَغْطِيَتِهِ بِالرَّانِ وَالحِرْمَانِ مِنَ الهُدَى.',
          'مُقَابَلَةُ السُّخْرِيَةِ الدُّنْيَوِيَّةِ بِفَوْزِ المُؤْمِنِيْنَ وَضَحِكِهِمْ يَوْمَ القِيَامَةِ.',
        ],
        bulletPointsMalay: [
          'Haram hukumnya mengurangkan timbangan, memalsukan ukuran atau menipu dalam urusan harian dan kerja.',
          'Dosa kecil yang berterusan melahirkan karat hati (al-ran) yang mematikan kepekaan terhadap nasihat.',
          'Orang beriman tidak boleh lemah semangat menghadapi ejekan kerana kemenangan akhir milik muttaqin.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn7-ev-1',
        type: 'quran',
        arabicText:
          '﴿وَيْلٌ لِّلْمُطَفِّفِينَ ۞ الَّذِينَ إِذَا اكْتَالُوا عَلَى النَّاسِ يَسْتَوْفُونَ ۞ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ﴾',
        sourceArabic: 'سُوْرَةُ المُطَفِّفِيْنَ ٨٣:١–٣',
        sourceMalay: 'Surah Al-Mutaffifin 83:1-3',
        malayTranslation:
          'Kecelakaan besar bagi orang-orang yang curang (dalam sukatan dan timbangan); iaitu mereka yang apabila menerima sukatan daripada orang lain mereka mengambilnya dengan cukup, dan apabila mereka menyukat atau menimbang untuk orang lain mereka menguranginya.',
        takeawayMalay: 'Asas etika amanah dalam perniagaan, pengurusan masa kerja dan keadilan terhadap hak orang lain.',
      },
      {
        id: 'tn7-ev-2',
        type: 'quran',
        arabicText: '﴿كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم مَّا كَانُوا يَكْسِبُونَ ۞ كَلَّا إِنَّهُمْ عَن رَّبِّهِمْ يَوْمَئِذٍ لَّمَحْجُوبُونَ﴾',
        sourceArabic: 'سُوْرَةُ المُطَفِّفِيْنَ ٨٣:١٤–١٥',
        sourceMalay: 'Surah Al-Mutaffifin 83:14-15',
        malayTranslation: 'Sebenarnya! Bahkan perbuatan dosa yang mereka kerjakan itu telah menutup hati mereka (bagai karat). Sekali-kali tidak! Sesungguhnya mereka pada hari itu benar-benar terhalang daripada melihat Tuhan mereka.',
        takeawayMalay: 'Memberi amaran bahaya dosa yang menebal hingga menutup pintu hidayah dan nikmat melihat Allah.',
      },
    ],
    glossary: [
      { termArabic: 'المُطَفِّفِيْنَ', transliteration: 'Al-Mutaffifin', meaningMalay: 'Orang yang mengurangi sukatan, timbangan atau hak orang lain sedikit demi sedikit' },
      { termArabic: 'سِجِّيْنٍ', transliteration: 'Sijjin', meaningMalay: 'Buku catatan amal golongan derhaka atau tempat sempit di bawah bumi' },
      { termArabic: 'رَانَ', transliteration: 'Rana', meaningMalay: 'Karat atau selaput hitam akibat dosa yang bertimbun di atas hati' },
      { termArabic: 'عِلِّيِّيْنَ', transliteration: '\'Illiyyin', meaningMalay: 'Buku catatan amal al-Abrar di tempat yang tinggi lagi mulia' },
      { termArabic: 'رَحِيْقٍ مَخْتُوْمٍ', transliteration: 'Rahiqin makhtum', meaningMalay: 'Arak syurga tulen yang terpelihara dan dimeterai dengan wangian kasturi' },
      { termArabic: 'يَتَغَامَزُوْنَ', transliteration: 'Yataghamazun', meaningMalay: 'Saling memberi isyarat mata untuk mengejek dan menghina orang beriman' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Mutaffifin',
      pointsMalay: [
        'Menjauhi sikap "tatfif" bukan sahaja pada timbangan kedai, bahkan dalam ketepatan waktu belajar dan amanah tugasan.',
        'Segera beristighfar setiap kali tersilap agar hati tidak diselaputi karat al-ran.',
        'Tidak mudah tersinggung atau membalas ejekan dengan keburukan, sebaliknya kekal istiqamah atas kebenaran.',
      ],
      actionPromptMalay: 'Amalkan istighfar selepas solat sebagai pembersih hati daripada sebarang titik hitam dosa.',
    },
    tutorPrompts: [
      'Apakah perbuatan golongan al-Mutaffifin dan bagaimanakah konsep ini merangkumi amanah pelajar atau pekerja?',
      'Terangkan maksud «Sakta» pada «Bal rana» serta hubungannya dengan kehijaban daripada melihat Allah pada ayat 15.',
      'Bandingkan kandungan kitab Sijjin dengan kitab \'Illiyyin berserta nikmat Rahiq Makhtum dan Tasnim.',
    ],
  },

  // =========================================================================
  // PELAJARAN 08: Surah Al-Inshiqaq (84) · m.s. 58–62
  // =========================================================================
  {
    id: 8,
    subjectId: 'tafsir-nasafi',
    numberLabel: '08',
    arabicTitle: 'سُوْرَةُ الانْشِقَاقِ (مَكِّيَّةٌ · ٢٥ آيَةً)',
    malayTitle: 'Surah Al-Inshiqaq (84)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 58–62',
    pdfPages: 'PDF hlm. 59–63',
    startBookPage: 58,
    summaryMalay:
      'Menghuraikan ketaatan langit dan bumi mendengar perintah Allah pada Hari Kiamat, hakikat setiap manusia bersusah payah bergerak menuju pertemuan dengan Tuhannya, perbezaan antara penerima buku catatan di tangan kanan (hisab ringan) dengan penerima dari belakang punggung (meraung celaka), serta peralihan fasa kehidupan manusia setingkat demi setingkat.',
    visualImage: '',
    visualCaption: 'Pelajaran 08 (m.s. 58–62): Tafsir Surah Al-Inshiqaq — Kepatuhan alam, hisab mudah tangan kanan dan «Ajrun Ghayru Mamnun».',
    subtopics: [
      { titleArabic: 'طَاعَةُ السَّمَاءِ وَالأَرْضِ وَإِيْتَاءُ الكِتَابِ (١–١٥)', titleMalay: 'Langit Terbelah, Ketaatan Bumi & Dua Cara Terima Buku Amal (1–15)', bookPage: 58 },
      { titleArabic: 'القَسَمُ وَتَقَلُّبُ أَحْوَالِ الإِنْسَانِ (١٦–٢٥)', titleMalay: 'Sumpah Senja-Bulan, Peralihan Fasa Hidup & Ganjaran Tanpa Putus (16–25)', bookPage: 60 },
    ],
    sections: [
      {
        id: 'tn8-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ الانْشِقَاقِ (ص ٥٨–٦١)',
        headingMalay: '1. Tafsir Surah Al-Inshiqaq: Catatan Tangan Kanan vs Belakang Punggung (m.s. 58–61)',
        arabicParagraphs: [
          'انْشَقَّتِ السَّمَاءُ وَأَذِنَتْ لِرَبِّهَا (اسْتَمَعَتْ لِأَمْرِهِ طَائِعَةً) وَحُقَّتْ (حُقَّ لَهَا ذٰلِكَ)، وَمُدَّتِ الأَرْضُ وَأَلْقَتْ مَا فِيْهَا مِنْ أَمْوَاتٍ وَكُنُوْزٍ وَتَخَلَّتْ عَنْهُمْ. ثُمَّ خَاطَبَ الإِنْسَانَ بِأَنَّهُ كَادِحٌ إِلَى رَبِّهِ كَدْحًا أَيْ سَاعٍ بِعَمَلِهِ حَتَّى يَلْقَاهُ؛ فَمَنْ أُوْتِيَ كِتَابَهُ بِيَمِيْنِهِ يُحَاسَبُ حِسَابًا يَسِيْرًا (عَرْضًا مِنْ غَيْرِ مُنَاقَشَةٍ) وَيَنْقَلِبُ إِلَى أَهْلِهِ فِي الجَنَّةِ مَسْرُوْرًا، وَمَنْ أُوْتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ بِشِمَالِهِ يَدْعُوْ ثُبُوْرًا (هَلَاكًا) وَيَصْلَى سَعِيْرًا لِأَنَّهُ كَانَ فِي أَهْلِهِ مَسْرُوْرًا بِالمَعْصِيَةِ وَظَنَّ أَنْ لَنْ يَحُوْرَ (لَنْ يَرْجِعَ إِلَى اللّٰهِ).',
          'وَفِي القَسَمِ بِالشَّفَقِ (الحُمْرَةِ بَعْدَ الغُرُوْبِ) وَاللَّيْلِ وَمَا وَسَقَ (جَمَعَ) وَالقَمَرِ إِذَا اتَّسَقَ (تَكَامَلَ بَدْرًا)، تَأْكِيْدٌ عَلَى أَنَّ الإِنْسَانَ يَرْكَبُ طَبَقًا عَنْ طَبَقٍ أَيْ حَالًا بَعْدَ حَالٍ مِنَ المَوْتِ وَالبَعْثِ وَالعَرْضِ؛ ثُمَّ عَجَّبَ مِنْ تَرْكِهِمُ الإِيْمَانَ وَالسُّجُوْدَ عِنْدَ قِرَاءَةِ القُرْآنِ، وَخَتَمَ بِـ﴿أَجْرٌ غَيْرُ مَمْنُونٍ﴾ أَيْ غَيْرُ مَقْطُوْعٍ لِلْمُؤْمِنِيْنَ.',
        ],
        malayParagraphs: [
          'Ayat 1–5 memaparkan ketaatan mutlak langit yang terpecah dan bumi yang diratakan luas lalu memuntahkan segala mayat serta khazanah di perutnya apabila mendengar perintah Allah («adhinat li-Rabbiha wa huqqat»). Sesudah itu Allah menegaskan hakikat kehidupan manusia: setiap insan sedang bertungkus-lumus berusaha (kadihun) menuju pertemuan dengan Tuhannya membawa hasil kerja masing-masing.',
          'Pertemuan itu membahagikan manusia kepada dua nasib: sesiapa yang menerima buku catatannya dengan tangan kanan akan melalui hisab yang mudah (hisab yasir — sekadar pembentangan amal tanpa soal siasat terperinci) lalu kembali ke pangkuan ahlinya di syurga dalam kegembiraan; sebaliknya penerima buku dari belakang punggungnya akan meraung memanggil kebinasaan (thubura) kerana semasa di dunia dia bersenang-lenang dalam kekufuran serta menyangka tidak akan kembali kepada Allah («lan yahur»).',
          'Sumpah Allah dengan cahaya merah senja (syafaq), malam yang menghimpunkan segala makhluk (wasaq) dan bulan yang penuh purnama (ittasaq) menyingkap sunnatullah bahawa manusia pasti berpindah daripada satu fasa ke satu fasa (tabaqan \'an tabaq): daripada hidup, mati, alam barzakh hingga kebangkitan. Bagi orang beriman yang sujud apabila mendengar al-Quran, disediakan pahala yang tidak pernah putus (ajrun ghayru mamnun).',
        ],
      },
      {
        id: 'tn8-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٦١–٦٢)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 61–62)',
        arabicParagraphs: [
          'أَسْنَدَتِ الآيَاتُ الأُوْلَى الإِذْنَ وَالاِسْتِمَاعَ إِلَى السَّمَاءِ وَالأَرْضِ عَلَى سَبِيْلِ الِاسْتِعَارَةِ التَّخْيِيْلِيَّةِ تَصْوِيْرًا لِسُرْعَةِ انْقِيَادِهِمَا لِأَمْرِ اللّٰهِ؛ وَحُذِفَ جَوَابُ «إِذَا» فِي الآيَاتِ الخَمْسِ الأُوْلَى وَقُدِّرَ: لَقِيَ الإِنْسَانُ عَمَلَهُ؛ كَمَا وُضِعَ الطِّبَاقُ بَيْنَ الحِسَابِ اليَسِيْرِ وَدُعَاءِ الثُّبُوْرِ.',
        ],
        malayParagraphs: [
          'Dari sudut balaghah Tafsir al-Nasafi, menyandarkan perbuatan «mendengar dan taat» kepada langit dan bumi adalah isti\'arah mempersonifikasi kepatuhan alam tanpa bantahan. Pengguguran jawab bagi «Idha» pula digantikan segera oleh ayat keenam tentang pertemuan manusia dengan hasil usahanya, di samping penggunaan gaya tamsil dalam lafaz «tabaqan \'an tabaq».',
        ],
        bulletPointsArabic: [
          'اسْتِعَارَةُ الاِنْقِيَادِ وَالسَّمَاعِ لِلسَّمَاءِ وَالأَرْضِ فِي «أَذِنَتْ لِرَبِّهَا وَحُقَّتْ».',
          'الحِسَابُ اليَسِيْرُ هُوَ العَرْضُ كَمَا فَسَّرَهُ النَّبِيُّ ﷺ فِي الحَدِيْثِ الصَّحِيْحِ.',
          'مَشْرُوْعِيَّةُ سَجْدَةِ التِّلَاوَةِ عِنْدَ قَوْلِهِ تَعَالَى: ﴿وَإِذَا قُرِئَ عَلَيْهِمُ الْقُرْآنُ لَا يَسْجُدُونَ ۩﴾.',
        ],
        bulletPointsMalay: [
          'Langit dan bumi diceritakan mendengar dan patuh sebagai isti\'arah kepatuhan mutlak ciptaan Allah.',
          'Hisab yasir menurut hadis Nabi SAW bermaksud sekadar pembentangan amal tanpa perbahasan keras.',
          'Ayat 21 merupakan ayat Sajadah yang disunatkan sujud tilawah ketika membacanya.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn8-ev-1',
        type: 'quran',
        arabicText:
          '﴿يَا أَيُّهَا الْإِنسَانُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدْحًا فَمُلَاقِيهِ ۞ فَأَمَّا مَنْ أُوتِيَ كِتَابَهُ بِيَمِينِهِ ۞ فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيرًا﴾',
        sourceArabic: 'سُوْرَةُ الانْشِقَاقِ ٨٤:٦–٨',
        sourceMalay: 'Surah Al-Inshiqaq 84:6-8',
        malayTranslation:
          'Wahai manusia! Sesungguhnya engkau sentiasa berpenat lelah (menjalankan usaha) menuju kepada Tuhanmu, lalu engkau pasti menemui-Nya. Maka sesiapa yang diberi menerima kitab amalnya dengan tangan kanan, kelak ia akan dihisab dengan hisab yang mudah.',
        takeawayMalay: 'Mendorong setiap muslim menjadikan penat lelah hidupnya sebagai ibadah menuju keredaan Allah.',
      },
      {
        id: 'tn8-ev-2',
        type: 'quran',
        arabicText: '﴿لَتَرْكَبُنَّ طَبَقًا عَن طَبَقٍ ۞ فَمَا لَهُمْ لَا يُؤْمِنُونَ ۞ وَإِذَا قُرِئَ عَلَيْهِمُ الْقُرْآنُ لَا يَسْجُدُونَ ۩﴾',
        sourceArabic: 'سُوْرَةُ الانْشِقَاقِ ٨٤:١٩–٢١',
        sourceMalay: 'Surah Al-Inshiqaq 84:19-21',
        malayTranslation: 'Sesungguhnya kamu tetap melalui pelbagai keadaan bertingkat-tingkat (dari satu fasa ke satu fasa). Maka mengapa mereka tidak mahu beriman? Dan apabila dibacakan al-Quran kepada mereka, mereka tidak mahu sujud.',
        takeawayMalay: 'Ayat sujud tilawah yang menggesa ketundukan hati ketika mendengar ayat-ayat Allah.',
      },
    ],
    glossary: [
      { termArabic: 'أَذِنَتْ لِرَبِّهَا وَحُقَّتْ', transliteration: 'Adhinat li-Rabbiha wa huqqat', meaningMalay: 'Mendengar serta taat kepada perintah Tuhannya dan memang wajar ia taat' },
      { termArabic: 'كَادِحٌ إِلَى رَبِّكَ كَدْحًا', transliteration: 'Kadihun ila Rabbika kadha', meaningMalay: 'Bekerja keras dan bersusah payah dengan amalmu hingga bertemu Tuhanmu' },
      { termArabic: 'ثُبُوْرًا', transliteration: 'Thubura', meaningMalay: 'Kebinasaan dan kecelakaan besar' },
      { termArabic: 'لَنْ يَحُوْرَ', transliteration: 'Lan yahur', meaningMalay: 'Tidak akan kembali semula kepada Allah selepas mati' },
      { termArabic: 'الشَّفَقِ', transliteration: 'Al-Syafaq', meaningMalay: 'Cahaya kemerahan di ufuk barat sejurus matahari terbenam' },
      { termArabic: 'اللَّيْلِ وَمَا وَسَقَ', transliteration: 'Al-Layli wa ma wasaq', meaningMalay: 'Malam dan segala makhluk yang dihimpunkan serta diliputinya' },
      { termArabic: 'القَمَرِ إِذَا اتَّسَقَ', transliteration: 'Al-Qamari idha ittasaq', meaningMalay: 'Bulan apabila cahayanya menjadi penuh dan sempurna (purnama)' },
      { termArabic: 'غَيْرُ مَمْنُوْنٍ', transliteration: 'Ghayru mamnun', meaningMalay: 'Ganjaran berterusan yang tidak pernah putus dan tidak diungkit' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Inshiqaq',
      pointsMalay: [
        'Menghalakan segala keletihan belajar dan bekerja demi mendapat hisab yang ringan di akhirat.',
        'Memelihara kekhusyukan sujud tilawah apabila membaca atau mendengar ayat 21 Surah al-Inshiqaq.',
        'Sentiasa bersedia menghadapi peralihan usia dan fasa menuju alam akhirat.',
      ],
      actionPromptMalay: 'Berdoalah dengan doa Nabi SAW: «Allahumma hasibni hisaban yasira» selepas solat fardu.',
    },
    tutorPrompts: [
      'Apakah takrif hisab yasir mengikut hadis Nabi SAW dalam tafsir ayat 8 Surah al-Inshiqaq?',
      'Terangkan maksud «al-syafaq», «wasaq», «ittasaq» dan «tabaqan \'an tabaq» dalam ayat 16–19.',
      'Apakah rahsia balaghah pada penyandaran «adhinat li-Rabbiha» kepada langit dan bumi?',
    ],
  },

  // =========================================================================
  // PELAJARAN 09: Surah Al-Buruj (85) · m.s. 63–69
  // =========================================================================
  {
    id: 9,
    subjectId: 'tafsir-nasafi',
    numberLabel: '09',
    arabicTitle: 'سُوْرَةُ البُرُوْجِ (مَكِّيَّةٌ · ٢٢ آيَةً)',
    malayTitle: 'Surah Al-Buruj (85)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 63–69',
    pdfPages: 'PDF hlm. 64–70',
    startBookPage: 63,
    summaryMalay:
      'Memaparkan kisah pengorbanan agung Ashab al-Ukhdud (umat beriman di Najran yang dibakar dalam parit berapi bersama hadis masyhur Pemuda, Pendeta dan Raja), azab bagi penzalim yang menyeksa mukminin tanpa bertaubat, pengajaran kebinasaan tentera Firaun dan Thamud, serta jaminan pemeliharaan al-Quran dalam Lawh Mahfuz.',
    visualImage: '',
    visualCaption: 'Pelajaran 09 (m.s. 63–69): Tafsir Surah Al-Buruj — Keteguhan iman Ashab al-Ukhdud dan al-Quran terpelihara dalam Lawh Mahfuz.',
    subtopics: [
      { titleArabic: 'قِصَّةُ أَصْحَابِ الأُخْدُوْدِ وَثَبَاتُ المُؤْمِنِيْنَ (١–١١)', titleMalay: 'Sumpah Gugusan Bintang & Kisah Ashab al-Ukhdud (1–11)', bookPage: 63 },
      { titleArabic: 'بَطْشُ اللّٰهِ وَاللَّوْحُ المَحْفُوْظُ (١٢–٢٢)', titleMalay: 'Keperkasaan Allah, Ibrah Firaun-Thamud & Lawh Mahfuz (12–22)', bookPage: 66 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٦٨)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 68)', bookPage: 68 },
    ],
    sections: [
      {
        id: 'tn9-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ البُرُوْجِ (ص ٦٣–٦٧)',
        headingMalay: '1. Tafsir Surah Al-Buruj: Ashab al-Ukhdud, Hadith Pemuda & Lawh Mahfuz (m.s. 63–67)',
        arabicParagraphs: [
          'أَقْسَمَ اللّٰهُ بِالسَّمَاءِ ذَاتِ البُرُوْجِ (مَنَازِلِ الكَوَاكِبِ الإِثْنَيْ عَشَرَ)، وَاليَوْمِ المَوْعُوْدِ (يَوْمِ القِيَامَةِ)، وَشَاهِدٍ وَمَشْهُوْدٍ؛ ثُمَّ لَعَنَ أَصْحَابَ الأُخْدُوْدِ (الشَّقِّ العَظِيْمِ فِي الأَرْضِ) الَّذِيْنَ أَوْقَدُوْا النَّارَ وَقَعَدُوْا حَوْلَهَا شُهُوْدًا عَلَى إِحْرَاقِ المُؤْمِنِيْنَ، وَمَا نَقَمُوْا مِنْهُمْ إِلَّا أَنْ يُؤْمِنُوْا بِاللّٰهِ العَزِيْزِ الحَمِيْدِ. وَرَوَى الإِمَامُ مُسْلِمٌ فِي حَدِيْثِ صُهَيْبٍ الرُّوْمِيِّ قِصَّةَ الغُلَامِ وَالرَّاهِبِ وَالسَّاحِرِ وَالمَلِكِ وَتَضْحِيَةَ الأُمِّ وَرَضِيْعِهَا الَّذِي أَنْطَقَهُ اللّٰهُ: «يَا أُمَّاهُ اصْبِرِي فَإِنَّكِ عَلَى الحَقِّ».',
          'وَتَوَعَّدَ اللّٰهُ الَّذِيْنَ فَتَنُوْا المُؤْمِنِيْنَ وَالمُؤْمِنَاتِ ثُمَّ لَمْ يَتُوْبُوْا بِعَذَابِ جَهَنَّمَ وَعَذَابِ الحَرِيْقِ، وَبَشَّرَ المُؤْمِنِيْنَ بِجَنَّاتٍ تَجْرِي مِنْ تَحْتِهَا الأَنْهَارُ — ذٰلِكَ الفَوْزُ الكَبِيْرُ. ثُمَّ سَلَّى النَّبِيَّ ﷺ بِأَنَّ بَطْشَ رَبِّكَ لَشَدِيْدٌ، وَأَنَّهُ الفَعَّالُ لِمَا يُرِيْدُ كَمَا أَهْلَكَ جُنُوْدَ فِرْعَوْنَ وَثَمُوْدَ، وَأَنَّ القُرْآنَ مَجِيْدٌ مَحْفُوْظٌ فِي لَوْحٍ مَحْفُوْظٍ مِنَ التَّبْدِيْلِ وَالتَّحْرِيْفِ.',
        ],
        malayParagraphs: [
          'Surah al-Buruj dibuka dengan sumpah langit yang memiliki gugusan bintang besar (al-buruj), hari yang dijanjikan (Kiamat), serta saksi dan yang disaksikan — diikuti kutukan «Qutila ashab al-ukhdud» ke atas penguasa zalim yang menggali parit besar, menyalakan api marak dan duduk menyaksikan pembakaran orang-orang beriman tanpa sebarang kesalahan melainkan kerana keimanan kepada Allah al-\'Aziz al-Hamid. Buku teks memetik lengkap hadis sahih riwayat Imam Muslim tentang kisah Pemuda beriman, Raja yang kejam, Pendeta dan Tukang Sihir, sehingga seruan bayi yang berbicara: «Wahai ibuku, bersabarlah kerana sesungguhnya engkau berada di atas kebenaran!».',
          'Ayat 10 menampilkan keluasan rahmat Allah: bahkan penyeksa mukminin pun tetap dibuka pintu taubat selagi nyawa belum berakhir («thumma lam yatubu»), namun jika terus degil mereka akan menerima azab Jahannam dan azab bakar yang membakar. Bagi orang beriman yang sabar dan beramal soleh dijanjikan syurga mengalir sungai di bawahnya sebagai «al-Fawz al-Kabir» (kejayaan terbesar).',
          'Bahagian penutup menenangkan hati Rasulullah SAW dan sahabat bahawa genggaman azab Allah sangat dahsyat (inna batsha Rabbika lashadid) dan Dia Maha Pengampun lagi Pengasih (al-Ghafur al-Wadud). Kaum terdahulu seperti tentera Firaun dan Thamud musnah dalam lipungan kekuasaan-Nya, manakala kitab al-Quran pula amat mulia dan terpelihara rapi di dalam Lawh Mahfuz.',
        ],
      },
      {
        id: 'tn9-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٦٨)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 68)',
        arabicParagraphs: [
          'فِي قَوْلِهِ تَعَالَى: ﴿وَمَا نَقَمُوا مِنْهُمْ إِلَّا أَن يُؤْمِنُوا بِاللَّهِ﴾ تَأْكِيْدُ المَدْحِ بِمَا يُشْبِهُ الذَّمَّ إِذْ جَعَلَ نَقْمَةَ الأَعْدَاءِ دَلِيْلًا عَلَى كَمَالِ إِيْمَانِ المُؤْمِنِيْنَ؛ وَفِي جَمْعِ «العَزِيْزِ الحَمِيْدِ» وَ«الغَفُوْرِ الوَدُوْدِ» مُزَاوَجَةٌ بَيْنَ الرَّجَاءِ وَالخَوْفِ.',
        ],
        malayParagraphs: [
          'Tafsir al-Nasafi menonjolkan keunikan balaghah «ta\'kid al-madh bima yushbih al-dhamm» pada ayat 8: seolah-olah musuh mencari kesalahan mukminin, padahal satu-satunya "kesalahan" mereka hanyalah beriman kepada Allah Yang Perkasa lagi Terpuji! Selain itu, penggunaan lafaz «fatanu» (menguji dengan api) dan pintu terbuka taubat («thumma lam yatubu») menzahirkan sifat rahmat Allah yang luas.',
        ],
        bulletPointsArabic: [
          'تَأْكِيْدُ المَدْحِ بِمَا يُشْبِهُ الذَّمَّ فِي ﴿وَمَا نَقَمُوا مِنْهُمْ إِلَّا أَن يُؤْمِنُوا﴾.',
          'بَابُ التَّوْبَةِ مَفْتُوْحٌ حَتَّى لِأَشَدِّ الظَّالِمِيْنَ دَلَالَةً مِنْ قَوْلِهِ «ثُمَّ لَمْ يَتُوْبُوْا».',
          'فَضْلُ الثَّبَاتِ عَلَى العَقِيْدَةِ فِي الشَّدَائِدِ وَحِفْظُ اللّٰهِ لِلْقُرْآنِ فِي اللَّوْحِ المَحْفُوْظِ.',
        ],
        bulletPointsMalay: [
          'Gaya sastera pujian berbentuk sindiran mengiktiraf kemurnian iman Ashab al-Ukhdud.',
          'Pintu taubat terbuka luas sebelum kematian sekalipun bagi pelaku kezaliman lampau.',
          'Al-Quran terpelihara mutlak dalam Lawh Mahfuz dan sejarah pengorbanan menguatkan keteguhan akidah.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn9-ev-1',
        type: 'quran',
        arabicText:
          '﴿قُتِلَ أَصْحَابُ الْأُخْدُودِ ۞ النَّارِ ذَاتِ الْوَقُودِ ۞ إِذْ هُمْ عَلَيْهَا قُعُودٌ ۞ وَهُمْ عَلَىٰ مَا يَفْعَلُونَ بِالْمُؤْمِنِينَ شُهُودٌ ۞ وَمَا نَقَمُوا مِنْهُمْ إِلَّا أَن يُؤْمِنُوا بِاللَّهِ الْعَزِيزِ الْحَمِيدِ﴾',
        sourceArabic: 'سُوْرَةُ البُرُوْجِ ٨٥:٤–٨',
        sourceMalay: 'Surah Al-Buruj 85:4-8',
        malayTranslation:
          'Celakalah golongan penggali parit berapi, iaitu api yang penuh bahan bakaran; ketika mereka duduk di sekelilingnya sambil menyaksikan apa yang mereka lakukan terhadap orang-orang yang beriman. Dan mereka tidak menyeksa orang beriman itu melainkan semata-mata kerana orang beriman itu beriman kepada Allah Yang Maha Kuasa lagi Maha Terpuji.',
        takeawayMalay: 'Menggambarkan kekejaman musuh akidah dan kemurnian pegangan tauhid kaum beriman terdahulu.',
      },
      {
        id: 'tn9-ev-2',
        type: 'hadith',
        arabicText: '«يَا أُمَّاهُ اصْبِرِي فَإِنَّكِ عَلَى الحَقِّ» (مِنْ حَدِيْثِ الغُلَامِ وَأَصْحَابِ الأُخْدُوْدِ)',
        sourceArabic: 'رَوَاهُ مُسْلِمٌ عَنْ صُهَيْبٍ الرُّوْمِيِّ رَضِيَ اللّٰهُ عَنْهُ',
        sourceMalay: 'Sahih Muslim · Hadis Pemuda Ashab al-Ukhdud',
        malayTranslation: 'Bayi yang masih menyusu berkata kepada ibunya yang teragak-agak di tepi parit berapi: "Wahai ibuku, bersabarlah kerana sesungguhnya engkau berada di atas jalan kebenaran!"',
        takeawayMalay: 'Bukti mukjizat penguatan iman yang Allah kurniakan kepada hamba-Nya saat ujian berat.',
      },
    ],
    glossary: [
      { termArabic: 'البُرُوْجِ', transliteration: 'Al-Buruj', meaningMalay: 'Gugusan bintang-bintang besar di langit (atau istana langit)' },
      { termArabic: 'الأُخْدُوْدِ', transliteration: 'Al-Ukhdud', meaningMalay: 'Parit besar memanjang yang digali di bumi untuk membakar orang beriman' },
      { termArabic: 'فَتَنُوْا المُؤْمِنِيْنَ', transliteration: 'Fatanu al-mu\'minin', meaningMalay: 'Menyeksa dan membakar orang-orang beriman untuk memaksa mereka murtad' },
      { termArabic: 'بَطْشُ رَبِّكَ', transliteration: 'Batshu Rabbika', meaningMalay: 'Genggaman azab dan hukuman Tuhanmu terhadap penderhaka' },
      { termArabic: 'الوَدُوْدُ', transliteration: 'Al-Wadud', meaningMalay: 'Yang Maha Mengasihi lagi Mencintai para wali dan hamba-Nya yang taat' },
      { termArabic: 'لَوْحٍ مَحْفُوْظٍ', transliteration: 'Lawh Mahfuz', meaningMalay: 'Catatan induk terpelihara di sisi Allah yang selamat daripada pindaan syaitan' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Buruj',
      pointsMalay: [
        'Memupuk kecekalan hati mempertahankan solat dan akidah apabila berdepan cabaran rakan sebaya.',
        'Sentiasa bertaubat kepada Allah Yang Maha Pengampun lagi Pengasih (al-Ghafur al-Wadud).',
        'Meyakini bahawa al-Quran yang kita baca hari ini terpelihara keasliannya daripada sebarang tokok tambah.',
      ],
      actionPromptMalay: 'Baca ringkasan hadis Pemuda dan Raja dalam buku teks m.s. 64–65 dan catatkan tiga sifat keberanian pemuda tersebut.',
    },
    tutorPrompts: [
      'Apakah ringkasan kisah Ashab al-Ukhdud dalam hadis riwayat Suhayb al-Rumi RA di buku teks m.s. 64–65?',
      'Bagaimana ayat 10 Surah al-Buruj membuktikan keluasan rahmat Allah kepada orang berdosa?',
      'Terangkan maksud gaya bahasa «ta\'kid al-madh bima yushbih al-dhamm» pada ayat 8.',
    ],
  },

  // =========================================================================
  // PELAJARAN 10: Surah Al-Tariq (86) · m.s. 70–73
  // =========================================================================
  {
    id: 10,
    subjectId: 'tafsir-nasafi',
    numberLabel: '10',
    arabicTitle: 'سُوْرَةُ الطَّارِقِ (مَكِّيَّةٌ · ١٧ آيَةً)',
    malayTitle: 'Surah Al-Tariq (86)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 70–73',
    pdfPages: 'PDF hlm. 71–74',
    startBookPage: 70,
    summaryMalay:
      'Menghuraikan sumpah langit dan bintang bercahaya al-Tariq bahawa setiap jiwa mempunyai penjaga dan pencatat amal; dalil kebangkitan daripada asal kejadian manusia (air terpancar antara tulang sulbi dan dada) kerana Tuhan Yang Mencipta dari tiada lebih mampu mengembalikannya; serta penegasan al-Quran sebagai kata pemutus kebenaran, bukannya gurauan.',
    visualImage: '',
    visualCaption: 'Pelajaran 10 (m.s. 70–73): Tafsir Surah Al-Tariq — Malaikat pengawas jiwa, dalil penciptaan manusia dan al-Quran Qawl Fasl.',
    subtopics: [
      { titleArabic: 'القَسَمُ بِالطَّارِقِ وَدَلِيْلُ البَعْثِ (١–١٠)', titleMalay: 'Bintang al-Tariq, Penjaga Jiwa & Dalil Kejadian Insan (1–10)', bookPage: 70 },
      { titleArabic: 'شَرَفُ القُرْآنِ وَتَهْدِيْدُ الكَافِرِيْنَ (١١–١٧)', titleMalay: 'Al-Quran Kata Pemutus & Tempoh bagi Penentang (11–17)', bookPage: 71 },
    ],
    sections: [
      {
        id: 'tn10-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ الطَّارِقِ (ص ٧٠–٧٢)',
        headingMalay: '1. Tafsir Surah Al-Tariq: Pengawasan Jiwa, Dalil Kejadian & Kata Pemutus (m.s. 70–72)',
        arabicParagraphs: [
          'أَقْسَمَ اللّٰهُ بِالسَّمَاءِ وَالطَّارِقِ — وَفَسَّرَهُ بِأَنَّهُ النَّجْمُ الثَّاقِبُ المُنِيْرُ الَّذِي يَثْقُبُ الظَّلَامَ بِضَوْئِهِ — عَلَى أَنَّ كُلَّ نَفْسٍ عَلَيْهَا حَافِظٌ مِنَ المَلَائِكَةِ يَحْفَظُ عَمَلَهَا وَيُحْصِي رِزْقَهَا وَأَجَلَهَا. ثُمَّ أَمَرَ الإِنْسَانَ أَنْ يَنْظُرَ مِمَّ خُلِقَ: مِنْ مَاءٍ دَافِقٍ يَخْرُجُ مِنْ بَيْنِ الصُّلْبِ (ظَهْرِ الرَّجُلِ) وَالتَّرَائِبِ (عِظَامِ صَدْرِ المَرْأَةِ)؛ إِنَّ الَّذِي قَدَرَ عَلَى الإِنْشَاءِ الأَوَّلِ قَادِرٌ عَلَى رَجْعِهِ (بَعْثِهِ) يَوْمَ تُبْلَى السَّرَائِرُ أَيْ تُخْتَبَرُ خَفَايَا القُلُوْبِ، حَيْثُ لَا قُوَّةَ لِلْإِنْسَانِ وَلَا نَاصِرَ.',
          'ثُمَّ أَقْسَمَ بِالسَّمَاءِ ذَاتِ الرَّجْعِ (تَرْجِعُ بِالمَطَرِ وَقْتًا بَعْدَ وَقْتٍ) وَالأَرْضِ ذَاتِ الصَّدْعِ (تَتَشَقَّقُ بِالنَّبَاتِ) عَلَى أَنَّ القُرْآنَ قَوْلٌ فَصْلٌ يَفْصِلُ بَيْنَ الحَقِّ وَالبَاطِلِ، وَمَا هُوَ بِالهَزْلِ وَاللَّعِبِ؛ وَلَوْ كَادَ الكُفَّارُ كَيْدًا فَإِنَّ اللّٰهَ يَكِيْدُ لِحِزْبِهِ وَيَمْحَقُ بَاطِلَهُمْ، فَمَهِّلِ الكَافِرِيْنَ أَمْهِلْهُمْ رُوَيْدًا.',
        ],
        malayParagraphs: [
          'Surah al-Tariq dimulakan dengan sumpah langit dan al-Tariq (yang muncul pada waktu malam) — dijelaskan sendiri oleh al-Quran sebagai bintang bercahaya terang yang menembusi kegelapan (al-najm al-thaqib). Sumpah ini mengisytiharkan hakikat bahawa tidak ada satu jiwa pun melainkan ada malaikat penjaga yang mengawasi, melindungi dan mencatat segala perbuatannya (ayat 4).',
          'Seterusnya Allah mengajak manusia merenung asal kejadian dirinya: diciptakan daripada air terpancar (ma\' dafiq) yang keluar antara tulang belakang lelaki (al-sulb) dan tulang dada wanita (al-tara\'ib). Secara logik akal yang sihat, Tuhan yang berkuasa memulakan penciptaan daripada setitis air itu sudah tentu berkuasa mengembalikan jasad manusia ketika hari segala rahsia hati diuji dan dibongkar (yawma tubla al-sara\'ir). Pada waktu itu tiada lagi kekuatan diri mahupun pembantu.',
          'Pada bahagian kedua, Allah bersumpah dengan langit yang menurunkan hujan berulang kali (dhat al-raj\') dan bumi yang merekah menumbuhkan tumbuhan (dhat al-sad\') demi menegaskan kewibawaan al-Quran sebagai «Qawl Fasl» — ucapan pemutus kebenaran yang serius dan tegas, bukannya senda gurau (hazl). Rasulullah SAW ditenangkan agar memberi sedikit tempoh (mahhil al-kafirin ruwayda) sementara perancangan jahat musuh pasti digagalkan Allah.',
        ],
      },
      {
        id: 'tn10-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٧٢–٧٣)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 72–73)',
        arabicParagraphs: [
          'سُؤَالُ التَّفْخِيْمِ «وَمَا أَدْرَاكَ مَا الطَّارِقُ» يُعَظِّمُ شَأْنَ المُقْسَمِ بِهِ؛ وَوْصْفُ النَّجْمِ بِـ«الثَّاقِبِ» اِسْتِعَارَةٌ مُبْدِعَةٌ؛ وَأَسْلُوْبُ المُشَاكَلَةِ فِي ﴿إِنَّهُمْ يَكِيدُونَ كَيْدًا ۞ وَأَكِيدُ كَيْدًا﴾ حَيْثُ سُمِّيَ جَزَاءُ كَيْدِهِمْ كَيْدًا؛ وَفِي «مَهِّلْ ... أَمْهِلْهُمْ رُوَيْدًا» تَطْرِيَةُ الوَعِيْدِ بِالتَّوْكِيْدِ اللفْظِيِّ.',
        ],
        malayParagraphs: [
          'Imam al-Nasafi menjelaskan kehalusan balaghah dalam Surah al-Tariq: persoalan «Wa ma adraka ma al-Tariq?» menaikkan rasa kagum sebelum diberi takrifan; gandingan ayat «innahum yakiduna kayda, wa akidu kayda» ialah gaya musyakalah (menamakan balasan setimpal dengan istilah perbuatan lawan); manakala penutup «mahhil al-kafirin amhilhum ruwayda» menggabungkan dua wazan fi\'il amr demi menenangkan jiwa Nabi SAW dan memberi amaran halus kepada penentang.',
        ],
        bulletPointsArabic: [
          'أُسْلُوْبُ المُشَاكَلَةِ فِي ﴿إِنَّهُمْ يَكِيدُونَ كَيْدًا ۞ وَأَكِيدُ كَيْدًا﴾.',
          'القُدْرَةُ عَلَى الإِنْشَاءِ الأَوَّلِ مِنْ مَاءٍ دَافِقٍ أَدَلُّ دَلِيْلٍ عَلَى إِمْكَانِ البَعْثِ.',
          'مُرَاقَبَةُ اللّٰهِ وَالمَلَائِكَةِ لِسَرَائِرِ القُلُوْبِ قَبْلَ انْكِشَافِهَا يَوْمَ القِيَامَةِ.',
        ],
        bulletPointsMalay: [
          'Gaya Musyakalah menonjolkan pembalasan tepat Allah terhadap muslihat musuh Islam.',
          'Asal kejadian manusia menjadi hujah saintifik dan akal paling dekat tentang kekuasaan Allah membangkitkan semula makhluk.',
          'Al-Quran ialah kata pemutus hak dan batil yang wajib dihormati dan tidak boleh dipersenda.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn10-ev-1',
        type: 'quran',
        arabicText:
          '﴿إِن كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ ۞ فَلْيَنظُرِ الْإِنسَانُ مِمَّ خُلِقَ ۞ خُلِقَ مِن مَّاءٍ دَافِقٍ ۞ يَخْرُجُ مِن بَيْنِ الصُّلْبِ وَالتَّرَائِبِ ۞ إِنَّهُ عَلَىٰ رَجْعِهِ لَقَادِرٌ﴾',
        sourceArabic: 'سُوْرَةُ الطَّارِقِ ٨٦:٤–٨',
        sourceMalay: 'Surah Al-Tariq 86:4-8',
        malayTranslation:
          'Tiada suatu diri pun melainkan ada malaikat penjaga yang mengawasinya. Maka hendaklah manusia memikirkan dari apakah ia diciptakan. Ia diciptakan daripada air yang terpancar, yang keluar dari antara tulang sulbi dan tulang dada. Sesungguhnya Allah benar-benar berkuasa mengembalikannya (hidup semula).',
        takeawayMalay: 'Dalil jelas hubungan kesedaran muraqabah malaikat dengan asal kejadian manusia.',
      },
      {
        id: 'tn10-ev-2',
        type: 'quran',
        arabicText: '﴿إِنَّهُ لَقَوْلٌ فَصْلٌ ۞ وَمَا هُوَ بِالْهَزْلِ﴾',
        sourceArabic: 'سُوْرَةُ الطَّارِقِ ٨٦:١٣–١٤',
        sourceMalay: 'Surah Al-Tariq 86:13-14',
        malayTranslation: 'Sesungguhnya al-Quran itu benar-benar perkataan yang memisahkan hak dan batil, dan bukanlah ia perkataan yang main-main.',
        takeawayMalay: 'Mengajar kewajipan memandang serius hukum dan pengajaran al-Quran.',
      },
    ],
    glossary: [
      { termArabic: 'الطَّارِقُ الثَّاقِبُ', transliteration: 'Al-Tariq al-thaqib', meaningMalay: 'Bintang yang muncul malam hari serta menembusi kegelapan dengan cahaya terangnya' },
      { termArabic: 'مَاءٍ دَافِقٍ', transliteration: 'Ma\'in dafiq', meaningMalay: 'Air mani yang terpancar keluar dengan laju' },
      { termArabic: 'الصُّلْبِ وَالتَّرَائِبِ', transliteration: 'Al-Sulb wal-tara\'ib', meaningMalay: 'Tulang belakang lelaki dan tulang dada atas perempuan' },
      { termArabic: 'تُبْلَى السَّرَائِرُ', transliteration: 'Tubla al-sara\'ir', meaningMalay: 'Diuji dan didedahkan segala rahsia niat dan batin hati manusia' },
      { termArabic: 'ذَاتِ الرَّجْعِ وَالصَّدْعِ', transliteration: 'Dhat al-raj\' wal-sad\'', meaningMalay: 'Langit yang menurunkan hujan berulang dan bumi yang merekah dengan tumbuhan' },
      { termArabic: 'قَوْلٌ فَصْلٌ لَا هَزْلَ فِيْهِ', transliteration: 'Qawlun fasl la hazla fih', meaningMalay: 'Ucapan pemutus kebenaran yang tegas, bukannya gurauan sia-sia' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Tariq',
      pointsMalay: [
        'Membersihkan niat di dalam hati kerana pada hari «tubla al-sara\'ir», segala rahsia batin akan didedahkan.',
        'Menghormati ayat al-Quran dengan menjauhi senda gurau ketika bacaan al-Quran diperdengarkan.',
        'Bertenang dan bersabar dalam berdakwah sambil menyerahkan hasilnya kepada ketentuan Allah.',
      ],
      actionPromptMalay: 'Muhasabah keikhlasan niat dalam menuntut ilmu agar selamat pada hari «tubla al-sara\'ir».',
    },
    tutorPrompts: [
      'Apakah dalil akal dalam Surah al-Tariq ayat 5–8 untuk membuktikan kemampuan Allah membangkitkan manusia?',
      'Terangkan maksud langit «dhat al-raj\'» dan bumi «dhat al-sad\'» serta rahsia sumpah dengannya.',
      'Apakah yang dimaksudkan dengan gaya bahasa Musyakalah pada ayat 15–16?',
    ],
  },

  // =========================================================================
  // PELAJARAN 11: Surah Al-A'la (87) · m.s. 74–78
  // =========================================================================
  {
    id: 11,
    subjectId: 'tafsir-nasafi',
    numberLabel: '11',
    arabicTitle: 'سُوْرَةُ الأَعْلَى (مَكِّيَّةٌ · ١٩ آيَةً)',
    malayTitle: "Surah Al-A'la (87)",
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 74–78',
    pdfPages: 'PDF hlm. 75–79',
    startBookPage: 74,
    summaryMalay:
      'Mengandungi perintah bertasbih menyucikan nama Tuhan Yang Maha Tinggi, empat kesempurnaan penciptaan dan petunjuk Allah, jaminan hafazan wahyu buat Nabi SAW («Sanuqri\'uka fala tansa»), adab memberi peringatan yang bermanfaat, ciri kemenangan orang yang menyucikan diri (tazakkah), berzikir dan solat, serta kesamaan intipati dalam Suhuf Nabi Ibrahim dan Musa AS.',
    visualImage: '',
    visualCaption: "Pelajaran 11 (m.s. 74–78): Tafsir Surah Al-A'la — Tasbih kesempurnaan ciptaan, jaminan hafazan wahyu dan kunci kemenangan Tazkiyah.",
    subtopics: [
      { titleArabic: 'التَّسْبِيْحُ وَتَيْسِيْرُ الحِفْظِ وَالشَّرِيْعَةِ (١–٨)', titleMalay: 'Perintah Tasbih, Ciptaan Teratur & Jaminan Wahyu (1–8)', bookPage: 74 },
      { titleArabic: 'التَّذْكِيْرُ وَالفَلَاحُ فِي التَّزْكِيَةِ وَالصَّلَاةِ (٩–١٩)', titleMalay: 'Golongan Khashyah, Kejayaan Tazkiyah & Suhuf Awal (9–19)', bookPage: 75 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٧٦–٧٧)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 76–77)', bookPage: 76 },
    ],
    sections: [
      {
        id: 'tn11-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ الأَعْلَى (ص ٧٤–٧٦)',
        headingMalay: "1. Tafsir Surah Al-A'la: Tasbih, Jaminan Hafazan al-Quran & Tazkiyah Jiwa (m.s. 74–76)",
        arabicParagraphs: [
          'أَمَرَ اللّٰهُ نَبِيَّهُ ﷺ أَنْ يُنَزِّهَ اسْمَ رَبِّهِ الأَعْلَى عَنْ كُلِّ نَقْصٍ — وَكَانَ ﷺ يَقُوْلُ فِي سُجُوْدِهِ: «سُبْحَانَ رَبِّيَ الأَعْلَى» — مُبَيِّنًا أَرْبَعَةَ أَوْصَافٍ لِكَمَالِهِ: خَلَقَ كُلَّ شَيْءٍ فَسَوَّاهُ مُتْقَنًا، وَقَدَّرَ لِكُلِّ مَخْلُوْقٍ مَا يُنَاسِبُهُ فَهَدَاهُ إِلَى مَعَاشِهِ وَدِيْنِهِ، وَأَخْرَجَ المَرْعَى الأَخْضَرَ ثُمَّ جَعَلَهُ غُثَاءً يَابِسًا أَحْوَى مَائِلًا إِلَى السَّوَادِ تَنْبِيْهًا عَلَى فَنَاءِ الدُّنْيَا.',
          'ثُمَّ طَمْأَنَ رَسُوْلَهُ ﷺ بِقَوْلِهِ: ﴿سَنُقْرِئُكَ فَلَا تَنسَىٰ ۞ إِلَّا مَا شَاءَ اللَّهُ﴾ أَيْ لَنْ تَنْسَى شَيْئًا مِنَ القُرْآنِ بَعْدَ نُزُوْلِهِ عَلَيْكَ وَيُيَسِّرُكَ لِلْشَّرِيْعَةِ السَّمْحَةِ اليُسْرَى. ثُمَّ أَمَرَ بِالتَّذْكِيْرِ لِأَنَّهُ يَنْفَعُ مَنْ يَخْشَى اللّٰهَ؛ أَمَّا الأَشْقَى الفَاجِرُ فَيَتَجَنَّبُ الذِّكْرَى وَيَصْلَى النَّارَ الكُبْرَى لَا يَمُوْتُ فِيْهَا فَيَسْتَرِيْحَ وَلَا يَحْيَا حَيَاةً تَنْفَعُهُ. وَأَخِيْرًا أَعْلَنَ فَلَاحَ مَنْ تَزَكَّى (تَطَهَّرَ مِنَ الشِّرْكِ وَالذُّنُوْبِ وَأَدَّى الزَّكَاةَ) وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّى، مُشِيْرًا إِلَى أَنَّ هٰذِهِ الحَقَائِقَ مُقَرَّرَةٌ فِي الصُّحُفِ الأُوْلَى صُحُفِ إِبْرَاهِيْمَ وَمُوْسَى عَلَيْهِمَا السَّلَامُ.',
        ],
        malayParagraphs: [
          'Surah al-A\'la dimulakan dengan perintah mensucikan nama Tuhan Yang Maha Tinggi (Sabbihisma Rabbika al-A\'la), yang menjadi asas bacaan tasbih sujud dalam solat umat Islam. Ayat 2–5 merumuskan kekuasaan penciptaan-Nya: mencipta lalu menyempurnakan susunan (khalaqa fa sawwa), menetapkan ukuran serta memberi petunjuk ke arah kemaslahatan hidup (qaddara fa hada), dan menumbuhkan padang rumput hijau segar yang akhirnya kering kehitaman (ghutha\'an ahwa) — simbol kefanaan dunia.',
          'Dalam ayat 6–8, Allah melapangkan jiwa Nabi SAW yang dahulu bimbang terlupa ayat yang diturunkan: «Kami akan membacakan kepadamu (al-Quran) maka engkau tidak akan lupa!», serta memudahkan syariat Islam yang mudah lagi toleran (lil-yusra). Baginda diperintah meneruskan peringatan kerana manfaat peringatan itu menyerap ke hati insan yang takut kepada Allah, manakala orang paling celaka (al-ashqa) menjauhinya lalu terseksa di neraka besar dalam keadaan tidak mati dan tidak pula hidup sejahtera.',
          'Kejayaan abadi (qad aflaha) diraih oleh orang yang menyucikan jiwanya daripada syirik serta akhlak keji (tazakka), mengingati Allah dan mendirikan solat. Sayangnya manusia lebih mengutamakan kehidupan dunia (tu\'thiruna al-hayata al-dunya) walhal akhirat jauh lebih baik dan kekal abadi — sebagaimana turut termaktub dalam suhuf-suhuf terdahulu iaitu Suhuf Nabi Ibrahim dan Musa AS.',
        ],
      },
      {
        id: 'tn11-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٧٦–٧٧)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 76–77)',
        arabicParagraphs: [
          'فِي قَوْلِهِ تَعَالَى: ﴿فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ﴾ تَعْلِيْقٌ شَرْطِيٌّ لَا يُرَادُ بِهِ تَرْكُ التَّذْكِيْرِ عِنْدَ عَدَمِ النَّفْعِ بَلْ حَثٌّ عَلَى الدَّعْوَةِ لِأَنَّ الذِّكْرَى تَنْفَعُ المُؤْمِنِيْنَ حَتْمًا؛ وَبَيْنَ «لَا يَمُوْتُ فِيْهَا وَلَا يَحْيَا» وَبَيْنَ «الدُّنْيَا وَالآخِرَةِ» طِبَاقٌ جَلِيٌّ.',
        ],
        malayParagraphs: [
          'Imam al-Nasafi menjelaskan kehalusan bahasa «In nafa\'at al-dhikra» — huruf syarat "in" di sini bukan bermaksud meninggalkannya jika tiada sambutan, tetapi memuji keberkesanan peringatan yang pasti bermanfaat buat golongan beriman serta menjadi hujah ke atas orang ingkar. Penggunaan tibaq antara «tidak mati dan tidak hidup» pula melukiskan azab berterusan tanpa penghujung.',
        ],
        bulletPointsArabic: [
          'اسْتِحْبَابُ تَسْبِيْحِ السُّجُوْدِ بِـ«سُبْحَانَ رَبِّيَ الأَعْلَى» امْتِثَالًا لِلْآيَةِ الأُوْلَى.',
          'بِشَارَةُ حِفْظِ النَّبِيِّ ﷺ لِلْقُرْآنِ وَيُسْرُ شَرِيْعَةِ الإِسْلَامِ.',
          'مَقْيَاسُ الفَلَاحِ: التَّزْكِيَةُ وَالذِّكْرُ وَالصَّلَاةُ وَإِيْثَارُ الآخِرَةِ عَلَى الدُّنْيَا.',
        ],
        bulletPointsMalay: [
          'Disunatkan membaca «Subhana Rabbiya al-A\'la» ketika sujud sebagai pengamalan langsung ayat pertama.',
          'Syariat Islam adalah jalan mudah dan penuh rahmat (al-yusra) bagi seluruh umat manusia.',
          'Kebahagiaan sebenar tercapai melalui penyucian hati, zikrullah, solat dan meletakkan akhirat sebagai keutamaan.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn11-ev-1',
        type: 'quran',
        arabicText:
          '﴿سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ۞ الَّذِي خَلَقَ فَسَوَّىٰ ۞ وَالَّذِي قَدَّرَ فَهَدَىٰ ۞ وَالَّذِي أَخْرَجَ الْمَرْعَىٰ ۞ فَجَعَلَهُ غُثَاءً أَحْوَىٰ﴾',
        sourceArabic: 'سُوْرَةُ الأَعْلَى ٨٧:١–٥',
        sourceMalay: "Surah Al-A'la 87:1-5",
        malayTranslation:
          'Sucikanlah nama Tuhanmu Yang Maha Tinggi, yang telah menciptakan sekalian makhluk lalu menyempurnakannya; dan yang menentukan kadar serta memberi petunjuk; dan yang menumbuhkan padang rumput hijau; kemudian menjadikannya kering kehitaman.',
        takeawayMalay: 'Menggandingkan tasbih kesucian Allah dengan hikmah penciptaan dan fana kehidupan dunia.',
      },
      {
        id: 'tn11-ev-2',
        type: 'quran',
        arabicText:
          '﴿قَدْ أَفْلَحَ مَن تَزَكَّىٰ ۞ وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ ۞ بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا ۞ وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ﴾',
        sourceArabic: 'سُوْرَةُ الأَعْلَى ٨٧:١٤–١٧',
        sourceMalay: "Surah Al-A'la 87:14-17",
        malayTranslation:
          'Sesungguhnya berjayalah orang yang menyucikan dirinya (dengan iman dan akhlak), serta mengingati nama Tuhannya lalu mengerjakan solat. Bahkan kamu lebih mengutamakan kehidupan dunia; padahal kehidupan akhirat itu lebih baik dan lebih kekal.',
        takeawayMalay: 'Formula kejayaan rohani yang merentas semua risalah nabi dari Ibrahim AS hingga Nabi Muhammad SAW.',
      },
    ],
    glossary: [
      { termArabic: 'سَبِّحِ اسْمَ رَبِّكَ', transliteration: 'Sabbihisma Rabbika', meaningMalay: 'Sucikanlah nama serta zat Tuhanmu daripada segala kekurangan dan sekutu' },
      { termArabic: 'قَدَّرَ فَهَدَى', transliteration: 'Qaddara fa hada', meaningMalay: 'Menetapkan aturan tepat bagi setiap makhluk lalu membimbingnya mencapai manfaat' },
      { termArabic: 'غُثَاءً أَحْوَى', transliteration: 'Ghutha\'an ahwa', meaningMalay: 'Rumpai kering yang menjadi kehitam-hitaman sesudah layu' },
      { termArabic: 'لِلْيُسْرَى', transliteration: 'Lil-yusra', meaningMalay: 'Ke arah syariat yang mudah, lapang serta amalan yang membawa ke syurga' },
      { termArabic: 'تَزَكَّى', transliteration: 'Tazakka', meaningMalay: 'Menyucikan jiwa daripada syirik dan maksiat serta menunaikan zakat' },
      { termArabic: 'الصُّحُفِ الأُوْلَى', transliteration: 'Al-Suhuf al-ula', meaningMalay: 'Kitab-kitab wahyu terdahulu yang diturunkan kepada Nabi Ibrahim dan Nabi Musa AS' },
    ],
    practicalReflection: {
      titleMalay: "Penghayatan Surah Al-A'la",
      pointsMalay: [
        'Menghayati makna «Subhana Rabbiya al-A\'la» pada setiap sujud solat fardu dan sunat.',
        'Tidak terpesona dengan kemewahan dunia yang umpama rumput hijau cepat layu dan kering.',
        'Melazimi amalan tazkiyatun nafs, zikrullah dan solat awal waktu.',
      ],
      actionPromptMalay: 'Jadikan Surah al-A\'la sebagai bacaan sunat rakaat pertama solat Witir atau solat Jumaat mengikut sunnah Nabi SAW.',
    },
    tutorPrompts: [
      'Mengapakah tasbih dalam sujud disyariatkan membaca «Subhana Rabbiya al-A\'la» berkaitan ayat 1 surah ini?',
      'Terangkan maksud «al-mar\'a» dan «ghutha\'an ahwa» sebagai perumpamaan dunia.',
      'Apakah syarat kejayaan («qad aflaha») menurut ayat 14–15 Surah al-A\'la?',
    ],
  },

  // =========================================================================
  // PELAJARAN 12: Surah Al-Ghashiyah (88) · m.s. 79–84
  // =========================================================================
  {
    id: 12,
    subjectId: 'tafsir-nasafi',
    numberLabel: '12',
    arabicTitle: 'سُوْرَةُ الغَاشِيَةِ (مَكِّيَّةٌ · ٢٦ آيَةً)',
    malayTitle: 'Surah Al-Ghashiyah (88)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 79–84',
    pdfPages: 'PDF hlm. 80–85',
    startBookPage: 79,
    summaryMalay:
      'Menggambarkan Hari Kiamat al-Ghashiyah yang menyelubungi seluruh makhluk: wajah letih tertunduk ahli neraka meminum air mendidih dan memakan pohon berduri (dari\'), berbanding wajah berseri ahli syurga di atas katil tinggi dan permaidani terhampar; diikuti ajakan meneliti kejadian unta, langit, gunung serta bumi dan tugas Nabi SAW sekadar memberi peringatan.',
    visualImage: '',
    visualCaption: 'Pelajaran 12 (m.s. 79–84): Tafsir Surah Al-Ghashiyah — Perbandingan wajah syurga-neraka dan tadabbur unta, langit, gunung serta bumi.',
    subtopics: [
      { titleArabic: 'وُجُوْهُ الكُفَّارِ وَوُجُوْهُ المُؤْمِنِيْنَ (١–١٦)', titleMalay: 'Wajah Tertunduk Ahli Neraka vs Wajah Berseri Ahli Syurga (1–16)', bookPage: 79 },
      { titleArabic: 'النَّظَرُ فِي المَخْلُوْقَاتِ وَمَهَمَّةُ الرَّسُوْلِ ﷺ (١٧–٢٦)', titleMalay: 'Tadabbur 4 Makhluk Agung & Tugas Pemberi Peringatan (17–26)', bookPage: 81 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٨٢–٨٣)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 82–83)', bookPage: 82 },
    ],
    sections: [
      {
        id: 'tn12-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ الغَاشِيَةِ (ص ٧٩–٨٢)',
        headingMalay: '1. Tafsir Surah Al-Ghashiyah: Ahli Neraka vs Syurga & Empat Tanda Alam (m.s. 79–82)',
        arabicParagraphs: [
          'سُمِّيَتْ يَوْمُ القِيَامَةِ «الغَاشِيَةَ» لِأَنَّهَا تَغْشَى الخَلَائِقَ بِأَهْوَالِهَا. وَقَسَمَتِ السُّوْرَةُ النَّاسَ فِيْهَا فَرِيْقَيْنِ: وُجُوْهٌ يَوْمَئِذٍ خَاشِعَةٌ ذَلِيْلَةٌ عَامِلَةٌ نَاصِبَةٌ تَعِبَةٌ فِي جَرِّ السَّلَاسِلِ وَالأَغْلَالِ تَصْلَى نَارًا حَامِيَةً، تُسْقَى مِنْ عَيْنٍ آنِيَةٍ (بَالِغَةِ الحَرَارَةِ)، وَلَيْسَ لَهُمْ طَعَامٌ إِلَّا مِنْ ضَرِيْعٍ (شَوْكٍ مُرٍّ خَبِيْثٍ لَا يُسْمِنُ وَلَا يُغْنِي مِنْ جُوْعٍ)؛ وَوُجُوْهٌ أُخْرَى نَاعِمَةٌ لِسَعْيِهَا فِي الدُّنْيَا رَاضِيَةٌ فِي جَنَّةٍ عَالِيَةٍ، لَا تَسْمَعُ فِيْهَا لَاغِيَةً، فِيْهَا عَيْنٌ جَارِيَةٌ، وَسُرُرٌ مَرْفُوْعَةٌ، وَأَكْوَابٌ مَوْضُوْعَةٌ، وَنَمَارِقُ (وَسَائِدُ) مَصْفُوْفَةٌ، وَزَرَابِيُّ (بُسُطٌ فَاخِرَةٌ) مَبْثُوْثَةٌ.',
          'ثُمَّ أَرْشَدَ العَرَبَ إِلَى أَرْبَعِ آيَاتٍ تَتَرَاءَى لَهُمْ فِي رِحْلَاتِهِمْ: الإِبِلُ كَيْفَ خُلِقَتْ مُذَلَّلَةً صَبُوْرَةً، وَالسَّمَاءُ كَيْفَ رُفِعَتْ بِغَيْرِ عَمَدٍ، وَالجِبَالُ كَيْفَ نُصِبَتْ رَاسِيَةً، وَالأَرْضُ كَيْفَ سُطِحَتْ لِلسَّيْرِ وَالعُمْرَانِ. وَأَمَرَ نَبِيَّهُ ﷺ أَنْ يُذَكِّرَهُمْ إِذْ لَيْسَ عَلَيْهِمْ بِمُصَيْطِرٍ يُكْرِهُهُمْ عَلَى الإِيْمَانِ، فَمَنْ تَوَلَّى وَكَفَرَ عَذَّبَهُ اللّٰهُ العَذَابَ الأَكْبَرَ، وَإِلَى اللّٰهِ إِيَابُهُمْ وَعَلَيْهِ حِسَابُهُمْ.',
        ],
        malayParagraphs: [
          'Kiamat digelar al-Ghashiyah kerana kehancuran dan huru-haranya menyelubungi seluruh manusia. Surah ini membandingkan secara tajam dua rupa wajah pada hari tersebut: golongan pertama berwajah hina lagi tertunduk (khashi\'ah), letih lesu memikul rantai belenggu (\'amilah nasibah), dihumban ke dalam api panas membara, diberi minum dari mata air amat menggelegak (\'aynin aniyah) serta memakan tumbuhan berduri amat pahit (dari\') yang tidak menggemukkan mahupun menghilangkan lapar.',
          'Sebaliknya golongan kedua berwajah lembut berseri (na\'imah), berpuas hati dengan amal ibadahnya dahulu (li-sa\'yiha radiyah) di dalam syurga tinggi yang bebas daripada kata sia-sia (laghiyah). Di sana terdapat mata air mengalir, katil-katil tinggi yang mulia (sururun marfu\'ah), cawan tersedia rapi, bantal berderet teratur (namariq masfufah) serta permaidani mewah terhampar luas (zarabiyyu mabthuthah).',
          'Menjawab keraguan musyrikin terhadap nikmat akhirat itu, al-Quran mengajak masyarakat Arab merenung empat makhluk di persekitaran hidup mereka (ayat 17–20): keunikan unta yang kuat membawa beban dan patuh kepada manusia, ketinggian langit tanpa tiang, keteguhan gunung-ganang dipasak bumi serta hamparan permukaan bumi yang memudahkan kehidupan. Di hujungnya Allah menasihati Rasulullah SAW bahawa tugas Baginda ialah menyampaikan peringatan — bukannya memaksa hati mereka beriman («lasta \'alayhim bi musaytir») — kerana tempat kembali dan pengadilan muktamad terletak di tangan Allah SWT.',
        ],
      },
      {
        id: 'tn12-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٨٢–٨٣)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 82–83)',
        arabicParagraphs: [
          'السَّجْعُ المُتَوَازِنُ المَطْبُوْعُ فِي أَوْصَافِ الجَنَّةِ (جَارِيَةٌ / مَرْفُوْعَةٌ / مَوْضُوْعَةٌ / مَصْفُوْفَةٌ / مَبْثُوْثَةٌ) يُضْفِي إِيْقَاعًا نَعِيْمًا؛ وَالْحَصْرُ فِي «إِنَّمَا أَنْتَ مُذَكِّرٌ» يُحَدِّدُ وَظِيْفَةَ الرَّسُوْلِ ﷺ فِي الإِبْلَاغِ وَالتَّبْشِيْرِ وَالإِنْذَارِ، كَمَا نَبَّهَتِ الآيَاتُ إِلَى جَمْعِ الدَّلَائِلِ المَأْلُوْفَةِ لِلْبَدَوِيِّ.',
        ],
        malayParagraphs: [
          'Tafsir al-Nasafi memuji keselarasan rima akhir (fawasil) dalam gambaran syurga yang memberi kesan harmoni dan ketenangan. Selain itu, gaya «qasr» (penghadan) pada «innama anta mudhakkir» menjelaskan bahawa hidayah taufik adalah hak Allah, sementara kewajipan pendakwah hanyalah memberi nasihat dan hujah jelas.',
        ],
        bulletPointsArabic: [
          'التَّرْكِيْزُ عَلَى التَّأَمُّلِ الكَوْنِيِّ فِي الإِبِلِ وَالسَّمَاءِ وَالجِبَالِ وَالأَرْضِ.',
          'تَحْدِيْدُ مَهَمَّةِ الدَّاعِيَةِ: التَّذْكِيْرُ وَالبَلَاغُ لَا الإِكْرَاهُ وَالتَّسَلُّطُ.',
          'المُقَابَلَةُ البَلِيْغَةُ بَيْنَ شَقَاءِ الكَافِرِ وَرَخَاءِ المُؤْمِنِ لِلتَّرْهِيْبِ وَالتَّرْغِيْبِ.',
        ],
        bulletPointsMalay: [
          'Tadabbur terhadap haiwan (unta), langit, gunung dan bumi menumbuhkan keyakinan tauhid dalam jiwa.',
          'Pendakwah tidak memaksa penerimaan orang lain, sebaliknya menyampaikan kebenaran dengan bijaksana.',
          'Gambaran kontras syurga dan neraka mengimbangi rasa takut dan harap dalam hati mukmin.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn12-ev-1',
        type: 'quran',
        arabicText:
          '﴿أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ ۞ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ ۞ وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ ۞ وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ﴾',
        sourceArabic: 'سُوْرَةُ الغَاشِيَةِ ٨٨:١٧–٢٠',
        sourceMalay: 'Surah Al-Ghashiyah 88:17-20',
        malayTranslation:
          'Tidakkah mereka memperhatikan bagaimana unta diciptakan? Dan bagaimana langit ditinggikan? Dan bagaimana gunung-ganang ditegakkan? Dan bagaimana bumi dihamparkan?',
        takeawayMalay: 'Seruan al-Quran agar memerhati alam ciptaan Allah sebagai jalan berfikir saintifik dan beriman.',
      },
      {
        id: 'tn12-ev-2',
        type: 'quran',
        arabicText: '﴿فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ ۞ لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ﴾',
        sourceArabic: 'سُوْرَةُ الغَاشِيَةِ ٨٨:٢١–٢٢',
        sourceMalay: 'Surah Al-Ghashiyah 88:21-22',
        malayTranslation: 'Oleh itu berikanlah peringatan (wahai Muhammad), sesungguhnya engkau hanyalah seorang pemberi peringatan; bukanlah engkau seorang yang berkuasa memaksa mereka (beriman).',
        takeawayMalay: 'Prinsip kebebasan memilih dan tanggungjawab penyampaian ilmu yang berhikmah.',
      },
    ],
    glossary: [
      { termArabic: 'الغَاشِيَةِ', transliteration: 'Al-Ghashiyah', meaningMalay: 'Hari Kiamat yang kegerunannya meliputi dan menyelubungi seluruh makhluk' },
      { termArabic: 'عَامِلَةٌ نَاصِبَةٌ', transliteration: '\'Amilah nasibah', meaningMalay: 'Letih dan payah menanggung kerja berat rantai belenggu di neraka' },
      { termArabic: 'عَيْنٍ آنِيَةٍ', transliteration: '\'Aynin aniyah', meaningMalay: 'Mata air neraka yang sampai ke kemuncak kepanasan mendidih' },
      { termArabic: 'ضَرِيْعٍ', transliteration: 'Dari\'', meaningMalay: 'Tumbuhan berduri amat pahit dan berbau busuk makanan ahli neraka' },
      { termArabic: 'نَمَارِقُ وَزَرَابِيُّ', transliteration: 'Namariq wa zarabiyy', meaningMalay: 'Bantal-bantal tersusun rapi dan permaidani mewah terhampar di syurga' },
      { termArabic: 'بِمُصَيْطِرٍ', transliteration: 'Bi musaytir', meaningMalay: 'Penguasa mutlak yang memaksa hati manusia menerima iman' },
      { termArabic: 'إِيَابَهُمْ', transliteration: 'Iyabahum', meaningMalay: 'Tempat kembali mereka sesudah mati ialah kepada Allah' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Ghashiyah',
      pointsMalay: [
        'Mengambil masa memerhati keajaiban haiwan dan alam semula jadi sebagai zikir akal kepada Allah.',
        'Menghindari perbualan sia-sia dan kata-kata kotor kerana syurga bebas daripada «laghiyah».',
        'Menyampaikan dakwah dengan penuh kesabaran tanpa rasa putus asa melihat penolakan orang lain.',
      ],
      actionPromptMalay: 'Fikirkan dua ciri khas ciptaan unta (seperti kelopak mata pelindung pasir & simpanan air) sebagai contoh tadabbur ayat 17.',
    },
    tutorPrompts: [
      'Mengapakah Surah al-Ghashiyah memilih unta, langit, gunung dan bumi dalam ayat 17–20?',
      'Terangkan maksud «\'amilah nasibah», «\'aynin aniyah», «dari\'» serta «namariq wa zarabiyy».',
      'Apakah tugas sebenar seorang rasul dan pendakwah mengikut ayat 21–22?',
    ],
  },

  // =========================================================================
  // PELAJARAN 13: Surah Al-Fajr (89) · m.s. 85–90
  // =========================================================================
  {
    id: 13,
    subjectId: 'tafsir-nasafi',
    numberLabel: '13',
    arabicTitle: 'سُوْرَةُ الفَجْرِ (مَكِّيَّةٌ · ٣٠ آيَةً)',
    malayTitle: 'Surah Al-Fajr (89)',
    category: 'surah_akhirat_taklif',
    pageRange: 'm.s. 85–90',
    pdfPages: 'PDF hlm. 86–91',
    startBookPage: 85,
    summaryMalay:
      'Memulakan surah dengan sumpah waktu fajar dan sepuluh malam mulia (awal Zulhijjah), mengisahkan kebinasaan tiga tamadun zalim (\'Ad di Iram, Thamud di lembah berbatu dan Firaun pemilik pasak penyeksaan), memperbetulkan salah faham manusia terhadap ujian kekayaan dan kesempitan rezeki, menegur kelalaian menyantuni anak yatim serta fakir miskin, dan memanggil jiwa tenang Nafs Mutma\'innah masuk ke syurga.',
    visualImage: '',
    visualCaption: 'Pelajaran 13 (m.s. 85–90): Tafsir Surah Al-Fajr — Tamadun silam yang binasa, hakikat ujian rezeki dan panggilan Nafs Mutma\'innah.',
    subtopics: [
      { titleArabic: 'القَسَمُ وَمَصِيْرُ عَادٍ وَثَمُوْدَ وَفِرْعَوْنَ (١–١٤)', titleMalay: "Sumpah Waktu Fajar & Kehancuran 'Ad, Thamud dan Firaun (1–14)", bookPage: 85 },
      { titleArabic: 'ابْتِلَاءُ الرِّزْقِ وَوَاجِبُ اليَتِيْمِ وَالنَّفْسُ المُطْمَئِنَّةُ (١٥–٣٠)', titleMalay: 'Salah Faham Ujian Harta, Hak Yatim & Nafs Mutma\'innah (15–30)', bookPage: 87 },
      { titleArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٨٩–٩٠)', titleMalay: 'Asrar Balaghiyyah & Pengajaran Surah (m.s. 89–90)', bookPage: 89 },
    ],
    sections: [
      {
        id: 'tn13-tafsir',
        headingArabic: 'تَفْسِيْرُ سُوْرَةِ الفَجْرِ (ص ٨٥–٨٩)',
        headingMalay: '1. Tafsir Surah Al-Fajr: Kejatuhan Kaum Zalim, Ujian Kekayaan & Nafs Mutma\'innah (m.s. 85–89)',
        arabicParagraphs: [
          'أَقْسَمَ اللّٰهُ بِالفَجْرِ (انْفِجَارِ الصُّبْحِ)، وَلَيَالٍ عَشْرٍ (عَشْرِ ذِي الحِجَّةِ عَلَى الأَرْجَحِ)، وَالشَّفْعِ وَالوَتْرِ، وَاللَّيْلِ إِذَا يَسْرِ — وَحَذَفَ جَوَابَ القَسَمِ تَهْوِيْلًا أَيْ لَيُعَذَّبَنَّ الكُفَّارُ — ثُمَّ ذَكَّرَ بِثَلَاثِ أُمَمٍ عَاتِيَةٍ: عَادٍ أَهْلِ إِرَمَ ذَاتِ العِمَادِ الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي البِلَادِ، وَثَمُوْدَ الَّذِيْنَ جَابُوا (نَحَتُوا) الصَّخْرَ بِالوَادِي (الحِجْرِ)، وَفِرْعَوْنَ ذِي الأَوْتَادِ؛ فَلَمَّا طَغَوْا فِي البِلَادِ وَأَكْثَرُوْا فِيْهَا الفَسَادَ صَبَّ عَلَيْهِمْ رَبُّكَ سَوْطَ عَذَابٍ؛ إِنَّ رَبَّكَ لَبِالمِرْصَادِ.',
          'ثُمَّ كَشَفَ ضَلَالَ تَفْكِيْرِ الإِنْسَانِ حِيْنَ يَظُنُّ الغِنَى إِكْرَامًا وَالفَقْرَ إِهَانَةً، فَرَدَّ بِـ«كَلَّا»، بَلِ الغِنَى وَالفَقْرُ ابْتِلَاءٌ، وَمَا يُوْجِبُ السَّخَطَ هُوَ عَدَمُ إِكْرَامِ اليَتِيْمِ وَعَدَمُ التَّحَاضِّ عَلَى طَعَامِ المِسْكِيْنِ وَأَكْلُ التُّرَاثِ أَكْلًا لَمًّا وَحُبُّ المَالِ حُبًّا جَمًّا. وَإِذَا دُكَّتِ الأَرْضُ دَكًّا وَجَاءَ أَمْرُ رَبِّكَ وَجِيْءَ بِجَهَنَّمَ، يَتَذَكَّرُ الإِنْسَانُ وَأَنَّى لَهُ الذِّكْرَى! أَمَّا النَّفْسُ المُطْمَئِنَّةُ المُوْقِنَةُ بِاللّٰهِ فَتُدْعَى بِالتَّكْرِيْمِ: ﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ۞ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً ۞ فَادْخُلِي فِي عِبَادِي ۞ وَادْخُلِي جَنَّتِي﴾.',
        ],
        malayParagraphs: [
          'Surah al-Fajr dimulakan dengan empat sumpah bermakna: waktu fajar, sepuluh malam mulia (majoriti mufassirin termasuk Imam al-Nasafi merujuk kepada sepuluh hari awal bulan Zulhijjah), segala yang genap dan ganjil (al-syaf\' wal-watr), serta malam yang berlalu pergi. Seterusnya Allah menyingkap keangkuhan tiga kuasa dunia lampau yang musnah binasa: kaum \'Ad di kota Iram bertiang megah tiada tolok bandingan, kaum Thamud yang memahat rumah-rumah batu di lembah al-Hijr, serta Firaun pemilik tentera dan pancang penyeksaan (dhi al-awtad). Apabila mereka berbuat melampaui batas dan menyebar kerosakan, Tuhan mencurahkan cemeti azab kerana Allah sentiasa mengawasi di tempat intipan («inna Rabbaka labil-mirsad»).',
          'Pada ayat 15–20, Allah menolak sangkaan keliru manusia bahawa keluasan rezeki semestinya tanda kemuliaan («Rabbi akraman») manakala kesempitan hidup tanda kehinaan («Rabbi ahanan»). Dengan tegas Allah menjawab «Kalla!» (sama sekali tidak!): kedua-dua keadaan itu adalah ujian keimanan. Punca kehinaan sebenar ialah keengganan memuliakan anak yatim, tidak menggalakkan memberi makan orang miskin, membolot harta pusaka milik anak-anak yatim dan wanita secara rakus (aklan lamma) serta mencintai harta secara melampau (hubban jamma).',
          'Ketika bumi digoncang rata dan neraka Jahannam dibawa mendekat, manusia teringat kecuaiannya tetapi sudah terlewat («wa anna lahu al-dhikra»). Berbeza sama sekali dengan jiwa tenang yang yakin lagi teguh imannya — Allah memanggilnya dengan penuh kasih sayang saat wafat dan di akhirat: «Wahai jiwa yang tenang, kembalilah kepada Tuhanmu dalam keadaan reda lagi diredai; maka masuklah ke dalam golongan hamba-Ku yang soleh dan masuklah ke dalam syurga-Ku!».',
        ],
      },
      {
        id: 'tn13-balaghah-faedah',
        headingArabic: 'الأَسْرَارُ البَلَاغِيَّةُ وَمَا يُسْتَفَادُ (ص ٨٩–٩٠)',
        headingMalay: '2. Al-Asrar al-Balaghiyyah & Pengajaran Surah (m.s. 89–90)',
        arabicParagraphs: [
          'اِسْتِعْمَالُ «صَبَّ» وَ«سَوْطَ عَذَابٍ» اِسْتِعَارَتَانِ قَوِيَّتَانِ تُصَوِّرَانِ انْهِمَارَ العَذَابِ وَإِيْلَامَهُ؛ وَتَفْضِيْلُ السُّوْرَةِ خِتَامًا بِندَاءِ التَّلَطُّفِ لِلنَّفْسِ المُطْمَئِنَّةِ مَعَ إِضَافَةِ «عِبَادِي» وَ«جَنَّتِي» إِلَى ضَمِيْرِ العَظَمَةِ غَايَةٌ فِي التَّشْرِيْفِ.',
        ],
        malayParagraphs: [
          'Keindahan balaghah dalam Surah al-Fajr sangat mengesankan: kata kerja «sabba» (mencurahkan) dan frasa «sawta \'adhab» (cemeti azab) adalah isti\'arah yang menggabungkan rasa kesakitan serta limpahan azab berterusan. Sebaliknya, penyandaran «\'ibadi» (hamba-hamba-Ku) dan «jannati» (syurga-Ku) kepada Allah sendiri di hujung surah mengangkat martabat ahli iman ke puncak kemuliaan.',
        ],
        bulletPointsArabic: [
          'الِاسْتِعَارَةُ فِي «صَبَّ عَلَيْهِمْ رَبُّكَ سَوْطَ عَذَابٍ» وَ«إِنَّ رَبَّكَ لَبِالمِرْصَادِ».',
          'مِيْزَانُ الكَرَامَةِ عِنْدَ اللّٰهِ هُوَ الطَّاعَةُ وَالإِحْسَانُ لَا كَثْرَةُ المَالِ وَالبَنِيْنَ.',
          'وُجُوْبُ صِيَانَةِ حُقُوْقِ اليَتَامَى وَالمَسَاكِيْنِ وَالعَدْلِ فِي قِسْمَةِ المِيْرَاثِ.',
        ],
        bulletPointsMalay: [
          'Kekayaan dan kemiskinan adalah ujian, bukan ukuran kasih atau benci Allah secara mutlak.',
          'Haram memakan harta pusaka secara zalim dan mengabaikan kebajikan anak yatim serta fakir miskin.',
          'Matlamat tertinggi seorang mukmin ialah mencapai darjat Nafs Mutma\'innah yang reda menerima takdir Allah dan diredai-Nya.',
        ],
      },
    ],
    evidences: [
      {
        id: 'tn13-ev-1',
        type: 'quran',
        arabicText:
          '﴿فَأَمَّا الْإِنسَانُ إِذَا مَا ابْتَلَاهُ رَبُّهُ فَأَكْرَمَهُ وَنَعَّمَهُ فَيَقُولُ رَبِّي أَكْرَمَنِ ۞ وَأَمَّا إِذَا مَا ابْتَلَاهُ فَقَدَرَ عَلَيْهِ رِزْقَهُ فَيَقُولُ رَبِّي أَهَانَنِ ۞ كَلَّا﴾',
        sourceArabic: 'سُوْرَةُ الفَجْرِ ٨٩:١٥–١٧',
        sourceMalay: 'Surah Al-Fajr 89:15-17',
        malayTranslation:
          'Adapun manusia, apabila Tuhannya mengujinya lalu memuliakannya serta melimpahkan nikmat kepadanya, ia berkata: "Tuhanku telah memuliakanku." Dan apabila Dia mengujinya lalu menyempitkan rezekinya, ia berkata: "Tuhanku telah menghinaku." Sekali-kali tidak (demikian)!',
        takeawayMalay: 'Meluruskan pandangan hidup mukmin bahawa senang dan susah kedua-duanya adalah ujian syukur serta sabar.',
      },
      {
        id: 'tn13-ev-2',
        type: 'quran',
        arabicText:
          '﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ۞ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً ۞ فَادْخُلِي فِي عِبَادِي ۞ وَادْخُلِي جَنَّتِي﴾',
        sourceArabic: 'سُوْرَةُ الفَجْرِ ٨٩:٢٧–٣٠',
        sourceMalay: 'Surah Al-Fajr 89:27-30',
        malayTranslation:
          'Wahai jiwa yang tenang tenteram! Kembalilah kepada Tuhanmu dengan hati yang puas reda lagi diredai-Nya. Maka masuklah dalam kalangan hamba-hamba-Ku (yang soleh), dan masuklah ke dalam syurga-Ku.',
        takeawayMalay: 'Penutup agung menggambarkan sambutan mulia kepada orang beriman ketika wafat dan di akhirat.',
      },
    ],
    glossary: [
      { termArabic: 'جَابُوا الصَّخْرَ', transliteration: 'Jabu al-sakhr', meaningMalay: 'Memahat dan menebuk batu-batu besar bukit untuk dijadikan tempat tinggal' },
      { termArabic: 'لَبِالمِرْصَادِ', transliteration: 'Labil-mirsad', meaningMalay: 'Sentiasa mengawasi dan memerhati tindak-tanduk orang zalim tanpa terlepas' },
      { termArabic: 'قَدَرَ عَلَيْهِ رِزْقَهُ', transliteration: 'Qadara \'alayhi rizqahu', meaningMalay: 'Menyempitkan serta menghadkan rezekinya sebagai ujian' },
      { termArabic: 'أَكْلًا لَمًّا', transliteration: 'Aklan lamma', meaningMalay: 'Memakan dan menghimpunkan bahagian halal dan haram secara rakus' },
      { termArabic: 'حُبًّا جَمًّا', transliteration: 'Hubban jamma', meaningMalay: 'Kasih sayang yang terlampau banyak dan melalaikan terhadap harta benda' },
      { termArabic: 'النَّفْسُ المُطْمَئِنَّةُ', transliteration: 'Al-Nafs al-Mutma\'innah', meaningMalay: 'Jiwa yang tenang teguh dengan iman serta reda terhadap ketentuan Allah' },
    ],
    practicalReflection: {
      titleMalay: 'Penghayatan Surah Al-Fajr',
      pointsMalay: [
        'Bersikap rendah hati dan pemurah ketika dilapangkan rezeki serta bersabar ketika diuji kesempitan.',
        'Mengambil berat nasib anak yatim dan rakan kurang berkemampuan di sekolah atau masyarakat.',
        'Mengutamakan keadilan pembahagian hak serta menjauhi sifat tamak terhadap harta dunia.',
      ],
      actionPromptMalay: 'Salurkan sumbangan kecil atau galakkan rakan membantu tabung kebajikan anak yatim pada minggu ini.',
    },
    tutorPrompts: [
      'Apakah pendapat rajih tentang maksud «wa layalin \'asyr» dan mengapakah kaum \'Ad, Thamud serta Firaun dibinasakan?',
      'Betulkan salah faham manusia terhadap kekayaan dan kemiskinan menurut ayat 15–20 Surah al-Fajr.',
      'Apakah rahsia balaghah pada penyandaran «\'ibadi» dan «jannati» di akhir surah ini?',
    ],
  },
];
