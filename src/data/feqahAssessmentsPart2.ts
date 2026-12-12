import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

// Bahagian 2: Kitab Ahkam al-Nikah wa ma Yata'allaqu bihi (Pelajaran 05–11)
export const FEQAH_EXERCISES_PART_2: TextbookExercise[] = [
  {
    id: 'feqah-ex-5-1',
    subjectId: 'feqah',
    lessonId: 5,
    questionNumber: 'Latihan 06 (m.s. 19–21)',
    arabicQuestion:
      'اذْكُرْ أَرْكَانَ النِّكَاحِ الخَمْسَةَ، وَكَمْ حُرَّةً يَجُوْزُ لِلْحُرِّ أَنْ يَجْمَعَ بَيْنَهُنَّ؟ وَمَا شُرُوْطُ نِكَاحِ الأَمَةِ؟',
    malayQuestion:
      'Sebutkan 5 rukun nikah, berapakah bilangan isteri merdeka yang diharuskan untuk lelaki merdeka, dan nyatakan 4 syarat mengahwini hamba perempuan.',
    modelAnswerArabic:
      'أَرْكَانُ النِّكَاحِ خَمْسَةٌ: زَوْجٌ، وَزَوْجَةٌ، وَوَلِيٌّ، وَشَاهِدَانِ، وَصِيْغَةٌ. يَجُوْزُ لِلْحُرِّ أَرْبَعُ حَرَائِرَ فَقَطْ. وَشُرُوْطُ نِكَاحِ الأَمَةِ أَرْبَعَةٌ: عَدَمُ طَوْلِ الحُرَّةِ، وَخَوْفُ العَنَتِ، وَإِسْلَامُ الأَمَةِ، وَخُلُوُّهُ عَنْ زَوْجَةٍ حُرَّةٍ تَصْلُحُ لِلْإِعْفَافِ.',
    modelAnswerMalay:
      '5 rukun nikah: suami, isteri, wali, dua saksi dan sighah (ijab & kabul). Lelaki merdeka diharuskan maksimum 4 isteri merdeka. 4 syarat mengahwini hamba: tidak mampu mengahwini wanita merdeka, bimbang terjebak zina, hamba itu Muslimah, dan tidak mempunyai isteri merdeka yang memelihara dirinya.',
    keyPoints: [
      '5 rukun nikah',
      'Had maksimum 4 isteri bagi lelaki merdeka (2 bagi hamba)',
      '4 syarat lelaki merdeka berkahwin dengan hamba',
    ],
  },
  {
    id: 'feqah-ex-5-2',
    subjectId: 'feqah',
    lessonId: 5,
    questionNumber: 'Latihan 07 (m.s. 21–23)',
    arabicQuestion:
      'مَا حُكْمُ نَظَرِ الرَّجُلِ إِلَى الخَطِيْبَةِ وَإِلَى ذَوَاتِ المَحَارِمِ وَإِلَى المَرْأَةِ لِلْمُدَاوَاةِ؟',
    malayQuestion:
      'Jelaskan hukum pandangan lelaki terhadap tunang (khitbah), wanita mahram, dan wanita bagi tujuan rawatan perubatan.',
    modelAnswerArabic:
      'يَجُوْزُ النَّظَرُ لِلْخِطْبَةِ إِلَى الوَجْهِ وَالكَفَّيْنِ فَقَطْ وَلَوْ بِلَا إِذْنِهَا؛ وَإِلَى ذَوَاتِ المَحَارِمِ فِيْمَا عَدَا مَا بَيْنَ السُّرَّةِ وَالرُّكْبَةِ بِغَيْرِ شَهْوَةٍ؛ وَلِلْمُدَاوَاةِ إِلَى المَوَاضِعِ المُحْتَاجِ إِلَيْهَا بِحَضْرَةِ مَحْرَمٍ وَعَدَمِ امْرَأَةٍ تُدَاوِيْهَا.',
    modelAnswerMalay:
      'Untuk tujuan meminang (khitbah): harus melihat muka dan tapak tangan luar dalam walaupun tanpa izin. Kepada mahram: harus selain antara pusat dan lutut tanpa syahwat. Untuk rawatan perubatan: harus melihat bahagian yang perlu dirawat dengan kehadiran mahram/suami serta tiada doktor wanita.',
    keyPoints: [
      'Khitbah: muka & tapak tangan',
      'Mahram: selain pusat-lutut tanpa syahwat',
      'Rawatan: sekadar tempat sakit + hadir mahram + tiada doktor wanita',
    ],
  },
  {
    id: 'feqah-ex-6-1',
    subjectId: 'feqah',
    lessonId: 6,
    questionNumber: 'Latihan 08 (m.s. 23–25)',
    arabicQuestion:
      'اذْكُرْ شُرُوْطَ الوَلِيِّ وَالشَّاهِدَيْنِ، وَرَتِّبْ أَرْبَعَةً مِنْ أَوْلَى الوُلَاةِ بِالتَّزْوِيْجِ، وَهَلْ تَصِحُّ شَهَادَةُ الأَعْمَى؟',
    malayQuestion:
      'Sebutkan 6 syarat wali dan dua saksi adil, nyatakan susunan 4 wali pertama, dan adakah sah persaksian orang buta dalam nikah?',
    modelAnswerArabic:
      'شُرُوْطُ الوَلِيِّ وَالشَّاهِدَيْنِ سِتَّةٌ: الإِسْلَامُ، وَالبُلُوْغُ، وَالعَقْلُ، وَالحُرِّيَّةُ، وَالذُّكُوْرَةُ، وَالعَدَالَةُ (مَعَ شَرْطَيْنِ إِضَافِيَّيْنِ لِلْوَلِيِّ). تَرْتِيْبُ الأَوْلِيَاءِ: الأَبُ، ثُمَّ الجَدُّ أَبُو الأَبِ، ثُمَّ الأَخُ الشَّقِيْقُ، ثُمَّ الأَخُ لِأَبٍ. وَتَصِحُّ وِلَايَةُ الأَعْمَى وَلَا تَصِحُّ شَهَادَتُهُ.',
    modelAnswerMalay:
      '6 syarat bersama: Islam, baligh, berakal, merdeka, lelaki dan adil (ditambah bagi wali: tidak nyanyuk/hilang pertimbangan dan tidak mahjur safih). 4 wali terawal: bapa, datuk sebelah bapa ke atas, saudara lelaki seibu sebapa, saudara lelaki sebapa. Orang buta sah menjadi wali tetapi tidak sah menjadi saksi nikah.',
    keyPoints: [
      '6 syarat wali & saksi adil + 2 syarat tambahan wali',
      'Tertib wali: bapa -> datuk -> saudara seibu sebapa -> saudara sebapa',
      'Orang buta sah jadi wali, tidak sah jadi saksi',
    ],
  },
  {
    id: 'feqah-ex-6-2',
    subjectId: 'feqah',
    lessonId: 6,
    questionNumber: 'Latihan 09 (m.s. 26–28)',
    arabicQuestion:
      'مَا حُكْمُ التَّصْرِيْحِ وَالتَّعْرِيْضِ بِخِطْبَةِ المُعْتَدَّةِ؟ وَمَنِ الَّذِي يَمْلِكُ إِجْبَارَ البِكْرِ وَمَا شُرُوْطُهُ؟',
    malayQuestion:
      'Apakah hukum peminangan secara Tasrih dan Ta‘rid terhadap wanita dalam iddah? Siapakah yang berhak melakukan ijbar terhadap anak dara dan apakah syaratnya?',
    modelAnswerArabic:
      'يَحْرُمُ التَّصْرِيْحُ لِلْمُعْتَدَّةِ مُطْلَقًا، وَيَجُوْزُ التَّعْرِيْضُ لِلْمُعْتَدَّةِ عَنْ وَفَاةٍ أَوْ بَيْنُوْنَةٍ، وَيَحْرُمُ كِلَاهُمَا فِي الرَّجْعِيَّةِ. وَيَمْلِكُ الأَبُ وَالجَدُّ فَقَطْ إِجْبَارَ البِكْرِ بِشُرُوْطِ: عَدَمِ العَدَاوَةِ الظَّاهِرَةِ، وَالكَفَاءَةِ، وَقُدْرَةِ الزَّوْجِ عَلَى المَهْرِ، مَعَ مَهْرِ المِثْلِ حَالًّا مِنْ نَقْدِ البَلَدِ.',
    modelAnswerMalay:
      'Tasrih haram bagi semua wanita dalam iddah. Ta‘rid harus bagi iddah wafat atau talak ba’in, manakala iddah raj‘i haram kedua-duanya. Hanya bapa dan datuk sebelah bapa berhak melakukan ijbar ke atas anak dara dengan syarat tiada permusuhan zahir, lelaki sekufu, mampu membayar mahr al-mithl secara tunai dengan mata wang tempatan.',
    keyPoints: [
      'Beza tasrih & ta‘rid mengikut jenis iddah',
      'Wali mujbir hanya bapa & datuk sebelah bapa ke atas',
      'Syarat sah & syarat jawaz iqdam ijbar',
    ],
  },
  {
    id: 'feqah-ex-7-1',
    subjectId: 'feqah',
    lessonId: 7,
    questionNumber: 'Latihan 10 (m.s. 29–31)',
    arabicQuestion:
      'فَرِّقْ فِي المُصَاهَرَةِ بَيْنَ حُرْمَةِ أُمِّ الزَّوْجَةِ وَحُرْمَةِ بِنْتِ الزَّوْجَةِ (الرَّبِيْبَةِ)، وَاذْكُرْ مِثَالًا لِلْمُحَرَّمَاتِ جَمْعًا.',
    malayQuestion:
      'Bezakan hukum keharaman antara ibu mertua dengan anak tiri perempuan (al-Rabibah), serta berikan contoh wanita yang haram dihimpunkan sementara.',
    modelAnswerArabic:
      'أُمُّ الزَّوْجَةِ تَحْرُمُ بِمُجَرَّدِ العَقْدِ عَلَى البِنْتِ وَلَوْ لَمْ يَدْخُلْ بِهَا، أَمَّا بِنْتُ الزَّوْجَةِ (الرَّبِيْبَةُ) فَلَا تَحْرُمُ إِلَّا إِذَا دَخَلَ بِأُمِّهَا. وَيَحْرُمُ الجَمْعُ بَيْنَ الأُخْتَيْنِ أَوْ بَيْنَ المَرْأَةِ وَعَمَّتِهَا أَوْ خَالَتِهَا فِي عِصْمَةٍ وَاحِدَةٍ.',
    modelAnswerMalay:
      'Ibu mertua haram dikahwini selamanya sebaik sahaja akad nikah dengan anaknya berlangsung walaupun belum dukhul; manakala anak tiri perempuan (al-Rabibah) hanya menjadi haram apabila suami telah bersetubuh (dukhul) dengan ibunya. Haram menghimpun sementara: dua beradik perempuan atau wanita dengan mak ciknya dalam perkahwinan serentak.',
    keyPoints: [
      'Ibu mertua haram dengan akad sahaja',
      'Anak tiri hanya haram setelah dukhul dengan ibunya',
      'Haram jam‘: dua beradik atau wanita dengan ‘ammah/khalahnya',
    ],
  },
  {
    id: 'feqah-ex-7-2',
    subjectId: 'feqah',
    lessonId: 7,
    questionNumber: 'Latihan 11 (m.s. 31–32)',
    arabicQuestion:
      'اذْكُرْ العُيُوْبَ الخَمْسَةَ الَّتِي تُرَدُّ بِهَا المَرْأَةُ وَالعُيُوْبَ الخَمْسَةَ الَّتِي يُرَدُّ بِهَا الرَّجُلُ.',
    malayQuestion:
      'Sebutkan 5 aib yang membolehkan suami menuntut fasakh ke atas isteri dan 5 aib yang membolehkan isteri menuntut fasakh ke atas suami.',
    modelAnswerArabic:
      'تُرَدُّ المَرْأَةُ بِخَمْسَةٍ: الجُنُوْنُ، وَالجُذَامُ، وَالبَرَصُ، وَالرَّتَقُ، وَالقَرْنُ. وَيُرَدُّ الرَّجُلُ بِخَمْسَةٍ: الجُنُوْنُ، وَالجُذَامُ، وَالبَرَصُ، وَالجَبُّ، وَالعُنَّةُ؛ وَلَا يَكُوْنُ الفَسْخُ إِلَّا عِنْدَ القَاضِي عَلَى الفَوْرِ.',
    modelAnswerMalay:
      'Aib pihak isteri (5): gila, kusta, sopak, rataq dan qarn. Aib pihak suami (5): gila, kusta, sopak, jabb dan ‘unnah. Tuntutan fasakh hanya sah melalui Hakim Syar‘i secara segera (fawriyyah) sebaik diketahui tanpa keredaan.',
    keyPoints: [
      '3 aib kongsi (gila, kusta, sopak)',
      '2 aib khusus wanita (rataq & qarn) vs 2 aib khusus lelaki (jabb & ‘unnah)',
    ],
  },
  {
    id: 'feqah-ex-8-1',
    subjectId: 'feqah',
    lessonId: 8,
    questionNumber: 'Latihan 12 (m.s. 33–35)',
    arabicQuestion:
      'مَا حُكْمُ نِكَاحِ التَّفْوِيْضِ؟ وَمَتَى يَجِبُ المَهْرُ فِيْهِ؟ وَكَمْ يَسْقُطُ بِالطَّلَاقِ قَبْلَ الدُّخُوْلِ؟',
    malayQuestion:
      'Apakah hukum nikah tafwid (tanpa menyebut mahar), bilakah mahar wajib ditetapkan dalamnya, dan berapa kadar mahar yang gugur jika diceraikan sebelum dukhul?',
    modelAnswerArabic:
      'نِكَاحُ التَّفْوِيْضِ صَحِيْحٌ، وَيَجِبُ المَهْرُ فِيْهِ بِثَلَاثَةِ أَشْيَاءَ: أَنْ يَفْرِضَهُ الزَّوْجُ عَلَى نَفْسِهِ وَتَرْضَى الزَّوْجَةُ، أَوْ يَفْرِضَهُ الحَاكِمُ، أَوْ يَدْخُلَ بِهَا فَيَجِبُ مَهْرُ المِثْلِ. وَيَسْقُطُ بِالطَّلَاقِ قَبْلَ الدُّخُوْلِ نِصْفُ المَهْرِ المُسَمَّى.',
    modelAnswerMalay:
      'Nikah tafwid sah. Mahar wajib dalamnya dengan 3 cara: suami menetapkannya dengan reda isteri, hakim menetapkannya, atau berlaku dukhul/kematian lalu wajib mahr al-mithl. Jika diceraikan sebelum dukhul (dengan mahar disebut), gugur separuh (½) dan wajib bayar separuh.',
    keyPoints: [
      'Nikah tafwid sah',
      '3 cara wajib mahar (suami/reda, qadi, dukhul/mahr al-mithl)',
      'Talak sebelum dukhul gugur separuh (½)',
    ],
  },
  {
    id: 'feqah-ex-8-2',
    subjectId: 'feqah',
    lessonId: 8,
    questionNumber: 'Latihan 13 (m.s. 36–37)',
    arabicQuestion:
      'مَا حُكْمُ الوَلِيْمَةِ وَالإِجَابَةِ إِلَيْهَا؟ وَاذْكُرْ خَمْسَةً مِنْ شُرُوْطِ وُجُوْبِ إِجَابَةِ دَعْوَةِ الوَلِيْمَةِ.',
    malayQuestion:
      'Apakah hukum mengadakan walimah dan menghadiri jemputannya? Sebutkan 5 daripada 9 syarat wajib menghadiri jemputan walimatul urus.',
    modelAnswerArabic:
      'الوَلِيْمَةُ سُنَّةٌ مُؤَكَّدَةٌ، وَالإِجَابَةُ إِلَيْهَا فَرْضُ عَيْنٍ فِي اليَوْمِ الأَوَّلِ. مِنْ شُرُوْطِهَا: عَدَمُ تَخْصِيْصِ الأَغْنِيَاءِ دُوْنَ الفُقَرَاءِ، وَكَوْنُهَا فِي اليَوْمِ الأَوَّلِ، وَأَنْ يَكُوْنَ الدَّاعِي مُسْلِمًا، وَخُلُوُّهَا مِنْ مُنْكَرٍ لَا يَزُوْلُ، وَأَنْ يَكُوْنَ طَعَامُهَا حَلَالًا.',
    modelAnswerMalay:
      'Walimah hukumnya sunat muakkad manakala memenuhi jemputannya wajib fardu ain pada hari pertama. Antara 9 syaratnya: tidak mengkhususkan orang kaya sahaja, pada hari pertama, pengundang Muslim, tiada kemungkaran haram yang tidak dapat dicegah, tiada keuzuran sakit/hujan/musafir, dan jamuan daripada sumber halal.',
    keyPoints: [
      'Walimah sunat muakkad; hadir hari pertama fardu ain',
      'Min 5 syarat sah wajib hadir (tidak khaskan org kaya, hari pertama, tiada mungkar, halal, tiada uzur)',
    ],
  },
  {
    id: 'feqah-ex-9-1',
    subjectId: 'feqah',
    lessonId: 9,
    questionNumber: 'Latihan 14 (m.s. 38–41)',
    arabicQuestion:
      'كَمْ لَيْلَةً تَسْتَحِقُّ الزَّوْجَةُ الجَدِيْدَةُ إِنْ كَانَتْ بِكْرًا أَوْ ثَيِّبًا؟ وَمَا مَرَاحِلُ عِلَاجِ نُشُوْزِ المَرْأَةِ؟',
    malayQuestion:
      'Berapakah malam hak isteri baharu (anak dara vs janda) dalam hukum Qasm, dan nyatakan 3 langkah berperingkat merawat isteri nushuz.',
    modelAnswerArabic:
      'تَسْتَحِقُّ الزَّوْجَةُ الجَدِيْدَةُ سَبْعَ لَيَالٍ إِنْ كَانَتْ بِكْرًا وَثَلَاثَ لَيَالٍ إِنْ كَانَتْ ثَيِّبًا. وَمَرَاحِلُ عِلَاجِ النُّشُوْزِ: ١. الوَعْظُ بِلَا ضَرْبٍ وَلَا هَجْرٍ؛ ٢. الهَجْرُ فِي المَضْجَعِ (وَلَا يَهْجُرُ الكَلَامَ فَوْقَ ٣ أَيَّامٍ)؛ ٣. الضَّرْبُ غَيْرُ المُبَرِّحِ عِنْدَ التَّكْرَارِ.',
    modelAnswerMalay:
      'Isteri baharu: 7 malam berturut-turut jika anak dara (bikr) dan 3 malam jika janda (thayyib). 3 langkah mendidik nushuz: (1) Nasihat lembut tanpa pukul atau pulau, (2) Pulau tempat tidur tanpa putus cakap melebihi 3 hari, (3) Pukulan ringan mendidik jika berulang.',
    keyPoints: [
      '7 malam untuk bikr, 3 malam untuk thayyib',
      '3 tahap berperingkat: nasihat -> pisah tempat tidur -> pukulan ringan',
    ],
  },
  {
    id: 'feqah-ex-9-2',
    subjectId: 'feqah',
    lessonId: 9,
    questionNumber: 'Latihan 15 (m.s. 41–44)',
    arabicQuestion:
      'عَرِّفِ الخُلْعَ، وَاذْكُرْ أَرْكَانَهُ الخَمْسَةَ، وَمَا نَوْعُ الطَّلَاقِ الوَاقِعِ بِهِ؟',
    malayQuestion:
      'Takrifkan Khulu‘ (tebus talak), sebutkan 5 rukunnya, dan apakah jenis talak yang jatuh melaluinya?',
    modelAnswerArabic:
      'الخُلْعُ فِرَاقُ الزَّوْجِ زَوْجَتَهُ بِعِوَضٍ مَالِيٍّ بِأَلْفَاظِ الطَّلَاقِ أَوِ الخُلْعِ. أَرْكَانُهُ خَمْسَةٌ: مُلْتَزِمُ العِوَضِ، وَبُضْعُ الزَّوْجَةِ، وَمُطَلِّقٌ، وَعِوَضٌ مَعْلُوْمٌ، وَصِيْغَةٌ. وَيَقَعُ بِهِ طَلَاقٌ بَائِنٌ بَيْنُوْنَةً صُغْرَى فَلَا يَمْلِكُ الزَّوْجُ رَجْعَتَهَا إِلَّا بِعَقْدٍ جَدِيْدٍ.',
    modelAnswerMalay:
      'Khulu‘ ialah perpisahan suami isteri dengan bayaran tebusan harta kepada suami. Rukunnya 5: pembayar ‘iwadh, isteri, suami, bayaran tebusan yang jelas, dan sighah. Ia menghasilkan talak ba’in sughra iaitu suami tidak boleh merujuk dalam iddah melainkan dengan akad dan mahar baharu.',
    keyPoints: [
      'Takrif khulu‘ dengan pampasan harta',
      '5 rukun khulu‘',
      'Menghasilkan talak ba’in sughra (tiada rujuk, sah semasa haid)',
    ],
  },
  {
    id: 'feqah-ex-10-1',
    subjectId: 'feqah',
    lessonId: 10,
    questionNumber: 'Latihan 16 (m.s. 45–48)',
    arabicQuestion:
      'اذْكُرْ أَلْفَاظَ الطَّلَاقِ الصَّرِيْحِ الثَّلَاثَةَ، وَفَرِّقْ بَيْنَ الطَّلَاقِ السُّنِّيِّ وَالطَّلَاقِ البِدْعِيِّ، وَمَنْ لَا سُنَّةَ فِي طَلَاقِهِنَّ وَلَا بِدْعَةَ.',
    malayQuestion:
      'Sebutkan 3 lafaz sarih talak, bezakan antara talak sunni dengan talak bid‘i, serta senaraikan 5 wanita yang tiada istilah sunni/bid‘i pada talak mereka.',
    modelAnswerArabic:
      'أَلْفَاظُ الصَّرِيْحِ الثَّلَاثَةُ: الطَّلَاقُ، وَالفِرَاقُ، وَالسَّرَاحُ. الطَّلَاقُ السُّنِّيُّ فِي طُهْرٍ لَمْ يُجَامِعْهَا فِيْهِ، وَالبِدْعِيُّ فِي حَيْضٍ أَوْ نِفَاسٍ أَوْ طُهْرٍ جَامَعَهَا فِيْهِ. وَالخَمْسُ الَّلَائِي لَا سُنَّةَ وَلَا بِدْعَةَ فِيْهِنَّ: الصَّغِيْرَةُ، وَالآيِسَةُ، وَالحَامِلُ، وَالمُخْتَلِعَةُ، وَغَيْرُ المَدْخُوْلِ بِهَا.',
    modelAnswerMalay:
      '3 lafaz sarih: Talaq, Firaq dan Sarah (jatuh tanpa niat). Talak Sunni: waktu suci sebelum dukhul; Talak Bid‘i (haram tetapi jatuh): waktu haid/nifas atau suci selepas dukhul. 5 wanita terkecuali: belum haid, putus haid, hamil, berkhulu‘, dan belum dukhul.',
    keyPoints: [
      '3 lafaz sarih (talaq, firaq, sarah)',
      'Beza talak sunni vs bid‘i',
      '5 wanita tanpa kategori sunni/bid‘i',
    ],
  },
  {
    id: 'feqah-ex-10-2',
    subjectId: 'feqah',
    lessonId: 10,
    questionNumber: 'Latihan 17 (m.s. 49–51)',
    arabicQuestion:
      'مَا شُرُوْطُ صِحَّةِ الاِسْتِثْنَاءِ فِي الطَّلَاقِ؟ وَمَا حُكْمُ طَلَاقِ السَّكْرَانِ المُتَعَدِّي وَطَلَاقِ المُكْرَهِ؟',
    malayQuestion:
      'Nyatakan 3 syarat sah Istithna’ dalam talak, dan bezakan hukum talak orang yang sengaja mabuk berbanding orang yang dipaksa (ikrah).',
    modelAnswerArabic:
      'شُرُوْطُ الاِسْتِثْنَاءِ ثَلَاثَةٌ: أَنْ يَصِلَهُ بِالكَلَامِ، وَأَنْ يَنْوِيَهُ قَبْلَ فَرَاغِ اليَمِيْنِ، وَأَنْ لَا يَسْتَغْرِقَ الجَمِيْعَ. وَيَقَعُ طَلَاقُ السَّكْرَانِ المُتَعَدِّي بِشُرْبِهِ عُقُوْبَةً لَهُ، وَلَا يَقَعُ طَلَاقُ المُكْرَهِ إِذَا تَحَقَّقَتْ شُرُوْطُ الإِكْرَاهِ الأَرْبَعَةُ.',
    modelAnswerMalay:
      '3 syarat istithna’: bersambung terus tanpa henti lama, berniat sebelum habis ucapan, dan tidak mengecualikan kesemua bilangan asal. Talak orang yang sengaja mabuk tetap jatuh sebagai hukuman maksiatnya, manakala talak orang yang dipaksa tidak sah sekiranya memenuhi 4 syarat paksaan muktabar.',
    keyPoints: [
      '3 syarat istithna’ (bersambung, niat awal, tidak mustaghriq)',
      'Mabuk sengaja jatuh talak vs Paksaan tidak jatuh talak',
    ],
  },
  {
    id: 'feqah-ex-11-1',
    subjectId: 'feqah',
    lessonId: 11,
    questionNumber: 'Latihan 18 (m.s. 52–54)',
    arabicQuestion:
      'عَرِّفِ الرَّجْعَةَ شَرْعًا، وَاذْكُرْ أَرْكَانَهَا الثَّلَاثَةَ، وَمَا صِيْغَتُهَا الصَّرِيْحَةُ؟',
    malayQuestion:
      'Takrifkan Rujuk (Raj‘ah) pada syarak, sebutkan 3 rukunnya, serta berikan contoh lafaz sarih dan kinayah bagi rujuk.',
    modelAnswerArabic:
      'الرَّجْعَةُ شَرْعًا: رَدُّ المَرْأَةِ إِلَى النِّكَاحِ مِنْ طَلَاقٍ غَيْرِ بَائِنٍ فِي العِدَّةِ عَلَى وَجْهٍ مَخْصُوْصٍ. أَرْكَانُهَا: مُرْتَجِعٌ، وَمَحَلٌّ (زَوْجَةٌ فِي عِدَّةِ طَلَاقٍ رَجْعِيٍّ)، وَصِيْغَةٌ. الصَّرِيْحُ: «رَاجَعْتُكِ» أَوْ «أَنْتِ مُرَاجَعَةٌ»، وَالكِنَايَةُ: «أَمْسَكْتُكِ» أَوْ «تَزَوَّجْتُكِ» مَعَ النِّيَّةِ.',
    modelAnswerMalay:
      'Rujuk ialah mengembalikan isteri kepada ikatan nikah daripada talak raj‘i semasa masih dalam iddah. 3 rukun: suami yang layak bernikah, isteri dalam iddah talak satu atau dua yang telah disetubuhi, dan sighah. Lafaz sarih: "Aku rujuk engkau"; lafaz kinayah: "Aku pegang engkau semula" disertai niat.',
    keyPoints: [
      'Takrif rujuk dalam tempoh iddah talak raj‘i',
      '3 rukun: murtaji‘, isteri beriddah, sighah',
      'Beza sighah sarih & kinayah',
    ],
  },
  {
    id: 'feqah-ex-11-2',
    subjectId: 'feqah',
    lessonId: 11,
    questionNumber: 'Latihan 19 (m.s. 55–56)',
    arabicQuestion:
      'اذْكُرِ الشُّرُوْطَ الخَمْسَةَ الَّتِي تَحِلُّ بِهَا المُطَلَّقَةُ ثَلَاثًا لِزَوْجِهَا الأَوَّلِ.',
    malayQuestion:
      'Sebutkan kelima-lima syarat yang membolehkan bekas isteri yang diceraikan dengan talak tiga berkahwin semula dengan bekas suaminya yang pertama.',
    modelAnswerArabic:
      'الشُّرُوْطُ الخَمْسَةُ هِيَ: ١. انْقِضَاءُ عِدَّتِهَا مِنْهُ؛ ٢. تَزْوِيْجُهَا بِغَيْرِهِ زَوَاجًا صَحِيْحًا؛ ٣. دُخُوْلُ الثَّانِي بِهَا دُخُوْلًا حَقِيْقِيًّا (بَالِغًا)؛ ٤. بَيْنُوْنَتُهَا مِنْهُ؛ ٥. انْقِضَاءُ عِدَّتِهَا مِنَ الثَّانِي.',
    modelAnswerMalay:
      '1. Tamat iddah daripada suami pertama; 2. Berkahwin sah dengan suami kedua; 3. Berlaku persetubuhan hakiki dengan suami kedua yang baligh; 4. Bercerai ba’in (talak/mati/fasakh) daripada suami kedua; 5. Tamat iddah daripada suami kedua.',
    keyPoints: [
      '5 syarat muhallil yang sah mengikut Surah al-Baqarah: 230',
      'Persetubuhan hakiki oleh suami kedua yang baligh',
    ],
  },
];

export const FEQAH_FLASHCARDS_PART_2: Flashcard[] = [
  {
    id: 'feqah-fc-5-1',
    lessonId: 5,
    frontArabic: 'أَرْكَانُ النِّكَاحِ الخَمْسَةُ',
    frontHintMalay: 'Asas kesahan setiap akad perkahwinan',
    backTitleMalay: 'Suami, Isteri, Wali, 2 Saksi & Sighah',
    backExplanationMalay:
      'Lima rukun yang mesti ada dalam akad nikah; ketiadaan mana-mana satu rukun menjadikan akad terbatal.',
    dalilRef: 'm.s. 20',
  },
  {
    id: 'feqah-fc-5-2',
    lessonId: 5,
    frontArabic: 'النَّظَرُ لِأَجْلِ الخِطْبَةِ',
    frontHintMalay: 'Bahagian anggota harus dilihat untuk meminang',
    backTitleMalay: 'Wajah & Kedua Tapak Tangan Sahaja',
    backExplanationMalay:
      'Harus bagi lelaki melihat wajah dan kedua-dua tapak tangan (luar dan dalam) bakal isteri walaupun tanpa pengetahuannya.',
    dalilRef: 'm.s. 22',
  },
  {
    id: 'feqah-fc-6-1',
    lessonId: 6,
    frontArabic: 'وِلَايَةُ الأَعْمَى وَشَهَادَتُهُ',
    frontHintMalay: 'Perbezaan hukum orang buta dalam akad nikah',
    backTitleMalay: 'Sah Jadi Wali, Tidak Sah Jadi Saksi',
    backExplanationMalay:
      'Lelaki buta sah menjadi wali pernikahan anaknya tetapi tidak sah menjadi saksi kerana syarat saksi mesti dapat melihat dan mengecam pengantin.',
    dalilRef: 'm.s. 24',
  },
  {
    id: 'feqah-fc-6-2',
    lessonId: 6,
    frontArabic: 'حَقُّ الإِجْبَارِ (الوَلِيُّ المُجْبِرُ)',
    frontHintMalay: 'Siapakah wali yang berhak dalam hukum ijbar?',
    backTitleMalay: 'Hanya Bapa & Datuk Sebelah Bapa Ke Atas',
    backExplanationMalay:
      'Saudara lelaki dan wali lain tidak mempunyai hak ijbar; hak ini khusus untuk bapa dan datuk terhadap anak dara dengan 4+3 syarat ketat.',
    dalilRef: 'm.s. 27',
  },
  {
    id: 'feqah-fc-7-1',
    lessonId: 7,
    frontArabic: 'العُيُوْبُ المُشْتَرَكَةُ وَالمُخْتَصَّةُ',
    frontHintMalay: '5 Aib isteri & 5 Aib suami untuk fasakh',
    backTitleMalay: '3 Aib Kongsi + 2 Aib Khusus Masing-Masing',
    backExplanationMalay:
      'Kongsi: Gila, Kusta, Sopak. Khusus isteri: Rataq & Qarn. Khusus suami: Jabb & ‘Unnah.',
    dalilRef: 'm.s. 31',
  },
  {
    id: 'feqah-fc-8-1',
    lessonId: 8,
    frontArabic: 'سُقُوْطُ نِصْفِ الصَّدَاقِ',
    frontHintMalay: 'Kesan perceraian sebelum bersetubuh',
    backTitleMalay: 'Wajib Bayar Separuh (½) Mahar Sahaja',
    backExplanationMalay:
      'Jika diceraikan sebelum dukhul dan mahar telah disebut, gugur separuh mahar (Al-Baqarah: 237); jika sudah dukhul atau mati, wajib penuh.',
    dalilRef: 'm.s. 35',
  },
  {
    id: 'feqah-fc-8-2',
    lessonId: 8,
    frontArabic: 'حُكْمُ إِجَابَةِ الوَلِيْمَةِ',
    frontHintMalay: 'Kewajipan tetamu memenuhi jemputan kenduri kahwin',
    backTitleMalay: 'Fardu Ain Hari Pertama (Dengan 9 Syarat)',
    backExplanationMalay:
      'Wajib hadir pada hari pertama apabila dipenuhi 9 syarat (antaranya tidak hanya jemput orang kaya, tiada mungkar, halal dan tiada uzur).',
    dalilRef: 'm.s. 36',
  },
  {
    id: 'feqah-fc-9-1',
    lessonId: 9,
    frontArabic: 'حَقُّ الزَّوْجَةِ الجَدِيْدَةِ فِي القَسْمِ',
    frontHintMalay: 'Bilangan malam khas bagi isteri baharu dikahwini',
    backTitleMalay: '7 Malam (Anak Dara) / 3 Malam (Janda)',
    backExplanationMalay:
      'Suami bermalam 7 malam berturut-turut untuk bikr atau 3 malam untuk thayyib tanpa wajib mengqadakannya kepada isteri lama.',
    dalilRef: 'm.s. 39',
  },
  {
    id: 'feqah-fc-9-2',
    lessonId: 9,
    frontArabic: 'أَثَرُ الخُلْعِ عَلَى الرَّجْعَةِ',
    frontHintMalay: 'Jenis talak yang terhasil melalui tebus talak',
    backTitleMalay: "Talak Ba'in Sughra",
    backExplanationMalay:
      'Suami tidak boleh merujuk isteri dalam iddah kecuali dengan akad dan mahar baharu; ia juga sah berlaku walaupun isteri haid.',
    dalilRef: 'm.s. 42',
  },
  {
    id: 'feqah-fc-10-1',
    lessonId: 10,
    frontArabic: 'أَلْفَاظُ الطَّلَاقِ الصَّرِيْحِ',
    frontHintMalay: '3 perkataan yang menjatuhkan talak tanpa perlu niat',
    backTitleMalay: 'Talaq, Firaq & Sarah (+ Terjemahannya)',
    backExplanationMalay:
      'Melafazkan "Aku talakkan/ceraikan engkau", "Aku pisahkan engkau" (firaq) atau "Aku lepaskan engkau" (sarah) menjatuhkan talak sekalipun tanpa niat.',
    dalilRef: 'm.s. 46',
  },
  {
    id: 'feqah-fc-10-2',
    lessonId: 10,
    frontArabic: 'خَمْسُ نِسْوَةٍ لَا سُنَّةَ وَلَا بِدْعَةَ فِي طَلَاقِهِنَّ',
    frontHintMalay: 'Golongan yang dikecualikan daripada talak sunni/bid‘i',
    backTitleMalay: 'Kecil, Putus Haid, Hamil, Khulu‘ & Belum Dukhul',
    backExplanationMalay:
      'Perceraian ke atas 5 golongan wanita ini tidak dikira haram (bid‘i) pada bila-bila masa ia dijatuhkan.',
    dalilRef: 'm.s. 48',
  },
  {
    id: 'feqah-fc-11-1',
    lessonId: 11,
    frontArabic: 'الإِشْهَادُ عَلَى الرَّجْعَةِ',
    frontHintMalay: 'Adakah kehadiran 2 saksi rukun sahnya rujuk?',
    backTitleMalay: 'Sunat Bersaksi (Bukan Syarat Sah Di Mazhab Syafi‘i)',
    backExplanationMalay:
      'Mengikut pendapat muktamad mazhab Syafi‘i, rujuk sah dengan lafaz suami dalam iddah dan sunat disaksikan bagi mengelak pertikaian.',
    dalilRef: 'm.s. 54',
  },
  {
    id: 'feqah-fc-11-2',
    lessonId: 11,
    frontArabic: 'دُخُوْلُ الصَّبِيِّ بِالمُطَلَّقَةِ ثَلَاثًا',
    frontHintMalay: 'Adakah sah muhallil kanak-kanak bagi talak tiga?',
    backTitleMalay: 'Tidak Menghalalkan Kembali Kepada Suami Pertama',
    backExplanationMalay:
      'Syarat ketiga mewajibkan dukhul hakiki oleh suami kedua yang sudah baligh, bukan kanak-kanak.',
    dalilRef: 'm.s. 55',
  },
];

export const FEQAH_QUIZZES_PART_2: QuizQuestion[] = [
  {
    id: 'feqah-qz-5-1',
    lessonId: 5,
    questionMalay: 'Berapakah jumlah maksimum isteri yang diharuskan bagi seorang lelaki merdeka dalam satu masa?',
    options: ['2 orang', '3 orang', '4 orang', 'Tiada had'],
    correctIndex: 2,
    explanationMalay:
      'Mengikut Surah al-Nisa’: 3, lelaki merdeka harus berpoligami maksimum 4 isteri dalam satu masa dengan syarat mampu berlaku adil.',
  },
  {
    id: 'feqah-qz-5-2',
    lessonId: 5,
    questionMalay: 'Apakah hukum seorang lelaki melihat muka dan tapak tangan wanita yang ingin dipinangnya?',
    options: [
      'Haram selagi belum akad nikah',
      'Harus walaupun tanpa izin wanita itu',
      'Makruh kecuali di mahkamah',
      'Hanya harus melalui gambar sahaja',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kategori keempat pandangan membolehkan peminang melihat muka dan kedua tapak tangan luar dan dalam walaupun tanpa pengetahuannya.',
  },
  {
    id: 'feqah-qz-6-1',
    lessonId: 6,
    questionMalay: 'Manakah antara pernyataan berikut BENAR mengenai orang buta dalam akad nikah?',
    options: [
      'Sah menjadi wali dan sah menjadi saksi',
      'Tidak sah menjadi wali tetapi sah menjadi saksi',
      'Sah menjadi wali tetapi tidak sah menjadi saksi',
      'Tidak sah menjadi kedua-duanya sekali',
    ],
    correctIndex: 2,
    explanationMalay:
      'Orang buta sah menjadi wali nikah kerana masih berakal dan cukup syarat wali, namun tidak sah menjadi saksi nikah.',
  },
  {
    id: 'feqah-qz-6-2',
    lessonId: 6,
    questionMalay: 'Apakah hukum meminang wanita dalam iddah kematian suami secara sindiran (Ta‘rid)?',
    options: [
      'Haram secara mutlak',
      'Harus dan dibolehkan',
      'Wajib mendapat izin keluarga',
      'Membatalkan iddah wanita tersebut',
    ],
    correctIndex: 1,
    explanationMalay:
      'Meminang secara sindiran (ta‘rid) harus kepada wanita dalam iddah wafat atau talak ba’in, manakala tasrih haram bagi semua iddah.',
  },
  {
    id: 'feqah-qz-7-1',
    lessonId: 7,
    questionMalay: 'Manakah antara wanita berikut menjadi haram selamanya SEBAIK SAHAJA akad nikah dilangsungkan walaupun belum bersetubuh?',
    options: [
      'Anak tiri perempuan (al-Rabibah)',
      'Ibu mertua (ibu kepada isteri)',
      'Adik ipar perempuan',
      'Sepupu perempuan',
    ],
    correctIndex: 1,
    explanationMalay:
      'Ibu mertua menjadi mahram mu’abbad sebaik sahaja akad nikah dengan anaknya sah, berbeza dengan anak tiri yang hanya haram jika sudah dukhul dengan ibunya.',
  },
  {
    id: 'feqah-qz-7-2',
    lessonId: 7,
    questionMalay: 'Manakah antara penyakit/kecacatan berikut merupakan aib khusus pihak SUAMI untuk isteri menuntut fasakh?',
    options: ['Rataq dan Qarn', 'Bahaq dan Kurap', 'Jabb dan ‘Unnah', 'Buta dan Pekak'],
    correctIndex: 2,
    explanationMalay:
      'Jabb (terpotong alat kelamin) dan ‘Unnah (mati pucuk) adalah dua aib khusus suami selain gila, kusta dan sopak.',
  },
  {
    id: 'feqah-qz-8-1',
    lessonId: 8,
    questionMalay: 'Jika suami menceraikan isterinya sebelum bersetubuh sedangkan mahar RM 2,000 telah ditetapkan semasa akad, berapakah wajib dibayar?',
    options: ['RM 0 (gugur semua)', 'RM 500 (suku)', 'RM 1,000 (separuh)', 'RM 2,000 (penuh)'],
    correctIndex: 2,
    explanationMalay:
      'Berdasarkan Surah al-Baqarah: 237, apabila berlaku talak sebelum dukhul, gugur separuh mahar yang disebut dan suami wajib membayar separuh (RM 1,000).',
  },
  {
    id: 'feqah-qz-8-2',
    lessonId: 8,
    questionMalay: 'Apakah hukum menghadiri jemputan Walimatul Urus pada hari pertama apabila tiada keuzuran syar‘i dan cukup kesemua 9 syarat?',
    options: ['Sunat muakkad', 'Harus', 'Wajib fardu ain', 'Fardu kifayah'],
    correctIndex: 2,
    explanationMalay:
      'Mengadakan walimah ialah sunat muakkad, manakala menghadiri jemputannya pada hari pertama apabila memenuhi 9 syarat ialah wajib fardu ain.',
  },
  {
    id: 'feqah-qz-9-1',
    lessonId: 9,
    questionMalay: 'Dalam langkah kedua mendidik isteri nushuz (memisahkan tempat tidur), berapa lamakah maksimum suami dilarang memutuskan percakapan (hajr al-kalam)?',
    options: [
      'Tidak melebihi 3 hari',
      'Tidak melebihi 7 hari',
      'Tidak melebihi 40 hari',
      'Sepanjang tempoh iddah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Pisah tempat tidur diharuskan untuk mendidik, tetapi haram memutuskan percakapan sesama Muslim melebihi 3 hari berdasarkan hadis Nabi SAW.',
  },
  {
    id: 'feqah-qz-9-2',
    lessonId: 9,
    questionMalay: 'Apakah kesan perceraian secara Khulu‘ (tebus talak) terhadap hak rujuk suami?',
    options: [
      'Suami boleh merujuk sesuka hati tanpa izin isteri',
      'Menghasilkan talak ba’in sughra (tiada rujuk kecuali akad baharu)',
      'Isteri haram berkahwin semula dengan suami itu selamanya',
      'Ia terbatal jika dilakukan ketika isteri haid',
    ],
    correctIndex: 1,
    explanationMalay:
      'Khulu‘ menyebabkan isteri memiliki dirinya kembali (talak ba’in sughra), maka suami tidak boleh merujuk dalam iddah kecuali dengan akad baharu.',
  },
  {
    id: 'feqah-qz-10-1',
    lessonId: 10,
    questionMalay: 'Manakah antara berikut BUKAN lafaz sarih (jelas) bagi menjatuhkan talak?',
    options: ['Talaq (طَلَاق)', 'Firaq (فِرَاق)', 'Sarah (سَرَاح)', '"Pulanglah engkau kepada keluargamu"'],
    correctIndex: 3,
    explanationMalay:
      '"Pulanglah engkau kepada keluargamu" ialah lafaz kinayah (sindiran) yang hanya menjatuhkan talak sekiranya disertai niat menceraikan.',
  },
  {
    id: 'feqah-qz-10-2',
    lessonId: 10,
    questionMalay: 'Berapakah talak yang jatuh jika suami berkata: "Engkau tertalak tiga kecuali satu" dengan memenuhi ketiga-tiga syarat Istithna’?',
    options: ['3 talak', '2 talak', '1 talak', '0 talak (batal)'],
    correctIndex: 1,
    explanationMalay:
      'Istithna’ mengecualikan 1 daripada 3 apabila bersambung, diniatkan awal dan tidak menghabiskan kesemua jumlah -> jatuh 2 talak.',
  },
  {
    id: 'feqah-qz-11-1',
    lessonId: 11,
    questionMalay: 'Manakah antara golongan berikut SAH merujuk isterinya dalam tempoh iddah talak satu atau dua?',
    options: [
      'Suami yang telah murtad',
      'Kanak-kanak yang belum baligh',
      'Orang gila yang tidak berakal',
      'Suami yang mabuk sengaja atau orang safih tanpa izin wali',
    ],
    correctIndex: 3,
    explanationMalay:
      'Rujuk dianggap hak kelayakan nikah pilihan; maka sah dilakukan oleh orang mabuk sengaja, safih dan hamba tanpa izin, tetapi tidak sah bagi murtad, kanak-kanak dan gila.',
  },
  {
    id: 'feqah-qz-11-2',
    lessonId: 11,
    questionMalay: 'Jika suami menceraikan isteri dengan talak tiga, adakah halal bekas suami pertama mengahwininya semula selepas bekas isteri itu bernikah dengan suami kedua dan bercerai sebelum sempat bersetubuh?',
    options: [
      'Halal sebaik sahaja akad nikah kedua berlangsung',
      'Halal setelah tamat iddah daripada suami kedua tanpa dukhul',
      'Tidak halal kerana syarat ketiga mewajibkan dukhul hakiki daripada suami kedua yang baligh',
      'Halal dengan membayar kafarah',
    ],
    correctIndex: 2,
    explanationMalay:
      'Salah satu daripada 5 syarat halal kembali selepas talak tiga ialah berlakunya persetubuhan hakiki (dukhul) dalam perkahwinan sah dengan suami kedua yang baligh.',
  },
];
