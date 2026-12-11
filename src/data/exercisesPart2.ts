import type { TextbookExercise } from '../types/curriculum';

export const EXERCISES_PART_2: TextbookExercise[] = [
  // Lesson 8: الظلم (9 questions)
  {
    id: 'ex-8-1',
    lessonId: 8,
    questionNumber: '١–٤',
    arabicQuestion: 'مَا المُرَادُ بِالظُّلْمِ؟ وَاذْكُرْ أَنْوَاعَهُ، وَمَا المَقْصُوْدُ بِظُلْمِ النَّفْسِ وَظُلْمِ الغَيْرِ؟',
    malayQuestion: 'Apakah maksud kezaliman, sebutkan jenis-jenisnya, serta jelaskan maksud zalim kepada diri sendiri dan zalim kepada orang lain.',
    modelAnswerArabic: 'الظُّلْمُ ضِدُّ العَدْلِ وَهُوَ أَنْ يَتَجَاوَزَ الإِنْسَانُ الحَدَّ المَشْرُوْعَ إِلَى ضِدِّهِ مِمَّا لَا يَجُوْزُ. نَوْعَانِ: ظُلْمُ النَّفْسِ (مُجَاوَزَةُ الإِيْمَانِ إِلَى الكُفْرِ وَالطَّاعَةِ إِلَى المَعْصِيَةِ) وَظُلْمُ الغَيْرِ (كَغَصْبِ المَالِ وَالسَّرِقَةِ وَالغِيْبَةِ وَتَطْفِيْفِ الكَيْلِ وَشَهَادَةِ الزُّوْرِ).',
    modelAnswerMalay: 'Lawan bagi adil iaitu melampaui batas syarak. Dua jenis: Zalim diri (syirik/maksiat) dan Zalim orang lain (rampas harta, curi, mengumpat, menipu timbangan, saksi palsu).',
    keyPoints: ['Melampaui batas syarak', 'Zulm al-Nafs (syirik/maksiat)', 'Zulm al-Ghayr (contoh pelanggaran hak orang)'],
  },
  {
    id: 'ex-8-2',
    lessonId: 8,
    questionNumber: '٥–٦',
    arabicQuestion: 'اذْكُرْ بَعْضًا مِنَ الآيَاتِ القُرْآنِيَّةِ وَالأَحَادِيْثِ النَّبَوِيَّةِ الَّتِي تَدُلُّ عَلَى حُرْمَةِ الظُّلْمِ.',
    malayQuestion: 'Sebutkan beberapa ayat al-Quran dan hadis Nabi SAW yang menunjukkan haramnya kezaliman.',
    modelAnswerArabic: 'الآيَاتُ: ﴿إِنَّ ٱلشِّرْكَ لَظُلْمٌ عَظِيمٌ﴾، ﴿إِنَّمَا ٱلسَّبِيلُ عَلَى ٱلَّذِينَ يَظْلِمُونَ ٱلنَّاسَ﴾، ﴿وَمَا لِلظَّـٰلِمِينَ مِنْ أَنصَارٍ﴾. وَالأَحَادِيْثُ: (مَطْلُ الغَنِيِّ ظُلْمٌ)، (اتَّقُوْا الظُّلْمَ فَإِنَّ الظُّلْمَ ظُلُمَاتٌ يَوْمَ القِيَامَةِ)، (اتَّقُوْا دَعْوَةَ المَظْلُوْمِ...).',
    modelAnswerMalay: 'Ayat: Luqman: 13, al-Syura: 42, al-Baqarah: 270. Hadis: Penangguhan hutang orang kaya adalah zalim; kezaliman menjadi kegelapan pada hari kiamat; dan tiada hijab bagi doa orang dizalimi.',
    keyPoints: ['Surah Luqman: 13 / al-Syura: 42', 'Hadis zulm menjadi kegelapan kiamat', 'Doa orang dizalimi tiada hijab'],
  },
  {
    id: 'ex-8-3',
    lessonId: 8,
    questionNumber: '٧–٩',
    arabicQuestion: 'مَا هِيَ طَرِيْقَةُ التَّوْبَةِ مِنَ الظُّلْمِ: كَيْفَ تَكُوْنُ مِنْ ظُلْمِ النَّفْسِ وَمِنْ ظُلْمِ الغَيْرِ؟',
    malayQuestion: 'Bagaimanakah cara bertaubat daripada zalim diri sendiri dan daripada zalim orang lain?',
    modelAnswerArabic: 'مِنْ ظُلْمِ النَّفْسِ: التَّوْبَةُ إِلَى اللهِ وَالاِسْتِغْفَارُ. وَمِنْ ظُلْمِ الغَيْرِ: طَلَبُ رِضَا المَظْلُوْمِ وَالتَّحَلُّلُ مِنْهُ فِي الدُّنْيَا، فَإِنْ لَمْ يَقْدِرْ يَسْتَغْفِرُ لَهُ دُبُرَ كُلِّ صَلَاةٍ وَيَدْعُوْ لَهُ.',
    modelAnswerMalay: 'Zalim diri: bertaubat dan beristighfar kepada Allah. Zalim orang lain: memohon keredaan dan meminta halal di dunia; jika tidak sempat, beristighfar dan mendoakannya setiap kali selepas solat.',
    keyPoints: ['Taubat & istighfar untuk zalim diri', 'Minta halal di dunia untuk zalim orang lain', 'Istighfar selepas setiap solat jika tidak dapat berjumpa'],
  },

  // Lesson 9: التواضع (8 questions)
  {
    id: 'ex-9-1',
    lessonId: 9,
    questionNumber: '١–٣',
    arabicQuestion: 'مَا هُوَ التَّوَاضُعُ؟ وَمَاذَا قَالَ الرَّسُوْلُ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ وَالعُلَمَاءُ فِي التَّوَاضُعِ؟',
    malayQuestion: 'Apakah maksud Tawaduk, dan apakah sabda Nabi SAW serta kata ulama tentangnya?',
    modelAnswerArabic: 'هُوَ خَفْضُ الجَنَاحِ وَلِيْنُ الجَانِبِ مِنْ غَيْرِ خِسَّةٍ وَلَا مَذَلَّةٍ، وَإِعْطَاءُ كُلِّ ذِي حَقٍّ حَقَّهُ. قَالَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: (مَنْ تَوَاضَعَ لِلّٰهِ رَفَعَهُ). وَقَالَ العُلَمَاءُ: وَلَا التَّوَاضُعُ إِلَّا بِالعَمَلِ كَالصَّلَاةِ وَالرُّكُوْعِ وَالسُّجُوْدِ الَّذِي يَكْسِرُ الخُيَلَاءَ.',
    modelAnswerMalay: 'Merendahkan diri dan berlemah-lembut tanpa menghina diri sendiri serta memberi setiap orang haknya. Sabda Nabi: "Sesiapa merendah diri kerana Allah, Allah angkat darjatnya." Ulama menegaskan tawaduk mesti dizahirkan melalui amal seperti sujud yang memecahkan kesombongan.',
    keyPoints: ['Merendah diri tanpa kehinaan', 'Hadis man tawada\'a lillahi rafa\'ahu', 'Kata ulama tentang sujud memecah angkuh'],
  },
  {
    id: 'ex-9-2',
    lessonId: 9,
    questionNumber: '٤–٨',
    arabicQuestion: 'مَا هِيَ وَسَائِلُ الحُصُوْلِ عَلَى التَّوَاضُعِ إِذَا كُنْتَ جَمِيْلًا أَوْ قَوِيًّا أَوْ غَنِيًّا أَوْ ذَا مَنْصِبٍ كَبِيْرٍ؟',
    malayQuestion: 'Bagaimana cara memperoleh Tawaduk sekiranya seseorang itu cantik, kuat, kaya banyak harta, atau berpangkat besar?',
    modelAnswerArabic: '١- أَنْ يَعْرِفَ قَدْرَ نَفْسِهِ وَرَبَّهُ. ٢- الجَمِيْلُ: يَنْظُرُ إِلَى بَاطِنِهِ وَأَنَّهُ مِنْ طِيْنٍ وَجَمَالَهُ يَزُوْلُ. ٣- القَوِيُّ: يَعْلَمُ أَنَّ وَجَعَ عِرْقٍ وَاحِدٍ يُعْجِزُهُ. ٤- الغَنِيُّ وَذُو المَنْصِبِ: يَتَذَكَّرُ زَوَالَ المَالِ وَمَصِيْرَ فِرْعَوْنَ وَهَامَانَ.',
    modelAnswerMalay: '1. Kenali diri dan Tuhan; 2. Cantik: ingat asal daripada tanah dan rupa bakal pudar; 3. Kuat: ingat sakit satu urat pun melumpuhkan; 4. Kaya/berpangkat: ingat harta boleh lenyap dan ingat nasib Fir\'aun serta Haman.',
    keyPoints: ['Mengenal diri & Tuhan', 'Renungan batin bagi yang cantik', 'Kelemahan urat bagi yang kuat', 'Harta lenyap & kisah Fir\'aun bagi kaya/berpangkat'],
  },

  // Lesson 10: الكبر (4 questions)
  {
    id: 'ex-10-1',
    lessonId: 10,
    questionNumber: '١–٢',
    arabicQuestion: 'مَا هُوَ الكِبْرُ؟ وَاذْكُرْ دَلِيْلًا مِنَ القُرْآنِ يَدُلُّ عَلَى أَنَّهُ مِنْ أَخْلَاقِ الكُفَّارِ وَالفَرَاعِنَةِ وَإِبْلِيْسَ.',
    malayQuestion: 'Apakah maksud Takbur, dan sebutkan dalil al-Quran bahawa ia akhlak orang kafir, Firaun, dan Iblis.',
    modelAnswerArabic: 'هُوَ اسْتِعْظَامُ النَّفْسِ وَرُؤْيَةُ قَدْرِهَا فَوْقَ قَدْرِ الغَيْرِ. الدَّلِيْلُ: ﴿إِنَّهُمْ كَانُوٓا۟ إِذَا قِيلَ لَهُمْ لَآ إِلَـٰهَ إِلَّا ٱللَّهُ يَسْتَكْبِرُونَ﴾، ﴿وَقَـٰرُونَ وَفِرْعَوْنَ وَهَـٰمَـٰنَ... فَٱسْتَكْبَرُوا۟ فِى ٱلْأَرْضِ﴾، ﴿إِلَّآ إِبْلِيسَ أَبَىٰ وَٱسْتَكْبَرَ﴾.',
    modelAnswerMalay: 'Membesarkan diri dan memandang diri lebih tinggi daripada orang lain. Dalil: Surah al-Saffat: 35 (kafir), al-\'Ankabut: 39 (Qarun/Fir\'aun/Haman), dan al-Baqarah: 34 (Iblis).',
    keyPoints: ['Membesarkan diri mengatasi orang lain', 'Dalil al-Saffat: 35, al-\'Ankabut: 39, al-Baqarah: 34'],
  },
  {
    id: 'ex-10-2',
    lessonId: 10,
    questionNumber: '٣–٤',
    arabicQuestion: 'مَا هِيَ وَسَائِلُ مُدَاوَاةِ الكِبْرِ؟ وَاذْكُرْ خَمْسًا مِنْ مَفَاسِدِهِ.',
    malayQuestion: 'Apakah cara merawat penyakit Takbur dan sebutkan lima daripada kerosakannya?',
    modelAnswerArabic: 'الوَسَائِلُ: مَعْرِفَةُ النَّفْسِ وَالرَّبِّ (التُّرَابُ وَالنُّطْفَةُ)، وَتَذَكُّرُ فَنَاءِ النَّسَبِ وَالجَمَالِ وَالقُوَّةِ وَالغِنَى (قَارُوْنُ)، وَشِدَّةِ حُجَّةِ اللهِ عَلَى العَالِمِ، وَأَنَّهُ مِنْ صِفَاتِ أَهْلِ النَّارِ. المَفَاسِدُ: يُؤْذِي الغَيْرَ، يَقْطَعُ المَوَدَّةَ، يُفَرِّقُ القُلُوْبَ، لَا يَتَّبِعُ الحَقَّ، لَا يَكْظِمُ الغَيْظَ.',
    modelAnswerMalay: 'Rawatan: ingat asal daripada tanah/nutfah, kefanaan nasab/kecantikan/kekuatan/kekayaan, beratnya hujah atas ahli ilmu, dan ancaman neraka. 5 kerosakan: menyakiti orang, putus kasih sayang, pecah hati, tolak kebenaran, dan gagal tahan marah.',
    keyPoints: ['7 kesedaran rawatan takbur', '5 daripada 6 kerosakan takbur'],
  },

  // Lesson 11: الحسد (8 questions)
  {
    id: 'ex-11-1',
    lessonId: 11,
    questionNumber: '١–٤',
    arabicQuestion: 'مَا هُوَ الحَسَدُ؟ وَمَا الفَرْقُ بَيْنَهُ وَبَيْنَ الغِبْطَةِ؟ وَهَلِ الغِبْطَةُ مَمْدُوْحَةٌ أَمْ مَذْمُوْمَةٌ؟ وَمَاذَا قَالَ الرَّسُوْلُ فِيْهِمَا؟',
    malayQuestion: 'Apakah maksud Hasad, perbezaannya dengan Ghibtah, adakah Ghibtah terpuji atau tercela, dan sabda Nabi SAW tentang kedua-duanya?',
    modelAnswerArabic: 'الحَسَدُ تَمَنِّي زَوَالِ النِّعْمَةِ عَنِ الغَيْرِ، أَمَّا الغِبْطَةُ فَتَمَنِّي مِثْلِ مَا لِلْغَيْرِ دُوْنَ زَوَالِهَا، وَهِيَ مَمْدُوْحَةٌ مَطْلُوْبَةٌ. قَالَ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: (المُؤْمِنُ يَغْبِطُ، وَالمُنَافِقُ يَحْسُدُ).',
    modelAnswerMalay: 'Hasad berharap nikmat orang lain hilang; Ghibtah berharap memiliki nikmat serupa tanpa mahu ia hilang—hukumnya terpuji dan dituntut. Sabda Nabi: "Orang mukmin bersikap ghibtah, orang munafik berdengki."',
    keyPoints: ['Hasad: harap nikmat hilang', 'Ghibtah: harap serupa tanpa hilang (terpuji)', 'Hadis: المؤمن يغبط والمنافق يحسد'],
  },
  {
    id: 'ex-11-2',
    lessonId: 11,
    questionNumber: '٥–٨',
    arabicQuestion: 'مَا حُكْمُ الحَسَدِ؟ وَاذْكُرْ أَسْبَابَهُ وَدَوَاءَهُ وَأَحَادِيْثَ فِي ذَمِّهِ.',
    malayQuestion: 'Apakah hukum Hasad, sebab-sebabnya, ubat penawarnya, dan hadis yang mencelanya?',
    modelAnswerArabic: 'حَرَامٌ بِكُلِّ حَالٍ إِلَّا نِعْمَةً يَسْتَعِيْنُ بِهَا فَاجِرٌ عَلَى مُحَرَّمٍ. أَسْبَابُهُ: العَدَاوَةُ، حُبُّ الرِّيَاسَةِ، تَفَوُّقُ المَحْسُوْدِ، شُحُّ الحَاسِدِ. دَوَاؤُهُ: العِلْمُ النَّافِعُ، العَمَلُ النَّافِعُ، التَّمَسُّكُ بِالدِّيْنِ، الرِّضَا بِالقَدَرِ. الحَدِيْثُ: (الحَسَدُ يَأْكُلُ الحَسَنَاتِ كَمَا تَأْكُلُ النَّارُ الحَطَبَ).',
    modelAnswerMalay: 'Haram kecuali nikmat yang digunakan orang fasik untuk maksiat. 4 sebab: permusuhan, gila jawatan, kelebihan mangsa, sifat kedekut. 4 ubat: ilmu bermanfaat, amal tawaduk/puji, pegang agama, reda qada\' qadar. Hadis: "Hasad memakan kebaikan seperti api membakar kayu."',
    keyPoints: ['Hukum haram + pengecualian orang fasik', '4 sebab & 4 ubat hasad', 'Hadis api membakar kayu'],
  },

  // Lesson 12: التوكل على الله (6 questions)
  {
    id: 'ex-12-1',
    lessonId: 12,
    questionNumber: '١–٣',
    arabicQuestion: 'مَا هُوَ التَّوَكُّلُ عَلَى اللهِ؟ وَمَا أَسْبَابُ عَدَمِ التَّوَكُّلِ؟ وَمَا قَوْلُكَ فِيْمَنْ قَالَ إِنَّ التَّوَكُّلَ تَرْكُ الكَسْبِ وَالتَّدْبِيْرِ؟',
    malayQuestion: 'Apakah maksud Tawakal, apakah sebab ketiadaan tawakal, dan pandangan terhadap pendapat bahawa tawakal ialah meninggalkan usaha dan ikhtiar?',
    modelAnswerArabic: 'أَنْ تَعْتَمِدَ عَلَى اللهِ مَعَ الأَخْذِ بِالأَسْبَابِ. أَسْبَابُ عَدَمِهِ: ضَعْفُ اليَقِيْنِ بِاللهِ وَضَعْفُ القَلْبِ. وَالقَوْلُ بِأَنَّهُ تَرْكُ الكَسْبِ ظَنُّ الجُهَّالِ وَحَرَامٌ فِي الشَّرْعِ، وَيُسَمَّى التَّوَاكُلَ لَا التَّوَكُّلَ.',
    modelAnswerMalay: 'Bergantung hati kepada Allah sambil mengambil sebab ikhtiar. Punca tiada tawakal: lemah yakin dan lemah hati. Menganggap tawakal sebagai meninggalkan usaha adalah sangkaan jahil yang haram (dinamakan Tawakul).',
    keyPoints: ['Bergantung kepada Allah + ambil sebab', 'Lemah yakin & lemah hati', 'Tolak Tawakul (haram)'],
  },
  {
    id: 'ex-12-2',
    lessonId: 12,
    questionNumber: '٤–٦',
    arabicQuestion: 'هَلِ التَّدَاوِي مِنَ المَرَضِ وَكَسْبُ الإِنْسَانِ يُنَافِيَانِ التَّوَكُّلَ؟ وَاذْكُرْ حَدِيْثًا فِي مَدْحِ التَّوَكُّلِ.',
    malayQuestion: 'Adakah berubat daripada penyakit dan berusaha mencari rezeki menafikan Tawakal? Sebutkan hadis tentang Tawakal.',
    modelAnswerArabic: 'لَا يُنَافِيَانِ التَّوَكُّلَ، بَلْ كُلُّ ذٰلِكَ مِنْ تَأْثِيْرِ التَّوَكُّلِ وَلَا يَخْرُجُ عَنْهُ. الحَدِيْثُ: (لَوْ تَوَكَّلْتُمْ عَلَى اللهِ حَقَّ تَوَكُّلِهِ لَرَزَقَكُمْ كَمَا يَرْزُقُ الطَّيْرُ تَغْدُو خِمَاصًا وَتَرُوْحُ بِطَانًا).',
    modelAnswerMalay: 'Tidak menafikan, bahkan merupakan sebahagian tuntutan Tawakal. Hadis: Perumpamaan burung keluar pagi dalam keadaan lapar dan pulang petang kenyang.',
    keyPoints: ['Tidak menafikan Tawakal', 'Berubat & berusaha termasuk dalam sebab', 'Hadis burung تغدو خماصا وتروح بطانا'],
  },

  // Lesson 13: عزة النفس (4 questions)
  {
    id: 'ex-13-1',
    lessonId: 13,
    questionNumber: '١–٤',
    arabicQuestion: 'مَا المُرَادُ بِعِزَّةِ النَّفْسِ؟ وَلِمَاذَا كَانَتْ مِنْ أَخْلَاقِ المُؤْمِنِيْنَ؟ وَمَا سَبَبُ العِزَّةِ وَفَوَائِدُهَا؟',
    malayQuestion: 'Apakah maksud \'Izzah al-Nafs, mengapa ia akhlak mukmin, apakah puncanya, dan sebutkan lima faedahnya.',
    modelAnswerArabic: 'صِفَةٌ بِهَا يَجْعَلُ الإِنْسَانُ نَفْسَهُ فِي مَنَازِلِ الرِّفْعَةِ وَالاِحْتِرَامِ. هِيَ مِنْ أَخْلَاقِ المُؤْمِنِيْنَ لِقَوْلِهِ: ﴿وَلِلَّهِ ٱلْعِزَّةُ وَلِرَسُولِهِۦ وَلِلْمُؤْمِنِينَ﴾. سَبَبُهَا: مَعْرِفَةُ الإِنْسَانِ قَدْرَ نَفْسِهِ. فَوَائِدُهَا: الصَّبْرُ عَلَى المَكَارِهِ، تَرْكُ إِظْهَارِ الاِحْتِيَاجِ، احْتِرَامُ النَّاسِ، إِحْسَانُ اللهِ، تَرْكُ الظُّلْمِ.',
    modelAnswerMalay: 'Sifat meletakkan diri di tempat terhormat. Ia akhlak mukmin menurut Surah al-Munafiqun: 8. Puncanya mengenal nilai diri. 5 faedah: sabar atas ujian, tidak meminta-minta, dihormati manusia, kebaikan daripada Allah, dan tidak menzalimi orang.',
    keyPoints: ['Meletakkan diri pada kedudukan terhormat', 'Dalil al-Munafiqun: 8', 'Punca: kenal nilai diri + 5 faedah'],
  },

  // Lesson 14: الإحسان (7 questions)
  {
    id: 'ex-14-1',
    lessonId: 14,
    questionNumber: '١–٣',
    arabicQuestion: 'مَا هُوَ الإِحْسَانُ؟ وَعَلَى أَيِّ شَيْءٍ بُنِيَ الدِّيْنُ الإِسْلَامِيُّ؟ وَإِلَى كَمْ قِسْمٍ يَنْقَسِمُ الإِحْسَانُ؟',
    malayQuestion: 'Apakah definisi Ihsan, di atas apakah agama Islam dibina, dan kepada berapa bahagian Ihsan terbahagi?',
    modelAnswerArabic: 'أَنْ تَعْبُدَ اللهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ. بُنِيَ الدِّيْنُ عَلَى ثَلَاثَةِ أُمُوْرٍ: الإِيْمَانُ وَالإِسْلَامُ وَالإِحْسَانُ. يَنْقَسِمُ إِلَى ثَلَاثَةٍ: فِي العِبَادَاتِ، وَفِي المُعَامَلَاتِ، وَفِي الأَعْمَالِ البَدَنِيَّةِ.',
    modelAnswerMalay: 'Menyembah Allah seolah-olah melihat-Nya, dan jika tidak melihat-Nya Dia melihatmu. Agama terbina atas Iman, Islam, dan Ihsan. 3 bahagian Ihsan: Ibadat, Muamalat, dan Pekerjaan Fizikal.',
    keyPoints: ['Hadis Jibril tentang Ihsan', '3 asas agama: Iman, Islam, Ihsan', '3 bahagian: Ibadat, Muamalat, Pekerjaan'],
  },
  {
    id: 'ex-14-2',
    lessonId: 14,
    questionNumber: '٤–٧',
    arabicQuestion: 'مَا المَقْصُوْدُ بِالإِحْسَانِ فِي العِبَادَاتِ وَالمُعَامَلَاتِ وَالأَعْمَالِ البَدَنِيَّةِ؟ وَاذْكُرْ حَدِيْثًا مَشْهُوْرًا فِي بَابِ الإِحْسَانِ.',
    malayQuestion: 'Jelaskan Ihsan dalam ibadat, muamalat, dan kerja fizikal, serta sebutkan satu hadis masyhur mengenainya.',
    modelAnswerArabic: 'فِي العِبَادَاتِ: اسْتِكْمَالُ الشُّرُوْطِ وَالأَرْكَانِ مَعَ الشُّعُوْرِ بِمُرَاقَبَةِ اللهِ. فِي المُعَامَلَاتِ: بِرُّ الوَالِدَيْنِ، الإِحْسَانُ لِلْأَقَارِبِ وَاليَتَامَى وَالفُقَرَاءِ وَالأَهْلِ، الأَمْرُ بِالمَعْرُوْفِ، وَالرِّفْقُ بِالحَيَوَانِ. فِي البَدَنِيَّةِ: إِجَادَةُ العَمَلِ وَتَخْلِيْصُهُ مِنَ الغِشِّ. الحَدِيْثُ: (إِنَّ اللهَ كَتَبَ الإِحْسَانَ عَلَى كُلِّ شَيْءٍ...).',
    modelAnswerMalay: 'Ibadat: sempurna syarat/rukun dengan rasa muraqabah. Muamalat: 7 perkara (ibu bapa, kerabat, yatim, fakir, keluarga, amar makruf, kasih haiwan). Kerja fizikal: teliti dan bebas penipuan. Hadis Muslim: Allah mewajibkan ihsan atas segala sesuatu.',
    keyPoints: ['Muraqabah dalam ibadat', '7 aspek muamalat', 'Tekun & bebas tipu dalam kerja', 'Hadis Muslim tentang ihsan'],
  },

  // Lesson 15: حسن الظن (8 questions)
  {
    id: 'ex-15-1',
    lessonId: 15,
    questionNumber: '١–٤',
    arabicQuestion: 'مَا المَقْصُوْدُ بِحُسْنِ الظَّنِّ؟ وَاذْكُرْ أَقْسَامَهُ، وَمَا المَقْصُوْدُ بِحُسْنِ الظَّنِّ بِاللهِ وَالحَدِيْثُ القُدْسِيُّ فِيْهِ؟',
    malayQuestion: 'Apakah maksud Husn al-Zann, bahagiannya, serta maksud bersangka baik dengan Allah dan Hadis Qudsinya?',
    modelAnswerArabic: 'تَغْلِيْبُ جَانِبِ الخَيْرِ عَلَى جَانِبِ الشَّرِّ وَتَجَنُّبُ الاِتِّهَامِ دُوْنَ بُرْهَانٍ. قِسْمَانِ: بِاللهِ (أَنْ تَظُنَّ أَنَّهُ يَعْفُو وَيَرْحَمُكَ مَعَ طَاعَتِهِ) وَبِالنَّاسِ. الحَدِيْثُ القُدْسِيُّ: (أَنَا عِنْدَ ظَنِّ عَبْدِي بِي).',
    modelAnswerMalay: 'Mengutamakan sisi baik berbanding buruk tanpa menuduh tanpa bukti. Dua bahagian: dengan Allah (yakin keampunan-Nya sambil taat) dan dengan manusia. Hadis Qudsi: "Aku berada di sisi sangkaan hamba-Ku terhadap-Ku."',
    keyPoints: ['Utama sisi baik, elak tuduh tanpa bukti', 'Dengan Allah & dengan manusia', 'Hadis Qudsi: أنا عند ظن عبدي بي'],
  },
  {
    id: 'ex-15-2',
    lessonId: 15,
    questionNumber: '٥–٨',
    arabicQuestion: 'مَا المَقْصُوْدُ بِحُسْنِ الظَّنِّ بِالنَّاسِ؟ وَهَلْ يَكُوْنُ بِأَهْلِ العِصْيَانِ؟ وَلِمَاذَا نَحْتَرِزُ عَنْ سُوْءِ الظَّنِّ، وَهَلْ نَغْفُلُ عَنْ كَيْدِ الأَعْدَاءِ؟',
    malayQuestion: 'Apakah maksud bersangka baik sesama manusia, adakah ia terpakai pada pemaksiat terbuka, mengapa jauhi sangka buruk, dan adakah kita boleh lalai terhadap tipu daya musuh?',
    modelAnswerArabic: 'أَنْ تَظُنَّ بِالمُسْلِمِيْنَ المَسْتُوْرِي الحَالِ خَيْرًا. لَا يَتَأَتَّى فِي المُجَاهِرِيْنَ بِالمَعَاصِي. نَحْتَرِزُ عَنْ سُوْءِ الظَّنِّ لِأَنَّهُ مِنْ صِفَاتِ المُنَافِقِيْنَ وَالمُشْرِكِيْنَ وَإِثْمٌ. وَلَا يَعْنِي الغَفْلَةَ عَنْ كَيْدِ الأَعْدَاءِ بَلْ يَجِبُ الحَذَرُ لِقَوْلِهِ: ﴿يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ خُذُوا۟ حِذْرَكُمْ﴾ [النساء: ٧١].',
    modelAnswerMalay: 'Menyangka baik Muslim yang tertutup keaibannya; tidak terpakai pada pelaku maksiat terang-terangan. Sangka buruk dijauhi kerana berdosa dan sifat munafik/musyrik. Namun tidak boleh lalai daripada helah musuh berdasarkan Surah al-Nisa\': 71.',
    keyPoints: ['Muslim mastur al-hal', 'Bukan pemaksiat terbuka', 'Sangka buruk sifat munafik & berdosa', 'Waspada musuh (al-Nisa\': 71)'],
  },
];
