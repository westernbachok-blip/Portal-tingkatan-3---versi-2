import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

export const TAFSIR_NASAFI_EXERCISES_PART_1: TextbookExercise[] = [
  // Lesson 1: Muqaddimah 'Ulum al-Quran
  {
    id: 'tn-ex-1-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 1,
    questionNumber: "Pelajaran 01 · Soalan 1 ('Ulum al-Quran · m.s. 5)",
    arabicQuestion:
      'عَرِّفِ القُرْآنَ الكَرِيْمَ اصْطِلَاحًا وَاذْكُرْ أَرْبَعَةً مِنْ أَسْمَائِهِ المَشْهُوْرَةِ.',
    malayQuestion:
      'Berikan takrif al-Quran al-Karim dari segi istilah serta nyatakan empat daripada nama-nama al-Quran yang masyhur.',
    modelAnswerArabic:
      'القُرْآنُ الكَرِيْمُ: هُوَ كَلَامُ اللّٰهِ المُعْجِزُ المُنَزَّلُ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ، المَكْتُوْبُ فِي المَصَاحِفِ، المَنْقُوْلُ بِالتَّوَاتُرِ، المُتَعَبَّدُ بِتِلَاوَتِهِ، المَبْدُوْءُ بِسُوْرَةِ الفَاتِحَةِ وَالمَخْتُوْمُ بِسُوْرَةِ النَّاسِ. وَمِنْ أَسْمَائِهِ: القُرْآنُ، وَالكِتَابُ، وَالفُرْقَانُ، وَالذِّكْرُ، وَالتَّنْزِيْلُ.',
    modelAnswerMalay:
      'Al-Quran ialah kalam Allah yang bersifat mukjizat, diturunkan kepada Nabi Muhammad SAW, tertulis dalam mushaf, diriwayatkan secara mutawatir, membacanya dikira ibadah, dimulakan dengan Surah al-Fatihah dan diakhiri dengan Surah al-Nas. Empat nama masyhurnya ialah al-Quran, al-Kitab, al-Furqan dan al-Dhikr.',
    keyPoints: [
      'Kalam Allah yang mukjizat diturunkan kepada Nabi Muhammad SAW',
      'Diriwayatkan secara mutawatir & membacanya adalah ibadah',
      'Nama: al-Quran, al-Kitab, al-Furqan, al-Dhikr, al-Tanzil',
    ],
  },
  {
    id: 'tn-ex-1-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 1,
    questionNumber: 'Pelajaran 01 · Soalan 2 (Makki-Madani & Tafsir · m.s. 7–16)',
    arabicQuestion:
      'فَرِّقْ بَيْنَ المَكِّيِّ وَالمَدَنِيِّ وَبَيْنَ التَّفْسِيْرِ بِالمَأْثُوْرِ وَالتَّفْسِيْرِ بِالرَّأْيِ المَحْمُوْدِ.',
    malayQuestion:
      "Bezakan antara surah Makki dan Madani menurut takrif rajih dalam kitab, serta jelaskan perbezaan Tafsir bil-Ma'thur dan Tafsir bil-Ra'yi yang terpuji.",
    modelAnswerArabic:
      'المَكِّيُّ مَا نَزَلَ قَبْلَ الهِجْرَةِ وَلَوْ بِغَيْرِ مَكَّةَ، وَالمَدَنِيُّ مَا نَزَلَ بَعْدَ الهِجْرَةِ وَلَوْ بِمَكَّةَ. وَالتَّفْسِيْرُ بِالمَأْثُوْرِ يَعْتَمِدُ عَلَى تَفْسِيْرِ القُرْآنِ بِالقُرْآنِ وَالسُّنَّةِ وَأَقْوَالِ الصَّحَابَةِ وَالتَّابِعِيْنَ، أَمَّا التَّفْسِيْرُ بِالرَّأْيِ المَحْمُوْدِ فَهُوَ الاِجْتِهَادُ المُنْضَبِطُ بِأُصُوْلِ اللُّغَةِ العَرَبِيَّةِ وَالشَّرِيْعَةِ.',
    modelAnswerMalay:
      "Menurut takrif rajih berdasarkan zaman, ayat Makki ialah ayat yang turun sebelum Hijrah walaupun di luar Makkah, manakala Madani turun selepas Hijrah. Tafsir bil-Ma'thur berpandukan nas al-Quran, hadis, athar sahabat dan tabi'in, manakala Tafsir bil-Ra'yi yang terpuji ialah ijtihad berpandukan kaedah bahasa Arab, usul fikah dan tidak bercanggah dengan syariat.",
    keyPoints: [
      'Takrif rajih Makki/Madani berdasarkan sebelum atau selepas Hijrah',
      "Tafsir bil-Ma'thur bersumberkan Quran, Sunnah, Sahabat & Tabi'in",
      "Tafsir bil-Ra'yi Mahmud terikat dengan disiplin bahasa Arab dan syariat",
    ],
  },

  // Lesson 2: Surah Al-Naba' (78)
  {
    id: 'tn-ex-2-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 2,
    questionNumber: "Pelajaran 02 · Soalan 1 (Surah Al-Naba' · m.s. 25)",
    arabicQuestion:
      'بَيِّنْ مَعَانِي الكَلِمَاتِ الآتِيَةِ: النَّبَإِ العَظِيْمِ – مِهَادًا – أَوْتَادًا – غَسَّاقًا – أَحْقَابًا.',
    malayQuestion:
      "Terangkan maksud kalimah berikut mengikut Tafsir al-Nasafi: al-Naba' al-'Azim, Mihada, Awtada, Ghassaqa dan Ahqaba.",
    modelAnswerArabic:
      'النَّبَإِ العَظِيْمِ: القُرْآنُ أَوِ البَعْثُ بَعْدَ المَوْتِ؛ مِهَادًا: فِرَاشًا مُمَهَّدًا لِلِاسْتِقْرَارِ؛ أَوْتَادًا: تَثْبِيْتًا لِلْأَرْضِ مِنْ أَنْ تَمِيْدَ؛ غَسَّاقًا: صَدِيْدَ أَهْلِ النَّارِ وَقَيْحَهُمْ أَوِ الزَّمْهَرِيْرَ البَارِدَ؛ أَحْقَابًا: أَزْمَانًا مُتَتَابِعَةً لَا تَنْتَهِي كُلَّمَا مَضَى حُقْبٌ تَبِعَهُ آخَرُ.',
    modelAnswerMalay:
      "Al-Naba' al-'Azim: Berita besar Hari Kebangkitan atau al-Quran; Mihada: Hamparan luas yang sesuai didiami; Awtada: Pasak bumi bagi mengelakkan gegaran; Ghassaqa: Nanah penghuni neraka atau air teramat sejuk; Ahqaba: Masa berzaman-zaman yang bersambung tanpa penghujung.",
    keyPoints: [
      'Mihada = Hamparan bumi; Awtada = Gunung sebagai pasak',
      'Ghassaqa = Nanah ahli neraka / kesejukan melampau',
      'Ahqaba = Berzaman-zaman secara bersambungan bagi orang kafir',
    ],
  },
  {
    id: 'tn-ex-2-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 2,
    questionNumber: "Pelajaran 02 · Soalan 2 (Surah Al-Naba' · m.s. 26)",
    arabicQuestion:
      'مَا وَجْهُ الإِجْمَالِ ثُمَّ التَّفْصِيْلِ فِي ﴿يَا لَيْتَنِي كُنتُ تُرَابًا﴾، وَمَا السِّرُّ البَلَاغِيُّ فِي تَكْرَارِ ﴿كَلَّا سَيَعْلَمُونَ﴾؟',
    malayQuestion:
      'Mengapakah orang kafir berkata «Alangkah baiknya jika aku menjadi tanah» pada Hari Kiamat, dan apakah rahsia balaghah pengulangan «Kalla saya\'lamun»?',
    modelAnswerArabic:
      'يَتَمَنَّى الكَافِرُ أَنْ يَكُوْنَ تُرَابًا حِيْنَ يَرَى اللّٰهَ يَقْتَصُّ لِلْبَهَائِمِ بَعْضِهَا مِنْ بَعْضٍ ثُمَّ يَقُوْلُ لَهَا: «كُوْنِي تُرَابًا» فَتَصِيْرُ تُرَابًا وَتَنْجُو مِنَ النَّارِ. وَتَكْرَارُ ﴿كَلَّا سَيَعْلَمُونَ ۞ ثُمَّ كَلَّا سَيَعْلَمُونَ﴾ لِلرَّدْعِ وَالتَّوْكِيْدِ وَالْإِنْذَارِ بَعْدَ الإِنْذَارِ، وَاسْتِعْمَالُ «ثُمَّ» يُفِيْدُ أَنَّ الوَعِيْدَ الثَّانِي أَشَدُّ مِنَ الأَوَّلِ.',
    modelAnswerMalay:
      'Orang kafir berharap menjadi tanah apabila melihat Allah membalas keadilan antara haiwan yang bertanduk dan tidak bertanduk lalu memerintahkan haiwan itu menjadi tanah agar bebas daripada hisab. Manakala pengulangan «Kalla saya\'lamun» disertai huruf «thumma» memberi amaran bertingkat bahawa azab akhirat jauh lebih dahsyat.',
    keyPoints: [
      'Haiwan dijadikan tanah selepas Qisas pada Hari Kiamat',
      'Pengulangan Kalla saya\'lamun untuk penegasan dan gertakan (rad\'un wa tahdid)',
    ],
  },

  // Lesson 3: Surah Al-Nazi'at (79)
  {
    id: 'tn-ex-3-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 3,
    questionNumber: "Pelajaran 03 · Soalan 1 (Surah Al-Nazi'at · m.s. 33)",
    arabicQuestion:
      'مَنِ المَقْصُوْدُ بِـ«النَّازِعَاتِ» وَ«النَّاشِطَاتِ» فِي أَوَّلِ السُّوْرَةِ، وَبِمَ قَابَلَ فِرْعَوْنُ دَعْوَةَ مُوْسَى عَلَيْهِ السَّلَامُ؟',
    malayQuestion:
      "Siapakah yang dimaksudkan dengan al-Nazi'at dan al-Nashitat di awal Surah al-Nazi'at, serta bagaimanakah Firaun bertindak balas terhadap dakwah Nabi Musa AS?",
    modelAnswerArabic:
      'النَّازِعَاتُ هُمُ المَلَائِكَةُ الَّذِيْنَ يَنْزِعُوْنَ أَرْوَاحَ الكُفَّارِ بِشِدَّةٍ وَغَرْقًا، وَالنَّاشِطَاتُ يَسُلُّوْنَ أَرْوَاحَ المُؤْمِنِيْنَ بِرِفْقٍ وَسُهُوْلَةٍ. وَقَدْ كَذَّبَ فِرْعَوْنُ مُوْسَى وَعَصَى اللّٰهَ ثُمَّ حَشَرَ السَّحَرَةَ وَالجُنُوْدَ وَنَادَى: ﴿أَنَا رَبُّكُمُ الْأَعْلَىٰ﴾ فَأَخَذَهُ اللّٰهُ نَكَالَ الآخِرَةِ وَالأُوْلَى.',
    modelAnswerMalay:
      'Al-Nazi\'at ialah para malaikat yang mencabut nyawa orang kafir dengan keras dan mendalam, manakala al-Nashitat mencabut roh orang beriman dengan lemah lembut. Firaun mendustakan mukjizat Nabi Musa AS, menderhaka, mengumpulkan penyihir dan tenteranya lalu mengisytiharkan «Akulah tuhanmu yang tertinggi», sehingga Allah menimpakan hukuman pengajaran di dunia (lemas) dan di akhirat (neraka).',
    keyPoints: [
      'Malaikat al-Nazi\'at (roh kafir) vs al-Nashitat (roh mukmin)',
      'Firaun sombong dengan mengaku tuhan tertinggi lalu dihukum Nakal al-Akhirah wal-Ula',
    ],
  },
  {
    id: 'tn-ex-3-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 3,
    questionNumber: "Pelajaran 03 · Soalan 2 (Surah Al-Nazi'at · m.s. 34)",
    arabicQuestion:
      'مَا أَوْصَافُ الفَرِيْقَيْنِ يَوْمَ الطَّامَّةِ الكُبْرَى فِي الآيَاتِ (٣٧–٤١)؟',
    malayQuestion:
      'Apakah sifat dua golongan manusia pada Hari al-Tammah al-Kubra dan balasan masing-masing sebagaimana disebut dalam ayat 37–41?',
    modelAnswerArabic:
      'الفَرِيْقُ الأَوَّلُ: مَنْ طَغَى وَتَجَاوَزَ الحَدَّ وَآثَرَ الحَيَاةَ الدُّنْيَا عَلَى الآخِرَةِ فَمَأْوَاهُ الجَحِيْمُ؛ وَالفَرِيْقُ الثَّانِي: مَنْ خَافَ مَقَامَ رَبِّهِ وَنَهَى النَّفْسَ عَنِ الهَوَى وَالمَعَاصِي فَمَأْوَاهُ الجَنَّةُ.',
    modelAnswerMalay:
      'Golongan pertama ialah orang yang melampaui batas (tagha) dan lebih mengutamakan kemewahan dunia berbanding akhirat, maka tempat kembalinya ialah neraka Jahim. Golongan kedua ialah orang yang takut akan kebesaran Tuhannya dan menahan hawa nafsu daripada maksiat, maka syurgalah tempat tinggalnya.',
    keyPoints: [
      'Tagha + mengutamakan dunia -> Neraka Jahim',
      'Takut berdiri di hadapan Allah + mengekang hawa nafsu -> Syurga',
    ],
  },

  // Lesson 4: Surah 'Abasa (80)
  {
    id: 'tn-ex-4-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 4,
    questionNumber: "Pelajaran 04 · Soalan 1 (Surah 'Abasa · m.s. 39)",
    arabicQuestion:
      'مَنْ هُوَ الأَعْمَى الَّذِي نَزَلَتْ فِيْهِ ﴿عَبَسَ وَتَوَلَّىٰ﴾، وَمَا السِّرُّ البَلَاغِيُّ فِي الِالْتِفَاتِ مِنْ الغَيْبَةِ إِلَى الخِطَابِ؟',
    malayQuestion:
      "Siapakah lelaki buta yang disebut dalam ayat awal Surah 'Abasa, dan apakah rahsia balaghah perubahan kata ganti (Iltifat) daripada ghaib kepada mukhatab?",
    modelAnswerArabic:
      'هُوَ الصَّحَابِيُّ الجَلِيْلُ عَبْدُ اللّٰهِ بْنُ أُمِّ مَكْتُوْمٍ رَضِيَ اللّٰهُ عَنْهُ. وَالِالْتِفَاتُ مِنْ ضَمِيْرِ الغَيْبَةِ (عَبَسَ وَتَوَلَّىٰ) إِلَى الخِطَابِ (وَمَا يُدْرِيكَ لَعَلَّهُ يَزَّكَّىٰ) تَلَطُّفٌ وَتَكْرِيْمٌ لِلنَّبِيِّ ﷺ لِتَخْفِيْفِ حِدَّةِ العِتَابِ ثُمَّ تَأْنِيْسِهِ بِالمُوَاجَهَةِ.',
    modelAnswerMalay:
      'Beliau ialah sahabat mulia Abdullah bin Ummi Maktum RA. Rahsia Iltifat daripada ganti nama ketiga («\'abasa wa tawalla») kepada ganti nama kedua («wa ma yudrika») ialah adab teguran lembut daripada Allah untuk memelihara kemuliaan hati Nabi SAW sambil memberi kesedaran bahawa keikhlasan seorang mukmin jauh lebih utama daripada pembesar Quraisy yang angkuh.',
    keyPoints: [
      'Abdullah bin Ummi Maktum RA',
      'Iltifat daripada ghaib ke mukhatab sebagai teguran penuh kasih sayang dan pemuliaan',
    ],
  },
  {
    id: 'tn-ex-4-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 4,
    questionNumber: "Pelajaran 04 · Soalan 2 (Surah 'Abasa · m.s. 40)",
    arabicQuestion:
      'اشْرَحِ المَعَانِي الآتِيَةَ: السَّفَرَةِ – أَبًّا – الصَّاخَّةُ – مُسْفِرَةٌ – قَتَرَةٌ.',
    malayQuestion:
      'Huraikan makna kalimah berikut: al-Safarah, Abba, al-Sakhkhah, Musfirah dan Qatarah.',
    modelAnswerArabic:
      'السَّفَرَةِ: المَلَائِكَةُ الكُتَّابُ السُّفَرَاءُ بَيْنَ اللّٰهِ وَرُسُلِهِ؛ أَبًّا: مَا تَرْعَاهُ البَهَائِمُ مِنْ كَلَإٍ وَتِبْنٍ؛ الصَّاخَّةُ: الصَّيْحَةُ الشَّدِيْدَةُ الَّتِي تَصُخُّ الآذَانَ (النَّفْخَةُ الثَّانِيَةُ)؛ مُسْفِرَةٌ: مُشْرِقَةٌ مُضِيْئَةٌ بِالبِشْرِ؛ قَتَرَةٌ: ظُلْمَةٌ وَسَوَادُ ذُلٍّ وَكَآبَةٍ.',
    modelAnswerMalay:
      'Al-Safarah: Malaikat pencatat atau duta pembawa wahyu; Abba: Rumput dan tanaman makanan ternakan; al-Sakhkhah: Tiupan sangkakala yang memekakkan telinga; Musfirah: Wajah berseri-seri bercahaya; Qatarah: Kesuraman hitam legam akibat hina dan dukacita.',
    keyPoints: [
      'Safarah = Malaikat pembawa wahyu; Abba = Tumbuhan makanan ternakan',
      'Al-Sakhkhah = Tiupan sangkakala Kiamat; Musfirah vs Qatarah (wajah ahli syurga vs neraka)',
    ],
  },

  // Lesson 5: Surah Al-Takwir (81)
  {
    id: 'tn-ex-5-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 5,
    questionNumber: 'Pelajaran 05 · Soalan 1 (Surah Al-Takwir · m.s. 45)',
    arabicQuestion:
      'اذْكُرْ خَمْسًا مِنَ الأَحْدَاثِ الكَوْنِيَّةِ يَوْمَ القِيَامَةِ فِي مُسْتَهَلِّ سُوْرَةِ التَّكْوِيْرِ، وَمَا جَوَابُ «إِذَا»؟',
    malayQuestion:
      'Senaraikan lima peristiwa dahsyat perubahan kosmos di permulaan Surah al-Takwir serta nyatakan apakah ayat jawapan bagi syarat «Idha» (ayat 14).',
    modelAnswerArabic:
      '(١) كُوِّرَتِ الشَّمْسُ وَذَهَبَ ضَوْؤُهَا؛ (٢) انْكَدَرَتِ النُّجُوْمُ وَتَسَاقَطَتْ؛ (٣) سُيِّرَتِ الجِبَالُ عَنِ الأَرْضِ فَصَارَتْ هَبَاءً؛ (٤) عُطِّلَتِ العِشَارُ النَّفِيْسَةُ؛ (٥) سُجِّرَتِ البِحَارُ وَأُضْرِمَتْ نَارًا. وَجَوَابُ الشَّرْطِ هُوَ قَوْلُهُ تَعَالَى: ﴿عَلِمَتْ نَفْسٌ مَّا أَحْضَرَتْ﴾.',
    modelAnswerMalay:
      'Lima peristiwa tersebut ialah: (1) Matahari digulung lalu padam cahayanya; (2) Bintang berguguran dan kelam; (3) Gunung-ganang diterbangkan; (4) Unta bunting sepuluh bulan yang paling disayangi dibiarkan terbiar; (5) Lautan meluap dan menyala menjadi api. Jawapan bagi kesemua 12 syarat «Idha» itu ialah ayat 14: «Maka setiap jiwa akan mengetahui segala amal yang telah dibawanya».',
    keyPoints: [
      'Matahari digulung (kuwwirat), bintang gugur (inkadarat), gunung hilang (suyyirat), unta dibiar (\'uttilat), laut dinyalakan (sujjirat)',
      'Jawab syart berada pada ayat 14: \'Alimat nafsun ma ahdarat',
    ],
  },
  {
    id: 'tn-ex-5-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 5,
    questionNumber: 'Pelajaran 05 · Soalan 2 (Surah Al-Takwir · m.s. 46)',
    arabicQuestion:
      'بِمَ وَصَفَ اللّٰهُ جِبْرِيْلَ عَلَيْهِ السَّلَامُ فِي سُوْرَةِ التَّكْوِيْرِ، وَمَا مَعْنَى ﴿بِأَيِّ ذَنبٍ قُتِلَتْ﴾؟',
    malayQuestion:
      'Apakah sifat-sifat keagungan Malaikat Jibril AS dalam Surah al-Takwir (19–21), dan apakah pengajaran soalan kepada bayi perempuan yang ditanam hidup-hidup («al-maw\'udah»)?',
    modelAnswerArabic:
      'وَصَفَ اللّٰهُ جِبْرِيْلَ بِأَنَّهُ رَسُوْلٌ كَرِيْمٌ، ذُو قُوَّةٍ عَظِيْمَةٍ، مَكِيْنٌ (ذُو مَكَانَةٍ وَقُرْبٍ عِنْدَ ذِي العَرْشِ)، مُطَاعٌ فِي المَلَإِ الأَعْلَى، أَمِيْنٌ عَلَى الوَحْيِ. وَسُؤَالُ المَوْؤُوْدَةِ ﴿بِأَيِّ ذَنبٍ قُتِلَتْ﴾ تَبْكِيْتٌ وَتَوْبِيْخٌ لِقَاتِلِهَا الجَاهِلِيِّ بِغَيْرِ حَقٍّ.',
    modelAnswerMalay:
      'Jibril AS disifatkan sebagai pesuruh mulia, memiliki kekuatan luar biasa, kedudukan tinggi di sisi Pemilik Arasy, ditaati para malaikat lain dan sangat amanah memelihara wahyu. Manakala pertanyaan «kerana dosa apakah dia dibunuh» kepada bayi perempuan (al-maw\'udah) ialah kecaman keras terhadap kezaliman pembunuh anak di zaman jahiliah.',
    keyPoints: [
      'Jibril: Rasulin Karim, Dhi quwwatin, Makin, Muta\', Amin',
      'Pembelaan hak hidup anak perempuan terhadap tradisi kejam jahiliah',
    ],
  },

  // Lesson 6: Surah Al-Infitar (82)
  {
    id: 'tn-ex-6-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 6,
    questionNumber: 'Pelajaran 06 · Soalan 1 (Surah Al-Infitar · m.s. 49)',
    arabicQuestion:
      'مَا المَقْصُوْدُ بِقَوْلِهِ تَعَالَى: ﴿يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ﴾، وَمَا السِّرُّ البَلَاغِيُّ فِي ذِكْرِ وَصْفِ «الكَرِيْمِ»؟',
    malayQuestion:
      'Jelaskan maksud ayat 6 Surah al-Infitar dan rahsia balaghah pemilihan sifat Allah «al-Karim» dalam soalan teguran tersebut.',
    modelAnswerArabic:
      'المَعْنَى: أَيُّ شَيْءٍ خَدَعَكَ وَجَرَّأَكَ عَلَى عِصْيَانِ رَبِّكَ المُنْعِمِ الَّذِي خَلَقَكَ فَسَوَّاكَ فِي أَحْسَنِ تَقْوِيْمٍ؟ وَذِكْرُ وَصْفِ «الكَرِيْمِ» تَنْبِيْهٌ لِلْعَبْدِ على أَنَّ كَرَمَ اللّٰهِ وَحِلْمَهُ وَإِمْهَالَهُ لَا يَنْبَغِي أَنْ يُتَّخَذَ ذَرِيْعَةً لِلْجُرْأَةِ عَلَى المَعْصِيَةِ بَلْ لِزِيَادَةِ الشُّكْرِ وَالحَيَاءِ.',
    modelAnswerMalay:
      'Ayat tersebut menegur insan kafir atau derhaka yang terpedaya sehingga berani mengkufuri Allah sedangkan Dia yang mencipta dan menyusun anggota tubuh dengan seimbang. Pemilihan sifat «al-Karim» mendidik bahawa kemurahan dan kesabaran Allah menangguhkan azab tidak patut memperdaya manusia untuk terus lalai, malah patut menumbuhkan rasa malu dan syukur.',
    keyPoints: [
      'Teguran ke atas insan yang lupa diri terhadap nikmat penciptaan dan imbangan tubuh',
      'Kemurahan Allah (al-Karim) menuntut syukur, bukannya diambil kesempatan untuk bermaksiat',
    ],
  },
  {
    id: 'tn-ex-6-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 6,
    questionNumber: 'Pelajaran 06 · Soalan 2 (Surah Al-Infitar · m.s. 50)',
    arabicQuestion:
      'مَنْ هُمُ الكِرَامُ الكَاتِبُوْنَ وَمَا وَظِيْفَتُهُمْ، وَما مَصِيْرُ الأَبْرَارِ وَالفُجَّارِ فِي الآيَاتِ (١٣–١٩)؟',
    malayQuestion:
      'Siapakah malaikat Kiraman Katibin dan apakah tugas mereka, serta nyatakan nasib al-Abrar dan al-Fujjar pada Hari Pembalasan.',
    modelAnswerArabic:
      'الكِرَامُ الكَاتِبُوْنَ مَلَائِكَةٌ حَفَظَةٌ مُكَلَّفُوْنَ بِإِحْصَاءِ جَمِيْعِ أَقْوَالِ العَبْدِ وَأَفْعَالِهِ لَا يَغْفُلُوْنَ عَنْ شَيْءٍ. وَمَصِيْرُ الأَبْرَارِ الصَّادِقِيْنَ فِي نَعِيْمِ الجَنَّةِ، أَمَّا الفُجَّارُ الكَفَرَةُ فَفِي نَارِ الجَحِيْمِ يَوْمَ لَا تَمْلِكُ نَفْسٌ لِنَفْسٍ شَيْئًا وَالأَمْرُ يَوْمَئِذٍ لِلّٰهِ.',
    modelAnswerMalay:
      'Kiraman Katibin ialah para malaikat mulia yang sentiasa mengawasi dan menulis segala amalan serta ucapan manusia tanpa tertinggal. Pada Hari Pembalasan ketika tiada sesiapa dapat menolong sesiapa pun, al-Abrar ditempatkan di syurga Na\'im manakala al-Fujjar dihumban ke dalam api Jahim.',
    keyPoints: [
      'Malaikat Kiraman Katibin mencatat semua amalan baik dan buruk secara teliti',
      'Al-Abrar ke syurga Na\'im; al-Fujjar ke neraka Jahim dan segala urusan milik Allah semata-mata',
    ],
  },

  // Lesson 7: Surah Al-Mutaffifin (83)
  {
    id: 'tn-ex-7-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 7,
    questionNumber: 'Pelajaran 07 · Soalan 1 (Surah Al-Mutaffifin · m.s. 55)',
    arabicQuestion:
      'مَنِ هُمُ المُطَفِّفُوْنَ، وَمَا مَعْنَى «الرَّانِ» فِي قَوْلِهِ تَعَالَى: ﴿كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم مَّا كَانُوا يَكْسِبُونَ﴾؟',
    malayQuestion:
      "Siapakah yang digelar al-Mutaffifin di awal surah, dan apakah maksud «rana 'ala qulubihim» menurut huraian Tafsir al-Nasafi?",
    modelAnswerArabic:
      'المُطَفِّفُوْنَ هُمُ الَّذِيْنَ يَبْخَسُوْنَ النَّاسَ فِي الكَيْلِ وَالوَزْنِ عِنْدَ البَيْعِ وَيَسْتَوْفُوْنَ حَقَّهُمْ كَامِلًا عِنْدَ الشِّرَاءِ. وَ«الرَّانُ» هُوَ الغِطَاءُ وَالصَّدَأُ الَّذِي يَغْشَى القَلْبَ وَيُسَوِّدُهُ بِسَبَبِ تَرَاكُمِ الذُّنُوْبِ وَالمَعَاصِي حَتَّى يَعْمَى عَنِ الحَقِّ.',
    modelAnswerMalay:
      'Al-Mutaffifin ialah peniaga yang menuntut sukatan dan timbangan penuh apabila membeli untuk diri sendiri, tetapi mengurangkannya dengan curang apabila menyukat atau menimbang untuk orang lain. Manakala «al-ran» ialah selaput karat gelap yang menyelimuti hati akibat dosa bertimbun sehingga hati tidak lagi menerima kebenaran wahyu.',
    keyPoints: [
      'Curang sukatan/timbangan: minta penuh untuk diri, kurangkan untuk pelanggan',
      'Al-Ran: karat hati akibat dosa bertimbun-timbun',
    ],
  },
  {
    id: 'tn-ex-7-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 7,
    questionNumber: 'Pelajaran 07 · Soalan 2 (Surah Al-Mutaffifin · m.s. 56–57)',
    arabicQuestion:
      'فَرِّقْ بَيْنَ «سِجِّيْنٍ» وَ«عِلِّيِّيْنَ»، وَبَيِّنْ جَزَاءَ سُخْرِيَةِ المُجْرِمِيْنَ بِالمُؤْمِنِيْنَ فِي الآخِرَةِ.',
    malayQuestion:
      "Bezakan antara Sijjin dan 'Illiyyin, serta nyatakan bagaimana balasan setimpal terhadap ejekan golongan kafir di akhirat.",
    modelAnswerArabic:
      'سِجِّيْنٌ: مَوْضِعٌ سُفْلِيٌّ ضَيِّقٌ تَحْتَ الأَرْضِ السَّابِعَةِ تُكْتَبُ فِيْهِ أَعْمَالُ الفُجَّارِ؛ أَمَّا عِلِّيُّوْنَ فَهُوَ مَقَامٌ عَالٍ فِي السَّمَاءِ السَّابِعَةِ عِنْدَ سِدْرَةِ المُنْتَهَى يُرْفَعُ فِيْهِ كِتَابُ الأَبْرَارِ. وَجَزَاءُ اسْتِهْزَاءِ الكُفَّارِ بِالمُؤْمِنِيْنَ فِي الدُّنْيَا أَنْ يَضْحَكَ المُؤْمِنُوْنَ مِنْهُمْ فِي الآخِرَةِ عَلَى الأَرَائِكِ يَنْظُرُوْنَ.',
    modelAnswerMalay:
      'Sijjin ialah tempat sempit paling bawah tempat penyimpanan catatan amal orang derhaka, sedangkan \'Illiyyin ialah darjat tertinggi di langit ketujuh bagi catatan amal golongan berbakti. Sebagai balasan setimpal atas ejekan dan gelak tawa kaum kafir di dunia, orang beriman pula tertawa gembira memandang mereka dari atas pelamin syurga.',
    keyPoints: [
      'Sijjin = kitab/tempat bawah golongan fujjar; \'Illiyyin = darjat tinggi catatan al-Abrar',
      'Penukaran keadaan: orang beriman yang dahulu diejek kini tertawa bahagia di atas pelamin syurga',
    ],
  },

  // Lesson 8: Surah Al-Inshiqaq (84)
  {
    id: 'tn-ex-8-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 8,
    questionNumber: 'Pelajaran 08 · Soalan 1 (Surah Al-Inshiqaq · m.s. 61)',
    arabicQuestion:
      'قَارِنْ بَيْنَ حَالِ مَنْ أُوْتِيَ كِتَابَهُ بِيَمِيْنِهِ وَحَالِ مَنْ أُوْتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ فِي سُوْرَةِ الانْشِقَاقِ.',
    malayQuestion:
      'Bandingkan keadaan penerima buku catatan amal dengan tangan kanan dan penerima catatan amal dari belakang punggung dalam Surah al-Inshiqaq.',
    modelAnswerArabic:
      'مَنْ أُوْتِيَ كِتَابَهُ بِيَمِيْنِهِ فَسَوْفَ يُحَاسَبُ حِسَابًا يَسِيْرًا (أَيِ العَرْضُ دُوْنَ مُنَاقَشَةٍ) وَيَنْقَلِبُ إِلَى أَهْلِهِ فِي الجَنَّةِ مَسْرُوْرًا؛ وَأَمَّا مَنْ أُوْتِيَ كِتَابَهُ وَرَاءَ ظَهْرِهِ فَسَوْفَ يَدْعُو ثُبُوْرًا (هَلَاكًا) وَيَصْلَى سَعِيْرًا لِأَنَّهُ كَانَ فِي أَهْلِهِ مَسْرُوْرًا بِالكُفْرِ.',
    modelAnswerMalay:
      'Orang yang menerima catatan di tangan kanan akan dihisab dengan hisab mudah (sekadar diperlihatkan amalannya lalu diampunkan) dan kembali ke pangkuan keluarganya di syurga dengan penuh sukacita. Sebaliknya yang menerima di belakang punggung akan menjerit memanggil kebinasaan lalu dicampak ke neraka Sa\'ir kerana dahulunya leka bergembira di dunia tanpa mengingati hari pertemuan Tuhan.',
    keyPoints: [
      'Tangan kanan: Hisaban Yasira & kembali gembira kepada keluarga di syurga',
      'Belakang punggung: Memanggil kebinasaan (thubura) & dibakar neraka Sa\'ir',
    ],
  },
  {
    id: 'tn-ex-8-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 8,
    questionNumber: 'Pelajaran 08 · Soalan 2 (Surah Al-Inshiqaq · m.s. 62)',
    arabicQuestion:
      'مَا مَعْنَى ﴿لَتَرْكَبُنَّ طَبَقًا عَن طَبَقٍ﴾ وَ﴿أَجْرٌ غَيْرُ مَمْنُونٍ﴾؟',
    malayQuestion:
      'Jelaskan maksud ayat 19 («Latarkabunna tabaqan \'an tabaq») dan penutup surah («ajrun ghayru mamnun»).',
    modelAnswerArabic:
      'لَتَرْكَبُنَّ طَبَقًا عَنْ طَبَقٍ: أَيْ لَتَنْتَقِلُنَّ حَالًا بَعْدَ حَالٍ وَطَوْرًا بَعْدَ طَوْرٍ، مِنَ النُّطْفَةِ إِلَى الشَّبَابِ فَالْمَوْتِ فَالْبَعْثِ وَالْحِسَابِ؛ وَ«أَجْرٌ غَيْرُ مَمْنُونٍ» أَيْ ثَوَابٌ دَائِمٌ غَيْرُ مَقْطُوْعٍ وَلَا مَنْقُوْصٍ.',
    modelAnswerMalay:
      'Latarkabunna tabaqan \'an tabaq bermaksud manusia pasti melalui fasa demi fasa kehidupan daripada setitis air mani, kanak-kanak, dewasa, mati, kubur hingga kebangkitan. Ajrun ghayru mamnun pula bermaksud pahala kekal abadi yang tidak akan putus buat selama-lamanya.',
    keyPoints: [
      'Tabaqan \'an tabaq = Peringkat demi peringkat kehidupan dunia hingga akhirat',
      'Ghayru mamnun = Tidak terputus dan sentiasa berterusan',
    ],
  },

  // Lesson 9: Surah Al-Buruj (85)
  {
    id: 'tn-ex-9-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 9,
    questionNumber: 'Pelajaran 09 · Soalan 1 (Surah Al-Buruj · m.s. 68)',
    arabicQuestion:
      'مَنْ هُمْ أَصْحَابُ الأُخْدُوْدِ، وَمَا الدَّلَالَةُ فِي قَوْلِهِ تَعَالَى: ﴿وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ﴾؟',
    malayQuestion:
      'Siapakah Ashab al-Ukhdud yang dirakamkan dalam Surah al-Buruj dan apakah ancaman yang tersirat pada firman Allah «Allah Maha Menyaksikan segala sesuatu»?',
    modelAnswerArabic:
      'هُمْ قَوْمٌ كَفَرَةٌ بِنَجْرَانَ (مِنْهُمْ ذُوْ نُوَاسٍ) حَفَرُوْا أُخْدُوْدًا وَأَضْرَمُوْا فِيْهِ النَّارَ وَأَلْقَوْا فِيْهِ المُؤْمِنِيْنَ المُوَحِّدِيْنَ لِإِكْرَاهِهِمْ عَلَى الرِّدَّةِ؛ وَفِي ﴿وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ﴾ وَعِيْدٌ لِلظَّالِمِيْنَ وَتَسْلِيَةٌ لِلْمُؤْمِنِيْنَ بِأَنَّ اللّٰهَ مُطَّلِعٌ عَلَى جَرِيْمَتِهِمْ وَسَيُجَازِيْهِمْ.',
    modelAnswerMalay:
      'Ashab al-Ukhdud ialah raja zalim dan pengikutnya (di Najran, Yaman) yang menggali parit besar berisi api menyala lalu mencampakkan orang beriman termasuk seorang ibu dan bayinya yang enggan murtad. Penegasan Allah Maha Menyaksikan mengandungi amaran keras terhadap penindas dan penenang hati bagi kaum beriman bahawa pengorbanan mereka tidak sia-sia.',
    keyPoints: [
      'Kisah penggalian parit api menyeksa orang beriman di Najran (hadis pemuda & rahib)',
      'Allah Maha Menyaksikan memberi amaran azab jika tidak bertaubat & janji syurga buat mukminin',
    ],
  },
  {
    id: 'tn-ex-9-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 9,
    questionNumber: 'Pelajaran 09 · Soalan 2 (Surah Al-Buruj · m.s. 69)',
    arabicQuestion:
      'ما مَعْنَى ﴿إِنَّ بَطْشَ رَبِّكَ لَشَدِيدٌ﴾، وَمَا الحِكْمَةُ مِنْ ذِكْرِ اللَّوْحِ المَحْفُوْظِ فِي خِتَامِ السُّوْرَةِ؟',
    malayQuestion:
      'Apakah maksud «Inna batsya Rabbika lasyadid» dan apakah hikmah menyebut kemuliaan al-Quran yang terpelihara dalam Lawh Mahfuz di penghujung surah?',
    modelAnswerArabic:
      'بَطْشُ اللّٰهِ هُوَ أَخْذُهُ الجَبَابِرَةَ وَالظَّلَمَةَ بِالعَذَابِ الأَلِيْمِ كَفِرْعَوْنَ وَثَمُوْدَ؛ وَذِكْرُ اللَّوْحِ المَحْفُوْظِ يُثْبِتُ أَنَّ القُرْآنَ كِتَابٌ عَظِيْمٌ مَحْفُوْظٌ مِنَ التَّغْيِيْرِ وَالتَّبْدِيْلِ وَيُطَمْئِنُ المُؤْمِنِيْنَ أَنَّ وَعْدَ اللّٰهِ حَقٌّ ثَابِتٌ.',
    modelAnswerMalay:
      'Batsy Allah ialah tindakan pembalasan-Nya yang amat dahsyat terhadap penguasa zalim seperti Firaun dan kaum Thamud. Penegasan al-Quran terpelihara dalam Lawh Mahfuz membuktikan kesucian wahyu daripada penyelewengan serta menjamin kebenaran janji Allah kepada hamba-Nya yang sabar.',
    keyPoints: [
      'Seksaan keras ke atas penindas yang zalim sebagaimana Firaun dan Thamud',
      'Jaminan pemeliharaan al-Quran dalam Lawh Mahfuz daripada sebarang tokok tambah',
    ],
  },

  // Lesson 10: Surah Al-Tariq (86)
  {
    id: 'tn-ex-10-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 10,
    questionNumber: 'Pelajaran 10 · Soalan 1 (Surah Al-Tariq · m.s. 72)',
    arabicQuestion:
      'مَا المُرَادُ بِـ«النَّجْمُ الثَّاقِبُ» وَ«إِن كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ»؟',
    malayQuestion:
      'Apakah maksud «al-Najm al-Thaqib» dan huraikan penegasan jawapan sumpah pada ayat 4 Surah al-Tariq.',
    modelAnswerArabic:
      'النَّجْمُ الثَّاقِبُ هُوَ الكَوْكَبُ المُضِيْءُ الَّذِي يَثْقُبُ الظَّلَامَ بِضَوْئِهِ (وَقِيْلَ زُحَلُ أَوِ الثُّرَيَّا). وَجَوَابُ القَسَمِ ﴿إِن كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ﴾ أَيْ مَا مِنْ نَفْسٍ إِلَّا عَلَيْهَا مَلَكٌ رَقِيْبٌ يَحْفَظُ أَعْمَالَهَا وَأَقْوَالَهَا لِيَوْمِ الحِسَابِ.',
    modelAnswerMalay:
      'Al-Najm al-Thaqib ialah bintang terang benderang yang sinarnya menembusi kegelapan malam. Jawapan sumpahnya pada ayat 4 menegaskan bahawa tiada satu jiwa pun melainkan ada malaikat pengawas yang memelihara dan mencatat seluruh amalan serta rezekinya sehingga ke Hari Pembalasan.',
    keyPoints: [
      'Al-Tariq / al-Najm al-Thaqib = Bintang malam yang bercahaya menembusi gelap',
      'In (nafi) ... lamma (illa) = Penegasan setiap jiwa diawasi malaikat pencatat amal',
    ],
  },
  {
    id: 'tn-ex-10-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 10,
    questionNumber: 'Pelajaran 10 · Soalan 2 (Surah Al-Tariq · m.s. 73)',
    arabicQuestion:
      'كَيْفَ اسْتَدَلَّتِ السُّوْرَةُ عَلَى إِمْكَانِ البَعْثِ، وَمَا مَعْنَى ﴿إِنَّهُ لَقَوْلٌ فَصْلٌ ۞ وَمَا هُوَ بِالْهَزْلِ﴾؟',
    malayQuestion:
      'Bagaimanakah Surah al-Tariq berhujah tentang kepastian Hari Kebangkitan melalui asal penciptaan insan, dan apakah makna al-Quran sebagai Qawl Fasl?',
    modelAnswerArabic:
      'اِسْتَدَلَّ بِأَنَّ القَادِرَ عَلَى إِنْشَاءِ الإِنْسَانِ أَوَّلَ مَرَّةٍ مِنْ مَاءٍ دَافِقٍ يَخْرُجُ مِنْ بَيْنِ الصُّلْبِ وَالتَّرَائِبِ أَقْدَرُ عَلَى إِعَادَتِهِ (الرَّجْعِ) يَوْمَ تُبْلَى السَّرَائِرُ. وَالقُرْآنُ «قَوْلٌ فَصْلٌ» أَيْ يَفْصِلُ بَيْنَ الحَقِّ وَالبَاطِلِ، جِدٌّ خَالٍ مِنَ الهَزْلِ وَاللَّعِبِ.',
    modelAnswerMalay:
      'Tuhan yang berkuasa mencipta manusia buat kali pertama daripada air terpancar yang keluar di antara tulang belakang lelaki dan tulang dada perempuan jauh lebih berkuasa menghidupkan semula manusia (al-raj\') pada hari dibongkar segala rahsia hati (al-sara\'ir). Al-Quran ialah kata pemutus antara kebenaran dan kebatilan serta bukan gurauan main-main.',
    keyPoints: [
      'Dalil I\'adah daripada permulaan penciptaan manusia (ma\' dafiq, sulbi & tara\'ib)',
      'Qawl Fasl = Pemisah kebenaran & kebatilan, bukan senda gurau',
    ],
  },

  // Lesson 11: Surah Al-A'la (87)
  {
    id: 'tn-ex-11-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 11,
    questionNumber: "Pelajaran 11 · Soalan 1 (Surah Al-A'la · m.s. 76–77)",
    arabicQuestion:
      'اذْكُرْ أَرْبَعَةً مِنْ صِفَاتِ اللّٰهِ فِي صَدْرِ سُوْرَةِ الأَعْلَى، وَمَا مَعْنَى قَوْلِهِ تَعَالَى: ﴿سَنُقْرِئُكَ فَلَا تَنسَىٰ﴾؟',
    malayQuestion:
      "Nyatakan empat sifat kesempurnaan Allah di awal Surah al-A'la serta jelaskan jaminan Allah kepada Nabi SAW dalam ayat 6.",
    modelAnswerArabic:
      'الصِّفَاتُ الأَرْبَعُ: الَّذِي خَلَقَ المَخْلُوْقَاتِ فَسَوَّى خَلْقَهَا، وَقَدَّرَ أَرْزَاقَهَا وَأَجَالَهَا فَهَدَى كُلَّ مَخْلُوْقٍ لِمَا يُصْلِحُهُ، وَأَخْرَجَ المَرْعَى الأخْضَرَ ثُمَّ جَعَلَهُ غُثَاءً أَحْوَى. وَ﴿سَنُقْرِئُكَ فَلَا تَنسَىٰ﴾ بِشَارَةٌ لِلنَّبِيِّ ﷺ بِحِفْظِ الوَحْيِ فِي صَدْرِهِ مَعَ رَفْعِ العَجَلَةِ وَالمَشَقَّةِ.',
    modelAnswerMalay:
      'Empat sifat tersebut ialah: (1) Mencipta sekalian makhluk lalu menyempurnakan bentuknya; (2) Menetapkan sukatan takdir lalu memberi hidayah kepada tugas masing-masing; (3) Menumbuhkan padang rumput hijau; (4) Menjadikannya kering kehitaman. Ayat 6 ialah jaminan Allah untuk memudahkan Nabi SAW menghafal al-Quran tanpa lupa sedikit pun selain apa yang Allah kehendaki untuk dimansukhkan.',
    keyPoints: [
      'Khalaqa fasawwa, Qaddara fahada, Akhrajal mar\'a -> ghutha\'an ahwa',
      'Jaminan mukjizat hafazan al-Quran dalam dada Rasulullah SAW',
    ],
  },
  {
    id: 'tn-ex-11-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 11,
    questionNumber: "Pelajaran 11 · Soalan 2 (Surah Al-A'la · m.s. 78)",
    arabicQuestion:
      'مَنِ الَّذِي يَنْتَفِعُ بِالتَّذْكِيْرِ وَمَنِ الَّذِي يَتَجَنَّبُهُ، وَبِمَ تَزَكَّى المُفْلِحُ فِي خِتَامِ السُّوْرَةِ؟',
    malayQuestion:
      'Siapakah yang mendapat manfaat daripada peringatan wahyu dan apakah ciri kejayaan sejati yang terkandung dalam suhuf Nabi Ibrahim AS dan Nabi Musa AS?',
    modelAnswerArabic:
      'يَتَذَكَّرُ وَيَنْتَفِعُ مَنْ يَخْشَى اللّٰهَ تَعَالَى، وَيَتَجَنَّبُهَا الأَشْقَى الكَافِرُ الَّذِي يَصْلَى النَّارَ الكُبْرَى. وَقَدْ أَفْلَحَ مَنْ تَزَكَّى (طَهَّرَ نَفْسَهُ مِنَ الشِّرْكِ وَأَخْرَجَ الزَّكَاةَ)، وَذَكَرَ اسْمَ رَبِّهِ، فَصَلَّى الصَّلَوَاتِ المَفْرُوْضَةَ — وَهٰذِهِ أُصُوْلٌ ثَابِتَةٌ فِي صُحُفِ إِبْرَاهِيْمَ وَمُوْسَى عَلَيْهِمَا السَّلَامُ.',
    modelAnswerMalay:
      'Orang yang takut kepada Allah akan mengambil pengajaran, sedangkan orang paling celaka menjauhinya lalu terseksa di neraka (hidup tidak dan mati pun tidak). Kejayaan abadi ialah bagi mereka yang menyucikan diri daripada syirik dan kekotoran jiwa (tazakka), mengingati nama Tuhannya serta mendirikan solat — prinsip suci yang diwarisi sejak suhuf Ibrahim dan Musa AS.',
    keyPoints: [
      'Orang bertakwa mengambil manfaat; asyqa menolak peringatan lalu azab berterusan',
      'Tiga kunci kejayaan: Tazkiyah jiwa/zakat, zikrullah dan solat',
    ],
  },

  // Lesson 12: Surah Al-Ghashiyah (88)
  {
    id: 'tn-ex-12-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 12,
    questionNumber: 'Pelajaran 12 · Soalan 1 (Surah Al-Ghashiyah · m.s. 82–83)',
    arabicQuestion:
      'وَازِنْ بَيْنَ «وُجُوْهٌ يَوْمَئِذٍ خَاشِعَةٌ» وَ«وُجُوْهٌ يَوْمَئِذٍ نَاعِمَةٌ» مِنْ حَيْثُ المَآلُ وَالطَّعَامُ وَالمَسْكَنُ.',
    malayQuestion:
      'Bandingkan keadaan wajah ahli neraka (khashi\'ah) dengan wajah ahli syurga (na\'imah) dalam Surah al-Ghashiyah daripada sudut minuman, makanan dan tempat tinggal.',
    modelAnswerArabic:
      'أَهْلُ النَّارِ: وُجُوْهُهُمْ ذَلِيْلَةٌ مُرْهَقَةٌ، تَسْقِي مِنْ عَيْنٍ آنِيَةٍ (مُتَنَاهِيَةِ الحَرَارَةِ)، وَطَعَامُهُمْ ضَرِيْعٌ (نَبْتٌ ذُو شَوْكٍ مُنْتِنٌ لَا يُسْمِنُ وَلَا يُغْنِي مِنْ جُوْعٍ). أَمَّا أَهْلُ الجَنَّةِ: فَوُجُوْهُهُمْ نَاعِمَةٌ رَاضِيَةٌ لِسَعْيِهَا فِي الدُّنْيَا، فِي جَنَّةٍ عَالِيَةٍ، ذَاتِ عَيْنٍ جَارِيَةٍ، وَسُرُرٍ مَرْفُوْعَةٍ، وَأَكْوَابٍ مَوْضُوْعَةٍ، وَنَمَارِقَ وَزَرَابِيَّ مَبْثُوْثَةٍ.',
    modelAnswerMalay:
      'Ahli neraka berwajah tunduk hina lagi penat lelah; minuman mereka daripada mata air yang memuncak didihnya (\'aynin aniyah) dan makanan mereka pohon berduri busuk (dari\') yang langsung tidak mengenyangkan. Sebaliknya ahli syurga berwajah berseri serta berpuas hati dengan amal mereka; berada di syurga tinggi bersama mata air jernih mengalir, singgahsana bertakhta, piala tersusun, bantal bersusun (namariq) dan permaidani terhampar indah (zarabiyy).',
    keyPoints: [
      'Khashi\'ah: Air \'aynin aniyah & makanan berduri dari\'',
      'Na\'imah: Syurga \'aliyah, \'aynin jariyah, surur, namariq & zarabiyy',
    ],
  },
  {
    id: 'tn-ex-12-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 12,
    questionNumber: 'Pelajaran 12 · Soalan 2 (Surah Al-Ghashiyah · m.s. 84)',
    arabicQuestion:
      'اذْكُرِ المَخْلُوْقَاتِ الأَرْبَعَةَ الَّتِي أُمِرَ النَّاسُ بِالنَّظَرِ فِيْهَا، وَبِمَ تُمَثِّلُ الحِكْمَةُ مِنْ تَخْصِيْصِ الإِبِلِ؟',
    malayQuestion:
      'Sebutkan empat ciptaan alam yang disuruh manusia renungi pada ayat 17–20 Surah al-Ghashiyah, dan mengapakah unta (al-ibil) disebut paling awal?',
    modelAnswerArabic:
      'المَخْلُوْقَاتُ الأَرْبَعَةُ: الإِبِلُ كَيْفَ خُلِقَتْ، وَالسَّمَاءُ كَيْفَ رُفِعَتْ، وَالجِبَالُ كَيْفَ نُصِبَتْ، وَالأَرْضُ كَيْفَ سُطِحَتْ. وَخُصَّتِ الإِبِلُ بِالذِّكْرِ لِأَنَّهَا أَقْرَبُ المَرَاكِبِ وَالنِّعَمِ المَشْهُوْدَةِ عِنْدَ العَرَبِ مَعَ غَرَائِبِ بِنْيَتِهَا فِي تَحَمُّلِ الصَّحْرَاءِ وَالعَطَشِ.',
    modelAnswerMalay:
      'Empat ciptaan itu ialah kejadian unta, ketinggian langit tanpa tiang, keteguhan gunung yang dipacak dan permukaan bumi yang dihamparkan. Unta didahulukan kerana ia haiwan paling akrab dalam kehidupan masyarakat Arab serta menyimpan keajaiban anatomi menahan panas padang pasir, dahaga berhari-hari dan membawa beban berat.',
    keyPoints: [
      '4 Ciptaan: Unta, Langit, Gunung dan Bumi',
      'Unta ialah keajaiban biologi yang paling dekat dengan pengalaman harian penduduk Arab',
    ],
  },

  // Lesson 13: Surah Al-Fajr (89)
  {
    id: 'tn-ex-13-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 13,
    questionNumber: 'Pelajaran 13 · Soalan 1 (Surah Al-Fajr · m.s. 89)',
    arabicQuestion:
      'مَنِ الأُمَمُ الثَّلَاثُ الَّتِي عُوْقِبَتْ بِسَبَبِ الطُّغْيَانِ فِي سُوْرَةِ الفَجْرِ، وَمَا مَعْنَى ﴿جَابُوا الصَّخْرَ بِالْوَادِ﴾؟',
    malayQuestion:
      'Siapakah tiga kaum silam yang dibinasakan kerana kezaliman dalam Surah al-Fajr dan apakah maksud ungkapan «jabu al-sakhra bil-wad»?',
    modelAnswerArabic:
      'الأُمَمُ الثَّلَاثُ هِيَ: عَادٌ قَوْمُ هُوْدٍ (سُكَّانُ إِرَمَ ذَاتِ العِمَادِ)، وَثَمُوْدُ قَوْمُ صَالِحٍ، وَفِرْعَوْنُ ذُو الأَوْتَادِ. وَمَعْنَى ﴿جَابُوا الصَّخْرَ بِالْوَادِ﴾ أَيْ نَحَتُوْا الصُّخُوْرَ العَظِيْمَةَ فِي وَادِي القُرَى وَاتَّخَذُوْهَا بُيُوْتًا.',
    modelAnswerMalay:
      'Tiga kaum tersebut ialah kaum \'Ad (kota Iram bertiang gagah), kaum Thamud dan Firaun pemilik tentera serta pasak penyeksaan. «Jabu al-sakhra bil-wad» bermaksud kaum Thamud memahat dan menebuk batu-batu gunung di Wadi al-Qura untuk dijadikan kediaman megah, namun tidak mampu menahan azab Allah.',
    keyPoints: [
      'Kaum \'Ad (Iram dhat al-\'imad), Thamud & Firaun dhil-awtad',
      'Jabu al-sakhra = Memahat dan menebuk batu gunung untuk membina rumah',
    ],
  },
  {
    id: 'tn-ex-13-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 13,
    questionNumber: 'Pelajaran 13 · Soalan 2 (Surah Al-Fajr · m.s. 90)',
    arabicQuestion:
      'بَيِّنْ مَزْلَقَ الفَهْمِ البَشَرِيِّ فِي ابْتِلَاءِ الغِنَى وَالفَقْرِ (١٥–١٦)، وَمَا البِشَارَةُ لِلنَّفْسِ المُطْمَئِنَّةِ؟',
    malayQuestion:
      'Jelaskan salah faham manusia dalam menilai ujian kekayaan dan kesempitan rezeki (ayat 15–16) serta seruan indah kepada jiwa Mutma\'innah.',
    modelAnswerArabic:
      'يَظُنُّ الإِنْسَانُ خَطَأً أَنَّ سَعَةَ الرِّزْقِ دَلِيْلُ كَرَامَتِهِ عِنْدَ اللّٰهِ، وَأَنَّ ضِيْقَ الرِّزْقِ دَلِيْلُ إِهَانَتِهِ؛ وَالحَقُّ أَنَّ كِلَيْهِمَا ابْتِلَاءٌ لِلشُّكْرِ وَالصَّبْرِ. أَمَّا النَّفْسُ المُطْمَئِنَّةُ (المُوْقِنَةُ السَّاكِنَةُ إِلَى ذِكْرِ اللّٰهِ) فَتُدْعَى عِنْدَ المَوْتِ أَنْ تَرْجِعَ إِلَى رَبِّهَا رَاضِيَةً مَرْضِيَّةً وَتَدْخُلَ جَنَّتَهُ.',
    modelAnswerMalay:
      'Ramai menyangka kekayaan tanda Allah memuliakan dan kesusahan tanda Allah menghina — padahal kedua-duanya adalah ujian syukur dan sabar! Penutup surah pula mengabadikan seruan buat Nafs Mutma\'innah (jiwa tenang dengan iman) agar pulang menemui Tuhannya dalam keadaan reda dan diredai untuk menyertai golongan hamba soleh ke dalam syurga.',
    keyPoints: [
      'Kekayaan dan kemiskinan adalah ujian, bukan ukuran kemuliaan iman',
      'Nafs Mutma\'innah dijemput pulang dalam keadaan Radiyatan Mardiyyah ke syurga',
    ],
  },

  // Lesson 14: Surah Al-Balad (90)
  {
    id: 'tn-ex-14-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 14,
    questionNumber: 'Pelajaran 14 · Soalan 1 (Surah Al-Balad · m.s. 94)',
    arabicQuestion:
      'ما المُرَادُ بِـ«لَقَدْ خَلَقْنَا الإِنسَانَ فِي كَبَدٍ»، وَمَا مَعْنَى «هَدَيْنَاهُ النَّجْدَيْنِ»؟',
    malayQuestion:
      'Terangkan maksud «fi kabad» dalam ayat 4 dan «hadaynahu al-najdayn» dalam ayat 10 Surah al-Balad.',
    modelAnswerArabic:
      '«فِي كَبَدٍ» أَيْ فِي مُكَابَدَةٍ وَمَشَقَّةٍ وَنَصَبٍ مُنْذُ وِلَادَتِهِ إِلَى مَعَادِهِ؛ وَ«النَّجْدَيْنِ» هُمَا الطَّرِيْقَانِ الوَاضِحَانِ: طَرِيْقُ الخَيْرِ وَطَرِيْقُ الشَّرِّ، أَوْ طَرِيْقُ الهُدَى وَطَرِيْقُ الضَّلَالِ.',
    modelAnswerMalay:
      '«Fi kabad» bermaksud manusia diciptakan sentiasa menempuh jerih payah, usaha dan dugaan sejak dalam kandungan sehingga akhirat. «Al-najdayn» bermaksud dua laluan tinggi lagi jelas iaitu jalan kebaikan (ketaatan) dan jalan keburukan (kemaksiatan) yang telah diterangkan kepada akal dan fitrah manusia.',
    keyPoints: [
      'Fi kabad = Hidup dalam kepayahan & mujahadah',
      'Al-Najdayn = Jalan kebaikan dan jalan keburukan',
    ],
  },
  {
    id: 'tn-ex-14-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 14,
    questionNumber: 'Pelajaran 14 · Soalan 2 (Surah Al-Balad · m.s. 94)',
    arabicQuestion:
      'فَسِّرْ «اقْتِحَامَ العَقَبَةِ» فِي الآيَاتِ (١١–١٧)، وَبَيِّنْ نَوْعَ الصُّوْرَةِ البَلَاغِيَّةِ فِيْهَا.',
    malayQuestion:
      'Apakah amalan-amalan yang ditafsirkan sebagai mendaki «al-\'Aqabah» (ayat 11–17) serta nyatakan jenis gaya bahasa balaghahnya.',
    modelAnswerArabic:
      'تَتَمَثَّلُ فِي: فَكِّ الرَّقَبَةِ (العِتْقِ)، وَإِطْعَامِ اليَتِيْمِ ذِي القَرَابَةِ وَالمِسْكِيْنِ ذِي المَتْرَبَةِ فِي يَوْمِ المَجَاعَةِ، مَعَ الإِيْمَانِ وَالتَّوْصِيَةِ بِالصَّبْرِ وَالمَرْحَمَةِ. وَفِي تَسْمِيَةِ أَعْمَالِ البِرِّ «عَقَبَةً» اسْتِعَارَةٌ تَصْرِيْحِيَّةٌ تَشْبِيْهًا لِمُجَاهَدَةِ الهَوَى بِصُعُوْدِ جَبَلٍ وَعْرٍ.',
    modelAnswerMalay:
      'Amalan menempuh laluan al-\'Aqabah ialah memerdekakan hamba, memberi makan anak yatim bersaudara dan fakir miskin terlantar di waktu susah, berserta iman dan saling berpesan dengan sabar serta kasih sayang. Istilah «al-\'Aqabah» ialah isti\'arah tasrihiyyah yang mengumpamakan perjuangan melawan nafsu kedekut dengan pendakian bukit curam.',
    keyPoints: [
      'Memerdekakan hamba, menyantuni yatim & fakir miskin, beriman + berpesan sabar & kasih sayang',
      'Isti\'arah tasrihiyyah: mujahadah diri ibarat mendaki cerun bukit curam',
    ],
  },

  // Lesson 15: Surah Al-Shams (91)
  {
    id: 'tn-ex-15-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 15,
    questionNumber: 'Pelajaran 15 · Soalan 1 (Surah Al-Shams · m.s. 97–98)',
    arabicQuestion:
      'عَدِّدِ المُقْسَمَ بِهِ السَّبْعَةَ فِي سُوْرَةِ الشَّمْسِ، وَوَضِّحِ الفَرْقَ بَيْنَ «زَكَّاهَا» وَ«دَسَّاهَا».',
    malayQuestion:
      'Senaraikan tujuh sumpah berturut-turut di awal Surah al-Shams dan bezakan makna «zakkaha» dengan «dassaha».',
    modelAnswerArabic:
      'المُقْسَمُ بِهِ السَّبْعَةُ: (١) الشَّمْسُ وَضُحَاهَا؛ (٢) القَمَرُ إِذَا تَلَاهَا؛ (٣) النَّهَارُ إِذَا جَلَّاهَا؛ (٤) اللَّيْلُ إِذَا يَغْشَاهَا؛ (٥) السَّمَاءُ وَمَا بَنَاهَا؛ (٦) الأَرْضُ وَمَا طَحَاهَا؛ (٧) نَفْسٌ وَمَا سَوَّاهَا. وَ«زَكَّاهَا» طَهَّرَهَا وَنَمَّاهَا بِالطَّاعَةِ، أَمَّا «دَسَّاهَا» فَأَخْفَاهَا وَدَنَّسَهَا وَأَذَلَّهَا بِالمَعْصِيَةِ.',
    modelAnswerMalay:
      'Tujuh sumpah tersebut ialah: Matahari, Bulan, Siang, Malam, Langit, Bumi dan Jiwa manusia. «Zakkaha» bermaksud menyucikan serta menyuburkan jiwa dengan iman dan amal soleh, manakala «dassaha» bermaksud membenamkan, mengecilkan dan mengotori kehormatan jiwa ke dalam kemaksiatan.',
    keyPoints: [
      '7 Sumpah: Matahari, Bulan, Siang, Malam, Langit, Bumi dan Nafs',
      'Zakkaha = menyucikan & memuliakan jiwa; Dassaha = membenam & mengotori jiwa',
    ],
  },
  {
    id: 'tn-ex-15-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 15,
    questionNumber: 'Pelajaran 15 · Soalan 2 (Surah Al-Shams · m.s. 98)',
    arabicQuestion:
      'ما الإِعْرَابُ البَلَاغِيُّ لِقَوْلِهِ تَعَالَى: ﴿نَاقَةَ اللَّهِ وَسُقْيَاهَا﴾، وَلِمَاذَا شَمِلَ العَذَابُ قَوْمَ ثَمُوْدَ جَمِيْعًا؟',
    malayQuestion:
      'Apakah analisis uslub nahu-balaghah pada ungkapan «Naqatallahi wa suqyaha» dan mengapakah seluruh kaum Thamud dimusnahkan padahal penyembelihnya seorang sahaja?',
    modelAnswerArabic:
      '«نَاقَةَ اللّٰهِ» مَنْصُوْبٌ عَلَى التَّحْذِيْرِ أَيْ: احْذَرُوْا التَّعَرُّضَ لِنَاقَةِ اللّٰهِ وَشِرْبِهَا. وَقَدْ شَمِلَ العَذَابُ الجَمِيْعَ (فَدَمْدَمَ عَلَيْهِمْ) لِأَنَّ القَوْمَ رَضُوْا بِفِعْلِ أَشْقَاهُمْ (قُدَارِ بْنِ سَالِفٍ) وَأَيَّدُوْهُ فِي الكُفْرِ وَالعُدْوَانِ.',
    modelAnswerMalay:
      '«Naqatallahi» berbaris atas (mansub) sebagai uslub Tahdhir (amaran keras): «Awas jangan mengganggu unta Allah dan gilirannya minum!». Seluruh kaum Thamud ditimpa azab serentak («damdama \'alayhim») kerana mereka berpakat, meredai dan menyokong kejahatan Qudar bin Salif menyembelih unta mukjizat tersebut.',
    keyPoints: [
      'Uslub Tahdhir (احذروا ناقة الله) menunjukkan larangan keras',
      'Azab menimpa seluruh kaum kerana sikap merestui kemungkaran',
    ],
  },

  // Lesson 16: Surah Al-Layl (92)
  {
    id: 'tn-ex-16-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 16,
    questionNumber: 'Pelajaran 16 · Soalan 1 (Surah Al-Layl · m.s. 101–102)',
    arabicQuestion:
      'قَارِنْ بَيْنَ خِصَالِ أَهْلِ اليُسْرَى وَخِصَالِ أَهْلِ العُسْرَى فِي الآيَاتِ (٥–١٠)، وَمَا السِّرُّ فِي ﴿فَسَنُيَسِّرُهُ لِلْعُسْرَىٰ﴾؟',
    malayQuestion:
      'Bandingkan tiga sifat golongan al-Yusra dan golongan al-\'Usra dalam Surah al-Layl, dan terangkan gaya balaghah dalam «fasanuyassiruhu lil-\'usra».',
    modelAnswerArabic:
      'أَهْلُ اليُسْرَى: أَعْطَوْا حَقَّ اللّٰهِ وَاتَّقَوْا وَصَدَّقُوْا بِالحُسْنَى، فَيُوَفَّقُوْنَ لِطَرِيْقِ الجَنَّةِ؛ وَأَهْلُ العُسْرَى: بَخِلُوْا وَاسْتَغْنَوْا عَنْ رَبِّهِمْ وَكَذَّبُوْا بِالحُسْنَى، فَيُخْذَلُوْنَ إِلَى طَرِيْقِ النَّارِ. وَاسْتِعْمَالُ «نُيَسِّرُهُ لِلْعُسْرَى» مِنْ بَابِ المُشَاكَلَةِ وَالتَّهَكُّمِ.',
    modelAnswerMalay:
      'Golongan pertama memiliki sifat: (1) Suka memberi/bersedekah; (2) Bertakwa; (3) Membenarkan janji baik (tauhid & syurga). Golongan kedua pula: (1) Bakhil; (2) Angkuh tidak perlukan Tuhan; (3) Mendustakan kebenaran. Penggunaan kata «dimudahkan untuk kesusahan» ialah gaya Musyakalah dan sindiran halus (tahakkum) agar berpadanan dengan ayat sebelumnya.',
    keyPoints: [
      'Muqabalah: memberi-bakhil, bertakwa-sombong, membenarkan-mendustakan',
      'Musyakalah / Tahakkum pada fasannuyassiruhu lil-\'usra',
    ],
  },
  {
    id: 'tn-ex-16-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 16,
    questionNumber: 'Pelajaran 16 · Soalan 2 (Surah Al-Layl · m.s. 102)',
    arabicQuestion:
      'فِيْمَنْ نَزَلَتِ الآيَاتُ (١٧–٢١) ﴿وَسَيُجَنَّبُهَا الْأَتْقَى﴾، وَمَا الدَّرْسُ التَّرْبَوِيُّ فِي الصَّدَقَةِ مِنْهَا؟',
    malayQuestion:
      'Siapakah yang dimaksudkan dengan «al-Atqa» dalam ayat 17–21 Surah al-Layl dan apakah prinsip pengajaran tentang bersedekah daripadanya?',
    modelAnswerArabic:
      'نَزَلَتْ فِي أَبِي بَكْرٍ الصِّدِّيْقِ رَضِيَ اللّٰهُ عَنْهُ الَّذِي أَعْتَقَ بِلَالًا وَعَبِيْدًا مُسْتَضْعَفِيْنَ خَالِصًا لِلّٰهِ؛ وَتُعَلِّمُنَا أَنَّ الصَّدَقَةَ المَقْبُوْلَةَ تَكُوْنُ لِتَزْكِيَةِ النَّفْسِ وَابْتِغَاءِ وَجْهِ اللّٰهِ الأَعْلَى، لَا لِردِّ مَعْرُوْفٍ أَوْ طَلَبِ ثَنَاءِ النَّاسِ.',
    modelAnswerMalay:
      'Ayat-ayat ini turun memuji Sayyidina Abu Bakar al-Siddiq RA yang membelanjakan hartanya membeli lalu membebaskan hamba-hamba yang diseksa seperti Bilal RA. Pengajarannya ialah sedekah sejati dilakukan demi menyucikan jiwa dan mencari keredaan Allah semata-mata, bukan membalas budi manusia atau mengharap pujian.',
    keyPoints: [
      'Sayyidina Abu Bakar al-Siddiq RA membebaskan Bilal bin Rabah RA dan hamba lemah',
      'Keikhlasan infak hanya mencari wajh Rabb al-A\'la tanpa mengharap balasan manusia',
    ],
  },

  // Lesson 17: Surah Al-Duha (93)
  {
    id: 'tn-ex-17-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 17,
    questionNumber: 'Pelajaran 17 · Soalan 1 (Surah Al-Duha · m.s. 104)',
    arabicQuestion:
      'مَا سَبَبُ نُزُوْلِ سُوْرَةِ الضُّحَى، وَمَا السِّرُّ فِي حَذْفِ الكَافِ فِي قَوْلِهِ تَعَالَى: ﴿مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ﴾؟',
    malayQuestion:
      'Terangkan Sabab Nuzul Surah al-Duha serta jelaskan rahsia balaghah pengguguran huruf ganti nama «-ka» pada kalimah «wa ma qala».',
    modelAnswerArabic:
      'نَزَلَتْ بَعْدَ فَتْرَةِ انْقِطَاعِ الوَحْيِ لِأَيَّامٍ حَتَّى تَهَكَّمَ المُشْرِكُوْنَ بِأَنَّ رَبَّهُ قَدْ تَرَكَهُ. وَحُذِفَ ضَمِيْرُ الخِطَابِ «كَ» فِي «وَمَا قَلَى» رِعَايَةً لِفَوَاصِلِ السُّوْرَةِ المُنْتَهِيَةِ بِالأَلِفِ المَقْصُوْرَةِ وَلِلتَّأَدُّبِ مَعَ النَّبِيِّ ﷺ بِأَلَّا يُقْرَنَ ضَمِيْرُهُ بِلَفْظِ البُغْضِ.',
    modelAnswerMalay:
      'Surah al-Duha turun selepas terhenti wahyu beberapa hari sehingga kaum musyrikin mengejek kononnya Tuhan telah meninggalkan Nabi SAW. Pengguguran huruf «-ka» dalam «wa ma qala» (bukan wa ma qalaka) adalah untuk mengekalkan keselarasan rima akhir alif maqsurah di samping penghormatan tinggi agar ganti nama Baginda tidak digandingkan secara langsung dengan perkataan «benci».',
    keyPoints: [
      'Ejekan musyrikin sewaktu terhentinya wahyu sementara (Fatrah al-Wahy)',
      'Pemeliharaan rima akhir ayat & adab pengagungan kepada Rasulullah SAW',
    ],
  },
  {
    id: 'tn-ex-17-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 17,
    questionNumber: 'Pelajaran 17 · Soalan 2 (Surah Al-Duha · m.s. 105)',
    arabicQuestion:
      'مَا المَقْصُوْدُ بِقَوْلِهِ: ﴿وَوَجَدَكَ ضَالًّا فَهَدَىٰ﴾، وَارْبِطْ بَيْنَ المِنَنِ الثَّلَاثِ وَالأَوَامِرِ الثَّلَاثَةِ فِي الخِتَامِ.',
    malayQuestion:
      'Apakah tafsiran yang tepat bagi «wa wajadaka dallan fahada», dan bagaimanakah kaitan tiga nikmat kepada Nabi SAW dengan tiga perintah di akhir surah?',
    modelAnswerArabic:
      'المُرَادُ بِـ«ضَالًّا» غَافِلًا عَنْ تَفَاصِيْلِ الشَّرَائِعِ وَأَحْكَامِ النُّبُوَّةِ قَبْلَ البَعْثَةِ لَا ضَلَالِ الكُفْرِ، فَهَدَاهُ بِالوَحْيِ. وَقَدْ قَابَلَتْ كُلُّ مِنْحَةٍ وَاجِبًا: اليُتْمُ ← فَلَا تَقْهَرِ اليَتِيْمَ؛ العَيْلَةُ ← لَا تَنْهَرِ السَّائِلَ؛ الهِدَايَةُ وَالنِّعْمَةُ ← فَحَدِّثْ بِنِعْمَةِ رَبِّكَ شُكْرًا.',
    modelAnswerMalay:
      '«Dallan» di sini bermaksud belum mengetahui perincian syariat dan ilmu wahyu sebelum diutuskan (kerana para nabi maksum daripada syirik dan kesesatan akidah), lalu Allah membimbing Baginda dengan al-Quran. Tiga nikmat itu dipadankan secara simetri dengan tiga perintah: dahulu yatim -> jangan tindas anak yatim; dahulu miskin -> jangan herdik peminta; dahulu dibimbing -> sebarkan nikmat dan syariat Tuhan dengan bersyukur.',
    keyPoints: [
      'Dallan = belum mengetahui perincian syariat sebelum wahyu (bukan sesat akidah)',
      'Simetri: Yatim -> jangan tindas yatim; Miskin -> jangan herdik peminta; Hidayah -> cerita nikmat Tuhan',
    ],
  },

  // Lesson 18: Surah Al-Sharh (94)
  {
    id: 'tn-ex-18-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 18,
    questionNumber: 'Pelajaran 18 · Soalan 1 (Surah Al-Sharh · m.s. 107–108)',
    arabicQuestion:
      'اذْكُرِ المِنَنَ الثَّلَاثَ فِي أَوَّلِ سُوْرَةِ الشَّرْحِ، وَمَا مَعْنَى ﴿وَرَفَعْنَا لَكَ ذِكْرَكَ﴾؟',
    malayQuestion:
      'Nyatakan tiga kurniaan besar kepada Nabi SAW pada ayat 1–4 Surah al-Sharh dan jelaskan bagaimana sebutan nama Baginda dimuliakan.',
    modelAnswerArabic:
      '(١) شَرْحُ الصَّدْرِ بِالحِكْمَةِ وَالنُّوْرِ وَالصَّبْرِ؛ (٢) وَضْعُ الوِزْرِ (تَخْفِيْفُ عِبْءِ الدَّعْوَةِ وَتَرْكُ التَّحَسُّرِ)؛ (٣) رَفْعُ الذِّكْرِ بِقَرْنِ اسْمِهِ مَعَ اسْمِ اللّٰهِ فِي الشَّهَادَتَيْنِ وَالأَذَانِ وَالإِقَامَةِ وَالتَّشَهُّدِ وَالخُطَبِ.',
    modelAnswerMalay:
      'Tiga kurniaan tersebut ialah: (1) Melapangkan dada Baginda dengan cahaya iman dan keluasan hikmah; (2) Meringankan beban dakwah yang terasa berat (al-wizr); (3) Mengangkat sebutan nama Baginda sehingga digandingkan bersama nama Allah dalam dua kalimah syahadah, azan, iqamah, tasyahud solat serta khutbah di seluruh dunia.',
    keyPoints: [
      'Syarh al-Sadr, Wad\' al-Wizr, Raf\' al-Dhikr',
      'Nama Nabi SAW digandingkan dengan nama Allah dalam syahadah dan azan',
    ],
  },
  {
    id: 'tn-ex-18-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 18,
    questionNumber: 'Pelajaran 18 · Soalan 2 (Surah Al-Sharh · m.s. 108)',
    arabicQuestion:
      'اشْرَحِ القَاعِدَةَ البَلَاغِيَّةَ فِي تَكْرَارِ: ﴿فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۞ إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾.',
    malayQuestion:
      'Jelaskan kaedah balaghah yang masyhur daripada pengulangan ayat 5 dan 6 («Inna ma\'al \'usri yusra»): mengapakah «satu kesukaran tidak akan mengalahkan dua kemudahan»?',
    modelAnswerArabic:
      'لِأَنَّ «العُسْرَ» ذُكِرَ مَعْرِفَةً بِالأَلِفِ وَاللَّامِ فَتَعَيَّنَ وَكَرَّرَ عَيْنَ الأَوَّلِ (عُسْرٌ وَاحِدٌ)، أَمَّا «يُسْرًا» فَذُكِرَ نَكِرَةً مَرَّتَيْنِ فَالثَّانِي غَيْرُ الأَوَّلِ؛ فَالمَعْنَى أَنَّ مَعَ العُسْرِ الوَاحِدِ يُسْرَيْنِ: يُسْرًا عَاجِلًا فِي الدُّنْيَا وَيُسْرًا فِي الآخِرَةِ، وَلَنْ يَغْلِبَ عُسْرٌ يُسْرَيْنِ.',
    modelAnswerMalay:
      'Dalam kaedah bahasa Arab al-Nasafi, perkataan «al-\'usr» (kesukaran) didatangkan secara makrifah beralif-lam, maka ulangannya merujuk kepada kesusahan yang sama (1 kesusahan). Sebaliknya «yusran» (kemudahan) berbentuk nakirah yang diulang dua kali, menunjukkan dua kemudahan berbeza (kemudahan di dunia & di akhirat). Justeru tidak akan menang satu kesusahan ke atas dua kemudahan!',
    keyPoints: [
      'Al-\'Usr (makrifah) = satu kesukaran yang sama',
      'Yusran (nakirah berulang) = dua kemudahan berbeza; 1 kesukaran tidak mengalahkan 2 kemudahan',
    ],
  },

  // Lesson 19: Surah Al-Tin (95)
  {
    id: 'tn-ex-19-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 19,
    questionNumber: 'Pelajaran 19 · Soalan 1 (Surah Al-Tin · m.s. 110–111)',
    arabicQuestion:
      'فَسِّرِ المُقْسَمَ بِهِ الأَرْبَعَةَ فِي أَوَّلِ سُوْرَةِ التِّيْنِ، وَبَيِّنْ جَوَابَ القَسَمِ.',
    malayQuestion:
      'Apakah empat perkara yang dijadikan sumpah dalam ayat 1–3 Surah al-Tin serta apakah jawapan sumpahnya pada ayat 4?',
    modelAnswerArabic:
      'التِّيْنُ وَالزَّيْتُوْنُ: الشَّجَرَتَانِ المُبَارَكَتَانِ أَوْ أَرْضُ الشَّامِ وَبَيْتِ المَقْدِسِ مَهْبِطُ عِيْسَى عَلَيْهِ السَّلَامُ؛ وَطُوْرُ سِيْنِيْنَ: جَبَلُ مُنَاجَاةِ مُوْسَى عَلَيْهِ السَّلَامُ؛ وَهٰذَا البَلَدُ الأَمِيْنُ: مَكَّةُ المَكَرَّمَةُ مَهْبِطُ الوَحْيِ عَلَى مُحَمَّدٍ ﷺ. وَجَوَابُ القَسَمِ: ﴿لَقَدْ خَلَقْنَا الإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾ أَيْ أَكْمَلِ صُوْرَةٍ وَعَقْلٍ وَبَيَانٍ.',
    modelAnswerMalay:
      'Empat sumpah tersebut merujuk buah tin dan zaitun serta wilayah berkatnya (Baitulmaqdis tempat kenabian Nabi Isa AS), Bukit Tur Sina tempat Nabi Musa AS bermunajat, dan kota Makkah yang aman tempat turunnya al-Quran kepada Nabi Muhammad SAW. Jawapan sumpahnya ialah manusia diciptakan dalam bentuk fizikal dan rohani paling sempurna (ahsan taqwim).',
    keyPoints: [
      '4 Sumpah merujuk 3 lokasi wahyu agung: Syam/Baitulmaqdis, Tur Sina & Makkah',
      'Manusia dicipta dalam Ahsan Taqwim (bentuk, akal & ruh paling sempurna)',
    ],
  },
  {
    id: 'tn-ex-19-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 19,
    questionNumber: 'Pelajaran 19 · Soalan 2 (Surah Al-Tin · m.s. 111)',
    arabicQuestion:
      'مَا مَعْنَى ﴿أَسْفَلَ سَافِلِينَ﴾، وَبِمَ اسْتُثْنِيَ المُؤْمِنُوْنَ مِنْ ذٰلِكَ، وَمَا مَعْنَى ﴿أَجْرٌ غَيْرُ مَمْنُونٍ﴾؟',
    malayQuestion:
      'Apakah maksud «asfala safilin» dalam ayat 5, siapakah yang dikecualikan daripadanya, dan apakah ganjaran mereka?',
    modelAnswerArabic:
      '«أَسْفَلَ سَافِلِيْنَ» أَيْ دَرَكَاتِ النَّارِ بِسَبَبِ الكُفْرِ، أَوْ أَرْذَلِ العُمُرِ حَيْثُ يَضْعُفُ الإِنْسَانُ فِي الشَّيْخُوْخَةِ؛ إِلَّا الَّذِيْنَ آمَنُوْا وَعَمِلُوْا الصَّالِحَاتِ فَإِنَّهُمْ يَسْلَمُوْنَ مِنَ النَّارِ وَتُسَجَّلُ لَهُمْ أُجُوْرُ طَاعَاتِهِمْ غَيْرَ مَمْنُوْنٍ (غَيْرَ مَقْطُوْعٍ وَلَا مَنْقُوْصٍ) حَتَّى فِي كِبَرِهِمْ.',
    modelAnswerMalay:
      '«Asfala safilin» ditafsirkan sebagai serendah-rendah darjat neraka akibat kekufuran atau usia tua nyanyuk (ardhal al-\'umur). Orang beriman dan beramal soleh dikecualikan: mereka selamat daripada kehinaan akhirat bahkan walaupun uzur pada usia tua, pahala ibadah kebiasaan mereka tetap dicatat berterusan tanpa putus («ajrun ghayru mamnun»).',
    keyPoints: [
      'Asfala safilin = tingkatan terbawah neraka atau kelemahan usia tua',
      'Mukmin beramal soleh menerima pahala kekal berterusan tanpa putus',
    ],
  },
];

export const TAFSIR_NASAFI_FLASHCARDS_PART_1: Flashcard[] = [
  {
    id: 'tn-fc-1-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 1,
    frontArabic: 'مَدَارِكُ التَّنْزِيْلِ وَحَقَائِقُ التَّأْوِيْلِ',
    frontHintMalay: 'Karya tafsir muktabar manakah yang diringkaskan dalam sukatan ini dan siapakah pengarangnya?',
    backTitleMalay: "Karya Imam Abu al-Barakat al-Nasafi (w. 710H)",
    backExplanationMalay:
      'Disusun oleh Imam al-Nasafi menggabungkan kesahihan akidah Ahlus Sunnah wal Jamaah, qiraat mutawatirah, uslub balaghah dan hukum fiqh.',
    dalilRef: 'Pelajaran 01 · m.s. 3–18',
  },
  {
    id: 'tn-fc-1-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 1,
    frontArabic: 'المَكِّيُّ وَالمَدَنِيُّ (الرَّاجِحُ)',
    frontHintMalay: 'Apakah kayu ukur paling rajih membezakan surah Makki dan Madani?',
    backTitleMalay: 'Masa Sebelum & Selepas Hijrah',
    backExplanationMalay:
      'Makki ialah ayat yang turun sebelum Hijrah Nabi SAW (walaupun turun di luar Makkah); Madani ialah ayat yang turun selepas Hijrah (walaupun turun di Makkah ketika Fath Makkah).',
    dalilRef: 'Pelajaran 01 · m.s. 7–9',
  },
  {
    id: 'tn-fc-2-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 2,
    frontArabic: 'غَسَّاقًا · أَحْقَابًا',
    frontHintMalay: 'Apakah maksud dua kalimah ancaman neraka dalam Surah al-Naba\' ayat 23–25 ini?',
    backTitleMalay: 'Nanah Mendidih/Ais Beku & Berzaman-Zaman',
    backExplanationMalay:
      'Ahqaba bermaksud zaman demi zaman yang bersambungan tiada henti; Ghassaqa ialah nanah penghuni neraka atau air sejuk ekstrem (zamharir).',
    dalilRef: "Surah Al-Naba' 78:23-25",
  },
  {
    id: 'tn-fc-2-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 2,
    frontArabic: 'جَعَلْنَا الأَرْضَ مِهَادًا وَالجِبَالَ أَوْتَادًا',
    frontHintMalay: 'Apakah tasybih balighi yang digunakan untuk menggambarkan kestabilan bumi?',
    backTitleMalay: 'Hamparan Luas & Pasak Kukuh',
    backExplanationMalay:
      'Bumi diumpamakan seperti buaian/hamparan selesa dan gunung-ganang seperti pasak khemah yang memelihara kestabilan kerak bumi.',
    dalilRef: "Surah Al-Naba' 78:6-7",
  },
  {
    id: 'tn-fc-3-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 3,
    frontArabic: 'النَّازِعَاتِ غَرْقًا · النَّاشِطَاتِ نَشْطًا',
    frontHintMalay: 'Bagaimanakah Tafsir al-Nasafi membezakan dua tugas malaikat pencabut nyawa ini?',
    backTitleMalay: 'Mencabut Roh Kafir vs Roh Mukmin',
    backExplanationMalay:
      'Al-Nazi\'at mencabut roh kafir dengan rentapan keras dari lubuk jasad; al-Nashitat melepaskan roh orang beriman dengan lembut dan senang.',
    dalilRef: "Surah Al-Nazi'at 79:1-2",
  },
  {
    id: 'tn-fc-3-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 3,
    frontArabic: 'الأَرْضَ بَعْدَ ذٰلِكَ دَحَاهَا',
    frontHintMalay: 'Apakah maksud «dahaha» dalam penciptaan bumi pada ayat 30 Surah al-Nazi\'at?',
    backTitleMalay: 'Menghamparkan & Membulatkan Bumi',
    backExplanationMalay:
      'Menghamparkan permukaan bumi supaya boleh dihuni serta mengeluarkan mata air dan tumbuh-tumbuhan rezeki (asal kata udhiyah = bentuk bujur telur).',
    dalilRef: "Surah Al-Nazi'at 79:30-31",
  },
  {
    id: 'tn-fc-4-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 4,
    frontArabic: 'عَبَسَ وَتَوَلَّىٰ ... وَمَا يُدْرِيكَ',
    frontHintMalay: 'Apakah seni balaghah yang berlaku antara ayat 1 dan ayat 3 Surah \'Abasa?',
    backTitleMalay: 'Iltifat (Ghaib -> Mukhatab)',
    backExplanationMalay:
      'Allah memulakan teguran secara kata ganti ketiga («dia bermasam muka») untuk menjaga adab kemuliaan Nabi SAW, sebelum menyapa Baginda secara langsung.',
    dalilRef: "Surah 'Abasa 80:1-3",
  },
  {
    id: 'tn-fc-4-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 4,
    frontArabic: 'وَفَاكِهَةً وَأَبًّا',
    frontHintMalay: 'Apakah perbezaan antara «fakihah» dan «abba» dalam ayat 31 Surah \'Abasa?',
    backTitleMalay: 'Buahan untuk Insan vs Rumput untuk Ternakan',
    backExplanationMalay:
      'Fakihah dinikmati oleh manusia, manakala abba ialah rumput serta jerami makanan haiwan ternakan — menunjukkan syumulnya rahmat Allah.',
    dalilRef: "Surah 'Abasa 80:31-32",
  },
  {
    id: 'tn-fc-5-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 5,
    frontArabic: 'إِذَا الشَّمْسُ كُوِّرَتْ ... عَلِمَتْ نَفْسٌ مَّا أَحْضَرَتْ',
    frontHintMalay: 'Di manakah letaknya jawapan syarat selepas 12 tanda Kiamat pada awal Surah al-Takwir?',
    backTitleMalay: 'Ayat 14: \'Alimat Nafsun Ma Ahdarat',
    backExplanationMalay:
      'Kesemua 12 peristiwa goncangan alam berhujung pada kesedaran mutlak setiap jiwa terhadap rekod amalan yang dibawanya ke mahsyar.',
    dalilRef: 'Surah Al-Takwir 81:1-14',
  },
  {
    id: 'tn-fc-5-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 5,
    frontArabic: 'الصُّبْحِ إِذَا تَنَفَّسَ',
    frontHintMalay: 'Apakah gaya bahasa pada ungkapan «waktu subuh apabila mula bernafas» ini?',
    backTitleMalay: 'Isti\'arah Makniyyah',
    backExplanationMalay:
      'Waktu subuh yang beransur-ansur menyebarkan cahaya nyaman diumpamakan seperti makhluk hidup yang menghembuskan nafas segar.',
    dalilRef: 'Surah Al-Takwir 81:18',
  },
  {
    id: 'tn-fc-6-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 6,
    frontArabic: 'مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ',
    frontHintMalay: 'Mengapakah ayat teguran ini memilih nama Allah «al-Karim»?',
    backTitleMalay: 'Mengingatkan Bahaya Tertipu Dengan Sifat Sabar & Pemurah Allah',
    backExplanationMalay:
      'Kemurahan dan sifat al-Halim Allah memberi tangguh bukan tanda merestui maksiat, bahkan wajib dibalas dengan rasa malu dan taat.',
    dalilRef: 'Surah Al-Infitar 82:6',
  },
  {
    id: 'tn-fc-6-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 6,
    frontArabic: 'كِرَامًا كَاتِبِينَ',
    frontHintMalay: 'Apakah tugas malaikat mulia yang mengiringi setiap manusia menurut ayat 10–12?',
    backTitleMalay: 'Pencatat Amal Yang Jujur Lagi Teliti',
    backExplanationMalay:
      'Mereka mengetahui serta merekodkan segala perbuatan dan ucapan kita sebagai bukti di Hari Pembalasan.',
    dalilRef: 'Surah Al-Infitar 82:10-12',
  },
  {
    id: 'tn-fc-7-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 7,
    frontArabic: 'بَلْ رَانَ عَلَىٰ قُلُوبِهِم',
    frontHintMalay: 'Apakah punca berlakunya «al-ran» (karat hati) pada ayat 14 Surah al-Mutaffifin?',
    backTitleMalay: 'Tumpukan Dosa & Keangkuhan Terhadap Wahyu',
    backExplanationMalay:
      'Dosa demi dosa tanpa taubat menutupi cahaya fitrah hati hingga menolak kebenaran al-Quran sebagai dongeng lama.',
    dalilRef: 'Surah Al-Mutaffifin 83:14',
  },
  {
    id: 'tn-fc-7-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 7,
    frontArabic: 'سِجِّيْنٌ vs عِلِّيُّوْنَ',
    frontHintMalay: 'Bandingkan dua tempat simpanan daftar amalan dalam Surah al-Mutaffifin.',
    backTitleMalay: 'Bawah Bumi (Fujjar) vs Langit Tertinggi (Abrar)',
    backExplanationMalay:
      'Sijjin merupakan penjara sempit di dasar bumi bagi catatan al-Fujjar, manakala \'Illiyyin adalah tempat mulia tertinggi bagi catatan al-Abrar.',
    dalilRef: 'Surah Al-Mutaffifin 83:7-21',
  },
  {
    id: 'tn-fc-8-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 8,
    frontArabic: 'أَذِنَتْ لِرَبِّهَا وَحُقَّتْ',
    frontHintMalay: 'Apakah maksud langit dan bumi «adhinat li-Rabbiha wa huqqat»?',
    backTitleMalay: 'Patuh Sepenuhnya & Memang Selayaknya Patuh',
    backExplanationMalay:
      'Langit terbelah dan bumi mengeluarkan isinya kerana mendengar perintah Pencipta dengan kepatuhan mutlak pada Hari Kiamat.',
    dalilRef: 'Surah Al-Insyiqaq 84:2 & 5',
  },
  {
    id: 'tn-fc-8-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 8,
    frontArabic: 'حِسَابًا يَسِيرًا',
    frontHintMalay: 'Bagaimanakah Nabi SAW menafsirkan «hisab yang mudah» bagi penerima kitab di tangan kanan?',
    backTitleMalay: 'Al-\'Ard (Pembentangan Amal Tanpa Soal Jawab Ketat)',
    backExplanationMalay:
      'Allah sekadar memperlihatkan rekod amal kepada hamba beriman lalu mengampunkannya; sesiapa yang didebat hisabnya bererti dia binasa.',
    dalilRef: 'Surah Al-Insyiqaq 84:8',
  },
  {
    id: 'tn-fc-9-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 9,
    frontArabic: 'أَصْحَابِ الأُخْدُودِ',
    frontHintMalay: 'Apakah pengajaran utama di sebalik peristiwa Ashab al-Ukhdud dan hadis pemuda beriman?',
    backTitleMalay: 'Keteguhan Akidah Melebihi Nyawa',
    backExplanationMalay:
      'Kaum mukminin Najran memilih terjun ke dalam parit api daripada murtad, lalu dijamin kemenangan akhirat oleh Allah al-Syahid.',
    dalilRef: 'Surah Al-Buruj 85:4-11',
  },
  {
    id: 'tn-fc-9-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 9,
    frontArabic: 'فِي لَوْحٍ مَّحْفُوظٍ',
    frontHintMalay: 'Mengapakah al-Quran diakhiri penyifatannya dengan terpelihara dalam Lawh Mahfuz?',
    backTitleMalay: 'Terpelihara Mutlak Daripada Palsu & Tahrif',
    backExplanationMalay:
      'Naskhah induk wahyu berada di sisi Allah terpelihara daripada gangguan syaitan mahupun pindaan manusia.',
    dalilRef: 'Surah Al-Buruj 85:22',
  },
  {
    id: 'tn-fc-10-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 10,
    frontArabic: 'إِن كُلُّ نَفْسٍ لَّمَّا عَلَيْهَا حَافِظٌ',
    frontHintMalay: 'Apakah fungsi huruf «In» dan «lamma» dalam ayat 4 Surah al-Tariq?',
    backTitleMalay: 'Qasr (Tidak Ada Jiwa Melainkan Ada Malaikat Penjaga)',
    backExplanationMalay:
      '«In» bermakna penafian (ma) dan «lamma» bermakna kecuali (illa) — menandakan pengawasan ilahi ke atas setiap insan tanpa terkecuali.',
    dalilRef: 'Surah Al-Tariq 86:4',
  },
  {
    id: 'tn-fc-10-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 10,
    frontArabic: 'يَوْمَ تُبْلَى السَّرَائِرُ',
    frontHintMalay: 'Apakah perkara yang diuji dan dibongkarkan pada hari itu?',
    backTitleMalay: 'Segala Rahsia Hati, Niat & Akidah Tersembunyi',
    backExplanationMalay:
      'Pada Hari Kiamat segala niat baik atau buruk dalam hati manusia terdedah terang-terangan di mahkamah keadilan Allah.',
    dalilRef: 'Surah Al-Tariq 86:9',
  },
  {
    id: 'tn-fc-11-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 11,
    frontArabic: 'غُثَاءً أَحْوَىٰ',
    frontHintMalay: 'Apakah perumpamaan dunia yang tersirat di sebalik padang rumput hijau menjadi kering kehitaman ini?',
    backTitleMalay: 'Fana Dunia Yang Sementara',
    backExplanationMalay:
      'Sebagaimana tumbuhan segar akhirnya layu, hitam dan hancur diterbangkan angin, begitulah kemegahan dunia cepat pudar.',
    dalilRef: "Surah Al-A'la 87:4-5",
  },
  {
    id: 'tn-fc-11-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 11,
    frontArabic: 'قَدْ أَفْلَحَ مَن تَزَكَّىٰ',
    frontHintMalay: 'Apakah tiga rukun kejayaan yang diwarisi sejak Suhuf Ibrahim dan Musa AS?',
    backTitleMalay: 'Sucikan Jiwa (Zakat), Ingati Tuhan & Solat',
    backExplanationMalay:
      'Menyucikan hati daripada syirik dan bakhil (tazakka), menyebut nama Allah dengan syukur lalu mendirikan solat.',
    dalilRef: "Surah Al-A'la 87:14-19",
  },
  {
    id: 'tn-fc-12-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 12,
    frontArabic: 'ضَرِيعٌ · نَمَارِقُ · زَرَابِيُّ',
    frontHintMalay: 'Terjemahkan ketiga-tiga istilah khusus akhirat dalam Surah al-Ghashiyah ini.',
    backTitleMalay: 'Pohon Berduri Neraka · Bantal Syurga · Permaidani Indah',
    backExplanationMalay:
      'Dari\' ialah makanan ahli neraka yang berduri busuk; manakala Namariq (bantal bersusun) dan Zarabiyy (permaidani gebu) ialah nikmat syurga.',
    dalilRef: 'Surah Al-Ghasyiyah 88:6 & 15-16',
  },
  {
    id: 'tn-fc-12-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 12,
    frontArabic: 'إِنَّمَا أَنتَ مُذَكِّرٌ ۞ لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ',
    frontHintMalay: 'Apakah batasan peranan Rasulullah SAW dan para pendakwah dalam ayat 21–22?',
    backTitleMalay: 'Pemberi Peringatan, Bukan Pemaksa Hati',
    backExplanationMalay:
      'Tugas Rasul dan dai ialah menyampaikan hujah dengan penuh hikmah; hidayah dan hisab mutlak di tangan Allah SWT.',
    dalilRef: 'Surah Al-Ghasyiyah 88:21-22',
  },
  {
    id: 'tn-fc-13-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 13,
    frontArabic: 'إِرَمَ ذَاتِ الْعِمَادِ · فِرْعَوْنَ ذِي الْأَوْتَادِ',
    frontHintMalay: 'Mengapakah kaum \'Ad dan Firaun digelar demikian dalam Surah al-Fajr?',
    backTitleMalay: 'Bertubuh Gagah/Tiang Besar & Pasak Penyeksa/Tentera',
    backExplanationMalay:
      'Kaum \'Ad terkenal membina bangunan bertiang tegap dan tubuh tinggi sasa; Firaun pula mempunyai bala tentera kukuh seperti pasak serta alat seksaan.',
    dalilRef: 'Surah Al-Fajr 89:7-10',
  },
  {
    id: 'tn-fc-13-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 13,
    frontArabic: 'النَّفْسُ الْمُطْمَئِنَّةُ',
    frontHintMalay: 'Apakah panggilan penuh kemuliaan kepada jiwa ini pada saat kematian dan kebangkitan?',
    backTitleMalay: 'Pulanglah Kepada Tuhanmu Reda Lagi Diredai',
    backExplanationMalay:
      'Jiwa yang tenang dengan tauhid dan zikir dipelawa masuk bersama golongan hamba soleh dan menikmati syurga Allah.',
    dalilRef: 'Surah Al-Fajr 89:27-30',
  },
  {
    id: 'tn-fc-14-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 14,
    frontArabic: 'فِي كَبَدٍ · النَّجْدَيْنِ',
    frontHintMalay: 'Huraikan dua kata kunci tabiat dan ujian hidup manusia dalam Surah al-Balad.',
    backTitleMalay: 'Kepayahan Hidup & Dua Jalan Pilihan',
    backExplanationMalay:
      'Manusia hidup menempuh kesusahan (fi kabad), namun Allah melengkapkannya dengan mata, lidah serta bimbingan mengenali jalan baik dan buruk (al-najdayn).',
    dalilRef: 'Surah Al-Balad 90:4-10',
  },
  {
    id: 'tn-fc-14-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 14,
    frontArabic: 'اقْتَحَمَ الْعَقَبَةَ',
    frontHintMalay: 'Apakah jenis balaghah bagi «al-\'Aqabah» dan bagaimanakah cara mendakinya?',
    backTitleMalay: 'Isti\'arah Tasrihiyyah: Mujahadah Amal Sosial & Iman',
    backExplanationMalay:
      'Membebaskan hamba, memberi makan anak yatim dan fakir terlantar di waktu susah, sambil beriman serta berpesan dengan sabar dan kasih sayang.',
    dalilRef: 'Surah Al-Balad 90:11-17',
  },
  {
    id: 'tn-fc-15-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 15,
    frontArabic: 'قَدْ أَفْلَحَ مَن زَكَّاهَا ۞ وَقَدْ خَابَ مَن دَسَّاهَا',
    frontHintMalay: 'Nyatakan hubungan antara sumpah 7 kali dalam Surah al-Shams dengan dua ayat ini.',
    backTitleMalay: 'Tazkiyah Jiwa Kunci Mutlak Kejayaan',
    backExplanationMalay:
      'Tujuh sumpah berturut-turut (terbanyak dalam al-Quran) bertujuan menegaskan nasib kejayaan bergantung pada usaha menyucikan jiwa, bukan mengotorinya.',
    dalilRef: 'Surah Al-Syams 91:1-10',
  },
  {
    id: 'tn-fc-15-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 15,
    frontArabic: 'نَاقَةَ اللَّهِ وَسُقْيَاهَا',
    frontHintMalay: 'Mengapakah perkataan «Naqah» berbaris fathah (mansub)?',
    backTitleMalay: 'Uslub Tahdhir (Amaran Keras: Awas Unta Allah!)',
    backExplanationMalay:
      'Dianggarkan kata kerja «Ihdharu» (awaslah kamu daripada menceroboh unta mukjizat Nabi Salih AS dan giliran minumnya).',
    dalilRef: 'Surah Al-Syams 91:13',
  },
  {
    id: 'tn-fc-16-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 16,
    frontArabic: 'لِلْيُسْرَىٰ vs لِلْعُسْرَىٰ',
    frontHintMalay: 'Bandingkan syarat mendapat jalan mudah dan jalan sukar dalam Surah al-Layl.',
    backTitleMalay: 'Dermawan + Takwa + Yakin vs Bakhil + Angkuh + Dusta',
    backExplanationMalay:
      'Tiga sifat positif membawa taufik ke arah kebaikan (al-yusra), sedangkan tiga sifat negatif membawa ke arah kebinasaan (al-\'usra).',
    dalilRef: 'Surah Al-Lail 92:5-10',
  },
  {
    id: 'tn-fc-16-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 16,
    frontArabic: 'وَسَيُجَنَّبُهَا الْأَتْقَى',
    frontHintMalay: 'Siapakah tokoh sahabat yang dipuji dalam ayat ini dan apakah sifat sedekahnya?',
    backTitleMalay: 'Sayyidina Abu Bakar al-Siddiq RA (Ikhlas Semata-Mata)',
    backExplanationMalay:
      'Membebaskan Bilal bin Rabah RA dan golongan lemah bukan untuk membalas budi manusia, melainkan semata-mata mengharap reda Allah al-A\'la.',
    dalilRef: 'Surah Al-Lail 92:17-21',
  },
  {
    id: 'tn-fc-17-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 17,
    frontArabic: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ',
    frontHintMalay: 'Mengapakah kata ganti «-ka» (mu) digugurkan di akhir ayat «wa ma qala»?',
    backTitleMalay: 'Pemuliaan Nabi SAW & Keselarasan Fasilah',
    backExplanationMalay:
      'Menjaga rima akhir berhuruf alif maqsurah di samping adab halus agar ganti nama Rasulullah SAW tidak digandingkan dengan kata kebencian.',
    dalilRef: 'Surah Al-Duha 93:3',
  },
  {
    id: 'tn-fc-17-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 17,
    frontArabic: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ... فَحَدِّثْ',
    frontHintMalay: 'Apakah tiga etika syukur penutup Surah al-Duha?',
    backTitleMalay: 'Jangan Tindas Yatim · Jangan Herdik Peminta · Sebut Nikmat',
    backExplanationMalay:
      'Nikmat dibela waktu yatim, dicukupkan waktu miskin dan diberi hidayah wahyu wajib dizahirkan melalui empati sosial serta rasa syukur.',
    dalilRef: 'Surah Al-Duha 93:9-11',
  },
  {
    id: 'tn-fc-18-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 18,
    frontArabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا (×٢)',
    frontHintMalay: 'Mengapakah ulama berkata satu kesukaran tidak mampu mengalahkan dua kemudahan?',
    backTitleMalay: 'Al-\'Usr Makrifah (Satu), Yusran Nakirah (Dua)',
    backExplanationMalay:
      'Al-\'Usr yang diulang dengan alif-lam ialah masalah yang sama, manakala yusran nakirah tanpa alif-lam menunjukkan dua jenis kemudahan berbeza.',
    dalilRef: 'Surah Al-Syarh 94:5-6',
  },
  {
    id: 'tn-fc-18-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 18,
    frontArabic: 'فَإِذَا فَرَغْتَ فَانصَبْ',
    frontHintMalay: 'Apakah anjuran ayat 7 Surah al-Sharh apabila selesai urusan kerja atau dakwah?',
    backTitleMalay: 'Terus Bersungguh Beribadah & Berdoa Kepada Allah',
    backExplanationMalay:
      'Muslim sejati tidak melalaikan masa lapangnya, bahkan menyambungnya dengan doa, solat dan mengharap tawakal penuh kepada Tuhan.',
    dalilRef: 'Surah Al-Syarh 94:7-8',
  },
  {
    id: 'tn-fc-19-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 19,
    frontArabic: 'التِّيْنِ وَالزَّيْتُوْنِ وَطُوْرِ سِيْنِيْنَ وَالبَلَدِ الأَمِيْنِ',
    frontHintMalay: 'Apakah kaitan empat sumpah ini dengan sejarah nubuwwah rasul-rasul Ulul Azmi?',
    backTitleMalay: '3 Bumi Risalah Utama: Baitulmaqdis, Tur Sina & Makkah',
    backExplanationMalay:
      'Melambangkan kesinambungan wahyu Nabi Isa AS (Syam), Nabi Musa AS (Sinai) dan Nabi Muhammad SAW (Makkah al-Mukarramah).',
    dalilRef: 'Surah Al-Tin 95:1-3',
  },
  {
    id: 'tn-fc-19-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 19,
    frontArabic: 'فِي أَحْسَنِ تَقْوِيمٍ ... أَسْفَلَ سَافِلِينَ',
    frontHintMalay: 'Apakah maksud kejadian manusia terbaik dan punca kejatuhan martabatnya?',
    backTitleMalay: 'Kesempurnaan Rupa & Akal vs Kehinaan Kufur/Nyanyuk',
    backExplanationMalay:
      'Manusia mulia dengan akal dan postur tegak, tetapi jatuh ke darjat paling bawah jika kufur kecuali yang beriman dan beramal soleh.',
    dalilRef: 'Surah Al-Tin 95:4-6',
  },
];

export const TAFSIR_NASAFI_QUIZZES_PART_1: QuizQuestion[] = [
  // Lesson 1
  {
    id: 'tn-q-1-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 1,
    questionMalay:
      'Siapakah pengarang asal kitab «Madarik al-Tanzil wa Haqa\'iq al-Ta\'wil» yang menjadi sumber utama Taysir Tafsir al-Nasafi?',
    questionArabic: 'مَنِ الَّذِي أَلَّفَ كِتَابَ «مَدَارِكِ التَّنْزِيْلِ وَحَقَائِقِ التَّأْوِيْلِ»؟',
    options: [
      'Al-Imam Abu al-Barakat \'Abdullah bin Ahmad al-Nasafi (w. 710H)',
      'Al-Imam Muhammad bin Idris al-Syafi\'i (w. 204H)',
      'Al-Imam Abu Ja\'far Muhammad bin Jarir al-Tabari (w. 310H)',
      'Al-Imam Ahmad bin Hanbal (w. 241H)',
    ],
    correctIndex: 0,
    explanationMalay:
      'Karya asal ialah Madarik al-Tanzil wa Haqa\'iq al-Ta\'wil karangan al-Imam Abu al-Barakat \'Abdullah bin Ahmad al-Nasafi (wafat 710H).',
  },
  {
    id: 'tn-q-1-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 1,
    questionMalay:
      'Berdasarkan takrif rajih dalam Pengantar \'Ulum al-Quran (m.s. 7–8), apakah penentu utama sesuatu ayat dikategorikan sebagai Makki atau Madani?',
    options: [
      'Sama ada ayat itu diturunkan sebelum Hijrah (Makki) atau selepas Hijrah (Madani)',
      'Panjang atau pendek huruf dalam setiap ayat sahaja',
      'Sama ada ia bermula dengan huruf muqatta\'ah atau sumpah sahaja',
      'Jumlah ayat melebihi 30 ayat dikira Madani',
    ],
    correctIndex: 0,
    explanationMalay:
      'Takrif yang paling rajih ialah berdasarkan masa turun: ayat sebelum Hijrah ialah Makki (meskipun di luar Makkah) dan selepas Hijrah ialah Madani.',
  },
  // Lesson 2
  {
    id: 'tn-q-2-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 2,
    questionMalay:
      'Apakah fungsi gunung-ganang yang diumpamakan sebagai «awtada» dalam Surah al-Naba\' ayat 7?',
    questionArabic: '﴿وَالْجِبَالَ أَوْتَادًا﴾',
    options: [
      'Menjadi pasak bumi agar kerak bumi stabil dan tidak bergoncang',
      'Menghalang awan daripada menurunkan hujan ke lembah',
      'Mengubah arah putaran matahari pada musim sejuk',
      'Menyimpan seluruh air lautan di puncak bukit',
    ],
    correctIndex: 0,
    explanationMalay:
      'Awtad bermaksud pasak yang menstabilkan bumi daripada bergoncang, sepertimana pasak meneguhkan khemah.',
  },
  {
    id: 'tn-q-2-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 2,
    questionMalay:
      'Apakah maksud penegasan berganda «Kalla saya\'lamun, thumma kalla saya\'lamun» dalam ayat 4–5 Surah al-Naba\'?',
    options: [
      'Penolakan keraguan musyrikin serta amaran bertingkat tentang kebenaran Kebangkitan',
      'Pujian terhadap orang kafir yang rajin bermesyuarat',
      'Keizinan melengahkan solat hingga akhir waktu',
      'Larangan menyoal tentang ilmu pengetahuan dunia',
    ],
    correctIndex: 0,
    explanationMalay:
      'Pengulangan dengan huruf thumma menegaskan kepastian musyrikin bakal menyaksikan akibat pendustaan mereka dan amaran kedua lebih berat.',
  },
  // Lesson 3
  {
    id: 'tn-q-3-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 3,
    questionMalay:
      'Apakah perbezaan antara malaikat «al-Nazi\'at» dan «al-Nashitat» di awal Surah al-Nazi\'at?',
    questionArabic: '﴿وَالنَّازِعَاتِ غَرْقًا ۞ وَالنَّاشِطَاتِ نَشْطًا﴾',
    options: [
      'Al-Nazi\'at mencabut roh orang kafir dengan keras, al-Nashitat mencabut roh orang mukmin dengan lembut',
      'Al-Nazi\'at mencatat amal siang, al-Nashitat mencatat amal malam',
      'Al-Nazi\'at menurunkan hujan, al-Nashitat meniup angin musim panas',
      'Kedua-duanya merujuk kepada nama bintang di langit',
    ],
    correctIndex: 0,
    explanationMalay:
      'Para malaikat mencabut roh golongan kafir secara kasar lagi mendalam (al-nazi\'at gharqa) dan roh orang beriman dengan halus lagi mudah (al-nashitat nashta).',
  },
  {
    id: 'tn-q-3-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 3,
    questionMalay:
      'Apakah dua sifat utama ahli syurga yang dinyatakan dalam Surah al-Nazi\'at ayat 40?',
    options: [
      'Takut berdiri di hadapan Tuhan serta menahan diri daripada runtunan hawa nafsu',
      'Mengumpul harta sebanyak mungkin dan membina istana batu',
      'Menyembah berhala nenek moyang dan mengikut adat lama',
      'Mendahului orang ramai bercakap tanpa berfikir',
    ],
    correctIndex: 0,
    explanationMalay:
      '«Khafa maqama Rabbihi wa naha al-nafsa \'anil hawa» ialah dua syarat utama menuju syurga (al-ma\'wa).',
  },
  // Lesson 4
  {
    id: 'tn-q-4-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 4,
    questionMalay:
      'Siapakah sahabat buta yang kedatangannya menjadi Sabab Nuzul awal Surah \'Abasa?',
    options: [
      'Abdullah bin Ummi Maktum RA',
      'Bilal bin Rabah RA',
      'Salman al-Farisi RA',
      'Khalid bin al-Walid RA',
    ],
    correctIndex: 0,
    explanationMalay:
      'Beliau ialah sahabat mulia Abdullah bin Ummi Maktum RA yang datang meminta diajarkan al-Quran ketika Nabi SAW berdakwah kepada pembesar Quraisy.',
  },
  {
    id: 'tn-q-4-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 4,
    questionMalay:
      'Mengapakah Surah \'Abasa bertukar daripada ganti nama ketiga («\'abasa») kepada ganti nama kedua («wa ma yudrika»)?',
    options: [
      'Uslub Iltifat untuk melembutkan teguran dan memelihara kemuliaan Rasulullah SAW',
      'Kerana subjek yang dibincangkan bertukar kepada Firaun',
      'Untuk menunjukkan ayat itu diturunkan di Kota Madinah',
      'Kerana kisah tersebut tidak lagi penting bagi umat Islam',
    ],
    correctIndex: 0,
    explanationMalay:
      'Gaya Iltifat daripada ghaib kepada mukhatab mempamerkan kehalusan adab wahyu dalam menegur secara penuh hormat.',
  },
  // Lesson 5
  {
    id: 'tn-q-5-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 5,
    questionMalay:
      'Apakah maksud «al-\'isyar \'uttilat» dalam rentetan peristiwa Kiamat Surah al-Takwir ayat 4?',
    questionArabic: '﴿وَإِذَا الْعِشَارُ عُطِّلَتْ﴾',
    options: [
      'Unta bunting sepuluh bulan yang paling berharga dibiarkan terbiar tanpa penjaga akibat huru-hara',
      'Sungai-sungai dunia dipenuhi ikan paus besar',
      'Sepuluh kabilah Arab mengadakan perjanjian dagang',
      'Kapal layar di pelabuhan Makkah dibersihkan',
    ],
    correctIndex: 0,
    explanationMalay:
      '\'Isyar ialah unta betina bunting sepuluh bulan yang merupakan harta kebanggaan Arab, namun terpaksa ditinggalkan tanpa dipeduli tatkala Kiamat.',
  },
  {
    id: 'tn-q-5-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 5,
    questionMalay:
      'Di manakah terletaknya ayat jawapan (jawab syart) bagi 12 syarat «Idha» di awal Surah al-Takwir?',
    options: [
      'Ayat 14: «\'Alimat nafsun ma ahdarat» (Setiap jiwa mengetahui amal yang dibawanya)',
      'Ayat 1: «Idha al-syamsu kuwwirat»',
      'Ayat 29: «Wa ma tasya\'una illa an yasya\'allahu»',
      'Ayat 8: «Wa idha al-maw\'udatu su\'ilat»',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kesemua 12 peristiwa kosmos pada ayat 1–13 berakhir pada ayat 14 sebagai jawab bagi «Idha».',
  },
  // Lesson 6
  {
    id: 'tn-q-6-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 6,
    questionMalay:
      'Apakah maksud kalimah «fa \'adalaka» dalam ayat 7 Surah al-Infitar?',
    questionArabic: '﴿الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ﴾',
    options: [
      'Menjadikan anggota tubuh manusia seimbang, sepadan dan tegak cantik',
      'Mengubah wajah manusia menjadi haiwan laut',
      'Menurunkan hujan lebat ke kawasan bukit',
      'Memisahkan kaum Quraisy kepada dua kabilah',
    ],
    correctIndex: 0,
    explanationMalay:
      '\'Adalaka bererti menyusun sepasang mata, tangan, kaki dan seluruh organ dengan keseimbangan paling sempurna.',
  },
  {
    id: 'tn-q-6-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 6,
    questionMalay:
      'Apakah rahsia balaghah penggunaan nama Allah «al-Karim» dalam teguran «Ma gharraka bi-Rabbika al-Karim»?',
    options: [
      'Mengingatkan agar kesabaran dan kemurahan Allah tidak membuat manusia berani menderhaka',
      'Memberitahu bahawa manusia tidak perlu lagi bertaubat',
      'Menunjukkan hanya orang kaya dibenarkan masuk masjid',
      'Menafikan kewujudan malaikat pencatat amal',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kemurahan Tuhan sepatutnya mendorong rasa malu dan syukur, bukan memperdayakan manusia untuk terus bermaksiat.',
  },
  // Lesson 7
  {
    id: 'tn-q-7-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 7,
    questionMalay:
      'Apakah makna ungkapan «Kalla bal rana \'ala qulubihim ma kanu yaksibun» dalam Surah al-Mutaffifin ayat 14?',
    options: [
      'Dosa-dosa yang dilakukan secara berterusan telah membentuk karat hitam menutupi hati daripada kebenaran',
      'Hati orang beriman menjadi lebih kuat dengan berzikir',
      'Buku catatan amal disimpan di bawah Arasy',
      'Malaikat menulis pahala orang bersedekah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-Ran ialah karat hitam yang menyelimuti hati akibat dosa bertimbun tanpa taubat.',
  },
  {
    id: 'tn-q-7-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 7,
    questionMalay:
      'Apakah minuman istimewa ahli syurga yang dimeterai penutupnya dengan kasturi dalam Surah al-Mutaffifin ayat 25–26?',
    questionArabic: '﴿يُسْقَوْنَ مِن رَّحِيقٍ مَّخْتُومٍ ۞ خِتَامُهُ مِسْكٌ﴾',
    options: [
      'Rahiq Makhtum bercampur air Tasnim',
      'Air mendidih Hamim dan Ghassaq',
      'Air laut yang sangat masin',
      'Pohon berduri Dari\' yang busuk',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ahli syurga al-Abrar dikurniakan minuman murni Rahiq Makhtum yang berakhir harum bak kasturi dan dicampuri air telaga Tasnim.',
  },
  // Lesson 8
  {
    id: 'tn-q-8-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 8,
    questionMalay:
      'Apakah makna «Hisaban Yasira» (hisab yang mudah) bagi penerima catatan di tangan kanan menurut hadis sahih?',
    options: [
      'Sekadar pembentangan amal (al-\'ard) lalu diampunkan tanpa disoal balas secara terperinci',
      'Tidak dihisab langsung dan terus masuk kubur selama-lamanya',
      'Disoal setiap zarah kesalahan sehingga tidak terlepas seorang pun',
      'Menerima kitab amal melalui belakang punggung',
    ],
    correctIndex: 0,
    explanationMalay:
      'Rasulullah SAW menjelaskan hisab mudah ialah sekadar dibentangkan rekod amalan untuk keinsafan, lalu diampunkan dosa-dosanya.',
  },
  {
    id: 'tn-q-8-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 8,
    questionMalay:
      'Apakah maksud ayat 19 Surah al-Inshiqaq: «Latarkabunna tabaqan \'an tabaq»?',
    options: [
      'Manusia pasti menempuh peringkat demi peringkat perubahan hidup sehingga alam akhirat',
      'Semua gunung akan bergerak dari timur ke barat',
      'Orang musyrikin gemar menunggang unta di padang pasir',
      'Langit mempunyai hanya satu lapisan sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Tabaqan \'an tabaq ialah perubahan bertahap daripada nutfah, lahir, tua, mati, kubur hingga kebangkitan.',
  },
  // Lesson 9
  {
    id: 'tn-q-9-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 9,
    questionMalay:
      'Siapakah yang dibinasakan dalam peristiwa «Ashab al-Ukhdud» yang dirakamkan dalam Surah al-Buruj?',
    options: [
      'Orang-orang beriman yang dibakar di dalam parit berapi oleh raja zalim kerana teguh mempertahankan tauhid',
      'Tentera Abrahah yang menaiki gajah ke Makkah',
      'Kaum Thamud yang memahat batu di Wadi al-Qura',
      'Penduduk kota Iram yang enggan menerima Nabi Hud AS',
    ],
    correctIndex: 0,
    explanationMalay:
      'Raja zalim di Najran menggali parit api untuk membakar orang beriman yang enggan murtad, lalu Allah mengecam kezaliman pelaku parit itu.',
  },
  {
    id: 'tn-q-9-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 9,
    questionMalay:
      'Apakah nama kitab induk terpelihara tempat tersimpannya al-Quran menurut penutup Surah al-Buruj?',
    questionArabic: '﴿بَلْ هُوَ قُرْآنٌ مَّجِيدٌ ۞ فِي لَوْحٍ مَّحْفُوظٍ﴾',
    options: [
      'Lawh Mahfuz',
      'Sijjin',
      'Dar al-Nadwah',
      'Wadi al-Qura',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 22 menegaskan al-Quran yang mulia ini terpelihara kekal di dalam Lawh Mahfuz daripada sebarang perubahan.',
  },
  // Lesson 10
  {
    id: 'tn-q-10-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 10,
    questionMalay:
      'Apakah maksud sumpah «al-Sama\' dhat al-raj\'» dalam ayat 11 Surah al-Tariq?',
    questionArabic: '﴿وَالسَّمَاءِ ذَاتِ الرَّجْعِ﴾',
    options: [
      'Langit yang sentiasa menurunkan hujan berulang kali selepas proses penyejatan',
      'Langit yang langsung tidak mempunyai bintang',
      'Bumi yang terbelah menumbuhkan pokok tin dan zaitun',
      'Masa waktu asar yang membawa keberkatan',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-Raj\' bererti kembali atau berulang: langit memulangkan semula wap air menjadi hujan yang menghidupkan bumi.',
  },
  {
    id: 'tn-q-10-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 10,
    questionMalay:
      'Mengapakah Allah mengarahkan manusia melihat asal kejadiannya daripada air terpancar («ma\'in dafiq») pada ayat 5–8 Surah al-Tariq?',
    options: [
      'Sebagai bukti logik bahawa Tuhan yang mencipta kali pertama jauh lebih berkuasa membangkitkannya semula',
      'Supaya manusia bermegah dengan kekuatan fizikal masing-masing',
      'Untuk melarang manusia menuntut ilmu perubatan',
      'Untuk menunjukkan hanya bintang tertentu berkuasa ke atas manusia',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 8 menegaskan: Tuhan yang menciptakan insan dari setitis air terpancar pasti mampu mengembalikannya hidup selepas mati (al-raj\').',
  },
  // Lesson 11
  {
    id: 'tn-q-11-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 11,
    questionMalay:
      'Apakah sifat orang yang menyucikan diri (tazakka) dalam ayat 14–15 Surah al-A\'la?',
    options: [
      'Membersihkan hati daripada syirik/mengeluarkan zakat, mengingati Allah dan mendirikan solat',
      'Mengumpul harta kekayaan tanpa menunaikan sedekah',
      'Memilih kehidupan dunia melebihi segala-galanya',
      'Menjauhi majlis ilmu dan peringatan al-Quran',
    ],
    correctIndex: 0,
    explanationMalay:
      'Berjayalah orang yang menyucikan jiwanya, menyebut nama Tuhannya dengan zikir lalu mendirikan solat.',
  },
  {
    id: 'tn-q-11-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 11,
    questionMalay:
      'Kitab-kitab suci terdahulu manakah yang disebut pada akhir Surah al-A\'la sebagai berkongsi pesanan takwa yang sama?',
    questionArabic: '﴿إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ ۞ صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ﴾',
    options: [
      'Suhuf Nabi Ibrahim AS dan Nabi Musa AS',
      'Kitab Zabur Nabi Daud AS sahaja',
      'Catatan sejarah kaum \'Ad dan Thamud',
      'Syair Arab zaman Jahiliah di Makkah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 18–19 menegaskan prinsip keutamaan akhirat dan tazkiyah jiwa turut termaktub dalam suhuf Nabi Ibrahim AS dan Nabi Musa AS.',
  },
  // Lesson 12
  {
    id: 'tn-q-12-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 12,
    questionMalay:
      'Apakah jenis makanan penghuni neraka yang disebut dalam Surah al-Ghashiyah ayat 6 yang tidak menggemukkan dan tidak menghilangkan lapar?',
    options: [
      'Dari\' (pohon berduri lagi busuk)',
      'Rahiq Makhtum',
      'Buah Tin dan Zaitun',
      'Air Telaga al-Kawthar',
    ],
    correctIndex: 0,
    explanationMalay:
      'Dari\' ialah tumbuhan berduri paling busuk dan pahit di neraka yang langsung tidak mengandungi zat atau menghilangkan lapar.',
  },
  {
    id: 'tn-q-12-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 12,
    questionMalay:
      'Apakah maksud «Lasta \'alayhim bi-musaytir» yang ditujukan kepada Nabi Muhammad SAW dalam ayat 22 Surah al-Ghashiyah?',
    options: [
      'Baginda bukan penguasa yang memaksa hati manusia beriman, melainkan penyampai peringatan semata-mata',
      'Baginda dibenarkan memaksa semua orang dengan kekerasan',
      'Baginda tidak perlu lagi berdakwah kepada keluarga sendiri',
      'Orang kafir tidak akan dihisab selepas mati',
    ],
    correctIndex: 0,
    explanationMalay:
      'Musaytir bermaksud penguasa yang memaksa dengan kekerasan; tugas Nabi SAW ialah memberi peringatan (mudhakkir), manakala hisab di tangan Allah.',
  },
  // Lesson 13
  {
    id: 'tn-q-13-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 13,
    questionMalay:
      'Apakah maksud «al-layalin \'asyr» (sepuluh malam) yang dijadikan sumpah Allah dalam ayat 2 Surah al-Fajr menurut tafsiran masyhur dalam Tafsir al-Nasafi?',
    options: [
      'Sepuluh hari awal bulan Zulhijjah (atau sepuluh malam terakhir Ramadan)',
      'Sepuluh hari pertama bulan Muharam sahaja',
      'Sepuluh malam musim sejuk kabilah Quraisy ke Yaman',
      'Sepuluh malam sebelum pembukaan kota Syam',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-Layalin \'Asyr merujuk kepada sepuluh hari awal bulan Zulhijjah yang penuh keberkatan (sebagaimana hadis Ibn Abbas RA) atau sepuluh malam terakhir Ramadan.',
  },
  {
    id: 'tn-q-13-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 13,
    questionMalay:
      'Apakah kecaman sosial yang dikaitkan dengan kelalaian manusia terhadap akhirat dalam ayat 17–20 Surah al-Fajr?',
    options: [
      'Tidak memuliakan anak yatim, tidak menggalakkan memberi makan orang miskin dan memakan harta pusaka secara rakus',
      'Terlalu banyak bersedekah kepada golongan fakir miskin',
      'Menghafal al-Quran sejak usia muda',
      'Bekerja keras mencari rezeki halal di waktu siang',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 17–20 mengecam empat perangai buruk: tidak memuliakan anak yatim, tidak mendorong memberi makan miskin, membolot harta pusaka secara batil dan terlalu tamak mencintai harta.',
  },
  // Lesson 14
  {
    id: 'tn-q-14-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 14,
    questionMalay:
      'Apakah maksud «wa anta hillun bi-hadha al-balad» ketika Allah bersumpah dengan Kota Makkah pada awal Surah al-Balad?',
    options: [
      'Makkah menjadi mulia kerana keberadaan Nabi SAW tinggal dan dihalalkan bertindak di dalamnya kelak',
      'Penduduk Makkah bebas melakukan sebarang kezaliman di Tanah Haram',
      'Kota Makkah tidak memerlukan rumah ibadat Kaabah',
      'Perdagangan ke Yaman diharamkan sepenuhnya',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat 2 memuliakan kedudukan Nabi SAW yang bermukim di Kota Makkah serta mengisyaratkan penghalalan sementara bagi Baginda menawannya ketika Fath Makkah.',
  },
  {
    id: 'tn-q-14-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 14,
    questionMalay:
      'Apakah makna «miskinan dha matrabah» yang layak dibantu dalam laluan mendaki al-\'Aqabah?',
    options: [
      'Orang miskin yang teramat papa hingga tubuhnya melekat di atas debu tanah',
      'Peniaga kaya yang kehilangan sedikit untung',
      'Pengembara yang memiliki bekalan penuh',
      'Pemimpin kabilah yang mengumpul harta bertimbun',
    ],
    correctIndex: 0,
    explanationMalay:
      'Matrabah berasal daripada perkataan turab (tanah), menggambarkan kesempitan hidup yang teruk sehingga tiada alas atau makanan.',
  },
  // Lesson 15
  {
    id: 'tn-q-15-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 15,
    questionMalay:
      'Mengapakah Surah al-Shams memulakan surah dengan tujuh sumpah berturut-turut sebelum menyebut jawapannya?',
    options: [
      'Menyerlahkan betapa agung dan kritikalnya persoalan penyucian jiwa (Tazkiyatul Nafs) bagi kejayaan hidup',
      'Sekadar menghias permulaan ayat tanpa kaitan dengan jiwa insan',
      'Untuk melarang manusia melihat bulan dan matahari',
      'Supaya umat Islam hanya beribadah di siang hari',
    ],
    correctIndex: 0,
    explanationMalay:
      'Tujuh sumpah berturut-turut menunjukkan kepentingan luar biasa jawapan sumpah pada ayat 9–10 tentang kejayaan orang yang menyucikan jiwanya.',
  },
  {
    id: 'tn-q-15-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 15,
    questionMalay:
      'Apakah kesudahan kaum Thamud setelah mereka menyembelih unta mukjizat Nabi Salih AS?',
    questionArabic: '﴿فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم بِذَنبِهِمْ فَسَوَّاهَا﴾',
    options: [
      'Allah menimpakan azab serentak ke atas kesemua mereka lalu meranapkannya dengan bumi',
      'Hanya penyembelih unta sahaja yang didenda membayar wang',
      'Mereka berhijrah ke negeri Syam dengan aman',
      'Unta tersebut hidup kembali tanpa hukuman kepada kaum',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kerana seluruh kaum merestui perbuatan Qudar bin Salif, azab suara petir dan gempa menghempap mereka semua tanpa meninggalkan seorang pun.',
  },
  // Lesson 16
  {
    id: 'tn-q-16-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 16,
    questionMalay:
      'Apakah maksud «al-Husna» dalam ayat 6 & 9 Surah al-Layl («wa saddaqa bil-husna»)?',
    options: [
      'Kalimah tauhid La ilaha illallah, ganjaran baik serta syurga yang dijanjikan Allah',
      'Harta emas dan perak yang disimpan dalam rumah',
      'Kekuasaan politik suku Quraisy di Makkah',
      'Pujian daripada jiran dan sahabat handai',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-Husna merujuk kepada kalimah tauhid, gantian pahala sedekah di dunia dan balasan syurga di akhirat.',
  },
  {
    id: 'tn-q-16-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 16,
    questionMalay:
      'Mengapakah perkataan «sanuyassiruhu lil-\'usra» (Kami mudahkan baginya jalan kesukaran) dianggap sebagai gaya bahasa Musyakalah/Tahakkum?',
    options: [
      'Menggunakan perkataan «mudah» (yusr) untuk jalan susah (\'usr) sebagai sindiran dan keseimbangan rentak dengan ayat 7',
      'Kerana neraka lebih selesa daripada syurga',
      'Kerana tiada perkataan sukar dalam bahasa Arab',
      'Supaya orang kafir menjadi dermawan secara automatik',
    ],
    correctIndex: 0,
    explanationMalay:
      'Dalam balaghah Arab, pengulangan kata «yassara» untuk sesuatu yang menyusahkan bertujuan sindiran (tahakkum) dan keselarasan ungkapan (musyakalah).',
  },
  // Lesson 17
  {
    id: 'tn-q-17-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 17,
    questionMalay:
      'Bagaimanakah Tafsir al-Nasafi menjelaskan maksud «wa wajadaka dallan fahada» terhadap Rasulullah SAW?',
    options: [
      'Baginda sebelumnya belum mengetahui perincian syariat dan wahyu sebelum diutuskan menjadi Nabi, lalu dibimbing Allah',
      'Baginda pernah menyembah berhala sebelum usia 40 tahun',
      'Baginda sesat jalan ketika bermusafir ke Madinah',
      'Baginda menolak ajaran Nabi Ibrahim AS ketika muda',
    ],
    correctIndex: 0,
    explanationMalay:
      'Para nabi maksum daripada syirik; justeru «dallan» bermaksud belum mengetahui rincian hukum syariat dan risalah kenabian sebelum turun wahyu.',
  },
  {
    id: 'tn-q-17-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 17,
    questionMalay:
      'Manakah antara berikut BUKAN tiga perintah akhlak di penghujung Surah al-Duha (ayat 9–11)?',
    options: [
      'Menuntut bayaran daripada anak yatim yang dibantu',
      'Jangan menindas dan berlaku kasar kepada anak yatim',
      'Jangan mengherdik orang yang meminta bantuan atau bertanya ilmu',
      'Menyebut dan menzahirkan nikmat Tuhanmu dengan bersyukur',
    ],
    correctIndex: 0,
    explanationMalay:
      'Tiga perintah itu ialah: jangan menindas anak yatim, jangan mengherdik al-sa\'il dan ceritakanlah nikmat Tuhan dengan syukur.',
  },
  // Lesson 18
  {
    id: 'tn-q-18-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 18,
    questionMalay:
      'Bagaimanakah maksud «Wa rafa\'na laka dhikrak» dalam ayat 4 Surah al-Sharh?',
    options: [
      'Nama Nabi SAW dimuliakan dan disebut seiring nama Allah dalam syahadah, azan, iqamah dan tasyahud solat',
      'Hanya penduduk Makkah sahaja mengenali nama Baginda',
      'Nama Baginda disembunyikan daripada umat terdahulu',
      'Nabi SAW tidak perlu disebut dalam bacaan selawat',
    ],
    correctIndex: 0,
    explanationMalay:
      'Tiada umat yang menyebut nama Allah dalam syahadah dan azan melainkan nama Muhammad SAW turut disebut bersama dengan penuh kemuliaan.',
  },
  {
    id: 'tn-q-18-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 18,
    questionMalay:
      'Apakah pesanan akhir Surah al-Sharh («Fa idha faraghta fansab») kepada seorang pelajar atau pendakwah apabila selesai satu tugasan?',
    options: [
      'Jangan membiarkan waktu berlalu kosong, sebaliknya bersungguh-sungguhlah dalam ibadah dan berdoa penuh harapan kepada Allah',
      'Berhenti terus daripada melakukan sebarang ketaatan',
      'Tidur sepanjang hari tanpa mengingati waktu solat',
      'Menghabiskan masa lapang dengan berdebat kosong',
    ],
    correctIndex: 0,
    explanationMalay:
      'Apabila selesai urusan dunia atau dakwah, bersungguh-sungguhlah dalam ibadah dan gantungkanlah harapan hanya kepada Tuhanmu.',
  },
  // Lesson 19
  {
    id: 'tn-q-19-1',
    subjectId: 'tafsir-nasafi',
    lessonId: 19,
    questionMalay:
      'Apakah maksud «Ahsan Taqwim» dalam ayat 4 Surah al-Tin?',
    questionArabic: '﴿لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ﴾',
    options: [
      'Kejadian fizikal seimbang berpostur tegak berserta kurniaan akal, ilmu dan keupayaan bertutur',
      'Kedudukan insan yang lebih rendah daripada haiwan liar',
      'Manusia dicipta tanpa akal fikiran sehingga usia 40 tahun',
      'Manusia kekal muda dan tidak akan menempuh kematian',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ahsan Taqwim merujuk kepada keseimbangan rupa bentuk, postur berdiri tegak serta kelebihan akal budi dan nurani yang mengatasi makhluk lain.',
  },
  {
    id: 'tn-q-19-2',
    subjectId: 'tafsir-nasafi',
    lessonId: 19,
    questionMalay:
      'Mengapakah orang kafir digelar zalim kerana masih mendustakan Hari Pembalasan («al-Din») dalam ayat 7–8 Surah al-Tin?',
    options: [
      'Kerana bukti penciptaan yang begitu sempurna dan sejarah umat membuktikan Allah Maha Adil dalam menentukan pembalasan',
      'Kerana tiada sesiapa pernah mendengar tentang hari kebangkitan',
      'Kerana al-Quran tidak menyebut mengenai penciptaan manusia',
      'Kerana buah tin dan zaitun hanya tumbuh di Makkah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Kesempurnaan penciptaan manusia dan kejatuhan darjat golongan kufur menjadi hujah nyata kebenaran Hari Pembalasan oleh Allah Ahkam al-Hakimin.',
  },
];
