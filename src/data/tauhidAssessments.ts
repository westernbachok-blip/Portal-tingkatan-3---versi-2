import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

export const ALL_TAUHID_EXERCISES: TextbookExercise[] = [
  // BAB 01 (Soalan Ulang Kaji m.s. 33)
  {
    id: 'tauhid-ex-1-1',
    subjectId: 'tauhid',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 1',
    arabicQuestion:
      'عَلَى أَيِّ أَسَاسٍ تَقُوْمُ دَعْوَةُ جَمِيْعِ الرُّسُلِ؟ وَمَا الفَرْقُ بَيْنَ العَقِيْدَةِ وَالشَّرِيْعَةِ؟',
    malayQuestion:
      'Di atas dua asas apakah berdirinya dakwah sekalian para rasul AS, dan apakah perbezaan antara Akidah dengan Syariat?',
    modelAnswerArabic:
      'تَقُوْمُ دَعْوَةُ الرُّسُلِ عَلَى أَسَاسَيْنِ: (١) أَصْلُ العَقِيْدَةِ الثَّابِتُ الَّذِي لَا يَتَغَيَّرُ بِاخْتِلَافِ الأَزْمِنَةِ وَالأُمَمِ كَالإِيْمَانِ بِاللهِ وَرُسُلِهِ وَاليَوْمِ الآخِرِ؛ (٢) الشَّرَائِعُ وَالأَحْكَامُ العَمَلِيَّةُ الَّتِي تَتَغَيَّرُ مِنْ نَبِيٍّ إِلَى نَبِيٍّ بِحَسَبِ مَصَالِحِ الأُمَمِ، حَتَّى خُتِمَتْ بِشَرِيْعَةِ مُحَمَّدٍ ﷺ العَامَّةِ لِلْإِنْسِ وَالجِنِّ.',
    modelAnswerMalay:
      'Dakwah para rasul berdiri atas dua asas: (1) Akidah yang tetap sama di semua zaman iaitu beriman kepada Allah, malaikat, kitab, rasul, hari akhirat dan qadar; (2) Syariat (hukum amali) yang berubah-ubah mengikut keadaan setiap umat sehingga disempurnakan oleh syariat Nabi Muhammad SAW yang kekal bagi seluruh jin dan manusia.',
    keyPoints: [
      'Dua asas: Akidah dan Syariat (furu\' amaliyyah)',
      'Akidah kekal sama dari Nabi Nuh AS hingga Nabi Muhammad SAW',
      'Syariat berubah mengikut maslahat umat hingga syariat penutup Nabi Muhammad SAW',
    ],
  },
  {
    id: 'tauhid-ex-1-2',
    subjectId: 'tauhid',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 2',
    arabicQuestion:
      'بَيِّنْ مَنْهَجَ القُرْآنِ الكَرِيْمِ فِي عَرْضِ قَضَايَا التَّوْحِيْدِ وَبَرْهَنَتِهِ عَلَى وَحْدَانِيَّةِ اللهِ وَتَنْزِيْهِهِ.',
    malayQuestion:
      'Terangkan manhaj al-Quran dalam membentangkan isu Tauhid serta dalil al-Quran menolak syirik dan menetapkan keesaan Allah.',
    modelAnswerArabic:
      'جَمَعَ القُرْآنُ بَيْنَ العَقْلِ وَالوَحْيِ؛ فَدَعَا إِلَى النَّظَرِ فِي خَلْقِ السَّمَاوَاتِ وَالأَرْضِ، وَاسْتَدَلَّ بِدَلِيْلِ التَّمَانُعِ فِي قَوْلِهِ: ﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾، وَنَزَّهَ اللهَ عَنِ الوَلَدِ وَالشَّبِيْهِ بِقَوْلِهِ: ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾.',
    modelAnswerMalay:
      'Al-Quran menggabungkan akal dan wahyu dengan mengajak manusia merenung tanda alam (dalil kauniyyah), mengemukakan hujah tamanan dalam Surah al-Anbiya\' 21:22 bahawa berbilang tuhan akan merosakkan langit dan bumi, serta menyucikan Allah daripada anak dan keserupaan makhluk (Al-Syura 42:11).',
    keyPoints: [
      'Menggabungkan akal dengan wahyu (tiada paksaan atau taqlid buta)',
      'Dalil tamanan: Surah al-Anbiya\' 21:22',
      'Menolak anak tuhan & menetapkan kesucian sifat Allah: Al-Syura 42:11',
    ],
  },
  {
    id: 'tauhid-ex-1-3',
    subjectId: 'tauhid',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 3',
    arabicQuestion:
      'كَيْفَ نَتَعَامَلُ مَعَ آيَاتِ الصِّفَاتِ المُتَشَابِهَةِ كَقَوْلِهِ تَعَالَى: ﴿الرَّحْمٰنُ عَلَى العَرْشِ اسْتَوَى﴾؟ وَمَا حُكْمُ الخُرَافَاتِ كَقِرَاءَةِ الكَفِّ وَالتَّنْجِيْمِ؟',
    malayQuestion:
      'Bagaimanakah sikap Ahl al-Sunnah terhadap ayat mutasyabihat seperti Surah Taha ayat 5, dan apakah hukum amalan khurafat seperti tilik tapak tangan dan tanjim?',
    modelAnswerArabic:
      'نُؤْمِنُ بِهَا كَمَا وَرَدَتْ مَعَ تَنْزِيْهِ اللهِ عَنِ الجِسْمِيَّةِ وَالمَكَانِ وَالتَّشْبِيْهِ، وَتَفْوِيْضِ كَيْفِيَّتِهَا إِلَى اللهِ تَعَالَى. وَأَمَّا الخُرَافَاتُ كَقِرَاءَةِ الكَفِّ وَضَرْبِ الرَّمْلِ وَالتَّنْجِيْمِ وَادِّعَاءِ الغَيْبِ فَهِيَ مُحَرَّمَةٌ تُنَافِي التَّوْحِيْدَ.',
    modelAnswerMalay:
      'Kita wajib beriman dengannya sambil menyucikan Allah daripada jisim, tempat dan penyerupaan makhluk serta menyerahkan hakikat kaifiatnya kepada Allah. Adapun amalan khurafat seperti membaca tapak tangan, tenung pasir dan meramal bintang adalah haram dan bertentangan dengan tauhid kerana hanya Allah mengetahui ilmu ghaib.',
    keyPoints: [
      'Beriman tanpa tasybih atau takyif dan menyucikan Allah daripada bertempat',
      'Mengharamkan qira\'at al-kaff, darb al-raml, tanjim dan dakwaan mengetahui ghaib',
    ],
  },

  // BAB 02 (Kemunculan Ilmu Kalam & Firaq + Peperiksaan al-Azhar)
  {
    id: 'tauhid-ex-2-1',
    subjectId: 'tauhid',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 4',
    arabicQuestion:
      'اذْكُرِ الأَسْبَابَ الدَّاخِلِيَّةَ وَالخَارِجِيَّةَ لِنَشْأَةِ عِلْمِ الكَلَامِ فِي الإِسْلَامِ.',
    malayQuestion:
      'Nyatakan faktor dalaman dan faktor luaran yang membawa kepada kemunculan Ilmu Kalam dalam sejarah Islam.',
    modelAnswerArabic:
      'الأَسْبَابُ الدَّاخِلِيَّةُ: أُسْلُوْبُ القُرْآنِ المُحْتَجُّ بِالبَرَاهِيْنِ العَقْلِيَّةِ، ثُمَّ الفِتَنُ السِّيَاسِيَّةُ بَعْدَ مَقْتَلِ عُثْمَانَ رَضِيَ اللهُ عَنْهُ الَّتِي أَفْرَزَتِ الشِّيْعَةَ وَالخَوَارِجَ وَالمُرْجِئَةَ. وَالأَسْبَابُ الخَارِجِيَّةُ: دُخُوْلُ أُمَمٍ وَأَدْيَانٍ كَاليَهُوْدِ وَالنَّصَارَى وَالمَجُوْسِ وَالفَلْسَفَةِ اليُوْنَانِيَّةِ فِي البِلَادِ الإِسْلَامِيَّةِ مِمَّا اسْتَدْعَى الرَّدَّ العِلْمِيَّ عَلَى شُبُهَاتِهِمْ.',
    modelAnswerMalay:
      'Faktor dalaman: (1) gesaan al-Quran sendiri berhujah dengan dalil akal dan kebijaksanaan; (2) pergolakan politik selepas kesyahidan Khalifah Uthman RA yang melahirkan Syi\'ah, Khawarij dan Murji\'ah. Faktor luaran: pergaulan umat Islam dengan penganut Yahudi, Nasrani, Majusi, Dahriyyah dan penterjemahan falsafah Yunani sehingga ulama perlu membela akidah secara mantik.',
    keyPoints: [
      'Faktor dalaman: hujah al-Quran & kesan fitnah selepas syahidnya Uthman RA',
      'Faktor luaran: pertembungan agama asing & falsafah Yunani',
    ],
  },
  {
    id: 'tauhid-ex-2-2',
    subjectId: 'tauhid',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 5 (Al-Azhar 1990)',
    arabicQuestion:
      'مَنْ مُؤَسِّسُ فِرْقَةِ المُعْتَزِلَةِ؟ وَلِمَاذَا سُمُّوْا بِهٰذَا الاِسْمِ؟ وَمَا أُصُوْلُهُمُ الخَمْسَةُ؟',
    malayQuestion:
      'Siapakah pengasas aliran al-Mu\'tazilah, mengapakah mereka dinamakan sedemikian, dan sebutkan lima Usul Khamsah pegangan mereka?',
    modelAnswerArabic:
      'مُؤَسِّسُهُمْ وَاصِلُ بْنُ عَطَاءٍ (٨٠–١٣١ هـ)؛ سُمُّوْا مُعْتَزِلَةً لِأَنَّهُ اعْتَزَلَ مَجْلِسَ الحَسَنِ البَصْرِيِّ بِقَوْلِهِ إِنَّ مُرْتَكِبَ الكَبِيْرَةِ فِي مَنْزِلَةٍ بَيْنَ المَنْزِلَتَيْنِ. وَأُصُوْلُهُمُ الخَمْسَةُ: (١) التَّوْحِيْدُ (بِنَفْيِ الصِّفَاتِ وَخَلْقِ القُرْآنِ)، (٢) العَدْلُ (خَلْقُ العَبْدِ لِأَفْعَالِهِ وَوُجُوْبُ الأَصْلَحِ)، (٣) الوَعْدُ وَالوَعِيْدُ، (٤) المَنْزِلَةُ بَيْنَ المَنْزِلَتَيْنِ، (٥) الأَمْرُ بِالمَعْرُوْفِ وَالنَّهْيُ عَنِ المُنْكَرِ.',
    modelAnswerMalay:
      'Pengasasnya ialah Wasil bin \'Ata\' (80H–131H). Dinamakan Mu\'tazilah kerana beliau memisahkan diri (i\'tizal) dari majlis Imam Hasan al-Basri selepas berpendapat pelaku dosa besar berada di "al-Manzilah bayn al-Manzilatayn". Lima asas mereka: Tauhid (nafi sifat & kata al-Quran makhluk), \'Adl, Wa\'d wa Wa\'id, Manzilah bayn al-Manzilatayn, serta Amr Ma\'ruf Nahy Munkar.',
    keyPoints: [
      'Wasil bin \'Ata\' (80H–131H) keluar daripada majlis Hasan al-Basri',
      'Isu pelaku dosa besar: Manzilah bayn al-Manzilatayn',
      'Lima Usul Khamsah beserta tafsiran khas mereka',
    ],
  },
  {
    id: 'tauhid-ex-2-3',
    subjectId: 'tauhid',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 6 (Al-Azhar 1991)',
    arabicQuestion:
      'تَكَلَّمْ عَنِ الإِمَامِ أَبِي الحَسَنِ الأَشْعَرِيِّ وَالإِمَامِ أَبِي مَنْصُوْرٍ المَاتُرِيْدِيِّ، ثُمَّ اذْكُرْ خَمْسَةً مِنْ مَبَادِئِ أَهْلِ السُّنَّةِ وَالجَمَاعَةِ.',
    malayQuestion:
      'Ceritakan ringkas tentang Imam Abu al-Hasan al-Ash\'ari dan Imam Abu Mansur al-Maturidi serta nyatakan lima prinsip utama akidah Ahl al-Sunnah wal-Jama\'ah.',
    modelAnswerArabic:
      'الأَشْعَرِيُّ (٢٦٠–٣٣٠ هـ) عَاشَ ٤٠ سَنَةً فِي الاِعْتِزَالِ تِلْمِيْذًا لِلْجُبَّائِيِّ ثُمَّ تَرَكَهُ بَعْدَ مُنَاظَرَةِ الإِخْوَةِ الثَّلَاثَةِ وَأَعْلَنَ مَذْهَبَ السُّنَّةِ بِالبَصْرَةِ. وَالمَاتُرِيْدِيُّ (ت ٣٣٣ هـ) إِمَامُ السُّنَّةِ بِمَا وَرَاءَ النَّهْرِ. وَمِنْ مَبَادِئِهِمْ: إِثْبَاتُ الصِّفَاتِ الأَزَلِيَّةِ، كَلَامُ اللهِ غَيْرُ مَخْلُوْقٍ، رُؤْيَةُ اللهِ فِي الآخِرَةِ، اللهُ خَالِقُ أَفْعَالِ العِبَادِ مَعَ كَسْبِ العَبْدِ، وَمُرْتَكِبُ الكَبِيْرَةِ تَحْتَ المَشِيْئَةِ.',
    modelAnswerMalay:
      'Imam Abu al-Hasan al-Ash\'ari (260–330H) berpegang dengan Mu\'tazilah selama 40 tahun di bawah al-Jubba\'i sebelum kembali kepada manhaj Salaf setelah dialog Tiga Bersaudara; Imam Abu Mansur al-Maturidi (w. 333H) pula menjadi imam Ahl al-Sunnah di Samarkand. Lima prinsip mereka: menetapkan sifat azali Allah, al-Quran Kalam Allah bukan makhluk, rukyatullah di syurga, konsep kasb, serta pelaku dosa besar mukmin di bawah kehendak Allah.',
    keyPoints: [
      'Riwayat ringkas Imam al-Ash\'ari (Basrah) & Imam al-Maturidi (Samarkand)',
      'Sekurang-kurangnya 5 daripada 16 prinsip Ahl al-Sunnah wal-Jama\'ah',
    ],
  },

  // BAB 03 (Mabadi' Tauhid & Hukum Akal)
  {
    id: 'tauhid-ex-3-1',
    subjectId: 'tauhid',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 7',
    arabicQuestion:
      'عَرِّفْ عِلْمَ التَّوْحِيْدِ لُغَةً وَشَرْعًا وَاصْطِلَاحًا، وَمَا مَوْضُوْعُهُ وَمَا حُكْمُ تَعَلُّمِهِ؟',
    malayQuestion:
      'Takrifkan Ilmu Tauhid dari sudut bahasa, syarak dan istilah, serta nyatakan objek kajian (mawdu\') dan hukum mempelajarinya.',
    modelAnswerArabic:
      'لُغَةً: العِلْمُ بِأَنَّ الشَّيْءَ وَاحِدٌ. شَرْعًا: إِفْرَادُ المَعْبُوْدِ بِالعِبَادَةِ مَعَ اعْتِقَادِ وَحْدَتِهِ ذَاتًا وَصِفَاتٍ وَأَفْعَالًا. اصْطِلَاحًا: عِلْمٌ يُقْتَدَرُ بِهِ عَلَى إِثْبَاتِ العَقَائِدِ الدِّيْنِيَّةِ بِالحُجَجِ العَقْلِيَّةِ وَالنَّقْلِيَّةِ. مَوْضُوْعُهُ: ذَاتُ اللهِ، ذَوَاتُ الرُّسُلِ، المُمْكِنَاتُ، وَالسَّمْعِيَّاتُ. وَحُكْمُهُ: فَرْضُ عَيْنٍ إِجْمَالًا وَفَرْضُ كِفَايَةٍ تَفْصِيْلًا.',
    modelAnswerMalay:
      'Bahasa: mengetahui sesuatu itu esa. Syarak: mengesakan Allah dalam ibadah dan akidah pada Zat, sifat serta perbuatan. Istilah: ilmu untuk membuktikan akidah agama menggunakan hujah akal dan naqli. Skop kajiannya: Zat Allah, para Rasul, alam mumkinat, dan Sam\'iyyat. Hukumnya fardhu \'ain secara ringkas (ijmali) bagi setiap mukallaf dan fardhu kifayah secara mendalam (tafsili).',
    keyPoints: [
      'Takrif bahasa, syarak (3 cabang tauhid) dan istilah',
      '4 skop kajian: Zat Allah, Rasul, Mumkinat, Sam\'iyyat',
      'Hukum: fardhu \'ain ijmali & fardhu kifayah tafsili',
    ],
  },
  {
    id: 'tauhid-ex-3-2',
    subjectId: 'tauhid',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 8 (Al-Azhar 1992)',
    arabicQuestion:
      'قَسِّمِ الحُكْمَ العَقْلِيَّ وَعَرِّفْ كُلَّ قِسْمٍ مَعَ التَّمْثِيْلِ لِلضَّرُوْرِيِّ وَالنَّظَرِيِّ، ثُمَّ بَيِّنِ الفَرْقَ بَيْنَهُ وَبَيْنَ الحُكْمِ العَادِيِّ.',
    malayQuestion:
      'Bahagikan Hukum Akal dan takrifkan setiap satunya berserta contoh Daruri dan Nazari, kemudian bezakan dengan Hukum Adat.',
    modelAnswerArabic:
      'الحُكْمُ العَقْلِيُّ ثَلَاثَةٌ: (١) الوَاجِبُ (مَا لَا يُتَصَوَّرُ عَدَمُهُ، ضَرُوْرِيٌّ كَالتَّحَيُّزِ لِلْجِرْمِ وَنَظَرِيٌّ كَوُجُوْدِ اللهِ)؛ (٢) المُسْتَحِيْلُ (مَا لَا يُتَصَوَّرُ وُجُوْدُهُ، ضَرُوْرِيٌّ كَاجْتِمَاعِ الضِّدَّيْنِ وَنَظَرِيٌّ كَالشَّرِيْكِ لِلّٰهِ)؛ (٣) الجَائِزُ (مَا يَقْبَلُ الوُجُوْدَ وَالعَدَمَ، ضَرُوْرِيٌّ كَالْحَرَكَةِ وَالسُّكُوْنِ وَنَظَرِيٌّ كَإِثَابَةِ العَاصِي). وَالفَرْقُ أَنَّ الحُكْمَ العَادِيَّ يَسْتَنِدُ إِلَى التَّكْرَارِ وَيَصِحُّ تَخَلُّفُهُ، أَمَّا العَقْلِيُّ فَلَا يَتَخَلَّفُ أَبَدًا.',
    modelAnswerMalay:
      'Hukum Akal terbahagi tiga: (1) Wajib \'Aqli: mustahil tiada (Daruri: jirim mengambil ruang; Nazari: wujud Allah); (2) Mustahil \'Aqli: mustahil ada (Daruri: berhimpun dua lawan; Nazari: sekutu Allah); (3) Ja\'iz \'Aqli: boleh ada atau tiada (Daruri: gerak dan diam; Nazari: Allah memberi pahala kepada orang berdosa atau menyeksa orang taat — sekadar andaian akal sebelum syarak). Bezanya dengan Hukum Adat ialah Hukum Adat berasaskan kebiasaan yang berulang dan boleh berubah, sedangkan Hukum Akal kekal mutlak.',
    keyPoints: [
      '3 bahagian Hukum Akal: Wajib, Mustahil, Ja\'iz beserta contoh Daruri & Nazari',
      'Hukum Adat boleh takhaluf (seperti api tidak membakar Nabi Ibrahim AS), Hukum Akal tidak berubah',
    ],
  },

  // BAB 04 (Ma'rifah, Wujub & Ahl al-Fatrah)
  {
    id: 'tauhid-ex-4-1',
    subjectId: 'tauhid',
    lessonId: 4,
    questionNumber: 'Bab 04 · Soalan 9',
    arabicQuestion:
      'مَا تَعْرِيْفُ المَعْرِفَةِ فِي عِلْمِ التَّوْحِيْدِ؟ وَاشْرَحْ قُيُوْدَ التَّعْرِيْفِ مَعَ بَيَانِ حَدِّ مَعْرِفَةِ اللهِ.',
    malayQuestion:
      'Apakah takrif Ma\'rifah dalam Ilmu Tauhid? Jelaskan setiap batasan (qayd) dalam takrif tersebut serta batas kemampuan akal mengenal Allah.',
    modelAnswerArabic:
      'المَعْرِفَةُ هِيَ: الإِدْرَاكُ الجَازِمُ المُطَابِقُ لِلْوَاقِعِ عَنْ دَلِيْلٍ. فَـ«الجَازِمُ» يُخْرِجُ الظَّنَّ وَالشَّكَّ وَالوَهْمَ؛ وَ«المُطَابِقُ لِلْوَاقِعِ» يُخْرِجُ الجَهْلَ المُرَكَّبَ؛ وَ«عَنْ دَلِيْلٍ» يُخْرِجُ التَّقْلِيْدَ الصَّحِيْحَ. وَحَدُّ مَعْرِفَةِ اللهِ مَعْرِفَةُ مَا يَجِبُ وَيَسْتَحِيْلُ وَيَجُوْزُ فِي حَقِّهِ تَعَالَى لَا إِدْرَاكُ كُنْهِ ذَاتِهِ.',
    modelAnswerMalay:
      'Ma\'rifah ialah tanggapan hati yang pasti (jazim), bertepatan dengan hakikat sebenar (mutabiq lil-waqi\'), dan bersandarkan dalil. Syarat jazim menolak syak, wahm dan zann; mutabiq menolak jahil murakkab; dan \'an dalil menolak taqlid. Batas mengenal Allah bukan menembusi hakikat Zat-Nya (kerana terlarang dalam hadis), sebaliknya mengenal sifat wajib, mustahil dan harus bagi-Nya.',
    keyPoints: [
      'Takrif 3 qayd: Jazim + Mutabiq lil-Waqi\' + \'An Dalil',
      'Menjelaskan zann, syak, wahm, jahil murakkab dan taqlid',
      'Batas ma\'rifah: mengenal sifat Allah, bukan kunh al-Dhat',
    ],
  },
  {
    id: 'tauhid-ex-4-2',
    subjectId: 'tauhid',
    lessonId: 4,
    questionNumber: 'Bab 04 · Soalan 10 (Al-Azhar 1991/1992)',
    arabicQuestion:
      'اذْكُرْ مَذَاهِبَ العُلَمَاءِ فِي طَرِيْقِ وُجُوْبِ المَعْرِفَةِ، وَمَا حُكْمُ أَهْلِ الفَتْرَةِ وَأَبَوَيِ النَّبِيِّ ﷺ عِنْدَ أَهْلِ السُّنَّةِ؟',
    malayQuestion:
      'Terangkan tiga mazhab ulama tentang jalan kewajipan mengenal Allah (Tariq al-Wujub), serta nyatakan hukum Ahl al-Fatrah dan kedua ibu bapa Nabi SAW.',
    modelAnswerArabic:
      'الأَشَاعِرَةُ: الوُجُوْبُ بِالشَّرْعِ فَقَطْ لِقَوْلِهِ ﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾. المُعْتَزِلَةُ: بِالعَقْلِ وَحْدَهُ. المَاتُرِيْدِيَّةُ: لَهُمْ قَوْلَانِ يَرْجِعَانِ إِلَى وُسْعِ التَّكْلِيْفِ وَأَنَّ الإِدْرَاكَ بِالعَقْلِ وَالعِقَابَ بِالشَّرْعِ. وَحُكْمُ أَهْلِ الفَتْرَةِ وَأَبَوَيِ النَّبِيِّ ﷺ أَنَّهُمْ نَاجُوْنَ عِنْدَ الأَشَاعِرَةِ، وَفَصَّلَ الغَزَالِيُّ النَّاسَ فِيْهَا ثَلَاثَ فِئَاتٍ.',
    modelAnswerMalay:
      'Asha\'irah berpendapat kewajipan hanyalah melalui syarak (Al-Isra\' 17:15); Mu\'tazilah mendakwa akal mewajibkannya sebelum wahyu; Maturidiyyah memiliki dua pendapat yang mengharmonikan peranan akal sebagai alat dan syarak sebagai penentu pahala/dosa. Ahl al-Fatrah serta kedua ibu bapa Nabi SAW dihukumkan selamat (najun) oleh Asha\'irah, dengan perincian 3 golongan oleh Imam al-Ghazali.',
    keyPoints: [
      'Asha\'irah (Syarak: 17:15) vs Mu\'tazilah (Akal + kisah singa) vs Maturidiyyah',
      'Keselamatan Ahl al-Fatrah & kedua ibu bapa Nabi SAW (26:219)',
      'Pecahan 3 golongan oleh Imam al-Ghazali',
    ],
  },

  // BAB 05 (Awwal al-Wajibat, Nazar & Taqlid)
  {
    id: 'tauhid-ex-5-1',
    subjectId: 'tauhid',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 11',
    arabicQuestion:
      'مَا أَوَّلُ الوَاجِبَاتِ عَلَى المُكَلَّفِ عِنْدَ العُلَمَاءِ؟ وَمَا تَعْرِيْفُ النَّظَرِ وَدَلِيْلُ وُجُوْبِهِ؟',
    malayQuestion:
      'Apakah kewajipan pertama atas seorang mukallaf menurut perselisihan ulama, dan apakah takrif al-Nazar berserta dalil kewajipannya?',
    modelAnswerArabic:
      'قَالَ الأَشْعَرِيُّ: مَعْرِفَةُ اللهِ؛ وَالبَاقِلَّانِيُّ وَالمُعْتَزِلَةُ: النَّظَرُ المُؤَدِّي إِلَيْهَا؛ وَإِمَامُ الحَرَمَيْنِ: القَصْدُ إِلَى النَّظَرِ. وَالنَّظَرُ هُوَ تَرْتِيْبُ أُمُوْرٍ مَعْلُوْمَةٍ لِيُتَوَصَّلَ بِهَا إِلَى مَعْلُوْمٍ مَجْهُوْلٍ، وَيَجِبُ لِقَوْلِهِ تَعَالَى: ﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾.',
    modelAnswerMalay:
      'Imam al-Ash\'ari: Ma\'rifatullah; al-Baqillani & Mu\'tazilah: al-Nazar; Imam al-Haramayn: al-Qasd ila al-Nazar (perbezaan lafaz antara tujuan dan wasilah). Al-Nazar ialah menyusun pengetahuan sedia ada di akal bagi menemukan perkara yang belum diketahui, dan hukumnya wajib berdasarkan Surah Ali \'Imran 3:190 serta hadis Ibnu Hibban.',
    keyPoints: [
      '3 pendapat utama Awwal al-Wajibat (al-Ash\'ari, al-Baqillani, al-Haramayn)',
      'Takrif al-Nazar & dalil Surah Ali \'Imran 3:190 / Al-Dhariyat 51:21',
    ],
  },
  {
    id: 'tauhid-ex-5-2',
    subjectId: 'tauhid',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 12 (Al-Azhar 1991/1992)',
    arabicQuestion:
      'مَا التَّقْلِيْدُ؟ وَمَا حُكْمُ إِيْمَانِ المُقَلِّدِ الجَازِمِ فِي الدُّنْيَا وَالآخِرَةِ؟ وَمَا تَحْقِيْقُ الإِمَامِ تَاجِ الدِّيْنِ السُّبْكِيِّ؟',
    malayQuestion:
      'Apakah maksud Taqlid? Jelaskan hukum iman Muqallid Jazim di dunia dan 6 pendapat ulama di akhirat beserta tahqiq Imam Taj al-Din al-Subki.',
    modelAnswerArabic:
      'التَّقْلِيْدُ قَبُوْلُ قَوْلِ الغَيْرِ بِلَا دَلِيْلٍ. فَفِي الدُّنْيَا تَجْرِي عَلَى المُقَلِّدِ الجَازِمِ أَحْكَامُ الإِسْلَامِ إِجْمَاعًا. وَفِي الآخِرَةِ سِتَّةُ أَقْوَالٍ أَصَحُّهَا الثَّالِثُ: أَنَّهُ مُؤْمِنٌ نَاجٍ وَيَعْصِي بِتَرْكِ النَّظَرِ إِنْ كَانَ قَادِرًا. وَحَقَّقَ السُّبْكِيُّ أَنَّ العَامِّيَّ المَسْتَدِلَّ بِفِطْرَتِهِ وَجَزْمِهِ كَالْجِبَالِ لَيْسَ مُقَلِّدًا بَلْ هُوَ عَارِفٌ.',
    modelAnswerMalay:
      'Taqlid ialah menerima pegangan orang lain tanpa dalil. Bagi Muqallid Ghayr Jazim (ragu), sepakat ulama ia kufur. Bagi Muqallid Jazim, di dunia ia dihukum Muslim secara ijmak; di akhirat pula ada 6 pendapat dengan pendapat ke-3 paling sahih iaitu beriman dan selamat tetapi berdosa meninggalkan nazar jika berkemampuan. Imam al-Subki mentahqiqkan orang awam yang hatinya teguh dan mengenal Pencipta melalui bukti fitrah alam sudah terkeluar daripada taqlid tercela.',
    keyPoints: [
      'Beza Muqallid Ghayr Jazim (kufur ijmak) vs Muqallid Jazim',
      'Hukum dunia (Muslim) & 6 pendapat akhirat (pendapat ke-3 paling rajih)',
      'Tahqiq Imam Taj al-Din al-Subki tentang iman fitrah orang awam',
    ],
  },

  // BAB 06 (Iman, Islam & Ziyadah/Nuqsan)
  {
    id: 'tauhid-ex-6-1',
    subjectId: 'tauhid',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 13',
    arabicQuestion:
      'اذْكُرِ المَذَاهِبَ الثَّلَاثَةَ فِي حَقِيْقَةِ الإِيْمَانِ شَرْعًا، وَمَا حُكْمُ مَنْ صَدَّقَ بِقَلْبِهِ وَلَمْ يَنْطِقْ بِالشَّهَادَتَيْنِ عِنْدًا أَوْ عَجْزًا؟',
    malayQuestion:
      'Jelaskan tiga mazhab ulama tentang hakikat Iman dari sudut syarak, serta nyatakan hukum orang yang membenarkan dalam hati tetapi tidak mengucap Syahadatayn secara sengaja atau kerana uzur.',
    modelAnswerArabic:
      'المَذَاهِبُ الثَّلَاثَةُ: (١) الأَشَاعِرَةُ وَالمَاتُرِيْدِيَّةُ: التَّصْدِيْقُ القَلْبِيُّ فَقَطْ وَالنُّطْقُ شَرْطٌ لِأَحْكَامِ الدُّنْيَا؛ (٢) أَبُوْ حَنِيْفَةَ: التَّصْدِيْقُ وَالإِقْرَارُ رُكْنَانِ؛ (٣) السَّلَفُ وَالفُقَهَاءُ وَالمُحَدِّثُوْنَ: التَّصْدِيْقُ وَالإِقْرَارُ وَالعَمَلُ شَرْطُ كَمَالٍ. فَمَنْ صَدَّقَ وَأَبَى النُّطْقَ بِلَا عُذْرٍ فَهُوَ مُؤْمِنٌ عِنْدَ اللهِ عَاصٍ (وَقِيْلَ كَافِرٌ إِنْ أَبَى)، وَمَنْ عَجَزَ كَالأَخْرَسِ فَهُوَ مُؤْمِنٌ نَاجٍ بِاتِّفَاقٍ.',
    modelAnswerMalay:
      'Tiga mazhab hakikat Iman: (1) Asha\'irah & Maturidiyyah: Tasdiq hati sahaja (lafaz syahadah syarat hukum dunia); (2) Abu Hanifah: Tasdiq dan Iqrar dua rukun; (3) Salaf, Muhaddithin dan Fuqaha: Tasdiq, Iqrar dan Amal sebagai syarat kesempurnaan (berbeza dengan Khawarij). Sesiapa beriman di hati dan uzur bisu/dipaksa tetap mukmin selamat; manakala yang enggan mengucap tanpa uzur dihukum mukmin yang derhaka di sisi Allah (selagi tidak membangkang syahadah).',
    keyPoints: [
      '3 mazhab syarak tentang rukun Iman (Tasdiq vs Tasdiq+Iqrar vs Tasdiq+Iqrar+Amal)',
      'Perbezaan Amal antara Salaf (syarat kamal) dan Khawarij (syarat sah)',
      'Hukum orang bisu/uzur vs orang enggan melafazkan Syahadatayn',
    ],
  },
  {
    id: 'tauhid-ex-6-2',
    subjectId: 'tauhid',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 14',
    arabicQuestion:
      'بَيِّنِ العَلَاقَةَ بَيْنَ الإِيْمَانِ وَالإِسْلَامِ إِذَا اجْتَمَعَا وَإِذَا افْتَرَقَا، مَعَ الدَّلِيْلِ مِنَ القُرْآنِ.',
    malayQuestion:
      'Terangkan hubungan antara Iman dengan Islam apabila kedua-duanya disebut bersama dan apabila disebut berasingan berserta dalil al-Quran.',
    modelAnswerArabic:
      'إِذَا اجْتَمَعَا فِي نَصٍّ وَاحِدٍ افْتَرَقَا مَعْنًى: فَالإِيْمَانُ تَصْدِيْقُ القَلْبِ وَالإِسْلَامُ انْقِيَادُ الجَوَارِحِ، كَقَوْلِهِ: ﴿قَالَتِ الْأَعْرَابُ آمَنَّا ۖ قُل لَّمْ تُؤْمِنُوا وَلَٰكِن قُولُوا أَسْلَمْنَا﴾. وَإِذَا افْتَرَقَا تَرَادَفَا وَدَلَّ أَحَدُهُمَا عَلَى الآخَرِ، كَقَوْلِهِ تَعَالَى: ﴿فَأَخْرَجْنَا مَن كَانَ فِيهَا مِنَ الْمُؤْمِنِينَ * فَمَا وَجَدْنَا فِيهَا غَيْرَ بَيْتٍ مِّنَ الْمُسْلِمِينَ﴾.',
    modelAnswerMalay:
      'Kaedahnya: jika disebut serentak dalam satu nas (seperti Surah al-Hujurat 49:14 dan hadis Jibril), kedua-duanya berbeza makna — Iman bermaksud keyakinan batin dan Islam bermaksud amalan zahir. Jika disebut salah satu secara terasing (seperti Al-Dhariyat 51:35–36 dan Ali \'Imran 3:85), maknanya saling melengkapi dan merangkumi kedua-duanya.',
    keyPoints: [
      'Apabila berhimpun (ijtima\'), berbeza makna: batin (Iman) vs zahir (Islam) — Surah 49:14',
      'Apabila terpisah (iftiraq), bermakna seerti dan saling melengkapi — Surah 51:35–36 & 3:85',
    ],
  },
  {
    id: 'tauhid-ex-6-3',
    subjectId: 'tauhid',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 15 (Al-Azhar 1990/1992)',
    arabicQuestion:
      'هَلْ يَزِيْدُ الإِيْمَانُ وَيَنْقُصُ؟ فَصِّلْ قَوْلَ العُلَمَاءِ فِي إِيْمَانِ المَلَائِكَةِ وَالأَنْبِيَاءِ وَالإِنْسِ وَالجِنِّ.',
    malayQuestion:
      'Adakah Iman bertambah dan berkurang? Perincikan hukumnya bagi malaikat, para nabi, serta tiga mazhab ulama bagi jin dan manusia.',
    modelAnswerArabic:
      'إِيْمَانُ المَلَائِكَةِ ثَابِتٌ لَا يَزِيْدُ وَلَا يَنْقُصُ، وَإِيْمَانُ الأَنْبِيَاءِ يَزِيْدُ وَلَا يَنْقُصُ. وَفِي إِيْمَانِ الجِنِّ وَالإِنْسِ ثَلَاثَةُ مَذَاهِبَ: (١) يَزِيْدُ بِالطَّاعَةِ وَيَنْقُصُ بِالمَعْصِيَةِ عِنْدَ السَّلَفِ وَالشَّافِعِيِّ وَجُمْهُوْرِ الأَشَاعِرَةِ لِقَوْلِهِ ﴿وَإِذَا تُلِيَتْ عَلَيْهِمْ آيَاتُهُ زَادَتْهُمْ إِيمَانًا﴾؛ (٢) لَا يَزِيْدُ وَلَا يَنْقُصُ عِنْدَ أَبِي حَنِيْفَةَ؛ (٣) يَزِيْدُ وَلَا يَنْقُصُ عِنْدَ الخَطَّابِيِّ وَالجُوَيْنِيِّ.',
    modelAnswerMalay:
      'Iman malaikat tetap (tidak bertambah atau berkurang); iman para nabi bertambah namun tidak berkurang. Bagi jin dan manusia terdapat 3 pendapat: (1) Bertambah dengan taat dan berkurang dengan maksiat (Salaf, al-Shafi\'i & jumhur Asha\'irah — Al-Anfal 8:2); (2) Tidak bertambah atau berkurang pada zat tasdiq walaupun berbeza buah amalnya (Abu Hanifah); (3) Bertambah sahaja tanpa berkurang (al-Khattabi & Imam al-Haramayn).',
    keyPoints: [
      'Malaikat (tetap), Para Nabi (bertambah sahaja)',
      'Manusia & Jin: 3 mazhab berserta dalil Al-Anfal 8:2 & Al-Baqarah 2:143',
    ],
  },

  // BAB 07 (Huduth al-'Alam & Peperiksaan al-Azhar)
  {
    id: 'tauhid-ex-7-1',
    subjectId: 'tauhid',
    lessonId: 7,
    questionNumber: 'Bab 07 · Soalan 16',
    arabicQuestion:
      'عَرِّفِ العَالَمَ وَأَقْسَامَهُ، وَمَا المُرَادُ بِالجَوْهَرِ وَالعَرَضِ مَعَ التَّمْثِيْلِ؟',
    malayQuestion:
      'Takrifkan maksud al-\'Alam dan bahagiannya, serta jelaskan pengertian Jawhar dan \'Arad beserta contoh masing-masing.',
    modelAnswerArabic:
      'العَالَمُ هُوَ كُلُّ مَا سِوَى اللهِ تَعَالَى وَصِفَاتِهِ مِنَ المَوْجُوْدَاتِ، وَيَنْقَسِمُ إِلَى عَالَمٍ عُلْوِيٍّ (كَالسَّمَاوَاتِ وَالشَّمْسِ) وَسُفْلِيٍّ (كَالأَرْضِ وَالإِنْسَانِ). وَالجَوْهَرُ: الجِسْمُ المُتَحَيِّزُ القَائِمُ بِنَفْسِهِ كَالشَّجَرِ وَالحَجَرِ؛ وَالعَرَضُ: الصِّفَةُ الطَّارِئَةُ القَائِمَةُ بِالجَوْهَرِ كَالحَرَكَةِ وَالسُّكُوْنِ وَاللَّوْنِ.',
    modelAnswerMalay:
      'Al-\'Alam ialah segala yang wujud selain Zat Allah dan sifat-Nya, terbahagi kepada Alam \'Ulwi (langit, matahari, bintang, Arasy) dan Alam Sufli (bumi, manusia, tumbuhan, haiwan). Jawhar ialah jisim mengambil ruang yang berdiri sendiri (seperti batu dan tubuh badan), manakala \'Arad ialah sifat mendatang yang menumpang pada jawhar (seperti gerak, diam, warna dan rasa).',
    keyPoints: [
      'Takrif al-\'Alam & pecahan Alam \'Ulwi dan Sufli',
      'Takrif & contoh Jawhar (berdiri sendiri, mengambil ruang) vs \'Arad (sifat menumpang)',
    ],
  },
  {
    id: 'tauhid-ex-7-2',
    subjectId: 'tauhid',
    lessonId: 7,
    questionNumber: 'Bab 07 · Soalan 17 (Al-Azhar 1990/1991)',
    arabicQuestion:
      'كَيْفَ تَسْتَدِلُّ عَقْلًا عَلَى حُدُوْثِ الأَعْرَاضِ ثُمَّ عَلَى حُدُوْثِ الجَوَاهِرِ لِإِثْبَاتِ وُجُوْدِ الصَّانِعِ القَدِيْمِ؟',
    malayQuestion:
      'Bagaimanakah cara membuktikan secara akal kebaharuan A\'rad dan kebaharuan Jawahir sehingga membawa kepada pembuktian adanya Pencipta Yang Maha Qadim?',
    modelAnswerArabic:
      'أَوَّلًا حُدُوْثُ الأَعْرَاضِ: بِالمُشَاهَدَةِ وَطَرَيَانِ العَدَمِ، كَالْحَرَكَةِ يَعْقُبُهَا السُّكُوْنُ؛ وَمَا طَرَأَ عَلَيْهِ العَدَمُ اسْتَحَالَ قِدَمُهُ. ثَانِيًا حُدُوْثُ الجَوَاهِرِ: لِمُلَازَمَتِهَا لِلْأَعْرَاضِ الحَادِثَةِ وَعَدَمِ سَبْقِهَا عَلَيْهَا، وَمُلَازِمُ الحَادِثِ حَادِثٌ. فَالْعَالَمُ كُلُّهُ حَادِثٌ وَكُلُّ حَادِثٍ لَا بُدَّ لَهُ مِنْ مُحْدِثٍ قَدِيْمٍ هُوَ اللهُ تَعَالَى.',
    modelAnswerMalay:
      'Langkah 1 (Huduth al-A\'rad): Penyaksian pancaindera membuktikan sifat berubah dan hilang (contoh gerak diganti diam), dan sesuatu yang menerima ketiadaan mustahil bersifat qadim. Langkah 2 (Huduth al-Jawahir): Setiap jisim sentiasa terikat dengan sifat A\'rad dan tidak mendahuluinya; kaedah mantik menyatakan yang bersekali dengan benda baharu turut bersifat baharu. Kesimpulannya seluruh alam adalah baharu dan wajib ada Pencipta Yang Qadim iaitu Allah.',
    keyPoints: [
      'Dalil A\'rad: musyahadah & tarayan al-\'adam (mustahil qadim)',
      'Dalil Jawahir: mulazim al-hadith hadith',
      'Natijah: alam baharu dan wajib ada Muhdith Yang Qadim (Allah SWT)',
    ],
  },
];

export const ALL_TAUHID_FLASHCARDS: Flashcard[] = [
  // BAB 01
  {
    id: 't-fc-1-1',
    lessonId: 1,
    subjectId: 'tauhid',
    frontArabic: 'العَقِيْدَةُ وَالشَّرِيْعَةُ',
    frontHintMalay: 'Dua Asas Dakwah Sekalian Para Rasul',
    backTitleMalay: 'Akidah Tetap, Syariat Berubah',
    backExplanationMalay:
      'Usul Akidah (keimanan) kekal sama merentasi semua nabi (42:13), sedangkan Syariat (hukum amali) berubah mengikut keperluan zaman sehingga sempurna dengan syariat Nabi Muhammad SAW (5:48).',
    dalilRef: 'Surah Al-Syura 42:13',
  },
  {
    id: 't-fc-1-2',
    lessonId: 1,
    subjectId: 'tauhid',
    frontArabic: '﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾',
    frontHintMalay: 'Hujah Akal al-Quran Menolak Berbilang Tuhan',
    backTitleMalay: 'Dalil al-Tamanu\' (Saling Menegah)',
    backExplanationMalay:
      'Keteraturan langit dan bumi membuktikan Penciptanya Tunggal; andai tuhan berbilang, kehendak mereka akan bertembung dan alam pasti binasa.',
    dalilRef: "Surah Al-Anbiya' 21:22",
  },
  {
    id: 't-fc-1-3',
    lessonId: 1,
    subjectId: 'tauhid',
    frontArabic: '﴿الرَّحْمٰنُ عَلَى العَرْشِ اسْتَوَى﴾',
    frontHintMalay: 'Sikap Terhadap Ayat Mutasyabihat (Tanbih m.s. 2 & 5)',
    backTitleMalay: 'Tanzih & Tafwid Kaifiat',
    backExplanationMalay:
      'Mengimani sifat sebagaimana nas tanpa tasybih, tanpa ta\'til dan menyucikan Allah daripada sifat jisim atau bertempat sambil menyerahkan hakikat kaifiat kepada Allah.',
    dalilRef: 'Surah Taha 20:5',
  },

  // BAB 02
  {
    id: 't-fc-2-1',
    lessonId: 2,
    subjectId: 'tauhid',
    frontArabic: 'المَنْزِلَةُ بَيْنَ المَنْزِلَتَيْنِ',
    frontHintMalay: 'Doktrin Pangkal Kelahiran Mu\'tazilah (Wasil bin \'Ata\')',
    backTitleMalay: 'Kedudukan Antara Iman & Kufur',
    backExplanationMalay:
      'Wasil bin \'Ata\' memisahkan diri dari majlis Hasan al-Basri kerana mendakwa pelaku dosa besar bukan mukmin dan bukan kafir, tetapi di tengah-tengah dan kekal di neraka jika tidak bertaubat.',
  },
  {
    id: 't-fc-2-2',
    lessonId: 2,
    subjectId: 'tauhid',
    frontArabic: 'الأُصُوْلُ الخَمْسَةُ لِلْمُعْتَزِلَةِ',
    frontHintMalay: 'Lima Asas Utama Aliran Mu\'tazilah',
    backTitleMalay: '5 Usul Khamsah',
    backExplanationMalay:
      'Tauhid (menafi sifat ma\'ani & dakwa al-Quran makhluk), \'Adl (manusia cipta perbuatan & wajib al-Aslah), Wa\'d & Wa\'id, Manzilah bayn al-Manzilatayn, serta Amr Ma\'ruf Nahy Munkar.',
  },
  {
    id: 't-fc-2-3',
    lessonId: 2,
    subjectId: 'tauhid',
    frontArabic: 'أَبُوْ الحَسَنِ الأَشْعَرِيُّ وَأَبُوْ مَنْصُوْرٍ المَاتُرِيْدِيُّ',
    frontHintMalay: 'Dua Imam Pengasas Manhaj Ahl al-Sunnah wal-Jama\'ah',
    backTitleMalay: 'Imam al-Ash\'ari (330H) & Imam al-Maturidi (333H)',
    backExplanationMalay:
      'Kedua-duanya menyusun hujah akal yang seimbang dengan al-Quran dan Sunnah untuk membela sifat azali Allah, Kalam qadim, rukyatullah, dan konsep kasb.',
  },

  // BAB 03
  {
    id: 't-fc-3-1',
    lessonId: 3,
    subjectId: 'tauhid',
    frontArabic: 'فَرْضُ عَيْنٍ إِجْمَالًا وَفَرْضُ كِفَايَةٍ تَفْصِيْلًا',
    frontHintMalay: 'Hukum Mempelajari Ilmu Tauhid (Mabadi\' Ke-8)',
    backTitleMalay: 'Kewajipan Individu vs Kolektif',
    backExplanationMalay:
      'Wajib atas setiap mukallaf mengenal akidah dengan dalil ringkas (ijmali), manakala mendalami dalil terperinci bagi mematahkan syubhah adalah fardhu kifayah.',
  },
  {
    id: 't-fc-3-2',
    lessonId: 3,
    subjectId: 'tauhid',
    frontArabic: 'الحُكْمُ الشَّرْعِيُّ وَالحُكْمُ العَادِيُّ',
    frontHintMalay: 'Perbezaan Sumber Hukum Sebelum Hukum Akal',
    backTitleMalay: 'Syarak (Taklifi/Wad\'i) vs Adat (Berulang)',
    backExplanationMalay:
      'Hukum Syarak berpunca daripada khitab Allah (Taklifi 5 & Wad\'i 3). Hukum Adat bersandarkan kebiasaan yang berulang dan boleh berubah kerana Allah al-Mu\'aththir al-Haqiqi.',
  },
  {
    id: 't-fc-3-3',
    lessonId: 3,
    subjectId: 'tauhid',
    frontArabic: 'الوَاجِبُ وَالمُسْتَحِيْلُ وَالجَائِزُ العَقْلِيُّ',
    frontHintMalay: 'Tiga Bahagian Utama Hukum Akal',
    backTitleMalay: 'Pecahan Hukum \'Aqli (Daruri & Nazari)',
    backExplanationMalay:
      'Wajib \'Aqli (mustahil tiada), Mustahil \'Aqli (mustahil wujud), dan Ja\'iz \'Aqli (boleh wujud atau tiada). Masing-masing terbahagi kepada Daruri (spontan) dan Nazari (berdalil).',
  },

  // BAB 04
  {
    id: 't-fc-4-1',
    lessonId: 4,
    subjectId: 'tauhid',
    frontArabic: 'الإِدْرَاكُ الجَازِمُ المُطَابِقُ لِلْوَاقِعِ عَنْ دَلِيْلٍ',
    frontHintMalay: 'Takrif Ma\'rifah dengan 3 Syarat Utama',
    backTitleMalay: 'Hakikat Ma\'rifatullah',
    backExplanationMalay:
      'Jazim mengeluarkan zann/syak/wahm; Mutabiq mengeluarkan jahil murakkab; \'An dalil mengeluarkan taqlid — bukan mengetahui hakikat Zat Allah, melainkan sifat wajib/mustahil/harus bagi-Nya.',
  },
  {
    id: 't-fc-4-2',
    lessonId: 4,
    subjectId: 'tauhid',
    frontArabic: '﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾',
    frontHintMalay: 'Hujah Tariq al-Wujub Mazhab Asha\'irah',
    backTitleMalay: 'Syarak Penentu Kewajipan & Azab',
    backExplanationMalay:
      'Berbeza dengan Mu\'tazilah yang mendakwa akal mewajibkan iman sebelum wahyu, Asha\'irah bertegas azab dan pahala hanya ditetapkan setelah kedatangan rasul.',
    dalilRef: "Surah Al-Isra' 17:15",
  },
  {
    id: 't-fc-4-3',
    lessonId: 4,
    subjectId: 'tauhid',
    frontArabic: 'حُكْمُ أَهْلِ الفَتْرَةِ وَأَبَوَيِ النَّبِيِّ ﷺ',
    frontHintMalay: 'Kedudukan Umat Tanpa Dakwah Rasul',
    backTitleMalay: 'Selamat (Najun) Menurut Jumhur Asha\'irah',
    backExplanationMalay:
      'Ahl al-Fatrah serta kedua ibu bapa Nabi SAW (Abdullah & Aminah) selamat daripada azab neraka; Imam al-Ghazali membahagikan manusia luar dakwah kepada 3 golongan.',
    dalilRef: "Surah Al-Syu'ara' 26:219",
  },

  // BAB 05
  {
    id: 't-fc-5-1',
    lessonId: 5,
    subjectId: 'tauhid',
    frontArabic: 'أَوَّلُ الوَاجِبَاتِ عَلَى المُكَلَّفِ',
    frontHintMalay: 'Khilaf Antara al-Ash\'ari, al-Baqillani & al-Haramayn',
    backTitleMalay: 'Ma\'rifah vs Nazar vs Qasd ila al-Nazar',
    backExplanationMalay:
      'Al-Ash\'ari melihat kepada tujuan akhir (Ma\'rifah); al-Baqillani kepada jalan terdekat (Nazar); Imam al-Haramayn kepada langkah mula (niat bernazar).',
  },
  {
    id: 't-fc-5-2',
    lessonId: 5,
    subjectId: 'tauhid',
    frontArabic: '﴿إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ﴾',
    frontHintMalay: 'Dalil Kewajipan Berfikir (Al-Nazar)',
    backTitleMalay: 'Ayat Anfus & Afaq Membina Keyakinan',
    backExplanationMalay:
      'Memerhati aturan alam semesta dan diri sendiri menjadi perintah langsung al-Quran bagi memantapkan akidah tanpa taqlid buta.',
    dalilRef: "Surah Ali 'Imran 3:190",
  },
  {
    id: 't-fc-5-3',
    lessonId: 5,
    subjectId: 'tauhid',
    frontArabic: 'المُقَلِّدُ الجَازِمُ وَتَحْقِيْقُ السُّبْكِيِّ',
    frontHintMalay: 'Enam Pendapat Tentang Iman Muqallid di Akhirat',
    backTitleMalay: 'Beriman Selamat (Pendapat Ke-3 Rajih)',
    backExplanationMalay:
      'Pendapat paling sahih: iman Muqallid Jazim sah dan selamat, tetapi berdosa tinggal nazar jika mampu. Imam Taj al-Din al-Subki mengira orang awam beriman fitrah sebagai \'arif.',
    dalilRef: 'Surah Al-Baqarah 2:286',
  },

  // BAB 06
  {
    id: 't-fc-6-1',
    lessonId: 6,
    subjectId: 'tauhid',
    frontArabic: 'المَذَاهِبُ الثَّلَاثَةُ فِي الإِيْمَانِ',
    frontHintMalay: 'Rukun Iman Menurut Asha\'irah, Hanafiyyah & Salaf',
    backTitleMalay: 'Tasdiq vs +Iqrar vs +Amal',
    backExplanationMalay:
      'Asha\'irah/Maturidiyyah: Tasdiq hati sahaja; Abu Hanifah: Tasdiq + Iqrar lidah; Salaf/Fuqaha: Tasdiq + Iqrar + Amal sebagai syarat kesempurnaan (bukan mengkafirkan pelaku maksiat).',
  },
  {
    id: 't-fc-6-2',
    lessonId: 6,
    subjectId: 'tauhid',
    frontArabic: '﴿قَالَتِ الْأَعْرَابُ آمَنَّا ۖ قُل لَّمْ تُؤْمِنُوا وَلَٰكِن قُولُوا أَسْلَمْنَا﴾',
    frontHintMalay: 'Hubungan Iman dan Islam Apabila Disebut Serentak',
    backTitleMalay: 'Berhimpun Berbeza, Terpisah Seerti',
    backExplanationMalay:
      'Apabila disebut bersama, Iman ialah keyakinan hati manakala Islam ialah kepatuhan zahir anggota; apabila disebut berasingan, makna keduanya saling merangkumi.',
    dalilRef: 'Surah Al-Hujurat 49:14',
  },
  {
    id: 't-fc-6-3',
    lessonId: 6,
    subjectId: 'tauhid',
    frontArabic: 'زِيَادَةُ الإِيْمَانِ وَنُقْصَانُهُ',
    frontHintMalay: 'Bertambah Dengan Taat & Berkurang Dengan Maksiat',
    backTitleMalay: 'Pendirian Rajih Jumhur Asha\'irah & Salaf',
    backExplanationMalay:
      'Iman malaikat tetap; iman nabi bertambah sahaja; iman manusia & jin bertambah dengan amal soleh (8:2) dan berkurang dengan maksiat menurut Asha\'irah & Salaf.',
    dalilRef: 'Surah Al-Anfal 8:2',
  },

  // BAB 07
  {
    id: 't-fc-7-1',
    lessonId: 7,
    subjectId: 'tauhid',
    frontArabic: 'العَالَمُ: العُلْوِيُّ وَالسُّفْلِيُّ',
    frontHintMalay: 'Takrif al-\'Alam Menurut Ilmu Tauhid',
    backTitleMalay: 'Segala Selain Allah & Sifat-Nya',
    backExplanationMalay:
      'Meliputi Alam \'Ulwi (langit, matahari, Arasy) dan Alam Sufli (bumi, manusia, tumbuhan) yang menjadi tanda bukti Pencipta.',
  },
  {
    id: 't-fc-7-2',
    lessonId: 7,
    subjectId: 'tauhid',
    frontArabic: 'الجَوَاهِرُ وَالأَعْرَاضُ',
    frontHintMalay: 'Dua Unsur Pembina Seluruh Alam',
    backTitleMalay: 'Jisim Mengambil Ruang vs Sifat Menumpang',
    backExplanationMalay:
      'Jawhar ialah benda berjisim yang berdiri sendiri, manakala \'Arad ialah sifat berubah-ubah pada jisim seperti gerak, diam, warna dan rasa.',
  },
  {
    id: 't-fc-7-3',
    lessonId: 7,
    subjectId: 'tauhid',
    frontArabic: 'مُلَازِمُ الحَادِثِ حَادِثٌ',
    frontHintMalay: 'Kaedah Penentu Kebaharuan Alam (Huduth al-\'Alam)',
    backTitleMalay: 'A\'rad Baharu -> Jawahir Baharu -> Wajib Pencipta Qadim',
    backExplanationMalay:
      'A\'rad terbukti baharu kerana silih hilang (tarayan al-\'adam); Jawahir tidak pernah terpisah daripada A\'rad maka ia turut baharu dan berhajat kepada Allah.',
  },
];

export const ALL_TAUHID_QUIZZES: QuizQuestion[] = [
  // BAB 01
  {
    id: 't-q-1-1',
    lessonId: 1,
    subjectId: 'tauhid',
    questionArabic: '﴿شَرَعَ لَكُم مِّنَ الدِّينِ مَا وَصَّىٰ بِهِ نُوحًا﴾',
    questionMalay:
      'Apakah perkara dalam agama yang kekal tetap dan tidak pernah berubah dari zaman Nabi Nuh AS hingga Nabi Muhammad SAW?',
    options: [
      'Usul Akidah (keimanan kepada Allah, rasul dan hari akhirat)',
      'Cara pelaksanaan ibadah puasa dan bilangan rakaat',
      'Hukum muamalat dan hudud terperinci',
      'Bahasa kitab suci yang diturunkan kepada umat',
    ],
    correctIndex: 0,
    explanationMalay:
      'Asas Akidah adalah tunggal dan tetap pada semua syariat para rasul (Al-Syura 42:13), manakala hukum syariat furu\' berubah mengikut keadaan umat (Al-Ma\'idah 5:48).',
  },
  {
    id: 't-q-1-2',
    lessonId: 1,
    subjectId: 'tauhid',
    questionArabic: '﴿لَوْ كَانَ فِيهِمَا آلِهَةٌ إِلَّا اللَّهُ لَفَسَدَتَا﴾',
    questionMalay:
      'Apakah nama hujah akal yang dibentangkan dalam Surah al-Anbiya\' ayat 22 bagi membuktikan keesaan Allah?',
    options: [
      'Dalil al-Tamanu\' (saling menegah dan bertembung kehendak)',
      'Dalil Taqlid al-Aba\'',
      'Dalil Qidam al-\'Alam',
      'Dalil \'Adam al-Kasb',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ayat tersebut ialah Dalil al-Tamanu\': sekiranya wujud lebih daripada satu tuhan, kehendak mereka akan saling bercanggah dan sistem alam akan rosak.',
  },
  {
    id: 't-q-1-3',
    lessonId: 1,
    subjectId: 'tauhid',
    questionMalay:
      'Menurut Tanbih pada halaman 2 kitab ini, bagaimanakah hukum amalan seperti menilik tapak tangan (qira\'at al-kaff), darb al-raml dan tanjim?',
    options: [
      'Haram serta bercanggah dengan tauhid kerana mendakwa ilmu ghaib',
      'Makruh tetapi dibolehkan sekadar hiburan',
      'Sunat jika menggunakan bahasa Arab',
      'Harus dalam semua keadaan',
    ],
    correctIndex: 0,
    explanationMalay:
      'Semua bentuk khurafat seperti menilik nasib dan ramalan bintang mencemari kemurnian tauhid kerana hanya Allah yang mengetahui ilmu ghaib.',
  },

  // BAB 02
  {
    id: 't-q-2-1',
    lessonId: 2,
    subjectId: 'tauhid',
    questionMalay:
      'Manakah antara berikut tergolong sebagai faktor DALAMAN kemunculan Ilmu Kalam?',
    options: [
      'Cara al-Quran mengemukakan hujah akal serta fitnah politik pasca-kesyahidan Uthman RA',
      'Penterjemahan karya falsafah Yunani pada zaman Abbasiyah',
      'Perdebatan dengan pendeta Yahudi dan Nasrani di luar Jazirah Arab',
      'Pengaruh pemikiran golongan Majusi dan Dahriyyah dari Parsi',
    ],
    correctIndex: 0,
    explanationMalay:
      'Faktor dalaman berpunca daripada metode hujahan al-Quran dan pergolakan politik umat selepas kesyahidan Khalifah Uthman RA; tiga pilihan lain ialah faktor luaran.',
  },
  {
    id: 't-q-2-2',
    lessonId: 2,
    subjectId: 'tauhid',
    questionMalay:
      'Mengapakah aliran pengikut Wasil bin \'Ata\' digelar sebagai golongan al-Mu\'tazilah?',
    options: [
      'Kerana beliau mengasingkan diri daripada majlis Hasan al-Basri berhubung isu pelaku dosa besar',
      'Kerana mereka menyendiri di gua-gua untuk beribadah',
      'Kerana mereka menolak penggunaan akal dalam ilmu agama',
      'Kerana mereka hanya mengikut fatwa Imam Abu Hanifah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Setelah mengemukakan doktrin Manzilah bayn al-Manzilatayn, Wasil bin \'Ata\' memisahkan diri daripada halaqah Imam Hasan al-Basri lalu Hasan berkata: "I\'tazala \'anna Wasil."',
  },
  {
    id: 't-q-2-3',
    lessonId: 2,
    subjectId: 'tauhid',
    questionMalay:
      'Apakah pegangan Ahl al-Sunnah wal-Jama\'ah (Imam al-Ash\'ari & al-Maturidi) tentang perbuatan hamba dan pelaku dosa besar mukmin?',
    options: [
      'Allah mencipta perbuatan dengan usaha (kasb) hamba; pelaku dosa besar berada di bawah kehendak Allah',
      'Manusia mencipta perbuatannya sendiri dan pelaku dosa besar kekal di neraka',
      'Manusia dipaksa mutlak tanpa sebarang pilihan atau kasb',
      'Al-Quran adalah makhluk dan Allah tidak dapat dilihat di syurga',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ahl al-Sunnah mengambil jalan tengah antara Jabariyyah dan Qadariyyah dengan konsep al-Kasb, serta menolak pengkafiran pelaku dosa besar yang masih beriman.',
  },

  // BAB 03
  {
    id: 't-q-3-1',
    lessonId: 3,
    subjectId: 'tauhid',
    questionMalay:
      'Apakah hukum mempelajari Ilmu Tauhid secara terperinci (tafsili) berserta keupayaan mematahkan keraguan penentang?',
    options: [
      'Fardhu kifayah atas umat Islam secara kolektif',
      'Fardhu \'ain atas setiap kanak-kanak',
      'Sunat muakkad sahaja tanpa tanggungjawab umat',
      'Harus bagi ahli falsafah sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Mempelajari asas tauhid beserta dalil ringkas (ijmali) ialah fardhu \'ain atas setiap mukallaf, manakala penguasaan tafsili untuk menjawab syubhah ialah fardhu kifayah.',
  },
  {
    id: 't-q-3-2',
    lessonId: 3,
    subjectId: 'tauhid',
    questionMalay:
      'Pilih contoh yang tepat bagi Hukum \'Aqli Mustahil Nazari:',
    options: [
      'Adanya sekutu atau tuhan kedua bersama Allah Taala',
      'Jirim mengambil ruang kosong (tahayyuz lil-jirm)',
      'Berhimpunnya gerak dan diam serentak pada satu masa',
      'Api membakar kertas kering',
    ],
    correctIndex: 0,
    explanationMalay:
      'Mustahilnya sekutu bagi Allah diketahui setelah merenung dalil tamanan (Nazari), sedangkan mustahilnya dua lawan serentak ialah Mustahil Daruri.',
  },
  {
    id: 't-q-3-3',
    lessonId: 3,
    subjectId: 'tauhid',
    questionMalay:
      'Mengapakah mukjizat Nabi Ibrahim AS yang tidak hangus dibakar api dikira mungkin berlaku?',
    options: [
      'Kerana api membakar ialah Hukum \'Adi (Adat) yang boleh menyalahi kebiasaan dengan kehendak Allah',
      'Kerana api tidak terbakar adalah Hukum \'Aqli Wajib',
      'Kerana api bukan jirim dalam alam sufli',
      'Kerana Hukum Syarak mengharamkan api membakar',
    ],
    correctIndex: 0,
    explanationMalay:
      'Hukum \'Adi bergantung kepada kebiasaan berulang dan boleh berubah (takhaluf) kerana Allah ialah Pemberi kesan hakiki, berbeza dengan Hukum \'Aqli yang tidak pernah berubah.',
  },

  // BAB 04
  {
    id: 't-q-4-1',
    lessonId: 4,
    subjectId: 'tauhid',
    questionMalay:
      'Dalam takrif Ma\'rifah ("al-idrak al-jazim al-mutabiq lil-waqi\' \'an dalil"), apakah yang dikeluarkan oleh syarat "al-jazim"?',
    options: [
      'Zann, syak dan wahm',
      'Taqlid sahih sahaja',
      'Ilmu yang dipelajari daripada guru',
      'Hukum Syar\'i Wad\'i',
    ],
    correctIndex: 0,
    explanationMalay:
      'Keyakinan yang pasti (jazim) mengeluarkan tiga tahap yang tidak pasti iaitu zann (sangka kuat), syak (sama kuat), dan wahm (sangka lemah).',
  },
  {
    id: 't-q-4-2',
    lessonId: 4,
    subjectId: 'tauhid',
    questionArabic: '﴿وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا﴾',
    questionMalay:
      'Menurut mazhab Asha\'irah, apakah sumber utama yang mewajibkan mukallaf mengenal Allah dan menentukan balasan akhirat?',
    options: [
      'Syarak (wahyu yang disampaikan oleh para rasul)',
      'Akal semata-mata sebelum kedatangan rasul',
      'Adat kebiasaan masyarakat Quraisy',
      'Pengalaman pancaindera sejak bayi',
    ],
    correctIndex: 0,
    explanationMalay:
      'Mazhab Asha\'irah berpegang teguh kepada Surah al-Isra\' 17:15 bahawa kewajipan syarak dan azab akhirat tidak thabit melainkan melalui pengutusan rasul.',
  },
  {
    id: 't-q-4-3',
    lessonId: 4,
    subjectId: 'tauhid',
    questionMalay:
      'Dalam perincian Imam al-Ghazali mengenai golongan luar dakwah, bagaimanakah hukum orang yang mendengar berita Islam dalam bentuk yang amat buruk dan songsang hingga menjauhkannya?',
    options: [
      'Dimaafkan dan selamat (seperti golongan pertama yang belum mendengar dakwah)',
      'Tetap diazab sama seperti orang kafir yang degil',
      'Berada dalam Manzilah bayn al-Manzilatayn',
      'Dihukum sebagai Muqallid Ghayr Jazim',
    ],
    correctIndex: 0,
    explanationMalay:
      'Imam al-Ghazali menjelaskan golongan yang menerima maklumat palsu lagi menyeleweng tentang Nabi SAW dimaafkan kerana hujah dakwah yang benar tidak sampai kepada mereka.',
  },

  // BAB 05
  {
    id: 't-q-5-1',
    lessonId: 5,
    subjectId: 'tauhid',
    questionMalay:
      'Siapakah yang berpendapat bahawa kewajipan pertama atas mukallaf ialah "al-Qasd ila al-Nazar" (niat memulakan renungan dalil)?',
    options: [
      'Imam al-Haramayn al-Juwayni',
      'Imam Abu al-Hasan al-Ash\'ari',
      'Al-Qadi Abu Bakr al-Baqillani',
      'Wasil bin \'Ata\'',
    ],
    correctIndex: 0,
    explanationMalay:
      'Imam al-Haramayn memilih al-Qasd ila al-Nazar sebagai langkah pertama yang berada dalam ikhtiar mukallaf sebelum terhasilnya Nazar dan Ma\'rifah.',
  },
  {
    id: 't-q-5-2',
    lessonId: 5,
    subjectId: 'tauhid',
    questionMalay:
      'Di antara 6 pendapat ulama mengenai iman Muqallid Jazim di akhirat, manakah pendapat yang paling sahih menurut jumhur muhaqqiqin?',
    options: [
      'Imannya sah dan selamat masuk syurga, tetapi berdosa meninggalkan nazar jika mampu berfikir',
      'Imannya terbatal sama sekali dan kekal dalam neraka',
      'Imannya hanya sah jika mengikut mazhab Mu\'tazilah',
      'Hanya diterima di dunia dan dibatalkan di akhirat',
    ],
    correctIndex: 0,
    explanationMalay:
      'Pendapat ketiga ialah yang paling sahih bersandarkan hadis Jibril dan ayat 2:286 (Allah tidak membebani di luar kemampuan hamba).',
  },
  {
    id: 't-q-5-3',
    lessonId: 5,
    subjectId: 'tauhid',
    questionMalay:
      'Apakah tahqiq (kesimpulan halus) Imam Taj al-Din al-Subki mengenai orang awam yang hatinya yakin teguh kepada Allah dan memahami bukti penciptaan alam secara fitrah?',
    options: [
      'Mereka bukanlah muqallid semata-mata, bahkan tergolong orang berilmu (\'arif)',
      'Mereka tetap dikira kafir kerana tidak hafal istilah ilmu kalam',
      'Mereka wajib mengulang Syahadatayn setiap hari',
      'Iman mereka berada pada tahap syak sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Imam al-Subki menegaskan bahawa keyakinan teguh di hati beserta hujah fitrah yang ringkas (seperti kesan tapak kaki bukti adanya pejalan) sudah mencukupi sebagai dalil ijmali.',
  },

  // BAB 06
  {
    id: 't-q-6-1',
    lessonId: 6,
    subjectId: 'tauhid',
    questionMalay:
      'Apakah perbezaan utama antara mazhab ulama Salaf dengan Khawarij apabila kedua-duanya memasukkan "Amal" dalam perbincangan Iman?',
    options: [
      'Ulama Salaf menganggap amal sebagai syarat kesempurnaan iman; Khawarij menganggapnya syarat sah sehingga mengkafirkan pelaku maksiat',
      'Ulama Salaf menolak amal sebagai sebahagian ibadah; Khawarij mewajibkannya',
      'Khawarij menganggap amal sekadar sunat; Salaf menjadikannya punca kekufuran',
      'Tiada perbezaan antara kedua-dua aliran tersebut',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ulama Salaf/Fuqaha menggalakkan amal sebagai penyempurna iman tanpa mengkafirkan Muslim yang melakukan dosa selain syirik/kufur, berbeza dengan Khawarij.',
  },
  {
    id: 't-q-6-2',
    lessonId: 6,
    subjectId: 'tauhid',
    questionArabic: '﴿قَالَتِ الْأَعْرَابُ آمَنَّا ۖ قُل لَّمْ تُؤْمِنُوا وَلَٰكِن قُولُوا أَسْلَمْنَا﴾',
    questionMalay:
      'Apakah maksud ayat Surah al-Hujurat 49:14 apabila kalimah Iman dan Islam disebut serentak?',
    options: [
      'Iman merujuk kepada tasdiq hati manakala Islam merujuk kepada kepatuhan zahir anggota',
      'Iman dan Islam adalah dua agama yang berasingan',
      'Islam lebih tinggi daripada keyakinan dalam hati',
      'Iman hanya wajib bagi para nabi sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Apabila berhimpun dalam satu ayat atau hadis (seperti Hadis Jibril), Iman memaksudkan amalan batin (tasdiq) dan Islam memaksudkan syariat zahir.',
  },
  {
    id: 't-q-6-3',
    lessonId: 6,
    subjectId: 'tauhid',
    questionMalay:
      'Bagaimanakah keadaan Iman para malaikat berbanding Iman para nabi AS?',
    options: [
      'Iman malaikat tetap (tidak bertambah/berkurang), manakala iman para nabi bertambah dan tidak berkurang',
      'Kedua-duanya sentiasa bertambah dan berkurang setiap masa',
      'Iman para nabi berkurang ketika diuji kaum mereka',
      'Iman malaikat berkurang apabila melihat maksiat manusia',
    ],
    correctIndex: 0,
    explanationMalay:
      'Malaikat sentiasa berada dalam kesaksian yang tetap, manakala para nabi meningkat tahap yaqin mereka melalui wahyu dan mukjizat tanpa pernah berkurang.',
  },

  // BAB 07
  {
    id: 't-q-7-1',
    lessonId: 7,
    subjectId: 'tauhid',
    questionMalay:
      'Apakah takrif "al-\'Alam" menurut istilah ahli Ilmu Tauhid?',
    options: [
      'Segala sesuatu yang wujud selain Zat Allah Taala dan sifat-sifat-Nya',
      'Planet bumi dan sistem suria sahaja',
      'Semua makhluk bernyawa kecuali tumbuh-tumbuhan',
      'Langit dan bumi sebelum penciptaan manusia',
    ],
    correctIndex: 0,
    explanationMalay:
      'Al-\'Alam merangkumi seluruh kewujudan selain Allah (sama ada Alam \'Ulwi mahupun Alam Sufli) kerana semuanya menjadi tanda wujudnya Pencipta.',
  },
  {
    id: 't-q-7-2',
    lessonId: 7,
    subjectId: 'tauhid',
    questionMalay:
      'Mengapakah ulama Tauhid membuktikan bahawa sifat A\'rad (seperti gerak dan diam) bersifat baharu?',
    options: [
      'Kerana ia boleh disaksikan datang dan hilang silih berganti (tarayan al-\'adam), sedangkan yang qadim mustahil tiada',
      'Kerana A\'rad boleh dilihat bergerak sendiri tanpa jisim',
      'Kerana A\'rad wujud sebelum adanya alam semesta',
      'Kerana ahli falsafah Yunani bersetuju A\'rad adalah Tuhan',
    ],
    correctIndex: 0,
    explanationMalay:
      'Melalui pancaindera (musyahadah), sifat seperti gerak berganti diam membuktikan berlakunya ketiadaan (\'adam), lalu mustahil sifat itu bersifat qadim.',
  },
  {
    id: 't-q-7-3',
    lessonId: 7,
    subjectId: 'tauhid',
    questionMalay:
      'Bagaimanakah kaedah mantik "Mulazim al-Hadith Hadith" membuktikan kebaharuan Jawahir (jisim-jisim alam)?',
    options: [
      'Setiap jisim sentiasa berhimpun dengan A\'rad yang baharu dan tidak mendahuluinya, maka jisim juga bersifat baharu',
      'Jisim mampu wujud dahulu berjuta tahun sebelum munculnya sebarang sifat',
      'Jisim adalah qadim manakala A\'rad sahaja yang baharu',
      'Alam baharu kerana saiznya terlalu kecil untuk menjadi qadim',
    ],
    correctIndex: 0,
    explanationMalay:
      'Oleh sebab tiada jisim yang terlepas daripada gerak/diam atau warna (A\'rad yang baharu), maka jisim turut bersifat baharu dan berhajat kepada Allah Yang Qadim.',
  },
];
