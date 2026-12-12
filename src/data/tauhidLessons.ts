import type { Lesson } from '../types/curriculum';
import { TAUHID_BOOK_METADATA } from './tauhidMetadata';

export const ALL_TAUHID_LESSONS: Lesson[] = [
  {
    id: 1,
    subjectId: 'tauhid',
    numberLabel: '01',
    arabicTitle: 'التَّوْحِيْدُ كَمَا أَتَى بِهِ القُرْآنُ الكَرِيْمُ',
    malayTitle: 'Tauhid Sebagaimana Dibawa oleh al-Quran al-Karim',
    category: 'manhaj_sejarah_tauhid',
    pageRange: 'm.s. 3–5',
    pdfPages: 'hlm. 3–5',
    startBookPage: 3,
    summaryMalay:
      'Mempelajari dua bahagian utama risalah para rasul (Akidah yang tetap dan Syariat yang berubah), manhaj al-Quran memadukan akal dengan wahyu melalui dalil alam semesta, penolakan syirik, sifat-sifat kesempurnaan Allah, kerasulan serta keimanan kepada hari kebangkitan.',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 01 (m.s. 3–5): Dakwah al-Quran al-Karim menyeru kepada Tauhid melalui perpaduan akal dan wahyu, membina keyakinan tanpa paksaan atau taklid buta.',
    subtopics: [
      {
        titleArabic: 'أَسَاسَا دَعْوَةِ الرُّسُلِ: العَقِيْدَةُ وَالشَّرِيْعَةُ',
        titleMalay: 'Dua Asas Dakwah Rasul: Akidah (Tetap) & Syariat (Berubah)',
        bookPage: 3,
      },
      {
        titleArabic: 'مَنْهَجُ القُرْآنِ فِي إِثْبَاتِ التَّوْحِيْدِ وَالأَدِلَّةُ الكَوْنِيَّةُ',
        titleMalay: 'Manhaj al-Quran: Akal, Wahyu & Dalil Kauniyyah',
        bookPage: 3,
      },
      {
        titleArabic: 'الرَّدُّ عَلَى الشِّرْكِ، الصِّفَاتُ، الرُّسُلُ، وَاليَوْمُ الآخِرُ',
        titleMalay: 'Penolakan Syirik, Asma\' wa Sifat, Kerasulan & Akhirat',
        bookPage: 4,
      },
    ],
    sections: [
      {
        id: 't1-rasul-aqidah',
        headingArabic: 'أَسَاسَا دَعْوَةِ الرُّسُلِ: العَقِيْدَةُ الثَّابِتَةُ وَالشَّرِيْعَةُ المُتَغَيِّرَةُ',
        headingMalay: '1. Dua Asas Dakwah Rasul: Akidah dan Syariat (m.s. 3)',
        arabicParagraphs: [
          'تَقُوْمُ دَعْوَةُ جَمِيْعِ الرُّسُلِ — مِنْ آدَمَ وَنُوْحٍ إِلَى مُحَمَّدٍ ﷺ — عَلَى أَسَاسَيْنِ عَظِيْمَيْنِ: أَوَّلُهُمَا أَصْلُ العَقِيْدَةِ الَّذِي لَا يَتَغَيَّرُ وَلَا يَتَبَدَّلُ بِتَعَاقُبِ الأَزْمِنَةِ وَالأُمَمِ، وَهُوَ الإِيْمَانُ بِاللهِ تَعَالَى وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَاليَوْمِ الآخِرِ وَالقَدَرِ خَيْرِهِ وَشَرِّهِ، كَمَا قَالَ تَعَالَى: ﴿شَرَعَ لَكُم مِّنَ الدِّينِ مَا وَصَّىٰ بِهِ نُوحًا وَالَّذِي أَوْحَيْنَا إِلَيْكَ وَمَا وَصَّيْنَا بِهِ إِبْرَاهِيمَ وَمُوسَىٰ وَعِيسَىٰ ۖ أَنْ أَقِيمُوا الدِّينَ وَلَا تَتَفَرَّقُوا فِيهِ﴾.',
          'وَثَانِيْهِمَا الأَحْكَامُ العَمَلِيَّةُ الفَرْعِيَّةُ (الشَّرَائِعُ وَالتَّكَالِيْفُ)، وَهِيَ تَتَغَيَّرُ مِنْ نَبِيٍّ إِلَى نَبِيٍّ وَمِنْ زَمَنٍ إِلَى زَمَنٍ بِحَسَبِ مَصْلَحَةِ الأُمَمِ وَاسْتِعْدَادِهَا، حَتَّى جَاءَ خَاتَمُ النَّبِيِّيْنَ مُحَمَّدٌ ﷺ بِشَرِيْعَةٍ عَامَّةٍ خَالِدَةٍ لِلْإِنْسِ وَالجِنِّ، كَمَا قَالَ تَعَالَى: ﴿لِكُلٍّ جَعَلْنَا مِنكُمْ شِرْعَةً وَمِنْهَاجًا﴾.',
        ],
        malayParagraphs: [
          'Dakwah sekalian para rasul AS — dari Nabi Nuh, Ibrahim, Musa, Isa hingga Nabi Muhammad SAW — berdiri di atas dua asas utama. Asas pertama ialah usul akidah yang kekal sama dan tidak pernah berubah merentasi zaman atau umat, iaitu beriman kepada Allah Yang Maha Esa, malaikat, kitab-kitab, para rasul, hari akhirat serta qada\' dan qadar. Firman Allah Taala: ﴿شَرَعَ لَكُم مِّنَ الدِّينِ مَا وَصَّىٰ بِهِ نُوحًا وَالَّذِي أَوْحَيْنَا إِلَيْكَ وَمَا وَصَّيْنَا بِهِ إِبْرَاهِيمَ وَمُوسَىٰ وَعِيسَىٰ ۖ أَنْ أَقِيمُوا الدِّينَ وَلَا تَتَفَرَّقُوا فِيهِ﴾.',
          'Asas kedua ialah hukum-hakam amali (syariat dan furu\'), yang berubah-ubah mengikut kesesuaian masa dan tahap kematangan setiap umat, sehingga diutuskan penutup sekalian nabi iaitu Nabi Muhammad SAW dengan syariat yang syumul dan kekal hingga kiamat bagi golongan jin dan manusia, sebagaimana firman-Nya: ﴿لِكُلٍّ جَعَلْنَا مِنكُمْ شِرْعَةً وَمِنْهَاجًا﴾.',
        ],
      },
      {
        id: 't1-manhaj-quran',
        headingArabic: 'مَنْهَجُ القُرْآنِ فِي عَرْضِ التَّوْحِيْدِ وَمُوَازَنَتِهِ بَيْنَ العَقْلِ وَالوَحْيِ',
        headingMalay: '2. Manhaj al-Quran Memadukan Akal dengan Wahyu & Menolak Syirik (m.s. 3–4)',
        arabicParagraphs: [
          'لَمْ يَسْلُكِ القُرْآنُ الكَرِيْمُ مَسْلَكَ الإِجْبَارِ أَوِ التَّقْلِيْدِ الأَعْمَى، بَلْ جَمَعَ بَيْنَ العَقْلِ وَالوَحْيِ، فَدَعَا الإِنْسَانَ إِلَى التَّدَبُّرِ فِي الآفَاقِ وَالأَنْفُسِ لِيَصِلَ بِنَظَرِهِ الصَّحِيْحِ إِلَى يَقِيْنِ الوُجُوْدِ وَالوَحْدَانِيَّةِ، نَحْوَ قَوْلِهِ تَعَالَى: ﴿قُلِ انظُرُوا مَاذَا فِي السَّمَاوَاتِ وَالْأَرْضِ﴾، وَقَوْلِهِ سُبْحَانَهُ: ﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ وَالْفُلْكِ الَّتِي تَجْرِي فِي الْبَحْرِ بِمَا يَنفَعُ النَّاسَ﴾.',
          'وَبَرْهَنَ القُرْآنُ عَلَى وَحْدَانِيَّةِ الخَالِقِ بِدَلِيْلِ التَّمَانُعِ وَانْتِظَامِ الكَوْنِ فِي قَوْلِهِ: ﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾، وَنَبَذَ عِبَادَةَ الأَصْنَامِ الَّتِي لَا تَخْلُقُ شَيْئًا وَلَا تَنْتَصِرُ: ﴿أَيُشْرِكُونَ مَا لَا يَخْلُقُ شَيْئًا وَهُمْ يُخْلَقُونَ * وَلَا يَسْتَطِيعُونَ لَهُمْ نَصْرًا وَلَا أَنفُسَهُمْ يَنصُرُونَ﴾، وَقَرَّرَ أَنَّ الشُّرَكَاءَ المَزْعُوْمِيْنَ لَوْ تَعَدَّدُوا لَذَهَبَ كُلُّ إِلٰهٍ بِمَا خَلَقَ: ﴿مَا اتَّخَذَ اللَّهُ مِن وَلَدٍ وَمَا كَانَ مَعَهُ مِنْ إِلَٰهٍ ۚ إِذًا لَّذَهَبَ كُلُّ إِلَٰهٍ بِمَا خَلَقَ وَلَعَلَا بَعْضُهُمْ عَلَىٰ بَعْضٍ﴾.',
        ],
        malayParagraphs: [
          'Al-Quran al-Karim tidak mengemukakan akidah secara paksaan atau taklid membuta tuli, sebaliknya memadukan wahyu dengan kekuatan akal manusia. Al-Quran mengarahkan pandangan insan ke langit, bumi, pergantian siang dan malam, kapal yang belayar serta kejadian alam agar keyakinan terhadap Pencipta lahir dari kesedaran yang mendalam.',
          'Pada masa sama, al-Quran mematahkan hujah kaum musyrikin dengan hujah akal yang sangat tajam: sekiranya wujud tuhan selain Allah, nescaya susunan langit dan bumi akan rosak binasa dan setiap tuhan akan membawa haluan masing-masing; demikian juga berhala-berhala tidak layak disembah kerana ia sendiri dicipta dan tidak mampu menolong penyembahnya mahupun dirinya sendiri.',
        ],
      },
      {
        id: 't1-sifat-akhirat',
        headingArabic: 'تَنْزِيْهُ الصِّفَاتِ، عِصْمَةُ الرُّسُلِ، اليَوْمُ الآخِرُ وَتَفْوِيْضُ المُتَشَابِهَاتِ',
        headingMalay: '3. Sifat Allah, Kerasulan, Akhirat & Sikap Terhadap Ayat Mutasyabihat (m.s. 4–5)',
        arabicParagraphs: [
          'وَصَفَ القُرْآنُ الكَرِيْمُ اللهَ تَعَالَى بِأَكْمَلِ الأَسْمَاءِ وَالصِّفَاتِ وَنَزَّهَهُ عَنِ المِثْلِ وَالنَّظِيْرِ، فَقَالَ: ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾، وَقَالَ: ﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾، وَبَيَّنَ أَنَّهُ الأَوَّلُ وَالآخِرُ وَالظَّاهِرُ وَالبَاطِنُ وَهُوَ بِكُلِّ شَيْءٍ عَلِيْمٌ.',
          'وَأَثْبَتَ القُرْآنُ رِسَالَةَ الأَنْبِيَاءِ وَعِصْمَتَهُمْ وَوُجُوْبَ الإِيْمَانِ بِهِمْ جَمِيْعًا مِنْ غَيْرِ تَفْرِيْقٍ كَمَا فِي قَوْلِهِ: ﴿آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ﴾. كَمَا فَصَّلَ أُمُوْرَ الغَيْبِ وَالبَعْثِ وَالمِيْزَانِ وَإِعَادَةِ الخَلْقِ: ﴿قُلْ يُحْيِيهَا الَّذِي أَنشَأَهَا أَوَّلَ مَرَّةٍ ۖ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ﴾. وَأَمَّا آيَاتُ الصِّفَاتِ المُتَشَابِهَةِ كَقَوْلِهِ تَعَالَى: ﴿الرَّحْمٰنُ عَلَى العَرْشِ اسْتَوَى﴾، فَيُؤْمِنُ المُسْلِمُ بِهَا مَعَ تَنْزِيْهِ اللهِ عَنِ الجِسْمِيَّةِ وَالمَكَانِ وَيُفَوِّضُ حَقِيْقَةَ كَيْفِيَّتِهَا إِلَى اللهِ.',
        ],
        malayParagraphs: [
          'Al-Quran memperkenalkan Allah Taala dengan sifat kesempurnaan mutlak dan menyucikan-Nya daripada sebarang penyerupaan dengan makhluk (tanzih), sepertimana firman-Nya: ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾ dan Surah al-Ikhlas. Al-Quran juga menegaskan bahawa Allah tidak mempunyai anak kerana mustahil bagi Pencipta mempunyai isteri atau keperluan kepada makhluk.',
          'Al-Quran turut menetapkan keimanan kepada semua rasul dan kitab suci secara seragam serta menekankan sifat maksum mereka dalam menyampaikan wahyu. Di samping itu, al-Quran menghuraikan hakikat alam ghaib dan hari akhirat seperti tiupan sangkakala, penerimaan kitab amalan, mizan dan kebangkitan semula. Adapun ayat-ayat mutasyabihat seperti ﴿الرَّحْمٰنُ عَلَى العَرْشِ اسْتَوَى﴾, seorang mukmin mengimaninya dengan menyucikan Allah daripada sifat jisim dan bertempat.',
        ],
        bulletPointsArabic: [
          'العَقِيْدَةُ ثَابِتَةٌ لَا تَتَغَيَّرُ فِي جَمِيْعِ الشَّرَائِعِ السَّمَاوِيَّةِ.',
          'الشَّرَائِعُ الفَرْعِيَّةُ تَتَغَيَّرُ إِلَى خَاتَمِ الأَنْبِيَاءِ مُحَمَّدٍ ﷺ.',
          'مَنْهَجُ القُرْآنِ يَجْمَعُ بَيْنَ بُرْهَانِ العَقْلِ وَنُوْرِ الوَحْيِ.',
        ],
        bulletPointsMalay: [
          'Akidah adalah teras yang tetap di sepanjang risalah semua nabi dan rasul.',
          'Syariat amali berubah mengikut zaman sehingga sempurna dengan syariat Nabi Muhammad SAW.',
          'Al-Quran menggabungkan pembuktian akal (dalil alam) dengan keterangan wahyu untuk membina keyakinan.',
        ],
      },
    ],
    evidences: [
      {
        id: 't1-ev-1',
        type: 'quran',
        arabicText:
          '﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا ۚ فَسُبْحَانَ اللَّهِ رَبِّ الْعَرْشِ عَمَّا يَصِفُونَ﴾',
        sourceArabic: 'سُوْرَةُ الأَنْبِيَاءِ ٢١:٢٢',
        sourceMalay: "Surah Al-Anbiya' 21:22",
        malayTranslation:
          'Kalau ada di langit dan di bumi tuhan-tuhan selain Allah, nescaya rosak binasalah kedua-duanya. Maka Maha Suci Allah, Tuhan yang mempunyai Arasy, daripada apa yang mereka sifatkan.',
        takeawayMalay:
          'Dalil Tamanan (saling menegah): keteraturan alam semesta menjadi bukti mutlak bahawa Penciptanya Maha Esa tanpa sekutu.',
      },
      {
        id: 't1-ev-2',
        type: 'quran',
        arabicText:
          '﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾',
        sourceArabic: 'سُوْرَةُ الشُّوْرَىٰ ٤٢:١١',
        sourceMalay: 'Surah Al-Syura 42:11',
        malayTranslation:
          'Tiada sesuatu pun yang sebanding dengan Zat, sifat dan perbuatan-Nya; dan Dialah Yang Maha Mendengar lagi Maha Melihat.',
        takeawayMalay:
          'Asas utama manhaj Ahl al-Sunnah dalam mengisbatkan sifat Allah sambil menafikan sebarang penyerupaan dengan makhluk (Mukhalafatuhu lil-hawadith).',
      },
      {
        id: 't1-ev-3',
        type: 'quran',
        arabicText:
          '﴿قُلْ يُحْيِيهَا الَّذِي أَنشَأَهَا أَوَّلَ مَرَّةٍ ۖ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ﴾',
        sourceArabic: 'سُوْرَةُ يٰسٓ ٣٦:٧٩',
        sourceMalay: 'Surah Yasin 36:79',
        malayTranslation:
          'Katakanlah: Tulang-tulang itu akan dihidupkan semula oleh Tuhan yang telah menciptakannya pada kali pertama; dan Dia Maha Mengetahui akan segala keadaan makhluk-Nya.',
        takeawayMalay:
          'Dalil akal tentang kebangkitan semula: Tuhan yang berkuasa mencipta manusia daripada tiada pasti lebih mudah bagi-Nya menghidupkan kembali yang telah hancur.',
      },
      {
        id: 't1-ev-4',
        type: 'quran',
        arabicText:
          '﴿وَلِكُلٍّ جَعَلْنَا مِنكُمْ شِرْعَةً وَمِنْهَاجًا﴾ — ﴿لِكُلٍّ جَعَلْنَا مِنكُمْ شِرْعَةً وَمِنْهَاجًا﴾',
        sourceArabic: 'سُوْرَةُ المَائِدَةِ ٥:٤٨',
        sourceMalay: "Surah Al-Ma'idah 5:48",
        malayTranslation:
          'Bagi tiap-tiap umat yang ada di antara kamu, Kami jadikan (tetapkan) suatu syariat dan jalan agama yang wajib diikuti.',
        takeawayMalay:
          'Menjelaskan sebab perbezaan hukum syariat antara nabi-nabi terdahulu walaupun asas tauhid dan akidahnya tetap satu.',
      },
    ],
    glossary: [
      {
        termArabic: 'العَقِيْدَةُ',
        transliteration: 'Al-\'Aqidah',
        meaningMalay: 'Ikatan keyakinan yang kukuh dan tetap dalam hati tentang rukun iman (tidak berubah merentasi zaman)',
      },
      {
        termArabic: 'الشَّرِيْعَةُ',
        transliteration: 'Al-Syari\'ah',
        meaningMalay: 'Hukum-hakam amali dan perundangan furu\' yang diturunkan mengikut keperluan zaman setiap umat',
      },
      {
        termArabic: 'دَلِيْلُ التَّمَانُعِ',
        transliteration: 'Dalil al-Tamanu\'',
        meaningMalay: 'Hujah logik al-Quran bahawa andai berbilang tuhan, kehendak mereka akan bertembung dan alam akan binasa',
      },
      {
        termArabic: 'التَّنْزِيْهُ',
        transliteration: 'Al-Tanzih',
        meaningMalay: 'Menyucikan Zat dan sifat Allah daripada segala kekurangan dan keserupaan dengan makhluk',
      },
    ],
    practicalReflection: {
      titleMalay: 'Menghayati Akidah Qurani dalam Kehidupan Pelajar',
      pointsMalay: [
        'Membaca dan merenung tanda-tanda keagungan Allah pada alam sekitar sebagai latihan berfikir yang dipuji oleh al-Quran.',
        'Memelihara keikhlasan ibadah hanya kepada Allah serta menjauhi segala bentuk syirik kecil mahupun besar.',
        'Sentiasa meyakini hari akhirat dan hisab supaya setiap perbuatan harian di sekolah dan di rumah dipandu oleh takwa.',
      ],
      actionPromptMalay:
        'Pilih satu fenomena alam hari ini dan kaitkannya dengan kebesaran sifat qudrah dan hikmah Allah.',
    },
    tutorPrompts: [
      'Apakah perbezaan antara Akidah dengan Syariat dalam dakwah para rasul menurut Bab 01?',
      'Terangkan bagaimana al-Quran menggunakan dalil akal dan alam dalam Surah al-Anbiya\' ayat 22 dan Surah Yasin ayat 79.',
      'Bagaimanakah sikap orang beriman terhadap ayat-ayat mutasyabihat seperti Surah Taha ayat 5?',
    ],
  },
  {
    id: 2,
    subjectId: 'tauhid',
    numberLabel: '02',
    arabicTitle: 'نَشْأَةُ عِلْمِ الكَلَامِ وَالفِرَقِ الإِسْلَامِيَّةِ',
    malayTitle: 'Kemunculan Ilmu Kalam, Aliran Firaq & Ahl al-Sunnah',
    category: 'manhaj_sejarah_tauhid',
    pageRange: 'm.s. 5–11',
    pdfPages: 'hlm. 5–11',
    startBookPage: 5,
    summaryMalay:
      'Menelusuri sebab dalaman dan luaran kemunculan Ilmu Kalam selepas kewafatan Rasulullah SAW, aliran Syi\'ah, Khawarij, Murji\'ah, Jabariyyah, Qadariyyah, Mu\'tazilah (Wasil bin \'Ata\' & 5 Usul Khamsah), tragedi Mihnah Imam Ahmad, serta kebangkitan Ahl al-Sunnah wal-Jama\'ah (al-Ash\'ari dan al-Maturidi) berserta 16 prinsip akidah mereka.',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 02 (m.s. 5–11): Sejarah kelahiran Ilmu Kalam dan aliran firaq Islamiyyah hingga tertegaknya manhaj pertengahan Ahl al-Sunnah wal-Jama\'ah.',
    subtopics: [
      {
        titleArabic: 'أَسْبَابُ نَشْأَةِ عِلْمِ الكَلَامِ (الدَّاخِلِيَّةُ وَالخَارِجِيَّةُ)',
        titleMalay: 'Faktor Dalaman & Luaran Kemunculan Ilmu Kalam',
        bookPage: 5,
      },
      {
        titleArabic: 'الفِرَقُ الإِسْلَامِيَّةُ: الشِّيْعَةُ، الخَوَارِجُ، المُعْتَزِلَةُ وَالأُصُوْلُ الخَمْسَةُ',
        titleMalay: 'Syi\'ah, Khawarij, Jabariyyah, Qadariyyah & Mu\'tazilah',
        bookPage: 6,
      },
      {
        titleArabic: 'أَهْلُ السُّنَّةِ وَالجَمَاعَةِ: الأَشْعَرِيُّ، المَاتُرِيْدِيُّ وَعَقَائِدُهُمْ (١٦)',
        titleMalay: 'Imam al-Ash\'ari, Imam al-Maturidi & 16 Prinsip Akidah',
        bookPage: 7,
      },
    ],
    sections: [
      {
        id: 't2-sebab-kalam',
        headingArabic: 'أَسْبَابُ نَشْأَةِ عِلْمِ الكَلَامِ وَأَصْلُ الفِرَقِ الأُوْلَى',
        headingMalay: '1. Sebab Dalaman & Luaran Ilmu Kalam serta Aliran Awal (m.s. 5–6)',
        arabicParagraphs: [
          'عَاشَ الصَّحَابَةُ فِي عَهْدِ النَّبِيِّ ﷺ عَلَى فِطْرَةِ الإِيْمَانِ الصَّافِي وَالتَّسْلِيْمِ لِلْوَحْيِ دُوْنَ جَدَلٍ كَلَامِيٍّ. وَلَمَّا انْتَقَلَ الرَّفِيْقُ الأَعْلَى وَاتَّسَعَتِ الفُتُوْحَاتُ الإِسْلَامِيَّةُ ظَهَرَتْ أَسْبَابٌ دَاخِلِيَّةٌ وَخَارِجِيَّةٌ أَدَّتْ إِلَى نَشْأَةِ عِلْمِ الكَلَامِ.',
          'أَمَّا الأَسْبَابُ الدَّاخِلِيَّةُ فَتَتَمَثَّلُ فِي دَعْوَةِ القُرْآنِ نَفْسِهِ إِلَى المُجَادَلَةِ بِالحِكْمَةِ وَالبُرْهَانِ، ثُمَّ الفِتَنِ السِّيَاسِيَّةِ بَعْدَ مَقْتَلِ الخَلِيْفَةِ عُثْمَانَ رَضِيَ اللهُ عَنْهُ الَّتِي أَفْرَزَتِ الشِّيْعَةَ وَالخَوَارِجَ وَالمُرْجِئَةَ. وَأَمَّا الأَسْبَابُ الخَارِجِيَّةُ فَهِيَ اخْتِلَاطُ المُسْلِمِيْنَ بِأَهْلِ الأَدْيَانِ وَالفَلْسَفَةِ اليُوْنَانِيَّةِ وَاليَهُوْدِيَّةِ وَالنَّصْرَانِيَّةِ وَالمَجُوْسِيَّةِ وَالدَّهْرِيَّةِ، مِمَّا اضْطَرَّ العُلَمَاءَ إِلَى اسْتِعْمَالِ المَنْطِقِ وَالبَرَاهِيْنِ العَقْلِيَّةِ لِلذَّوْدِ عَنِ الإِسْلَامِ.',
          'وَمِنْ أَوَّلِ المَسَائِلِ الكَلَامِيَّةِ مَسْأَلَةُ القَدَرِ وَأَفْعَالِ العِبَادِ، فَنَشَأَتِ الجَبْرِيَّةُ بِزَعَامَةِ الجَهْمِ بْنِ صَفْوَانَ (المُنْكِرَةِ لِاخْتِيَارِ العَبْدِ)، وَقَابَلَتْهَا القَدَرِيَّةُ بِزَعَامَةِ مَعْبَدٍ الجُهَنِيِّ (القَائِلَةِ بِأَنَّ العَبْدَ يَخْلُقُ أَفْعَالَهُ مُسْتَقِلًّا عَنْ قَدَرِ اللهِ).',
        ],
        malayParagraphs: [
          'Pada zaman Rasulullah SAW dan dua khalifah awal, para sahabat beriman secara fitrah yang jernih tanpa pertikaian ilmu kalam. Selepas kewafatan Baginda SAW dan berkembangnya dakwah ke pelbagai wilayah baharu, muncul dua kumpulan faktor utama yang melahirkan ilmu Kalam.',
          'Faktor dalaman berpunca daripada sifat al-Quran sendiri yang menggunakan perbahasan hujah akal terhadap penentang agama, serta kesan fitnah politik selepas syahidnya Khalifah Uthman bin Affan RA yang melahirkan kelompok Syi\'ah, Khawarij dan Murji\'ah. Faktor luaran pula lahir daripada pertembungan umat Islam dengan pemikiran Yahudi, Nasrani, Majusi, golongan Dahriyyah serta terjemahan falsafah Yunani sehingga ulama perlu mempertahankan akidah menggunakan hujah akal yang tersusun.',
          'Antara isu kalam terawal ialah persoalan qadar dan perbuatan manusia: golongan Jabariyyah (diketuai Jahm bin Safwan) mendakwa manusia terpaksa mutlak seperti bulu ditiup angin, manakala lawannya Qadariyyah (diketuai Ma\'bad al-Juhani) mendakwa manusia mencipta perbuatannya sendiri tanpa kehendak Allah.',
        ],
      },
      {
        id: 't2-mutazilah',
        headingArabic: 'فِرْقَةُ المُعْتَزِلَةِ وَأُصُوْلُهُمُ الخَمْسَةُ وَمِحْنَةُ خَلْقِ القُرْآنِ',
        headingMalay: '2. Aliran al-Mu\'tazilah, 5 Usul Khamsah & Peristiwa Mihnah (m.s. 6–7)',
        arabicParagraphs: [
          'أَسَّسَ فِرْقَةَ المُعْتَزِلَةِ وَاصِلُ بْنُ عَطَاءٍ (٨٠ – ١٣١ هـ) حِيْنَ اعْتَزَلَ مَجْلِسَ الإِمَامِ الحَسَنِ البَصْرِيِّ فِي حُكْمِ مُرْتَكِبِ الكَبِيْرَةِ، فَقَالَ إِنَّهُ فِي «مَنْزِلَةٍ بَيْنَ المَنْزِلَتَيْنِ» لَيْسَ مُؤْمِنًا وَلَا كَافِرًا، فَقَالَ الحَسَنُ: «اعْتَزَلَ عَنَّا وَاصِلٌ».',
          'وَتَقُوْمُ مَذَاهِبُ المُعْتَزِلَةِ عَلَى الأُصُوْلِ الخَمْسَةِ: (١) التَّوْحِيْدُ (بِنَفْيِ الصِّفَاتِ الزَّائِدَةِ وَالقَوْلِ بِخَلْقِ القُرْآنِ وَنَفْيِ رُؤْيَةِ اللهِ فِي الآخِرَةِ)، (٢) العَدْلُ (قَوْلُهُمْ بِخَلْقِ العَبْدِ لِأَفْعَالِهِ وَوُجُوْبِ الصَّلَاحِ وَالأَصْلَحِ عَلَى اللهِ)، (٣) الوَعْدُ وَالوَعِيْدُ، (٤) المَنْزِلَةُ بَيْنَ المَنْزِلَتَيْنِ، وَ(٥) الأَمْرُ بِالمَعْرُوْفِ وَالنَّهْيُ عَنِ المُنْكَرِ.',
          'وَلَمَّا قَرَّبَهُمُ الخَلِيْفَةُ المَأْمُوْنُ فَرَضُوا القَوْلَ بِخَلْقِ القُرْآنِ فَوَقَعَتِ المِحْنَةُ الَّتِي ثَبَتَ فِيْهَا الإِمَامُ أَحْمَدُ بْنُ حَنْبَلٍ وَمُحَمَّدُ بْنُ نُوْحٍ صَابِرَيْنِ حَتَّى رَفَعَ اللهُ البَلَاءَ عَلَى يَدِ الخَلِيْفَةِ المُتَوَكِّلِ.',
        ],
        malayParagraphs: [
          'Al-Mu\'tazilah diasaskan oleh Wasil bin \'Ata\' (80H–131H) setelah beliau memisahkan diri daripada majlis ilmu Imam Hasan al-Basri kerana perselisihan hukum pelaku dosa besar. Apabila Hasan al-Basri dan Khawarij/Murji\'ah berbeza pandangan, Wasil mencetuskan fahaman "al-Manzilah bayn al-Manzilatayn" (kedudukan di antara iman dan kufur), lalu Hasan berkata: "Wasil telah mengasingkan diri daripada kita (i\'tazala \'anna)."',
          'Mazhab Mu\'tazilah berdiri di atas lima prinsip utama (al-Usul al-Khamsah): (1) al-Tawhid versi mereka (menafikan sifat ma\'ani daripada Zat, mendakwa al-Quran makhluk dan menafikan rukyatullah); (2) al-\'Adl (manusia mencipta perbuatan sendiri dan wajib atas Allah berbuat al-Salah wal-Aslah); (3) al-Wa\'d wal-Wa\'id; (4) al-Manzilah bayn al-Manzilatayn; dan (5) al-Amr bil-Ma\'ruf wal-Nahy \'an al-Munkar.',
          'Ketika Khalifah al-Ma\'mun, al-Mu\'tasim dan al-Wathiq mendokong mereka, berlakulah ujian akidah (Mihnah) memaksa ulama mengakui al-Quran sebagai makhluk. Imam Ahmad bin Hanbal dan Muhammad bin Nuh bertahan penuh kesabaran hingga ujian itu ditamatkan oleh Khalifah al-Mutawakkil.',
        ],
      },
      {
        id: 't2-aswj',
        headingArabic: 'أَهْلُ السُّنَّةِ وَالجَمَاعَةِ: الأَشْعَرِيُّ وَالمَاتُرِيْدِيُّ وَمَبَادِئُهُمْ',
        headingMalay: '3. Kebangkitan Ahl al-Sunnah wal-Jama\'ah (al-Ash\'ari & al-Maturidi) (m.s. 7–11)',
        arabicParagraphs: [
          'قَيَّضَ اللهُ لِلْأُمَّةِ إِمَامَيْنِ جَلِيْلَيْنِ أَعَادَا التَّوَازُنَ بَيْنَ النَّقْلِ وَالعَقْلِ وَدَافَعَا عَنْ عَقِيْدَةِ السَّلَفِ، وَهُمَا: الإِمَامُ أَبُوْ الحَسَنِ الأَشْعَرِيُّ (٢٦٠ – ٣٣٠ هـ، وَقِيْلَ ٣٢٠ هـ) صَاحِبُ المُنَاظَرَةِ الشَّهِيْرَةِ مَعَ شَيْخِهِ أَبِي عَلِيٍّ الجُبَّائِيِّ فِي قِصَّةِ الإِخْوَةِ الثَّلَاثَةِ بَعْدَ أَرْبَعِيْنَ سَنَةً قَضَاهَا فِي الاِعْتِزَالِ، وَالإِمَامُ أَبُوْ مَنْصُوْرٍ المَاتُرِيْدِيُّ (تُوفِّيَ ٣٣٣ هـ، وَقِيْلَ ٣٣٢ هـ) بِسَمَرْقَنْدَ عَلَى الفِقْهِ الحَنَفِيِّ.',
          'وَتَضَمَّنَتْ عَقِيْدَةُ أَهْلِ السُّنَّةِ وَالجَمَاعَةِ مَبَادِئَ صَافِيَةً: إِثْبَاتُ الصِّفَاتِ الأَزَلِيَّةِ لِلّٰهِ وَأَنَّ كَلَامَهُ قَدِيْمٌ لَيْسَ بِمَخْلُوْقٍ، وَثُبُوْتُ رُؤْيَةِ المُؤْمِنِيْنَ لِرَبِّهِمْ فِي الجَنَّةِ، وَأَنَّ اللهَ خَالِقُ أَفْعَالِ العِبَادِ مَعَ كَسْبِ العَبْدِ، وَأَنَّ الصَّلَاحَ وَالأَصْلَحَ لَا يَجِبَانِ عَلَى اللهِ تَعَالَى، وَأَنَّ مُرْتَكِبَ الكَبِيْرَةِ لَا يَكْفُرُ وَلَا يُخَلَّدُ فِي النَّارِ بَلْ هُوَ تَحْتَ المَشِيْئَةِ، وَإِثْبَاتُ الشَّفَاعَةِ وَعَذَابِ القَبْرِ وَالصِّرَاطِ وَالمِيْزَانِ وَكَرَامَاتِ الأَوْلِيَاءِ.',
        ],
        malayParagraphs: [
          'Allah SWT membangkitkan dua tokoh agung Ahl al-Sunnah wal-Jama\'ah yang mengembalikan keseimbangan antara nas wahyu dan akal yang sihat. Pertama, Imam Abu al-Hasan al-Ash\'ari (260H–330H) dari keturunan sahabat mulia Abu Musa al-Ash\'ari RA; setelah 40 tahun mendalami fahaman Mu\'tazilah di bawah gurunya Abu \'Ali al-Jubba\'i, beliau mengisytiharkan keluar dari fahaman tersebut selepas dialog terkenal tentang "Tiga Bersaudara" lalu naik ke mimbar Masjid Jami\' Basrah menyatakan pegangan Kitab Allah dan Sunnah Rasul.',
          'Kedua, Imam Abu Mansur al-Maturidi (wafat 333H) dari wilayah Maturid, Samarkand, seorang faqih mazhab Hanafi yang turut membela akidah al-Quran dan Sunnah menggunakan hujah akal di Asia Tengah. Antara 16 prinsip utama pegangan Ahl al-Sunnah wal-Jama\'ah (m.s. 8) ialah mengisbatkan sifat azali bagi Allah termasuk kalam yang bukan makhluk, membenarkan rukyatullah di syurga, mempercayai Allah Pencipta segala perbuatan di samping usaha (kasb) hamba, serta meyakini pelaku dosa besar yang mukmin tidak kekal di neraka dan berada di bawah kehendak Allah (masyi\'ah).',
        ],
        bulletPointsArabic: [
          'كَلَامُ اللهِ صِفَةٌ أَزَلِيَّةٌ قَدِيْمَةٌ غَيْرُ مَخْلُوْقَةٍ.',
          'المُؤْمِنُوْنَ يَرَوْنَ رَبَّهُمْ فِي الآخِرَةِ بِلَا كَيْفٍ وَلَا انْحِصَارٍ.',
          'اللهُ خَالِقُ الأَفْعَالِ وَالعَبْدُ مُكْتَسِبٌ لَهَا وَمُحَاسَبٌ عَلَيْهَا.',
          'مُرْتَكِبُ الكَبِيْرَةِ تَحْتَ المَشِيْئَةِ الإِلٰهِيَّةِ وَتَشْمَلُهُ الشَّفَاعَةُ.',
        ],
        bulletPointsMalay: [
          'Kalam Allah ialah sifat qadim yang azali (bukan makhluk seperti dakwaan Mu\'tazilah).',
          'Orang beriman pasti melihat Allah di akhirat tanpa bertempat atau cara (bila kayf).',
          'Allah mencipta perbuatan hamba manakala manusia memilih dan mengusahakannya (al-kasb).',
          'Pelaku dosa besar yang beriman tidak dikafirkan serta berpeluang mendapat syafaat Nabi SAW.',
        ],
      },
    ],
    evidences: [
      {
        id: 't2-ev-1',
        type: 'quran',
        arabicText:
          '﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ﴾',
        sourceArabic: 'سُوْرَةُ النَّحْلِ ١٦:١٢٥',
        sourceMalay: 'Surah Al-Nahl 16:125',
        malayTranslation:
          'Serulah ke jalan Tuhanmu dengan hikmah kebijaksanaan dan nasihat pengajaran yang baik, serta berbahaslah dengan mereka dengan cara yang paling baik.',
        takeawayMalay:
          'Salah satu sebab dalaman kelahiran Ilmu Kalam ialah tunjuk ajar al-Quran sendiri dalam menggunakan hujahan akal yang bijaksana.',
      },
      {
        id: 't2-ev-2',
        type: 'quran',
        arabicText:
          '﴿وَاللَّهُ خَلَقَكُمْ وَمَا تَعْمَلُونَ﴾',
        sourceArabic: 'سُوْرَةُ الصَّافَّاتِ ٣٧:٩٦',
        sourceMalay: 'Surah Al-Saffat 37:96',
        malayTranslation:
          'Padahal Allah jualah yang menciptakan kamu dan apa yang kamu lakukan.',
        takeawayMalay:
          'Dalil Ahl al-Sunnah membuktikan bahawa segala makhluk termasuk perbuatan hamba berlaku di bawah ciptaan Allah, menolak fahaman Qadariyyah/Mu\'tazilah.',
      },
      {
        id: 't2-ev-3',
        type: 'athar',
        arabicText:
          'أَرَأَيْتَ لَوْ أَنَّ ثَلَاثَةَ إِخْوَةٍ: أَحَدُهُمْ مَاتَ مُطِيْعًا، وَالثَّانِي مَاتَ عَاصِيًا، وَالثَّالِثُ مَاتَ صَغِيْرًا — مَا مَصِيْرُهُمْ؟',
        sourceArabic: 'مُنَاظَرَةُ الإِمَامِ الأَشْعَرِيِّ مَعَ أَبِي عَلِيٍّ الجُبَّائِيِّ — ص ٧',
        sourceMalay: 'Debat Imam al-Ash\'ari & al-Jubba\'i · Isu Tiga Bersaudara (m.s. 7)',
        malayTranslation:
          'Apakah pendapatmu tentang tiga bersaudara: seorang mati taat, seorang mati derhaka, dan seorang lagi mati ketika masih kecil — ke manakah tempat kembali masing-masing?',
        takeawayMalay:
          'Persoalan tajam yang meruntuhkan prinsip "Wajib atas Allah berbuat al-Aslah" pegangan Mu\'tazilah lalu menjadi titik tolak Imam al-Ash\'ari membela Ahl al-Sunnah.',
      },
    ],
    glossary: [
      {
        termArabic: 'المَنْزِلَةُ بَيْنَ المَنْزِلَتَيْنِ',
        transliteration: 'Al-Manzilah bayn al-Manzilatayn',
        meaningMalay: 'Doktrin Mu\'tazilah bahawa pelaku dosa besar berada di tengah-tengah antara iman dan kufur (fasiq) dan kekal di neraka jika tidak bertaubat',
      },
      {
        termArabic: 'الأُصُوْلُ الخَمْسَةُ',
        transliteration: 'Al-Usul al-Khamsah',
        meaningMalay: 'Lima asas akidah Mu\'tazilah: Tauhid (nafi sifat), \'Adl, Wa\'d wa Wa\'id, Manzilah bayn al-Manzilatayn, dan Amr Ma\'ruf',
      },
      {
        termArabic: 'الجَبْرِيَّةُ وَالقَدَرِيَّةُ',
        transliteration: 'Al-Jabariyyah wal-Qadariyyah',
        meaningMalay: 'Dua aliran ekstrem berlawanan: Jabariyyah menafikan ikhtiar hamba; Qadariyyah menafikan qadar Allah dalam perbuatan hamba',
      },
      {
        termArabic: 'مَسْأَلَةُ الكَسْبِ',
        transliteration: 'Al-Kasb',
        meaningMalay: 'Konsep pertengahan Ahl al-Sunnah bahawa Allah mencipta perbuatan manakala manusia mengusahakan dan memilihnya',
      },
    ],
    practicalReflection: {
      titleMalay: 'Berpegang Teguh dengan Jalan Pertengahan Ahl al-Sunnah',
      pointsMalay: [
        'Menghargai jasa Imam Abu al-Hasan al-Ash\'ari dan Imam Abu Mansur al-Maturidi dalam mempertahankan akidah sahih daripada kesesatan firaq.',
        'Sentiasa menyeimbangkan antara nas wahyu al-Quran/Hadis dengan akal yang sihat tanpa mendahulukan logik mengatasi wahyu.',
        'Mengelakkan sikap melampau dalam menghukum sesama Muslim (seperti mengkafirkan pelaku maksiat yang dilakukan oleh Khawarij).',
      ],
      actionPromptMalay:
        'Senaraikan lima perbezaan utama antara pegangan Ahl al-Sunnah wal-Jama\'ah dengan Mu\'tazilah sebagai nota pantas ulang kaji.',
    },
    tutorPrompts: [
      'Apakah faktor dalaman dan luaran yang mencetuskan Ilmu Kalam dan firaq Islamiyyah?',
      'Ceritakan kisah perdebatan Tiga Bersaudara antara Imam al-Ash\'ari dan Abu \'Ali al-Jubba\'i.',
      'Nyatakan lima Usul Khamsah Mu\'tazilah serta jawapan Ahl al-Sunnah terhadapnya.',
    ],
  },
  {
    id: 3,
    subjectId: 'tauhid',
    numberLabel: '03',
    arabicTitle: 'مَبَادِئُ عِلْمِ التَّوْحِيْدِ وَالحُكْمُ العَقْلِيُّ',
    malayTitle: 'Mabadi\' \'Ilm al-Tauhid & Pembahagian Hukum Akal',
    category: 'mabadi_marifah_tauhid',
    pageRange: 'm.s. 11–14',
    pdfPages: 'hlm. 11–14',
    startBookPage: 11,
    summaryMalay:
      'Memahami takrif Tauhid daripada tiga sudut (bahasa, syarak dan istilah), 10 Mabadi\' Ilmu Tauhid berserta perbezaan hukum mempelajarinya (fardhu \'ain ijmali vs fardhu kifayah tafsili), serta membezakan Hukm Syar\'i, Hukm \'Adi dan Hukm \'Aqli (Wajib, Mustahil, Ja\'iz).',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 03 (m.s. 11–14): Pengenalan sepuluh Mabadi\' Ilmu Tauhid serta asas pembahagian tiga jenis hukum sebelum membicarakan sifat ketuhanan.',
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ التَّوْحِيْدِ لُغَةً وَشَرْعًا وَاصْطِلَاحًا',
        titleMalay: 'Takrif Tauhid: Bahasa, Syarak (3 Cabang) & Istilah',
        bookPage: 11,
      },
      {
        titleArabic: 'المَبَادِئُ العَشَرَةُ لِعِلْمِ التَّوْحِيْدِ',
        titleMalay: '10 Mabadi\' Ilmu Tauhid & Hukum Mempelajarinya',
        bookPage: 12,
      },
      {
        titleArabic: 'أَقْسَامُ الحُكْمِ: الشَّرْعِيُّ وَالعَادِيُّ وَالعَقْلِيُّ',
        titleMalay: 'Hukum Syarak (Taklifi/Wad\'i), Hukum Adat & Hukum Akal',
        bookPage: 13,
      },
    ],
    sections: [
      {
        id: 't3-takrif-mabadi',
        headingArabic: 'تَعْرِيْفُ التَّوْحِيْدِ وَالمَبَادِئُ العَشَرَةُ',
        headingMalay: '1. Takrif Tauhid & Sepuluh Mabadi\' Ilmu Tauhid (m.s. 11–12)',
        arabicParagraphs: [
          'التَّوْحِيْدُ لُغَةً: العِلْمُ بِأَنَّ الشَّيْءَ وَاحِدٌ، أَوْ حُكْمُكَ بِأَنَّ الشَّيْءَ وَاحِدٌ. وَشَرْعًا: إِفْرَادُ المَعْبُوْدِ بِالعِبَادَةِ مَعَ اعْتِقَادِ وَحْدَتِهِ وَالتَّصْدِيْقِ بِهَا ذَاتًا وَصِفَاتٍ وَأَفْعَالًا، وَيَنْقَسِمُ إِلَى ثَلَاثَةِ أَقْسَامٍ: تَوْحِيْدِ الأُلُوْهِيَّةِ، وَتَوْحِيْدِ الرُّبُوْبِيَّةِ، وَتَوْحِيْدِ الأَسْمَاءِ وَالصِّفَاتِ.',
          'وَأَمَّا التَّوْحِيْدُ اصْطِلَاحًا: فَهُوَ عِلْمٌ يُقْتَدَرُ بِهِ عَلَى إِثْبَاتِ العَقَائِدِ الدِّيْنِيَّةِ بِالحُجَجِ العَقْلِيَّةِ وَالنَّقْلِيَّةِ، وَيُبْحَثُ فِيْهِ عَنْ ذَاتِ اللهِ تَعَالَى وَرُسُلِهِ مِنْ حَيْثُ مَا يَجِبُ وَمَا يَسْتَحِيْلُ وَمَا يَجُوْزُ وَعَنِ السَّمْعِيَّاتِ.',
          'وَمَوْضُوْعُهُ: ذَاتُ اللهِ، وَذَوَاتُ الرُّسُلِ، وَالمُمْكِنَاتُ مِنْ حَيْثُ اسْتِدْلَالُهَا عَلَى وُجُوْدِ الصَّانِعِ، وَالسَّمْعِيَّاتُ. وَوَاضِعُهُ: أَبُوْ الحَسَنِ الأَشْعَرِيُّ وَأَبُوْ مَنْصُوْرٍ المَاتُرِيْدِيُّ فِي تَدْوِيْنِهِ. وَاسْمُهُ: عِلْمُ التَّوْحِيْدِ، وَعِلْمُ الكَلَامِ، وَالعَقَائِدُ، وَأُصُوْلُ الدِّيْنِ، وَالفِقْهُ الأَكْبَرُ. وَحُكْمُ الشَّارِعِ فِيْهِ: وَاجِبٌ عَيْنِيٌّ عَلَى كُلِّ مُكَلَّفٍ إِجْمَالًا، وَوَاجِبٌ كِفَائِيٌّ تَفْصِيْلًا لِرَدِّ الشُّبُهَاتِ.',
        ],
        malayParagraphs: [
          'Dari sudut bahasa, Tauhid bermaksud mengetahui atau menetapkan sesuatu sebagai satu. Dari sudut syarak, Tauhid ialah mengesakan Tuhan yang disembah dengan ibadat sambil meyakini keesaan-Nya pada Zat, sifat dan perbuatan, yang terangkum dalam tiga cabang: Tauhid Uluhiyyah, Tauhid Rububiyyah, dan Tauhid Asma\' wa Sifat.',
          'Dari sudut istilah keilmuan pula, Ilmu Tauhid ialah satu ilmu yang dengannya seseorang mampu mensabitkan akidah agama menggunakan dalil akal dan dalil naqli (al-Quran/Sunnah). Ia membahaskan empat medan utama: Zat Allah, para Rasul, perkara mumkinat (alam sebagai bukti Pencipta), serta Sam\'iyyat (perkara ghaib yang diketahui melalui wahyu).',
          'Ilmu ini disusun secara sistematik oleh Imam Abu al-Hasan al-Ash\'ari dan Imam Abu Mansur al-Maturidi serta dikenali dengan pelbagai nama seperti \'Ilm al-Kalam, Usul al-Din dan al-Fiqh al-Akbar (Imam Abu Hanifah). Hukum mempelajarinya ialah fardhu \'ain secara ijmali (ringkas beserta dalil umum) bagi setiap mukallaf, dan fardhu kifayah secara tafsili (mendalam untuk menangkis syubhah).',
        ],
      },
      {
        id: 't3-hukum',
        headingArabic: 'أَقْسَامُ الحُكْمِ: الشَّرْعِيُّ وَالعَادِيُّ وَالعَقْلِيُّ',
        headingMalay: '2. Tiga Jenis Hukum: Syar\'i, \'Adi dan \'Aqli (m.s. 13–14)',
        arabicParagraphs: [
          'الحُكْمُ هُوَ إِثْبَاتُ أَمْرٍ لِأَمْرٍ أَوْ نَفْيُهُ عَنْهُ، وَيَنْقَسِمُ إِلَى ثَلَاثَةِ أَقْسَامٍ بِحَسَبِ مُسْتَنَدِهِ: الأَوَّلُ الحُكْمُ الشَّرْعِيُّ وَهُوَ خِطَابُ اللهِ تَعَالَى المُتَعَلِّقُ بِأَفْعَالِ المُكَلَّفِيْنَ اقْتِضَاءً أَوْ تَخْيِيْرًا أَوْ وَضْعًا (وَالتَّكْلِيْفِيُّ خَمْسَةٌ: الوَاجِبُ وَالمَنْدُوْبُ وَالحَرَامُ وَالمَكْرُوْهُ وَالمُبَاحُ، وَالوَضْعِيُّ ثَلَاثَةٌ: السَّبَبُ وَالشَّرْطُ وَالمَانِعُ).',
          'الثَّانِي الحُكْمُ العَادِيُّ: وَهُوَ إِثْبَاتُ الرَّبْطِ بَيْنَ أَمْرٍ وَأَمْرٍ وُجُوْدًا أَوْ عَدَمًا بِوَاسِطَةِ التَّكْرَارِ مَعَ صِحَّةِ التَّخَلُّفِ، كَارْتِبَاطِ الشِّبَعِ بِالأَكْلِ وَالإِحْرَاقِ بِالنَّارِ؛ إِذِ المُؤَثِّرُ الحَقِيْقِيُّ هُوَ اللهُ تَعَالَى.',
          'الثَّالِثُ الحُكْمُ العَقْلِيُّ: وَهُوَ إِثْبَاتُ أَمْرٍ لِأَمْرٍ أَوْ نَفْيُهُ عَنْهُ مِنْ غَيْرِ تَوَقُّفٍ عَلَى تَكْرَارٍ وَلَا وَضْعِ وَاضِعٍ، وَيَنْحَصِرُ فِي ثَلَاثَةِ أَقْسَامٍ: الوَاجِبُ العَقْلِيُّ (مَا لَا يُتَصَوَّرُ فِي العَقْلِ عَدَمُهُ كَوُجُوْدِ اللهِ وَالتَّحَيُّزِ لِلْجِرْمِ)، وَالمُسْتَحِيْلُ العَقْلِيُّ (مَا لَا يُتَصَوَّرُ فِي العَقْلِ وُجُوْدُهُ كَالشَّرِيْكِ لِلّٰهِ وَاجْتِمَاعِ الضِّدَّيْنِ)، وَالجَائِزُ العَقْلِيُّ (مَا يَقْبَلُ العَقْلُ وُجُوْدَهُ تَارَةً وَعَدَمَهُ أُخْرَى كَإِحْيَاءِ زَيْدٍ وَإِمَاتَتِهِ). وَكُلٌّ مِنْهَا يَنْقَسِمُ إِلَى ضَرُوْرِيٍّ وَنَظَرِيٍّ.',
        ],
        malayParagraphs: [
          'Hukum (menetapkan atau menafikan sesuatu perkara terhadap sesuatu yang lain) terbahagi kepada tiga berdasarkan sumber sandarannya. Pertama, Hukum Syar\'i: titah perintah Allah yang berkait dengan perbuatan mukallaf, terbahagi kepada Hukum Taklifi (5: Wajib, Sunat, Haram, Makruh, Harus) dan Hukum Wad\'i (3 utama: Sebab, Syarat, Mani\'/penghalang).',
          'Kedua, Hukum \'Adi (Adat): penetapan hubungan sebab dan akibat berdasarkan kebiasaan yang berulang tetapi boleh menyalahi kebiasaan (takhaluf) dengan kehendak Allah — contohnya api membakar atau makan mengenyangkan, kerana Pemberi kesan yang hakiki ialah Allah Taala semata-mata.',
          'Ketiga, Hukum \'Aqli (Akal): ketetapan akal semata-mata tanpa bergantung kepada pengalaman adat atau syarak, terhad kepada tiga sahaja: Wajib \'Aqli (tidak tergambar akal ketiadaannya seperti wujud Allah dan 2+2=4), Mustahil \'Aqli (tidak tergambar akal wujudnya seperti sekutu bagi Allah atau berhimpun dua sifat berlawanan), dan Ja\'iz \'Aqli (akal menerima kewujudan dan ketiadaannya seperti kejadian alam, hidup dan mati). Masing-masing pula terbahagi kepada Daruri (diketahui serta-merta) dan Nazari (memerlukan renungan dalil), selain terdapat istilah Wajib atau Mustahil li-Ghayrih kerana perkaitan ilahi.',
        ],
        bulletPointsArabic: [
          'الحُكْمُ العَقْلِيُّ ثَلَاثَةٌ: الوَاجِبُ، وَالمُسْتَحِيْلُ، وَالجَائِزُ (مُمْكِنٌ).',
          'كُلُّ قِسْمٍ مِنَ الحُكْمِ العَقْلِيِّ يَنْقَسِمُ إِلَى ضَرُوْرِيٍّ وَنَظَرِيٍّ.',
          'المُؤَثِّرُ الحَقِيْقِيُّ فِي العَادِيَّاتِ هُوَ اللهُ تَعَالَى وَحْدَهُ.',
        ],
        bulletPointsMalay: [
          'Hukum Akal terbahagi tepat kepada tiga: Wajib \'Aqli, Mustahil \'Aqli, dan Ja\'iz \'Aqli.',
          'Setiap bahagian terpecah kepada Daruri (jelas spontan) dan Nazari (memerlukan dalil akal).',
          'Hukum adat boleh berubah (seperti mukjizat Nabi Ibrahim AS tidak terbakar api) kerana Allah Pencipta hakiki.',
        ],
      },
    ],
    evidences: [
      {
        id: 't3-ev-1',
        type: 'quran',
        arabicText:
          '﴿قُلْ هُوَ اللَّهُ أَحَدٌ﴾',
        sourceArabic: 'سُوْرَةُ الإِخْلَاصِ ١١٢:١',
        sourceMalay: 'Surah Al-Ikhlas 112:1',
        malayTranslation:
          'Katakanlah (wahai Muhammad): Tuhanku ialah Allah Yang Maha Esa.',
        takeawayMalay:
          'Asas utama takrif Tauhid: mengesakan Allah Yang Maha Tunggal pada Zat, sifat dan perbuatan-Nya serta menafikan sebarang sekutu.',
      },
      {
        id: 't3-ev-2',
        type: 'quran',
        arabicText:
          '﴿وَمَا رَمَيْتَ إِذْ رَمَيْتَ وَلَٰكِنَّ اللَّهَ رَمَىٰ﴾',
        sourceArabic: 'سُوْرَةُ الأَنْفَالِ ٨:١٧',
        sourceMalay: 'Surah Al-Anfal 8:17',
        malayTranslation:
          'Dan bukanlah engkau (wahai Muhammad) yang melempar ketika engkau melempar, akan tetapi Allah jualah yang melempar.',
        takeawayMalay:
          'Dalil bahawa sebab-akibat adat tidak memberi kesan secara tabi\'i dengan sendirinya; Pemberi kesan yang sebenar (al-Mu\'aththir al-Haqiqi) ialah Allah Taala.',
      },
      {
        id: 't3-ev-3',
        type: 'athar',
        arabicText:
          'أُمُوْرُ الدِّيْنِ مَعْرِفَتُهَا بِالشَّرْعِ فَرْضُ عَيْنٍ إِجْمَالًا، وَفَرْضُ كِفَايَةٍ تَفْصِيْلًا لِرَدِّ الشُّبُهَاتِ.',
        sourceArabic: 'حُكْمُ الشَّارِعِ فِي عِلْمِ التَّوْحِيْدِ — ص ١٢',
        sourceMalay: 'Hukum Mempelajari Ilmu Tauhid (m.s. 12)',
        malayTranslation:
          'Mengenal perkara asas akidah dengan dalil ringkas ialah fardhu \'ain atas setiap mukallaf, manakala mendalami hujah terperinci untuk menolak kekeliruan ialah fardhu kifayah.',
        takeawayMalay:
          'Setiap pelajar Muslim wajib menguasai asas tauhid secara yakin beserta dalil ringkas, sementara sebahagian ahli ilmu wajib mendalaminya secara terperinci.',
      },
    ],
    glossary: [
      {
        termArabic: 'التَّوْحِيْدُ اصْطِلَاحًا',
        transliteration: 'Al-Tawhid Istilahan',
        meaningMalay: 'Ilmu yang memampukan pengkajinya mensabitkan akidah agama melalui hujah akal dan dalil naqli',
      },
      {
        termArabic: 'الحُكْمُ العَقْلِيُّ',
        transliteration: 'Al-Hukm al-\'Aqli',
        meaningMalay: 'Ketetapan akal tanpa bergantung kepada adat atau syarak, terdiri daripada Wajib, Mustahil dan Ja\'iz',
      },
      {
        termArabic: 'الحُكْمُ العَادِيُّ',
        transliteration: 'Al-Hukm al-\'Adi',
        meaningMalay: 'Hubungan sebab-musabab kebiasaan yang berulang dan masih mungkin bersalahan dengan izin Allah',
      },
      {
        termArabic: 'الضَّرُوْرِيُّ وَالنَّظَرِيُّ',
        transliteration: 'Al-Daruri wal-Nazari',
        meaningMalay: 'Daruri: diketahui serta-merta tanpa fikir; Nazari: diketahui selepas berfikir dan meneliti dalil',
      },
    ],
    practicalReflection: {
      titleMalay: 'Membina Pemikiran Akidah yang Tersusun dengan Hukum Akal',
      pointsMalay: [
        'Membezakan antara perkara yang mustahil pada akal (seperti tuhan lebih daripada satu) dengan perkara yang hanya jarang pada adat (seperti mukjizat para nabi).',
        'Meyakini bahawa usaha manusia (seperti belajar atau berubat) adalah sebab adat, manakala kejayaan dan kesembuhan datang mutlak daripada Allah.',
        'Mempelajari asas akidah bukan sekadar ikut-ikutan, tetapi sebagai tuntutan fardhu \'ain supaya iman kekal kukuh.',
      ],
      actionPromptMalay:
        'Berikan satu contoh bagi Wajib \'Aqli Daruri, Wajib \'Aqli Nazari, Mustahil \'Aqli, dan Ja\'iz \'Aqli.',
    },
    tutorPrompts: [
      'Apakah 10 Mabadi\' Ilmu Tauhid yang disebut dalam Bab 03?',
      'Bezakan dengan contoh antara Hukum Syar\'i, Hukum \'Adi dan Hukum \'Aqli.',
      'Apakah maksud Wajib \'Aqli li-Ghayrih dan Mustahil \'Aqli li-Ghayrih dalam kitab ini?',
    ],
  },
  {
    id: 4,
    subjectId: 'tauhid',
    numberLabel: '04',
    arabicTitle: 'مَبَاحِثُ المَعْرِفَةِ وَوُجُوْبُهَا وَأَهْلُ الفَتْرَةِ',
    malayTitle: 'Bahasan Ma\'rifatullah, Jalan Kewajipannya & Ahl al-Fatrah',
    category: 'mabadi_marifah_tauhid',
    pageRange: 'm.s. 14–19',
    pdfPages: 'hlm. 14–19',
    startBookPage: 14,
    summaryMalay:
      'Mengupas takrif Ma\'rifah yang sahih berbanding syak, wahm, zann, jahil dan taqlid; batasan akal dalam mengenal sifat bukan hakikat Zat Allah; dalil kewajipan mengenal Allah dan syarat taklif; khilaf antara Asha\'irah, Mu\'tazilah dan Maturidiyyah tentang sumber kewajipan (Syarak vs Akal); serta kedudukan Ahl al-Fatrah dan kedua ibu bapa Nabi SAW.',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 04 (m.s. 14–19): Perbahasan mendalam tentang Ma\'rifatullah, tiga aliran Tariq Wujub dan keselamatan Ahl al-Fatrah.',
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ المَعْرِفَةِ وَحَدُّ مَعْرِفَةِ اللهِ وَدَلِيْلُ وُجُوْبِهَا',
        titleMalay: 'Takrif Ma\'rifah, Had Mengenal Allah & Dalil Kewajipan',
        bookPage: 14,
      },
      {
        titleArabic: 'طَرِيْقُ الوُجُوْبِ: الأَشَاعِرَةُ، المُعْتَزِلَةُ وَالمَاتُرِيْدِيَّةُ',
        titleMalay: 'Sumber Kewajipan: Syarak (Asha\'irah) vs Akal (Mu\'tazilah)',
        bookPage: 16,
      },
      {
        titleArabic: 'حُكْمُ أَهْلِ الفَتْرَةِ وَأَبَوَيِ النَّبِيِّ ﷺ',
        titleMalay: 'Ahl al-Fatrah (3 Golongan al-Ghazali) & Ibu Bapa Nabi SAW',
        bookPage: 18,
      },
    ],
    sections: [
      {
        id: 't4-takrif-had',
        headingArabic: 'تَعْرِيْفُ المَعْرِفَةِ، حَدُّهَا، وَشُرُوْطُ المُكَلَّفِ',
        headingMalay: '1. Takrif Ma\'rifah, Martabat Ilmu & Syarat Mukallaf (m.s. 14–16)',
        arabicParagraphs: [
          'المَعْرِفَةُ فِي عِلْمِ التَّوْحِيْدِ هِيَ: الإِدْرَاكُ الجَازِمُ المُطَابِقُ لِلْوَاقِعِ عَنْ دَلِيْلٍ. فَقَوْلُنَا «الجَازِمُ» يُخْرِجُ الظَّنَّ وَالشَّكَّ وَالوَهْمَ؛ وَ«المُطَابِقُ لِلْوَاقِعِ» يُخْرِجُ الجَهْلَ المُرَكَّبَ وَالاِعْتِقَادَ الفَاسِدَ؛ وَ«عَنْ دَلِيْلٍ» يُخْرِجُ التَّقْلِيْدَ الصَّحِيْحَ.',
          'وَلَيْسَ المَقْصُوْدُ بِمَعْرِفَةِ اللهِ إِدْرَاكَ حَقِيْقَةِ ذَاتِهِ وَكُنْهِهَا، بَلْ مَعْرِفَةُ مَا يَجِبُ لَهُ مِنْ صِفَاتِ الكَمَالِ وَمَا يَسْتَحِيْلُ عَلَيْهِ مِنْ صِفَاتِ النَّقْصِ وَمَا يَجُوْزُ فِي حَقِّهِ تَعَالَى؛ لِقَوْلِهِ سُبْحَانَهُ: ﴿لَّا تُدْرِكُهُ الْأَبْصَارُ وَهُوَ يُدْرِكُ الْأَبْصَارَ﴾، وَقَوْلِهِ ﷺ: «تَفَكَّرُوْا فِي خَلْقِ اللهِ وَلَا تَفَكَّرُوْا فِي ذَاتِ اللهِ».',
          'وَحُكْمُ مَعْرِفَةِ اللهِ الوُجُوْبُ الشَّرْعِيُّ بِالنَّصِّ وَالإِجْمَاعِ عَلَى كُلِّ مُكَلَّفٍ بِشُرُوْطٍ أَرْبَعَةٍ: البُلُوْغُ، وَالعَقْلُ، وَسَلَامَةُ الحَوَاسِّ السَّلِيْمَةِ، وَبُلُوْغُ الدَّعْوَةِ.',
        ],
        malayParagraphs: [
          'Ma\'rifah menurut takrif ilmu Tauhid ialah tanggapan hati yang yakin tetap (jazim), menepati hakikat sebenar (mutabiq lil-waqi\'), dan bersandarkan dalil. Syarat "jazim" mengeluarkan zann (berat sangka >50%), syak (ragu 50-50), dan wahm (<50%). Syarat "menepati realiti" mengeluarkan jahil murakkab (keyakinan sesat), manakala syarat "melalui dalil" membezakannya daripada taqlid semata-mata.',
          'Mengenal Allah bukanlah bermaksud akal mampu menembusi hakikat zat-Nya yang tersembunyi (kunh al-Dhat), kerana akal manusia terbatas sebagaimana firman Allah: ﴿لَّا تُدْرِكُهُ الْأَبْصَارُ وَهُوَ يُدْرِكُ الْأَبْصَارَ﴾ dan hadis Nabi SAW: "Berfikirlah kamu tentang ciptaan Allah, dan janganlah kamu memikirkan tentang hakikat Zat Allah." Sebaliknya mengenal Allah bererti mengetahui sifat wajib, mustahil dan harus bagi-Nya.',
          'Kewajipan mengenal Allah thabit melalui nas al-Quran (Surah Muhammad 47:19), hadis serta ijmak atas setiap mukallaf yang memenuhi empat syarat: baligh, berakal sempurna, sejahtera pancaindera pendengaran atau penglihatan, dan telah sampai seruan dakwah rasul kepadanya.',
        ],
      },
      {
        id: 't4-tariq-wujub',
        headingArabic: 'طَرِيْقُ الوُجُوْبِ بَيْنَ الأَشَاعِرَةِ وَالمُعْتَزِلَةِ وَالمَاتُرِيْدِيَّةِ',
        headingMalay: '2. Khilaf Sumber Kewajipan (Tariq al-Wujub): Syarak vs Akal (m.s. 16–17)',
        arabicParagraphs: [
          'اخْتَلَفَتِ المَذَاهِبُ فِي الطَّرِيْقِ الَّذِي عُرِفَ بِهِ وُجُوْبُ المَعْرِفَةِ: فَذَهَبَ الأَشَاعِرَةُ إِلَى أَنَّ طَرِيْقَ الوُجُوْبِ هُوَ الشَّرْعُ فَقَطْ، لَا العَقْلُ؛ لِأَنَّ العَقْلَ أَدَاةُ إِدْرَاكٍ وَلَا يُثْبِتُ ثَوَابًا وَلَا عِقَابًا إِلَّا بِبَعْثَةِ الرُّسُلِ، لِقَوْلِهِ تَعَالَى: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾.',
          'وَذَهَبَتِ المُعْتَزِلَةُ إِلَى أَنَّ العَقْلَ وَحْدَهُ هُوَ المُوْجِبُ لِلْمَعْرِفَةِ قَبْلَ وُرُوْدِ الشَّرْعِ، لِحُسْنِ الإِيْمَانِ وَقُبْحِ الكُفْرِ ذَاتًا، وَمَثَّلُوْا بِمَنْ أَرْشَدَهُ عَقْلُهُ إِلَى الهَرَبِ مِنْ أَسَدٍ مُفْتَرِسٍ. وَرَدَّ الأَشَاعِرَةُ بِأَنَّ الهَرَبَ مِنَ الضَّرَرِ المَحْسُوْسِ مَعْلُوْمٌ بِالعَادَةِ، بِخِلَافِ الثَّوَابِ وَالعِقَابِ الأُخْرَوِيَّيْنِ اللَّذَيْنِ لَا يُعْرَفَانِ إِلَّا بِالوَحْيِ.',
          'وَأَمَّا المَاتُرِيْدِيَّةُ فَلَهُمْ قَوْلَانِ: قَوْلٌ بِأَنَّ المَعْرِفَةَ تَجِبُ بِالعَقْلِ — أَيْ أَنَّ الشَّرْعَ جَعَلَ العَقْلَ وَسِيْلَةً لِإِدْرَاكِ الوُجُوْبِ وَفِي ذٰلِكَ يَتَّفِقُوْنَ مَعَ الأَشَاعِرَةِ فِي الحَقِيْقَةِ — وَقَوْلٌ آخَرُ يُوْجِبُهُ الشَّرْعُ كَالأَشَاعِرَةِ، بِخِلَافِ أَهْلِ الفَتْرَةِ.',
        ],
        malayParagraphs: [
          'Ulama Kalam berbeza pendapat mengenai sumber yang menetapkan kewajipan mengenal Allah dan segala hukum taklif. Mazhab Asha\'irah berpendirian tegas bahawa sumber penentu kewajipan, pahala dan azab hanyalah Syarak (wahyu melalui para rasul), bukan akal semata-mata — bersandarkan ayat qat\'i: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾ (Al-Isra\' 17:15).',
          'Sebaliknya Mu\'tazilah mendakwa akal berkuasa mewajibkan iman dan menghukum buruk kekufuran (al-Tahsin wal-Taqbih al-\'Aqli) sebelum kedatangan rasul, dengan mengumpamakannya seperti orang berakal pasti melarikan diri dari terkaman singa walaupun tiada polis memberi amaran. Asha\'irah menyanggah perumpamaan itu kerana bahaya singa adalah pengalaman duniawi yang nampak, sedangkan syurga dan neraka hanya diketahui melalui wahyu.',
          'Mazhab Maturidiyyah pula mengetengahkan dua riwayat: sebahagian berpendapat akal mampu menyedari kewajipan bertuhan melalui tanda-tanda penciptaan walaupun balasan syurga-neraka tetap bergantung kepada syarak, manakala sebahagian lagi menyamai Asha\'irah bahawa tiada azab sebelum diutuskan rasul.',
        ],
      },
      {
        id: 't4-ahl-fatrah',
        headingArabic: 'حُكْمُ أَهْلِ الفَتْرَةِ وَأَبَوَيِ النَّبِيِّ مُحَمَّدٍ ﷺ',
        headingMalay: '3. Hukum Ahl al-Fatrah & Kedudukan Kedua Ibu Bapa Nabi SAW (m.s. 18–19)',
        arabicParagraphs: [
          'أَهْلُ الفَتْرَةِ هُمُ الَّذِيْنَ عَاشُوْا بَيْنَ أَزْمِنَةِ الرُّسُلِ وَلَمْ تَبْلُغْهُمْ دَعْوَةُ نَبِيٍّ بِوَجْهٍ صَحِيْحٍ. حُكْمُهُمْ عِنْدَ الأَشَاعِرَةِ أَنَّهُمْ نَاجُوْنَ لِقَوْلِهِ تَعَالَى: ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾، وَلَوْ بَدَّلُوْا وَغَيَّرُوْا كَعَمْرِو بْنِ لُحَيٍّ الَّذِي نَصَبَ الأَصْنَامَ بِمَكَّةَ وَثَبَتَ عَذَابُهُ فِي الحَدِيْثِ الصَّحِيْحِ.',
          'وَفَصَّلَ الإِمَامُ الغَزَالِيُّ أَهْلَ الفَتْرَةِ إِلَى ثَلَاثِ فِئَاتٍ: مَنْ لَمْ يَبْلُغْهُ البَتَّةَ (نَاجٍ)، وَمَنْ بَلَغَتْهُ دَعْوَةٌ صَحِيْحَةٌ وَمَكَّنَهُ النَّظَرُ فَعَانَدَ (مُعَذَّبٌ)، وَمَنْ بَلَغَتْهُ مُشَوَّهَةً مُنَفِّرَةً عَنِ الإِسْلَامِ (مَعْذُوْرٌ كَالصِّنْفِ الأَوَّلِ).',
          'وَأَمَّا أَبَوَا النَّبِيِّ ﷺ (عَبْدُ اللهِ وَآمِنَةُ)، فَمَذْهَبُ الأَشَاعِرَةِ وَجُمْهُوْرِ المُحَقِّقِيْنَ أَنَّهُمَا نَاجِيَانِ؛ لِأَنَّهُمَا مِنْ أَهْلِ الفَتْرَةِ وَلَمْ يُشْرِكَا، وَلِقَوْلِهِ تَعَالَى: ﴿وَتَقَلُّبَكَ فِي السَّاجِدِينَ﴾ أَيْ فِي أَصْلَابِ المُوَحِّدِيْنَ السَّاجِدِيْنَ.',
        ],
        malayParagraphs: [
          'Ahl al-Fatrah ialah golongan yang hidup di antara dua zaman rasul (seperti antara Nabi Isa AS dengan Nabi Muhammad SAW) atau di kawasan terpencil yang tidak pernah sampai seruan dakwah yang sahih kepada mereka. Menurut jumhur Asha\'irah, mereka adalah golongan yang selamat (najun) daripada azab neraka berdasarkan keumuman Surah al-Isra\' 17:15, kecuali individu tertentu yang jelas mencipta penyembahan berhala seperti \'Amr bin Luhay yang disebut khusus dalam hadis sahih.',
          'Imam al-Ghazali membahagikan manusia di luar jangkauan dakwah kepada tiga golongan: (1) langsung tidak mendengar berita Nabi SAW — mereka selamat; (2) mendengar dakwah sahih bersama mukjizat dan sempat berfikir tetapi sengaja ingkar — mereka diazab; dan (3) mendengar gambaran yang amat buruk dan songsang hingga menjauhkan hati tanpa maklumat sebenar — mereka dimaafkan seperti golongan pertama.',
          'Berhubung kedua ibu bapa Rasulullah SAW (Sayyidina Abdullah dan Sayyidah Aminah), pegangan muktamad para ulama Asha\'irah dan muhaqqiqin ialah kedua-duanya selamat di akhirat kerana tergolong dalam Ahl al-Fatrah yang berada atas fitrah tauhid (Millah Ibrahim), di samping sokongan tafsir ayat ﴿وَتَقَلُّبَكَ فِي السَّاجِدِينَ﴾ (Al-Syu\'ara\' 26:219).',
        ],
      },
    ],
    evidences: [
      {
        id: 't4-ev-1',
        type: 'quran',
        arabicText:
          '﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾',
        sourceArabic: 'سُوْرَةُ الإِسْرَاءِ ١٧:١٥',
        sourceMalay: "Surah Al-Isra' 17:15",
        malayTranslation:
          'Dan tiadalah Kami mengazabkan sesiapapun sebelum Kami mengutuskan seorang Rasul (untuk menerangkan yang benar dan yang salah).',
        takeawayMalay:
          'Dalil utama Asha\'irah bahawa kewajipan taklif serta hukuman azab hanya bermula selepas diutuskan rasul, dan menjadi hujjah keselamatan Ahl al-Fatrah.',
      },
      {
        id: 't4-ev-2',
        type: 'quran',
        arabicText:
          '﴿فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ﴾',
        sourceArabic: 'سُوْرَةُ مُحَمَّدٍ ٤٧:١٩',
        sourceMalay: 'Surah Muhammad 47:19',
        malayTranslation:
          'Oleh itu, ketahuilah (serta yakini dengan ilmu yang teguh) bahawa sesungguhnya tiada tuhan yang berhak disembah melainkan Allah.',
        takeawayMalay:
          'Perintah jelas al-Quran menuntut setiap mukallaf mencapai darjat ilmu yang yakin tentang keesaan Allah, bukan sekadar sangkaan atau keraguan.',
      },
      {
        id: 't4-ev-3',
        type: 'quran',
        arabicText:
          '﴿وَتَقَلُّبَكَ فِي السَّاجِدِينَ﴾',
        sourceArabic: 'سُوْرَةُ الشُّعَرَاءِ ٢٦:٢١٩',
        sourceMalay: "Surah Al-Syu'ara' 26:219",
        malayTranslation:
          'Dan (Allah melihat) perpindahanmu dalam kalangan orang-orang yang sujud.',
        takeawayMalay:
          'Dijadikan sandaran sebahagian ahli tafsir dan ulama tauhid bahawa salasilah keturunan Nabi Muhammad SAW sentiasa berpindah melalui golongan bertauhid dan selamat.',
      },
      {
        id: 't4-ev-4',
        type: 'hadith',
        arabicText:
          '«تَفَكَّرُوْا فِي خَلْقِ اللهِ وَلَا تَفَكَّرُوْا فِي ذَاتِ اللهِ»',
        sourceArabic: 'حَدِيْثٌ شَرِيْفٌ — ص ١٥',
        sourceMalay: 'Hadis Nabi SAW · Batas Berfikir Tentang Zat Allah (m.s. 15)',
        malayTranslation:
          'Berfikirlah kamu tentang makhluk ciptaan Allah, dan janganlah kamu memikirkan tentang hakikat Zat Allah (kerana akal tidak mampu menanggungnya).',
        takeawayMalay:
          'Menetapkan batasan sihat akal dalam Ma\'rifatullah: akal mengkaji kesan ciptaan Allah untuk mengenal sifat kesempurnaan-Nya, bukan membayangkan hakikat Zat-Nya.',
      },
    ],
    glossary: [
      {
        termArabic: 'المَعْرِفَةُ',
        transliteration: 'Al-Ma\'rifah',
        meaningMalay: 'Pengenalan yang pasti (jazim), menepati hakikat sebenar, serta terhasil daripada dalil yang sahih',
      },
      {
        termArabic: 'الظَّنُّ وَالشَّكُّ وَالوَهْمُ',
        transliteration: 'Zann, Syak & Wahm',
        meaningMalay: 'Zann (>50% yakin), Syak (50-50 ragu), Wahm (<50% lemah) — kesemuanya tidak sah dalam akidah',
      },
      {
        termArabic: 'أَهْلُ الفَتْرَةِ',
        transliteration: 'Ahl al-Fatrah',
        meaningMalay: 'Umat yang hidup di antara zaman rasul-rasul atau tidak pernah sampai dakwah rasul yang benar kepada mereka',
      },
      {
        termArabic: 'طَرِيْقُ الوُجُوْبِ',
        transliteration: 'Tariq al-Wujub',
        meaningMalay: 'Perbahasan tentang sumber yang mewajibkan taklif akidah: Syarak (Asha\'irah) vs Akal (Mu\'tazilah)',
      },
    ],
    practicalReflection: {
      titleMalay: 'Mengubah Kefahaman Ikutan kepada Keyakinan Berdalil',
      pointsMalay: [
        'Memastikan keyakinan akidah kita berada pada tahap jazim yang benar tanpa dicampuri syak, wahm, atau khurafat.',
        'Menghayati keadilan rahmat Allah SWT yang tidak menyeksa hamba-Nya sebelum disampaikan hujah dan seruan rasul.',
        'Menjaga adab akal ketika berbicara tentang sifat Allah agar sentiasa berpaksikan wahyu dan tidak membayangkan rupa bentuk Zat-Nya.',
      ],
      actionPromptMalay:
        'Bandingkan pendirian Asha\'irah, Mu\'tazilah dan Maturidiyyah mengenai sumber kewajipan mengenal Allah dalam satu jadual ringkas.',
    },
    tutorPrompts: [
      'Mengapakah syarat "jazim", "mutabiq lil-waqi\'" dan "\'an dalil" dimasukkan dalam takrif Ma\'rifah?',
      'Terangkan perumpamaan singa oleh golongan Mu\'tazilah dan jawapan Asha\'irah terhadapnya.',
      'Apakah pembahagian tiga golongan manusia oleh Imam al-Ghazali berkaitan Ahl al-Fatrah?',
    ],
  },
  {
    id: 5,
    subjectId: 'tauhid',
    numberLabel: '05',
    arabicTitle: 'أَوَّلُ الوَاجِبَاتِ، النَّظَرُ وَالتَّقْلِيْدُ',
    malayTitle: 'Kewajipan Pertama Mukallaf, al-Nazar & Hukum Taqlid',
    category: 'mabadi_marifah_tauhid',
    pageRange: 'm.s. 19–24',
    pdfPages: 'hlm. 19–24',
    startBookPage: 19,
    summaryMalay:
      'Meneliti ajakan al-Quran agar memerhati diri dan alam (anfus dan afaq), khilaf ulama mengenai kewajipan pertama bagi mukallaf (Ma\'rifah, Nazar atau Qasd ila al-Nazar), kewajipan berfikir dengan dalil (al-Nazar), serta enam pendapat ulama tentang kedudukan iman seorang Muqallid Jazim dan kesimpulan Imam Taj al-Din al-Subki.',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 05 (m.s. 19–24): Perbahasan Awwal al-Wajibat, kepentingan berfikir (al-Nazar) serta tahqiq hukum iman Muqallid.',
    subtopics: [
      {
        titleArabic: 'آيَاتُ النَّظَرِ فِي الأَنْفُسِ وَالآفَاقِ وَأَوَّلُ الوَاجِبَاتِ',
        titleMalay: 'Ayat Anfus & Afaq serta Khilaf Kewajipan Pertama',
        bookPage: 19,
      },
      {
        titleArabic: 'حَقِيْقَةُ النَّظَرِ وَدَلِيْلُ وُجُوْبِهِ وَأَبْيَاتُ الجَوْهَرَةِ',
        titleMalay: 'Takrif al-Nazar, Hadis Penegasan & Syair Jawharat al-Tawhid',
        bookPage: 20,
      },
      {
        titleArabic: 'التَّقْلِيْدُ وَحُكْمُ المُقَلِّدِ الجَازِمِ (٦ أَقْوَالٍ وَتَحْقِيْقُ السُّبْكِيِّ)',
        titleMalay: 'Muqallid Ghayr Jazim vs Jazim (6 Pendapat & Tahqiq al-Subki)',
        bookPage: 22,
      },
    ],
    sections: [
      {
        id: 't5-awwal-wajibat',
        headingArabic: 'النَّظَرُ فِي الأَنْفُسِ وَالآفَاقِ وَأَوَّلُ الوَاجِبَاتِ',
        headingMalay: '1. Ayat Anfus & Afaq serta Khilaf Kewajipan Pertama Mukallaf (m.s. 19–21)',
        arabicParagraphs: [
          'حَثَّ القُرْآنُ الكَرِيْمُ فِي آيَاتٍ كَثِيْرَةٍ عَلَى النَّظَرِ فِي الأَنْفُسِ وَالآفَاقِ، كَقَوْلِهِ تَعَالَى: ﴿وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ﴾، وَقَوْلِهِ: ﴿أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا * وَالْجِبَالَ أَوْتَادًا﴾، وَقَوْلِهِ: ﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾.',
          'وَاخْتَلَفَ العُلَمَاءُ فِي أَوَّلِ وَاجِبٍ عَلَى المُكَلَّفِ: فَقَالَ الإِمَامُ أَبُوْ الحَسَنِ الأَشْعَرِيُّ إِنَّهُ مَعْرِفَةُ اللهِ (لِأَنَّهَا المَقْصُوْدُ بِالذَّاتِ)، وَقَالَ القَاضِي أَبُوْ بَكْرٍ البَاقِلَّانِيُّ وَالمُعْتَزِلَةُ إِنَّهُ النَّظَرُ المُؤَدِّي إِلَى المَعْرِفَةِ، وَقَالَ إِمَامُ الحَرَمَيْنِ الجُوَيْنِيُّ إِنَّهُ القَصْدُ إِلَى النَّظَرِ، وَقَالَ بَعْضُهُمْ إِنَّهُ أَوَّلُ جُزْءٍ مِنَ النَّظَرِ. وَالخِلَافُ لَفْظِيٌّ رَاجِعٌ إِلَى النَّظَرِ بِاعْتِبَارِ المَقْصُوْدِ أَوِ الوَسِيْلَةِ.',
        ],
        malayParagraphs: [
          'Al-Quran berulang kali menggesa manusia menggunakan pandangan mata dan akal untuk meneliti kejadian diri sendiri (anfus) serta langit dan bumi (afaq), seperti dalam Surah al-Dhariyat 51:21, Surah Nuh 71:15–17, Surah al-Naba\' 78:6–16 dan Surah Ali \'Imran 3:190.',
          'Para ulama berbeza ungkap mengenai kewajipan paling pertama sebaik seseorang mencapai baligh dan berakal (Awwal al-Wajibat): Imam Abu al-Hasan al-Ash\'ari menegaskan ia ialah Ma\'rifatullah kerana itulah matlamat utama; al-Qadi Abu Bakr al-Baqillani dan Mu\'tazilah menyatakan ia ialah al-Nazar (berfikir mencari dalil) yang membawa kepada ma\'rifah; Imam al-Haramayn al-Juwayni pula menyebut al-Qasd ila al-Nazar (niat memulakan renungan dalil). Sebenarnya perselisihan ini hanyalah dari sudut keutamaan matlamat berbanding langkah awal perlaksanaan.',
        ],
      },
      {
        id: 't5-nazar-taqlid',
        headingArabic: 'حَقِيْقَةُ النَّظَرِ وَأَقْسَامُ التَّقْلِيْدِ وَالأَقْوَالُ السِّتَّةُ',
        headingMalay: '2. Hakikat al-Nazar, Hukum Taqlid & 6 Pendapat Tentang Muqallid (m.s. 21–24)',
        arabicParagraphs: [
          'النَّظَرُ هُوَ تَرْتِيْبُ أُمُوْرٍ مَعْلُوْمَةٍ فِي الذِّهْنِ لِيُتَوَصَّلَ بِهَا إِلَى مَعْلُوْمٍ مَجْهُوْلٍ، وَهُوَ وَاجِبٌ شَرْعًا عَلَى المُكَلَّفِ قَبْلَ السَّيْرِ فِي العِبَادَاتِ، وَتَنْفَعُ فِطْرَةُ العَجَائِزِ وَالبَدْوِيِّ فِي دَلِيْلِ البَعْرَةِ وَالأَثَرِ؛ وَفِي ذٰلِكَ يَقُوْلُ صَاحِبُ الجَوْهَرَةِ: «إِذْ كُلُّ مَنْ قَلَّدَ فِي التَّوْحِيْدِ * إِيْمَانُهُ لَمْ يَخْلُ مِنْ تَرْدِيْدِ».',
          'وَالتَّقْلِيْدُ هُوَ قَبُوْلُ قَوْلِ الغَيْرِ مِنْ غَيْرِ دَلِيْلٍ. فَإِنْ كَانَ المُقَلِّدُ غَيْرَ جَازِمٍ (مُتَرَدِّدًا)، فَلَا خِلَافَ أَنَّهُ كَافِرٌ بِالقَطْعِ لِضَعْفِ تَصْدِيْقِهِ. وَأَمَّا المُقَلِّدُ الجَازِمُ المُطَابِقُ لِلْحَقِّ، فَفِي الدُّنْيَا تَجْرِي عَلَيْهِ أَحْكَامُ الإِسْلَامِ بِالإِجْمَاعِ لِقَوْلِهِ: ﴿وَلَا تَقُولُوا لِمَنْ أَلْقَىٰ إِلَيْكُمُ السَّلَامَ لَسْتَ مُؤْمِنًا﴾.',
          'وَأَمَّا مَصِيْرُ المُقَلِّدِ الجَازِمِ فِي الآخِرَةِ فَفِيْهِ سِتَّةُ أَقْوَالٍ أَصَحُّهَا الثَّالِثُ: أَنَّهُ مُؤْمِنٌ نَاجٍ عَاصٍ بِتَرْكِ النَّظَرِ إِنْ كَانَ قَادِرًا عَلَى التَّأَمُّلِ (وَبِهِ جَزَمَ جُمْهُوْرُ المُحَقِّقِيْنَ لِحَدِيْثِ جِبْرِيْلَ وَقَوْلِهِ: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾). وَحَقَّقَ الإِمَامُ تَاجُ الدِّيْنِ السُّبْكِيُّ أَنَّ العَامِّيَّ الَّذِي فِي قَلْبِهِ إِيْمَانٌ رَاسِخٌ كَالْجِبَالِ وَيَسْتَدِلُّ بِفِطْرَتِهِ عَلَى الخَالِقِ لَيْسَ مُقَلِّدًا مَحْضًا بَلْ هُوَ عَارِفٌ وَإِنْ عَجَزَ عَنِ التَّعْبِيْرِ الكَلَامِيِّ.',
        ],
        malayParagraphs: [
          'Al-Nazar ialah menyusun pengetahuan yang sedia diketahui dalam akal bagi mencapai pengetahuan baharu yang belum diketahui (iaitu wujud Allah dan sifat-Nya). Nabi SAW mengingatkan melalui hadis riwayat Ibnu Hibban: "Celakalah bagi orang yang membaca ayat al-Quran tentang kejadian langit dan bumi lalu sekadar melafazkannya tanpa merenung pengajarannya."',
          'Taqlid pula ialah menerima pegangan orang lain (ibu bapa atau guru) tanpa mengetahui dalilnya. Jika seseorang bertaqlid dalam keadaan ragu-ragu (Ghayr Jazim), sepakat ulama bahawa imannya tidak sah. Adapun jika dia bertaqlid dengan hati yang mantap dan yakin (Muqallid Jazim), maka di dunia dia dihukum sebagai Muslim yang terpelihara darah dan hartanya (Surah al-Nisa\' 4:94).',
          'Mengenai nasib Muqallid Jazim di akhirat, kitab menghimpunkan 6 pendapat: (1) iman tidak sah & kekal di neraka; (2) sah & tidak berdosa langsung; (3) paling sahih: imannya sah & selamat masuk syurga, namun berdosa meninggalkan nazar jika mampu berfikir; (4) sah jika ikut al-Quran/Sunnah sahaja; (5) berdosa bagi yang mampu nazar sahaja; (6) iman sah tanpa syarat. Imam Taj al-Din al-Subki pula mentahqiqkan bahawa orang awam yang hatinya teguh bak gunung serta memahami tanda alam secara fitrah (seperti pepatah Arab Badwi: tahi unta bukti adanya unta) sudah dikira berdalil secara ijmali dan terlepas daripada celaan taqlid buta.',
        ],
      },
    ],
    evidences: [
      {
        id: 't5-ev-1',
        type: 'quran',
        arabicText:
          '﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾',
        sourceArabic: 'سُوْرَةُ آلِ عِمْرَانَ ٣:١٩٠',
        sourceMalay: "Surah Ali 'Imran 3:190",
        malayTranslation:
          'Sesungguhnya pada kejadian langit dan bumi, dan pada pertukaran malam dan siang, ada tanda-tanda kekuasaan Allah bagi orang-orang yang berakal.',
        takeawayMalay:
          'Ayat teras kewajipan al-Nazar: memikirkan aturan alam semesta merupakan pintu utama kepada keyakinan akidah yang kukuh.',
      },
      {
        id: 't5-ev-2',
        type: 'quran',
        arabicText:
          '﴿وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ﴾',
        sourceArabic: 'سُوْرَةُ الذَّارِيَاتِ ٥١:٢١',
        sourceMalay: 'Surah Al-Dhariyat 51:21',
        malayTranslation:
          'Dan pada diri kamu sendiri juga terdapat tanda-tanda kekuasaan Allah; maka mengapa kamu tidak mahu melihat serta memikirkannya?',
        takeawayMalay:
          'Selain merenung langit dan bumi (afaq), manusia diseru merenung keajaiban tubuh badan dan akalnya sendiri (anfus) sebagai bukti kewujudan Pencipta.',
      },
      {
        id: 't5-ev-3',
        type: 'quran',
        arabicText:
          '﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾',
        sourceArabic: 'سُوْرَةُ البَقَرَةِ ٢:٢٨٦',
        sourceMalay: 'Surah Al-Baqarah 2:286',
        malayTranslation:
          'Allah tidak memberati seseorang melainkan apa yang terdaya olehnya.',
        takeawayMalay:
          'Hujah menyokong pendapat ke-3 dan tahqiq Imam al-Subki bahawa orang awam tidak dibebankan dengan istilah falsafah yang sukar, cukup berdalil menurut kemampuan fitrahnya.',
      },
      {
        id: 't5-ev-4',
        type: 'athar',
        arabicText:
          'إِذْ كُلُّ مَنْ قَلَّدَ فِي التَّوْحِيْدِ * إِيْمَانُهُ لَمْ يَخْلُ مِنْ تَرْدِيْدِ',
        sourceArabic: 'مَتْنُ جَوْهَرَةِ التَّوْحِيْدِ — ص ٢١',
        sourceMalay: 'Matan Jawharat al-Tawhid · Isu Iman Muqallid (m.s. 21)',
        malayTranslation:
          'Kerana setiap orang yang hanya bertaqlid (secara membuta tuli) dalam ilmu Tauhid, imannya tidak terlepas daripada keraguan dan perbahasan ulama.',
        takeawayMalay:
          'Bait masyhur Imam Ibrahim al-Laqqani yang mendorong penuntut ilmu menguatkan akidah dengan dalil ijmali supaya terkeluar daripada khilaf.',
      },
    ],
    glossary: [
      {
        termArabic: 'أَوَّلُ الوَاجِبَاتِ',
        transliteration: 'Awwal al-Wajibat',
        meaningMalay: 'Kewajipan pertama atas mukallaf: Ma\'rifah (al-Ash\'ari), al-Nazar (al-Baqillani), atau Qasd ila al-Nazar (al-Haramayn)',
      },
      {
        termArabic: 'النَّظَرُ',
        transliteration: 'Al-Nazar',
        meaningMalay: 'Proses menyusun maklumat akal yang sedia ada untuk mencapai keyakinan tentang wujud Allah dan sifat-Nya',
      },
      {
        termArabic: 'المُقَلِّدُ الجَازِمُ',
        transliteration: 'Al-Muqallid al-Jazim',
        meaningMalay: 'Orang yang mempercayai kebenaran Islam tanpa mengetahui dalilnya, tetapi hatinya yakin teguh tidak berbelah bahagi',
      },
      {
        termArabic: 'الدَّلِيْلُ الإِجْمَالِيُّ',
        transliteration: 'Al-Dalil al-Ijmali',
        meaningMalay: 'Dalil umum fitrah bahawa setiap ciptaan pasti ada penciptanya — memadai untuk melepaskan seseorang daripada taqlid semata-mata',
      },
    ],
    practicalReflection: {
      titleMalay: 'Berfikir Secara Sedar (Al-Nazar) dalam Setiap Ibadah',
      pointsMalay: [
        'Tidak sekadar mengikut ajaran keluarga secara adat, sebaliknya memahami sebab dan bukti kebenaran Islam dengan ilmu.',
        'Sentiasa menghargai hujah fitrah bahawa tiada satu pun bangunan atau ciptaan terwujud sendiri tanpa pencipta yang Maha Bijaksana.',
        'Mengamalkan bacaan ayat al-Quran beserta tadabbur makna agar terhindar daripada celaan membaca tanpa berfikir.',
      ],
      actionPromptMalay:
        'Terangkan dengan kata-kata sendiri bagaimana perumpamaan "kesan tapak kaki bukti ada yang berjalan" membebaskan orang awam daripada taqlid buta.',
    },
    tutorPrompts: [
      'Apakah khilaf ulama mengenai kewajipan pertama atas mukallaf (Awwal al-Wajibat)?',
      'Ringkaskan keenam-enam pendapat ulama mengenai iman Muqallid Jazim di akhirat.',
      'Apakah tahqiq Imam Taj al-Din al-Subki tentang kedudukan iman orang awam?',
    ],
  },
  {
    id: 6,
    subjectId: 'tauhid',
    numberLabel: '06',
    arabicTitle: 'مَبْحَثُ الإِيْمَانِ وَالإِسْلَامِ وَزِيَادَتُهُ وَنُقْصَانُهُ',
    malayTitle: 'Hakikat Iman, Islam & Pertambahan atau Pengurangannya',
    category: 'iman_islam_alam',
    pageRange: 'm.s. 24–31',
    pdfPages: 'hlm. 24–31',
    startBookPage: 24,
    summaryMalay:
      'Membahas takrif Iman menurut bahasa dan 3 mazhab ulama (Tasdiq sahaja, Tasdiq+Iqrar, dan Tasdiq+Iqrar+Amal), hukum 6 keadaan mengucap Syahadatayn, hubungan sinonim dan perbezaan antara Iman dengan Islam, serta 3 mazhab mengenai bertambah dan berkurangnya Iman.',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 06 (m.s. 24–31): Perbahasan menyeluruh tentang rukun hakiki Iman, hubungannya dengan Islam dan amal soleh, serta ziyadah dan nuqsan al-iman.',
    subtopics: [
      {
        titleArabic: 'الإِيْمَانُ لُغَةً وَشَرْعًا (المَذَاهِبُ الثَّلَاثَةُ) وَأَحْكَامُ الشَّهَادَتَيْنِ',
        titleMalay: 'Takrif Iman, 3 Mazhab Syarak & 6 Keadaan Syahadatayn',
        bookPage: 24,
      },
      {
        titleArabic: 'تَعْرِيْفُ الإِسْلَامِ وَالنِّسْبَةُ بَيْنَهُ وَبَيْنَ الإِيْمَانِ',
        titleMalay: 'Hakikat Islam & Perbezaan/Pertemuan dengan Iman',
        bookPage: 28,
      },
      {
        titleArabic: 'مَبْحَثُ زِيَادَةِ الإِيْمَانِ وَنُقْصَانِهِ',
        titleMalay: '3 Mazhab Tentang Pertambahan & Pengurangan Iman',
        bookPage: 29,
      },
    ],
    sections: [
      {
        id: 't6-iman-3mazhab',
        headingArabic: 'الإِيْمَانُ لُغَةً وَالمَذَاهِبُ الثَّلَاثَةُ فِي تَعْرِيْفِهِ شَرْعًا',
        headingMalay: '1. Takrif Iman, 3 Mazhab Syarak & 6 Keadaan Syahadatayn (m.s. 24–27)',
        arabicParagraphs: [
          'الإِيْمَانُ لُغَةً: مُطْلَقُ التَّصْدِيْقِ، كَقَوْلِهِ تَعَالَى: ﴿وَمَا أَنتَ بِمُؤْمِنٍ لَّنَا﴾ أَيْ بِمُصَدِّقٍ لَنَا. وَفِي الشَّرْعِ تَصْدِيْقُ النَّبِيِّ ﷺ فِي كُلِّ مَا عُلِمَ مَجِيْئُهُ بِهِ مِنَ الدِّيْنِ بِالضَّرُوْرَةِ (إِجْمَالًا فِيْمَا أُجْمِلَ وَتَفْصِيْلًا فِيْمَا فُصِّلَ).',
          'وَاخْتَلَفَتْ أَنْظَارُ العُلَمَاءِ فِي حَقِيْقَتِهِ إِلَى ثَلَاثَةِ مَذَاهِبَ: الأَوَّلُ مَذْهَبُ جُمْهُوْرِ الأَشَاعِرَةِ وَالمَاتُرِيْدِيَّةِ أَنَّهُ التَّصْدِيْقُ القَلْبِيُّ فَقَطْ، وَالنُّطْقُ بِالشَّهَادَتَيْنِ شَرْطٌ لِإِجْرَاءِ أَحْكَامِ الدُّنْيَا (دَلِيْلُهُمْ: ﴿أُولَٰئِكَ كَتَبَ فِي قُلُوبِهِمُ الْإِيمَانَ﴾ وَقَوْلُهُ ﷺ «يَا مُقَلِّبَ القُلُوْبِ»). الثَّانِي مَذْهَبُ الإِمَامِ أَبِي حَنِيْفَةَ أَنَّ الإِيْمَانَ تَصْدِيْقٌ بِالقَلْبِ وَإِقْرَارٌ بِاللِّسَانِ مَعًا (رُكْنَانِ، مَعَ الإِعْذَارِ عِنْدَ الإِكْرَاهِ أَوِ العَجْزِ). الثَّالِثُ مَذْهَبُ السَّلَفِ وَالفُقَهَاءِ وَالمُحَدِّثِيْنَ وَالمُعْتَزِلَةِ وَالخَوَارِجِ أَنَّهُ تَصْدِيْقٌ وَإِقْرَارٌ وَعَمَلٌ بِالأَرْكَانِ — لٰكِنَّ السَّلَفَ جَعَلُوا العَمَلَ شَرْطَ كَمَالٍ لَا شَرْطَ صِحَّةٍ، بِخِلَافِ الخَوَارِجِ الَّذِيْنَ كَفَّرُوا بِالمَعْصِيَةِ.',
          'وَتَتَنَوَّعُ أَحْوَالُ المُكَلَّفِ مَعَ الشَّهَادَتَيْنِ إِلَى سِتَّةِ أَقْسَامٍ: مَنْ صَدَّقَ وَنَطَقَ (مُؤْمِنٌ عِنْدَ اللهِ وَالنَّاسِ)، مَنْ صَدَّقَ وَأَبَى النُّطْقَ بِلَا عُذْرٍ (مُؤْمِنٌ عِنْدَ اللهِ عَاصٍ)، مَنْ صَدَّقَ وَعَجَزَ كَالأَخْرَسِ أَوِ المُكْرَهِ (مُؤْمِنٌ نَاجٍ)، مَنْ نَطَقَ وَلَمْ يُصَدِّقْ كَالمُنَافِقِ (كَافِرٌ عِنْدَ اللهِ مُسْلِمٌ دُنْيَوِيًّا)، وَمَنْ جَمَعَ الشَّهَادَةَ مَعَ فِعْلٍ مُكَفِّرٍ كَالسُّجُوْدِ لِلصَّنَمِ (كَافِرٌ مُطْلَقًا).',
        ],
        malayParagraphs: [
          'Menurut bahasa, Iman bererti pembenaran (tasdiq) semata-mata sebagaimana ayat ﴿وَمَا أَنتَ بِمُؤْمِنٍ لَّنَا﴾ (Yusuf 12:17). Dari sudut syarak, Iman ialah membenarkan dengan sepenuh hati segala ajaran Nabi Muhammad SAW yang diketahui secara pasti datangnya daripada agama (Ma\'lum min al-Din bil-Darurah).',
          'Ulama berbeza pendapat kepada tiga aliran dalam merumuskan rukun Iman: (1) Jumhur Asha\'irah & Maturidiyyah menyatakan rukun hakiki Iman hanya Tasdiq al-Qalb (pembenaran hati), manakala melafazkan Syahadatayn menjadi syarat pengakuan hukum di dunia; (2) Imam Abu Hanifah menyatakan Iman terbina atas dua rukun iaitu Tasdiq hati dan Iqrar lidah (kecuali uzur bisu atau dipaksa); (3) Ulama Salaf/Fuqaha/Muhaddithin bersama Mu\'tazilah dan Khawarij memasukkan Amal sebagai bahagian ketiga — namun perbezaan besar ialah ulama Salaf menganggap Amal sebagai syarat kesempurnaan Iman (bukan mengkafirkan pelaku maksiat), sedangkan Khawarij menjadikannya syarat sah dan Mu\'tazilah menghukumnya keluar daripada iman.',
          'Kitab turut menggariskan 6 kes manusia berkaitan Syahadatayn: orang yang beriman dan mengucapkannya selamat dunia akhirat; yang beriman di hati tetapi enggan melafazkan tanpa uzur dianggap mukmin di sisi Allah namun berdosa dan tidak diperlakukan hukum Islam di dunia; orang bisu atau muallaf yang segera meninggal sebelum sempat mengucap tetap beriman penuh; dan orang munafik yang mengucap di mulut tetapi mendustakan di hati adalah Muslim pada zahir hukum dunia namun kafir di sisi Allah.',
        ],
      },
      {
        id: 't6-islam-ziyadah',
        headingArabic: 'الإِسْلَامُ وَالعَلَاقَةُ بَيْنَهُ وَبَيْنَ الإِيْمَانِ، وَزِيَادَتُهُ وَنُقْصَانُهُ',
        headingMalay: '2. Hakikat Islam, Pertemuan dengan Iman & 3 Mazhab Ziyadah/Nuqsan (m.s. 28–31)',
        arabicParagraphs: [
          'الإِسْلَامُ لُغَةً: الانْقِيَادُ وَالإِذْعَانُ، وَشَرْعًا: الامْتِثَالُ وَالِانْقِيَادُ لِكُلِّ مَا جَاءَ بِهِ النَّبِيُّ ﷺ فِي الظَّاهِرِ وَالبَاطِنِ. فَإِذَا اجْتَمَعَ لَفْظَا الإِيْمَانِ وَالإِسْلَامِ فِي نَصٍّ وَاحِدٍ افْتَرَقَا (الإِيْمَانُ لِتَصْدِيْقِ القَلْبِ وَالإِسْلَامُ لِأَعْمَالِ الجَوَارِحِ، كَحَدِيْثِ جِبْرِيْلَ وَقَوْلِهِ: ﴿قَالَتِ الْأَعْرَابُ آمَنَّا ۖ قُل لَّمْ تُؤْمِنُوا وَلَٰكِن قُولُوا أَسْلَمْنَا﴾)، وَإِذَا افْتَرَقَا اجْتَمَعَا فِي المَعْنَى وَشَمِلَ أَحَدُهُمَا الآخَرَ كَقَوْلِهِ: ﴿إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ﴾ وَقَوْلِهِ: ﴿فَأَخْرَجْنَا مَن كَانَ فِيهَا مِنَ الْمُؤْمِنِينَ * فَمَا وَجَدْنَا فِيهَا غَيْرَ بَيْتٍ مِّنَ الْمُسْلِمِينَ﴾.',
          'وَأَمَّا زِيَادَةُ الإِيْمَانِ وَنُقْصَانُهُ: فَإِيْمَانُ المَلَائِكَةِ ثَابِتٌ لَا يَزِيْدُ وَلَا يَنْقُصُ، وَإِيْمَانُ الأَنْبِيَاءِ يَزِيْدُ وَلَا يَنْقُصُ. وَأَمَّا إِيْمَانُ غَيْرِهِمْ مِنَ الإِنْسِ وَالجِنِّ فَفِيْهِ ثَلَاثَةُ مَذَاهِبَ: الأَوَّلُ مَذْهَبُ السَّلَفِ وَجُمْهُوْرِ الأَشَاعِرَةِ وَالشَّافِعِيِّ أَنَّهُ يَزِيْدُ بِالطَّاعَةِ وَيَنْقُصُ بِالمَعْصِيَةِ، لِقَوْلِهِ تَعَالَى: ﴿وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا﴾. الثَّانِي مَذْهَبُ أَبِي حَنِيْفَةَ أَنَّهُ لَا يَزِيْدُ وَلَا يَنْقُصُ لِأَنَّ أَصْلَ التَّصْدِيْقِ لَا يَقْبَلُ التَّجَزُّؤَ وَلَكِنَّ ثَمَرَتَهُ تَتَفَاوَتُ. الثَّالِثُ مَذْهَبُ إِمَامِ الحَرَمَيْنِ وَأَبِي سُلَيْمَانَ الخَطَّابِيِّ أَنَّهُ يَزِيْدُ وَلَا يَنْقُصُ.',
        ],
        malayParagraphs: [
          'Islam dari sudut bahasa bermaksud tunduk dan patuh, dan dari sudut syarak bermakna kepatuhan lahiriah dan batiniah terhadap syariat yang dibawa oleh Nabi Muhammad SAW. Hubungan antara Iman dengan Islam mempunyai kaedah indah: jika kedua-dua kalimah disebut berasingan dalam satu ayat atau hadis, setiap satunya membawa makna penuh yang merangkumi satu sama lain (mutaradif pada hukum keselamatan, seperti Surah al-Dhariyat 51:35–36 dan Ali \'Imran 3:85); tetapi jika kedua-duanya disebut bersama dalam satu konteks (seperti hadis Jibril dan Surah al-Hujurat 49:14), Iman merujuk kepada keyakinan batin dalam hati manakala Islam merujuk kepada amalan zahir anggota badan.',
          'Mengenai pertambahan dan pengurangan Iman (Ziyadah & Nuqsan): Iman para malaikat bersifat tetap tidak bertambah dan tidak berkurang; iman para nabi pula bertambah dengan peningkatan wahyu serta penglihatan mukjizat namun tidak berkurang. Bagi manusia biasa dan jin, wujud tiga aliran pendapat: (1) Jumhur Asha\'irah, Imam al-Shafi\'i dan ulama Salaf berpendapat iman bertambah dengan ketaatan dan berkurang dengan maksiat berdasarkan banyak nas seperti Surah al-Anfal 8:2 dan al-Fath 48:4; (2) Imam Abu Hanifah dan pengikut Maturidi berpendapat zat tasdiq tidak berkurang walaupun cahaya serta buah iman berbeza; dan (3) al-Khattabi berpendapat iman hanya bertambah dan tidak berkurang (kerana kekurangan pada tasdiq bermakna hilang iman).',
        ],
      },
    ],
    evidences: [
      {
        id: 't6-ev-1',
        type: 'quran',
        arabicText:
          '﴿قَالَتِ الْأَعْرَابُ آمَنَّا ۖ قُل لَّمْ تُؤْمِنُوا وَلَٰكِن قُولُوا أَسْلَمْنَا وَلَمَّا يَدْخُلِ الْإِيمَانُ فِي قُلُوبِكُمْ﴾',
        sourceArabic: 'سُوْرَةُ الحُجُرَاتِ ٤٩:١٤',
        sourceMalay: 'Surah Al-Hujurat 49:14',
        malayTranslation:
          'Orang-orang Arab Badwi itu berkata: Kami telah beriman. Katakanlah: Kamu belum beriman, tetapi katakanlah kami telah tunduk patuh (Islam), kerana iman itu belum meresap masuk ke dalam hati kamu.',
        takeawayMalay:
          'Membezakan antara pengakuan zahir (Islam) dengan keyakinan batin (Iman) apabila disebut serentak dalam satu ayat, serta menjadi bukti bahawa iman berpusat pada tasdiq hati.',
      },
      {
        id: 't6-ev-2',
        type: 'quran',
        arabicText:
          '﴿إِنَّمَا الْمُؤْمِنُونَ الَّذِينَ إِذَا ذُكِرَ اللَّهُ وَجِلَتْ قُلُوبُهُمْ وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا﴾',
        sourceArabic: 'سُوْرَةُ الأَنْفَالِ ٨:٢',
        sourceMalay: 'Surah Al-Anfal 8:2',
        malayTranslation:
          'Sesungguhnya orang-orang yang beriman itu ialah mereka yang apabila disebut nama Allah gementarlah hati mereka, dan apabila dibacakan kepada mereka ayat-ayat-Nya bertambah kuatlah iman mereka.',
        takeawayMalay:
          'Dalil sahih jumhur Asha\'irah dan Salaf bahawa iman seorang mukmin mampu bertambah apabila bertambah amalan dan bacaan ayat Allah.',
      },
      {
        id: 't6-ev-3',
        type: 'quran',
        arabicText:
          '﴿أَفَمَن شَرَحَ اللَّهُ صَدْرَهُ لِلْإِسْلَامِ فَهُوَ عَلَىٰ نُورٍ مِّن رَّبِّهِ﴾',
        sourceArabic: 'سُوْرَةُ الزُّمَرِ ٣٩:٢٢',
        sourceMalay: 'Surah Al-Zumar 39:22',
        malayTranslation:
          'Maka adakah orang yang telah dilapangkan Allah dadanya untuk menerima Islam lalu ia berada dalam cahaya hidayah daripada Tuhannya (sama seperti orang yang keras hatinya)?',
        takeawayMalay:
          'Menunjukkan keluasan makna Islam yang turut merangkumi hidayah iman dan ketaatan batin apabila disebut secara bersendirian.',
      },
      {
        id: 't6-ev-4',
        type: 'athar',
        arabicText:
          'وَرُجِّحَتْ زِيَادَةُ الإِيْمَانِ * بِمَا تَزِيْدُ طَاعَةُ الإِنْسَانِ\nوَنَقْصُهُ بِنَقْصِهَا وَقِيْلَ لَا * وَقِيْلَ لَا خُلْفَ كَذَا قَدْ نُقِلَا',
        sourceArabic: 'مَتْنُ جَوْهَرَةِ التَّوْحِيْدِ — ص ٣١',
        sourceMalay: 'Matan Jawharat al-Tawhid · Ziyadah & Nuqsan al-Iman (m.s. 31)',
        malayTranslation:
          'Pendapat yang rajih ialah bertambahnya iman dengan bertambahnya ketaatan manusia, dan berkurangnya dengan berkurangnya ketaatan; manakala ada yang berpendapat tidak berubah atau khilaf sekadar lafaz sahaja.',
        takeawayMalay:
          'Mengharmonikan perbezaan antara Imam Abu Hanifah dan Imam al-Ash\'ari: hakikat tasdiq yang tetap tidak bererti buah amal tidak berbeza, bahkan ketaatan mengukuhkan iman.',
      },
    ],
    glossary: [
      {
        termArabic: 'التَّصْدِيْقُ القَلْبِيُّ',
        transliteration: 'Al-Tasdiq al-Qalbi',
        meaningMalay: 'Pembenaran dan pengakuan tulus dalam hati terhadap risalah Nabi Muhammad SAW (rukun teras Iman)',
      },
      {
        termArabic: 'مَا عُلِمَ مِنَ الدِّيْنِ بِالضَّرُوْرَةِ',
        transliteration: 'Ma \'Ulima min al-Din bil-Darurah',
        meaningMalay: 'Perkara asas agama yang diketahui umum secara pasti oleh orang alim dan awam (seperti solat, puasa, haram zina)',
      },
      {
        termArabic: 'زِيَادَةُ الإِيْمَانِ وَنُقْصَانُهُ',
        transliteration: 'Ziyadat al-Iman wa Nuqsanuh',
        meaningMalay: 'Bertambah dan berkurangnya kekuatan serta cahaya iman seiring ketaatan dan maksiat',
      },
      {
        termArabic: 'التَّرَادُفُ وَالتَّبَايُنُ',
        transliteration: 'Mutaradif vs Mutabayin',
        meaningMalay: 'Iman & Islam seerti jika disebut berasingan, dan berbeza tugas (batin vs zahir) apabila disebut serentak',
      },
    ],
    practicalReflection: {
      titleMalay: 'Menyuburkan Iman Melalui Ketaatan & Tadabbur',
      pointsMalay: [
        'Memelihara solat lima waktu, bacaan al-Quran dan zikir harian kerana ketaatan itu mengukuhkan dan menambahkan cahaya iman.',
        'Menjauhi dosa besar dan kecil supaya iman tidak menjadi lemah dan pudar.',
        'Memastikan keyakinan dalam hati sejajar dengan amalan anggota zahir supaya tidak tergolong dalam sifat munafik.',
      ],
      actionPromptMalay:
        'Nyatakan perbezaan pendapat antara Khawarij, Mu\'tazilah dan Ahl al-Sunnah mengenai kedudukan pelaku dosa besar.',
    },
    tutorPrompts: [
      'Jelaskan tiga mazhab ulama tentang hakikat Iman dan mengapa ulama Salaf menganggap amal sebagai syarat kesempurnaan?',
      'Huraikan hukum enam keadaan orang yang mengucap atau meninggalkan Syahadatayn.',
      'Bilakah lafaz Iman dan Islam bermakna sama (mutaradif) dan bilakah keduanya berbeza?',
    ],
  },
  {
    id: 7,
    subjectId: 'tauhid',
    numberLabel: '07',
    arabicTitle: 'مَبْحَثُ حُدُوْثِ العَالَمِ وَأَسْئِلَةُ المُقَرَّرِ',
    malayTitle: 'Kebaharuan Alam (Huduth al-\'Alam) & Himpunan Soalan Peperiksaan',
    category: 'iman_islam_alam',
    pageRange: 'm.s. 32–35',
    pdfPages: 'hlm. 32–35',
    startBookPage: 32,
    summaryMalay:
      'Memahami takrif al-\'Alam sebagai segala sesuatu selain Allah dan sifat-Nya, pembahagian alam \'ulwi dan sufli, dua komponen utama alam (Jawahir dan A\'rad), dalil akal kebaharuan A\'rad dan Jawahir hingga membuktikan alam bersifat baharu dan wajib ada Pencipta Yang Maha Qadim, serta latihan peperiksaan Maahad al-Azhar (1990–1992).',
    visualImage: TAUHID_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab 07 (m.s. 32–35): Hujah akal kebaharuan alam (Huduth al-\'Alam) sebagai jambatan menuju bukti kewujudan Allah SWT.',
    subtopics: [
      {
        titleArabic: 'تَعْرِيْفُ العَالَمِ وَالجَوَاهِرُ وَالأَعْرَاضُ',
        titleMalay: 'Takrif al-\'Alam, Bahagiannya, Jawahir & A\'rad',
        bookPage: 32,
      },
      {
        titleArabic: 'دَلِيْلُ حُدُوْثِ الأَعْرَاضِ وَحُدُوْثِ الجَوَاهِرِ',
        titleMalay: 'Dalil Kebaharuan A\'rad & Jawahir (Menolak Qidam Alam)',
        bookPage: 32,
      },
      {
        titleArabic: 'تَدْرِيْبَاتٌ وَنَمَاذِجُ امْتِحَانَاتِ الأَزْهَرِ (ص ٣٣–٣٥)',
        titleMalay: 'Latihan Pengukuhan & Soalan Peperiksaan al-Azhar',
        bookPage: 33,
      },
    ],
    sections: [
      {
        id: 't7-takrif-alam',
        headingArabic: 'تَعْرِيْفُ العَالَمِ، أَقْسَامُهُ، وَالأَجْرَامُ وَالأَعْرَاضُ',
        headingMalay: '1. Takrif al-\'Alam, Bahagiannya serta Jawahir & A\'rad (m.s. 32)',
        arabicParagraphs: [
          'العَالَمُ هُوَ: كُلُّ مَا سِوَى اللهِ تَعَالَى وَصِفَاتِهِ مِنَ المَوْجُوْدَاتِ. وَيَنْقَسِمُ إِلَى قِسْمَيْنِ: عَالَمٍ عُلْوِيٍّ (كَالسَّمَاوَاتِ وَالشَّمْسِ وَالقَمَرِ وَالكَوَاكِبِ وَالعَرْشِ وَالكُرْسِيِّ) وَعَالَمٍ سُفْلِيٍّ (كَالأَرْضِ وَمَا عَلَيْهَا مِنْ بَرٍّ وَبَحْرٍ وَإِنْسَانٍ وَحَيَوَانٍ وَنَبَاتٍ).',
          'وَيَتَرَكَّبُ العَالَمُ بِجُمْلَتِهِ مِنْ عُنْصُرَيْنِ أَسَاسِيَّيْنِ: الأَوَّلُ الجَوَاهِرُ وَالأَجْرَامُ (وَهِيَ الأَجْسَامُ المُتَحَيِّزَةُ القَائِمَةُ بِنَفْسِهَا فِي الفَرَاغِ كَالإِنْسَانِ وَالشَّجَرِ وَالحَجَرِ، وَأَصْغَرُ جُزْءٍ مِنْهَا لَا يَتَجَزَّأُ يُسَمَّى الجَوْهَرَ الفَرْدَ). وَالثَّانِي الأَعْرَاضُ (وَهِيَ الصِّفَاتُ الطَّارِئَةُ الَّتِي تَقُوْمُ بِالجَوْهَرِ وَلَا تَقُوْمُ بِنَفْسِهَا كَالحَرَكَةِ وَالسُّكُوْنِ وَاللَّوْنِ وَالطَّعْمِ).',
        ],
        malayParagraphs: [
          'Al-\'Alam menurut istilah Ilmu Tauhid ialah segala sesuatu yang wujud selain daripada Zat Allah Taala dan sifat-sifat-Nya. Dinamakan \'alam (alamat/tanda) kerana keseluruhan kewujudannya menjadi bukti nyata tentang kewujudan dan kebesaran Penciptanya. Ia terbahagi kepada dua bahagian: Alam \'Ulwi (alam atas seperti tujuh petala langit, matahari, bulan, bintang, Arasy dan Kursiy) serta Alam Sufli (alam bawah seperti bumi, lautan, daratan, manusia, haiwan, tumbuhan dan galian).',
          'Seluruh binaan alam pula tersusun daripada dua komponen utama: pertama, Jawahir dan Ajram iaitu jisim-jisim berjisim yang mengambil ruang (mutahayyiz) dan boleh berdiri sendiri (seperti batu, pokok dan tubuh manusia; bahagian terkecil yang tidak terbahagi dipanggil Jawhar Fard). Kedua, A\'rad iaitu sifat-sifat mendatang yang menumpang pada jawhar seperti gerak, diam, warna, bau dan rasa.',
        ],
      },
      {
        id: 't7-huduth-dalil',
        headingArabic: 'دَلِيْلُ حُدُوْثِ الأَعْرَاضِ وَحُدُوْثِ الجَوَاهِرِ',
        headingMalay: '2. Dalil Akal Kebaharuan A\'rad dan Jawahir (m.s. 32–33)',
        arabicParagraphs: [
          'بَرْهَنَ عُلَمَاءُ التَّوْحِيْدِ عَلَى حُدُوْثِ العَالَمِ (أَيْ وُجُوْدِهِ بَعْدَ عَدَمٍ) بِمُقَدِّمَتَيْنِ عَقْلِيَّتَيْنِ مُحْكَمَتَيْنِ: أُوْلَاهُمَا إِثْبَاتُ حُدُوْثِ الأَعْرَاضِ بِالمُشَاهَدَةِ وَطَرَيَانِ العَدَمِ، فَإِنَّنَا نَرَى الحَرَكَةَ تَنْقَضِي وَيَعْقُبُهَا السُّكُوْنُ وَاللَّيْلَ يَزُوْلُ وَيَأْتِي النَّهَارُ، وَكُلُّ مَا طَرَأَ عَلَيْهِ العَدَمُ اسْتَحَالَ قِدَمُهُ؛ إِذْ لَوْ كَانَ قَدِيْمًا لَمَا قَبِلَ الزَّوَالَ.',
          'وَثَانِيَتُهُمَا إِثْبَاتُ حُدُوْثِ الجَوَاهِرِ وَالأَجْرَامِ لِمُلَازَمَتِهَا لِلْأَعْرَاضِ؛ فَكُلُّ جِسْمٍ لَا يَخْلُو عَنِ الحَرَكَةِ أَوِ السُّكُوْنِ وَنَحْوِهِمَا، وَلَا يَسْبِقُهَا فِي الوُجُوْدِ، وَمَا لَازَمَ الحَادِثَ وَلَمْ يَسْبِقْهُ فَهُوَ حَادِثٌ مِثْلُهُ. وَبِذٰلِكَ يَتَبَرْهَنُ حُدُوْثُ العَالَمِ كُلِّهِ وَحَاجَتُهُ الضَّرُوْرِيَّةُ إِلَى مُحْدِثٍ قَدِيْمٍ وَاجِبِ الوُجُوْدِ هُوَ اللهُ تَعَالَى.',
        ],
        malayParagraphs: [
          'Untuk mematahkan hujah ahli falsafah yang mendakwa alam ini qadim (sedia ada tanpa permulaan), ulama Tauhid membina dua hujah akal yang jitu bagi membuktikan kebaharuan alam (Huduth al-\'Alam), iaitu alam dahulunya tiada kemudian dijadikan ada. Pertama, bukti kebaharuan A\'rad melalui penyaksian pancaindera (musyahadah) dan silih bergantinya ketiadaan (tarayan al-\'adam): kita melihat benda bergerak lalu berhenti, siang bertukar malam, warna luntur — dan setiap yang boleh tiada mustahil bersifat qadim.',
          'Kedua, bukti kebaharuan Jawahir dan jisim melalui kaedah "mulazim al-hadith hadith" (sesuatu yang sentiasa bersekali dengan perkara baharu maka ia juga baharu): setiap jisim tidak pernah sunyi daripada sifat A\'rad (pasti sama ada bergerak atau diam, berwarna dan bertempat), dan tidak pernah mendahului A\'rad tersebut. Apabila kedua-dua A\'rad dan Jawahir terbukti baharu, maka terbuktilah seluruh alam ini baharu dan wajib berhajat kepada Pencipta Yang Qadim iaitu Allah Taala.',
        ],
        bulletPointsArabic: [
          'كُلُّ عَرَضٍ طَرَأَ عَلَيْهِ العَدَمُ فَهُوَ حَادِثٌ قَطْعًا.',
          'كُلُّ جَوْهَرٍ لَازَمَ الأَعْرَاضَ الحَادِثَةَ فَهُوَ حَادِثٌ مِثْلُهَا.',
          'النَّتِيْجَةُ: العَالَمُ كُلُّهُ حَادِثٌ وَيَحْتَاجُ إِلَى صَانِعٍ قَدِيْمٍ هُوَ اللهُ.',
        ],
        bulletPointsMalay: [
          'Setiap sifat A\'rad mengalami perubahan wujud dan hilang, maka ia pasti bersifat baharu.',
          'Setiap jisim/Jawhar sentiasa berhimpun dengan A\'rad yang baharu, maka jisim juga bersifat baharu.',
          'Kesimpulan mantik: Seluruh alam bersifat baharu (hadith) dan berhajat kepada Allah Yang Maha Qadim.',
        ],
      },
    ],
    evidences: [
      {
        id: 't7-ev-1',
        type: 'quran',
        arabicText:
          '﴿قُلْ أَرَأَيْتُمْ إِن جَعَلَ اللَّهُ عَلَيْكُمُ اللَّيْلَ سَرْمَدًا إِلَىٰ يَوْمِ الْقِيَامَةِ مَنْ إِلَٰهٌ غَيْرُ اللَّهِ يَأْتِيكُم بِضِيَاءٍ ۖ أَفَلَا تَسْمَعُونَ﴾',
        sourceArabic: 'سُوْرَةُ القَصَصِ ٢٨:٧١',
        sourceMalay: 'Surah Al-Qasas 28:71',
        malayTranslation:
          'Katakanlah: Bagaimana fikiran kamu jika Allah menjadikan malam kepada kamu tetap selama-lamanya hingga Hari Kiamat; tuhan manakah selain Allah yang dapat membawakan cahaya siang kepada kamu? Maka mengapa kamu tidak mahu mendengar?',
        takeawayMalay:
          'Pergantian malam dan siang merupakan contoh nyata sifat A\'rad yang berubah-ubah di alam ini serta membuktikan kekuasaan Pencipta Yang Esa.',
      },
      {
        id: 't7-ev-2',
        type: 'athar',
        arabicText:
          'زَيْدٌ مَا قَامَ وَمَا انْتَقَلْ * أَنْكَرَ سَبْعَةً بِذَا القَوْلِ بَطَلْ\nالأَعْرَاضُ وَالقَبُوْلُ وَالشَّرْطُ وَالكَلَامُ * ثُمَّ الشَّرِيْعَةُ وَالعَقْلُ وَالسَّلَامْ',
        sourceArabic: 'نَظْمُ الرَّدِّ عَلَى الفَلَاسِفَةِ فِي الجَوْهَرِ وَالعَرَضِ — ص ٣٢',
        sourceMalay: 'Syair Penolakan 7 Perkara Ahli Falsafah Mengenai Jawhar & \'Arad (m.s. 32)',
        malayTranslation:
          'Ucapan "Zaid tidak berdiri dan tidak berpindah" telah mengingkari tujuh perkara yang rosak: hakikat A\'rad, keupayaan menerima perubahan, syarat akal, susunan kalam, syariat, akal sihat dan ketenangan jiwa.',
        takeawayMalay:
          'Menolak dakwaan pelik sebahagian ahli falsafah yang menafikan sifat gerak dan diam pada jisim demi menyelamatkan teori alam qadim.',
      },
      {
        id: 't7-ev-3',
        type: 'athar',
        arabicText:
          'أَنَّهُ حَادِثٌ — وَكُلُّ حَادِثٍ فَلَا بُدَّ لَهُ مِنْ مُحْدِثٍ * فَوَجَبَ وُجُوْدُ الصَّانِعِ القَدِيْمِ',
        sourceArabic: 'خُلَاصَةُ مَبْحَثِ حُدُوْثِ العَالَمِ — ص ٣٣',
        sourceMalay: 'Rumusan Burhan Huduth al-\'Alam (m.s. 33)',
        malayTranslation:
          'Bahawa alam ini bersifat baharu, dan setiap perkara baharu pasti ada yang menjadikannya — maka wajiblah wujud Pencipta Yang Maha Qadim (Allah SWT).',
        takeawayMalay:
          'Kesimpulan utama ilmu Tauhid yang menghubungkan penyaksian alam fizikal kepada keimanan kepada Allah Wajib al-Wujud.',
      },
    ],
    glossary: [
      {
        termArabic: 'العَالَمُ',
        transliteration: 'Al-\'Alam',
        meaningMalay: 'Segala sesuatu yang wujud selain Zat Allah Taala dan sifat-sifat-Nya (Alam \'Ulwi dan Alam Sufli)',
      },
      {
        termArabic: 'الجَوْهَرُ الفَرْدُ وَالأَجْرَامُ',
        transliteration: 'Al-Jawhar & al-Ajram',
        meaningMalay: 'Jisim yang mengambil ruang dan berdiri sendiri sebagai asas binaan benda fizikal',
      },
      {
        termArabic: 'الأَعْرَاضُ',
        transliteration: 'Al-A\'rad',
        meaningMalay: 'Sifat-sifat mendatang pada jisim (seperti gerak, diam, warna, rasa) yang sentiasa berubah',
      },
      {
        termArabic: 'مُلَازِمُ الحَادِثِ حَادِثٌ',
        transliteration: 'Mulazim al-Hadith Hadith',
        meaningMalay: 'Kaedah mantik: sesuatu yang tidak terpisah daripada perkara baharu maka ia turut bersifat baharu',
      },
    ],
    practicalReflection: {
      titleMalay: 'Merasai Kehadiran Allah Melalui Kefahaman Kebaharuan Alam',
      pointsMalay: [
        'Menghargai alam ciptaan sebagai tanda nyata (ayat kauniyyah) yang membuktikan kewujudan Pencipta yang Qadim lagi Baqa\'.',
        'Menyedari sifat fana\' (sementara dan berubah-ubah) pada diri dan harta dunia supaya hati tidak terikat kepada makhluk.',
        'Berlatih menyusun hujah mudah kebaharuan alam dengan teratur sebagai persediaan menjawab soalan peperiksaan Tauhid.',
      ],
      actionPromptMalay:
        'Lukiskan atau tulis dua langkah pembuktian kebaharuan alam (A\'rad -> Jawahir -> Pencipta Qadim) menggunakan ayat sendiri.',
    },
    tutorPrompts: [
      'Apakah perbezaan antara Jawhar dengan \'Arad beserta contoh masing-masing?',
      'Terangkan bagaimana ulama Tauhid membuktikan bahawa A\'rad dan Jawahir bersifat baharu.',
      'Bantu saya ulang kaji soalan-soalan peperiksaan Maahad al-Azhar pada halaman 34–35.',
    ],
  },
];
