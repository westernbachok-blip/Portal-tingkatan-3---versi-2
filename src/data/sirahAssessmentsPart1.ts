import type {
  Flashcard,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';

// Bahagian 1: Pelajaran 01–10 (Termasuk Soalan Rasmi Kitab س١–س١٥ pada m.s. 73–77)
export const SIRAH_EXERCISES_PART_1: TextbookExercise[] = [
  // PELAJARAN 01 (س١ & س٢ m.s. 73)
  {
    id: 'sirah-ex-1-1',
    subjectId: 'sirah',
    lessonId: 1,
    questionNumber: 'Soalan Kitab س١ (m.s. 73)',
    arabicQuestion:
      'لِمَاذَا أَرْسَلَ الرَّسُوْلُ ﷺ الكُتُبَ إِلَى المُلُوْكِ وَالأُمَرَاءِ بَعْدَ صُلْحِ الحُدَيْبِيَةِ؟ وَإِلَى أَيِّ المُلُوْكِ أَرْسَلَ؟ وَمَنْ هُمُ الرُّسُلُ؟',
    malayQuestion:
      'Mengapakah Rasulullah SAW mengirim surat kepada para raja dan pemimpin selepas Perjanjian Hudaybiyyah? Kepada raja-raja manakah surat itu dikirim dan siapakah para utusannya?',
    modelAnswerArabic:
      'أَرْسَلَ ﷺ الكُتُبَ بَعْدَ أَنْ أَمِنَ عُدْوَانَ قُرَيْشٍ لِيُبَلِّغَ دَعْوَةَ الإِسْلَامِ إِلَى العَالَمِ كُلِّهِ. وَأَرْسَلَ دِحْيَةَ الكَلْبِيَّ إِلَى هِرَقْلَ عَظِيْمِ الرُّوْمِ، وَعَبْدَ اللّٰهِ بْنَ حُذَافَةَ إِلَى كِسْرَى مَلِكِ الفُرْسِ، وَحَاطِبَ بْنَ أَبِي بَلْتَعَةَ إِلَى المُقَوْقِسِ عَظِيْمِ القِبْطِ، وَعَمْرَو بْنَ أُمَيَّةَ الضَّمْرِيَّ إِلَى النَّجَاشِيِّ مَلِكِ الحَبَشَةِ.',
    modelAnswerMalay:
      'Baginda mengirim surat selepas keamanan daripada Quraisy terjamin bagi menyebarkan dakwah Islam ke seluruh dunia. Para utusan dan penerima utamanya ialah: Dihyah bin Khalifah al-Kalbi kepada Heraclius (Rum), Abdullah bin Hudhafah al-Sahmi kepada Kisra (Parsi), Hatib bin Abi Balta\'ah kepada al-Muqawqis (Mesir), dan Amr bin Umayyah al-Damri kepada al-Najashi (Habasyah).',
    keyPoints: [
      'Menyebarkan risalah Islam ke peringkat antarabangsa setelah aman daripada Quraisy',
      '4 Maharaja & Raja utama serta 4 orang sahabat utusan masing-masing',
    ],
  },
  {
    id: 'sirah-ex-1-2',
    subjectId: 'sirah',
    lessonId: 1,
    questionNumber: 'Soalan Kitab س٢ (m.s. 73)',
    arabicQuestion:
      'مَا مَوْقِفُ كُلٍّ مِنْ هِرَقْلَ وَكِسْرَى وَالمُقَوْقِسِ وَالنَّجَاشِيِّ مِنَ الكُتُبِ النَّبَوِيَّةِ؟ وَمَا النَّتَائِجُ المُتَرَتِّبَةُ عَلَيْهَا؟',
    malayQuestion:
      'Apakah pendirian Heraclius, Kisra, al-Muqawqis dan al-Najashi terhadap surat Nabi SAW, dan nyatakan 4 natijah pengutusan surat-surat tersebut?',
    modelAnswerArabic:
      'أَيَّدَ هِرَقْلُ صِدْقَ النَّبِيِّ ﷺ وَأَكْرَمَ دِحْيَةَ وَلَمْ يُسْلِمْ ضَنًّا بِمُلْكِهِ؛ وَمَزَّقَ كِسْرَى الكِتَابَ فَمُزِّقَ مُلْكُهُ؛ وَأَكْرَمَ المُقَوْقِسُ حَاطِبًا وَأَهْدَى مَارِيَةَ وَسِيْرِيْنَ وَالبَغْلَةَ دُلْدُلَ؛ وَأَسْلَمَ النَّجَاشِيُّ وَزَوَّجَ النَّبِيَّ ﷺ أُمَّ حَبِيْبَةَ. وَنَتَجَ عَنْهَا اعْتِرَافُ المُلُوْكِ بِالدَّوْلَةِ الإِسْلَامِيَّةِ وَعَالَمِيَّةُ الدَّعْوَةِ وَتَأْسِيْسُ البَعَثَاتِ الدِّبْلُوْمَاسِيَّةِ.',
    modelAnswerMalay:
      'Heraclius mengakui kebenaran Nabi tetapi enggan Islam kerana takut hilang takhta; Kisra mengoyakkan surat lalu kerajaannya hancur; al-Muqawqis memuliakan utusan serta mengirim hadiah (Mariyah, Sirin, emas dan Duldul); manakala al-Najashi terus memeluk Islam dan menguruskan perkahwinan Nabi dengan Ummu Habibah. Natijahnya: negara Islam diiktiraf kuasa luar, dakwah menjadi sejagat dan asas diplomasi Islam terbentuk.',
    keyPoints: [
      'Perbezaan reaksi 4 pemerintah (yakin/tolak, koyak/binasa, hormat/hadiah, terus beriman)',
      '4 natijah diplomatik dan pengiktirafan negara Islam',
    ],
  },

  // PELAJARAN 02 (س٣ & س٤ m.s. 73)
  {
    id: 'sirah-ex-2-1',
    subjectId: 'sirah',
    lessonId: 2,
    questionNumber: 'Soalan Kitab س٣ (m.s. 73)',
    arabicQuestion:
      'تَكَلَّمْ عَنْ أَسْبَابِ غَزْوَةِ خَيْبَرَ وَكَيفِيَّةِ التَّعْبِئَةِ لَهَا وَالدَّوْرِ الَّذِي قَامَ بِهِ عَلِيٌّ رَضِيَ اللّٰهُ عَنْهُ فِي فَتْحِ الحُصُوْنِ.',
    malayQuestion:
      'Terangkan punca Perang Khaybar, cara persiapannya serta peranan Sayyidina Ali bin Abi Talib r.a. dalam membuka kubu Khaybar.',
    modelAnswerArabic:
      'كَانَتْ خَيْبَرُ مَرْكَزَ الدَّسَائِسِ اليَهُوْدِيَّةِ وَتَأْلِيْبِ القَبَائِلِ وَخَاصَّةً غَطَفَانَ ضِدَّ المَدِيْنَةِ. فَخَرَجَ ﷺ سِرًّا فِي ١,٦٠٠ مُقَاتِلٍ مِمَّنْ شَهِدَ الحُدَيْبِيَةَ وَفَصَلَ بَيْنَ خَيْبَرَ وَغَطَفَانَ. وَفِي حِصْنِ نَاعِمٍ أَعْطَى الرَّايَةَ لِعَلِيٍّ بَعْدَ أَنْ تَفَلَ فِي عَيْنَيْهِ فَشُفِيَ، فَقَتَلَ مَرْحَبًا وَفَتَحَ اللّٰهُ عَلَى يَدَيْهِ الحُصُوْنَ.',
    modelAnswerMalay:
      'Khaybar menjadi pusat konspirasi Yahudi menghasut Ghatafan menyerang Madinah. Nabi SAW keluar secara rahsia dengan 1,600 ahli Hudaybiyyah dan memintas hubungan Khaybar dengan Ghatafan. Di Hisn Na\'im, Baginda menyapu air liur pada mata Ali yang sakit hingga sembuh lalu menyerahkan panji kepadanya, sehingga Ali berjaya menewaskan pahlawan Marhab dan membuka kubu-kubu tersebut.',
    keyPoints: [
      'Hasutan Yahudi Khaybar terhadap Ghatafan',
      '1,600 tentera ahli Hudaybiyyah & taktik memintas Ghatafan',
      'Penyembuhan mata Ali r.a. & pertarungan menewaskan Marhab',
    ],
  },
  {
    id: 'sirah-ex-2-2',
    subjectId: 'sirah',
    lessonId: 2,
    questionNumber: 'Soalan Kitab س٤ (m.s. 73)',
    arabicQuestion:
      'اذْكُرْ شُرُوْطَ الصُّلْحِ فِي خَيْبَرَ وَمَوْقِفَ النَّبِيِّ ﷺ مِنْ صُحُفِ التَّوْرَاةِ وَنَتَائِجَ الغَزْوَةِ.',
    malayQuestion:
      'Sebutkan syarat perjanjian damai di Khaybar, sikap Nabi SAW terhadap lembaran kitab Taurat serta natijah pembukaan Khaybar.',
    modelAnswerArabic:
      'تَرْكُ أَرْضِ خَيْبَرَ وَنَخِيْلِهَا لِلْمُسْلِمِيْنَ، وَخُرُوْجُهُمْ بِذَرَارِيِّهِمْ دُوْنَ حَمْلِ سِلَاحٍ أَوْ ذَهَبٍ أَوْ فِضَّةٍ، ثُمَّ أَبْقَاهُمْ ﷺ عُمَّالًا عَلَى نِصْفِ الثَّمَرِ. وَرَدَّ ﷺ صُحُفَ التَّوْرَاةِ إِلَى اليَهُوْدِ احْتِرَامًا لِلْكُتُبِ السَّمَاوِيَّةِ. وَنَتَجَ عَنْهَا القَضَاءُ عَلَى الخَطَرِ اليَهُوْدِيِّ وَتَمْلِيْكُ المُسْلِمِيْنَ ثَرْوَةً زِرَاعِيَّةً وَفُتِحَتْ فَدَكُ وَوَادِي القُرَى.',
    modelAnswerMalay:
      'Syaratnya: menyerahkan tanah dan kebun Khaybar, keluar bersama keluarga hanya dengan tunggangan, menyerahkan semua emas, perak dan senjata (kemudian diizinkan bertani secara kongsi separuh hasil). Nabi SAW memulangkan naskhah Taurat sebagai bukti toleransi terhadap kitab samawi. Natijahnya: ancaman Yahudi tamat, Fadak serta Wadi al-Qura tunduk dan ekonomi Madinah kukuh.',
    keyPoints: [
      '4 syarat damai & perjanjian separuh hasil buah (muzara\'ah)',
      'Pemulangan naskhah Taurat lambang hormat agama samawi',
      'Kejatuhan Fadak, Wadi al-Qura & keamanan utara Madinah',
    ],
  },

  // PELAJARAN 03 (س٥ & س٦ m.s. 74)
  {
    id: 'sirah-ex-3-1',
    subjectId: 'sirah',
    lessonId: 3,
    questionNumber: 'Soalan Kitab س٥ (m.s. 74)',
    arabicQuestion:
      'مَا سَبَبُ غَزْوَةِ مُؤْتَةَ؟ وَمَنْ قَادَتُهَا الثَّلَاثَةُ؟ وَكَيْفَ تَصَرَّفَ خَالِدُ بْنُ الوَلِيْدِ لِإِنْقَاذِ الجَيْشِ؟',
    malayQuestion:
      'Apakah punca Perang Mu\'tah, siapakah tiga panglima asalnya, dan bagaimanakah taktik Khalid bin al-Walid menyelamatkan tentera Islam?',
    modelAnswerArabic:
      'سَبَبُهَا قَتْلُ شُرَحْبِيْلَ الغَسَّانِيِّ لِرَسُوْلِ النَّبِيِّ ﷺ الحَارِثِ بْنِ عُمَيْرٍ الأَزْدِيِّ. قَادَتُهَا الثَّلَاثَةُ: زَيْدُ بْنُ حَارِثَةَ ثُمَّ جَعْفَرُ بْنُ أَبِي طَالِبٍ ثُمَّ عَبْدُ اللّٰهِ بْنُ رَوَاحَةَ وَقَدِ اسْتُشْهِدُوْا جَمِيْعًا. فَتَوَلَّى خَالِدٌ وَغَيَّرَ تَعْبِئَةَ الجَيْشِ وَأَثَارَ الغُبَارَ خَلْفَهُمْ لِيَظُنَّ الرُّوْمُ أَنَّ مَدَدًا قَدْ وَصَلَ فَانْسَحَبَ سَالِمًا.',
    modelAnswerMalay:
      'Puncanya ialah pembunuhan kejam utusan Nabi SAW al-Harith bin Umayr oleh Shurahbil al-Ghassani. Tiga panglima awal yang syahid ialah Zayd bin Harithah, Ja\'far bin Abi Talib dan Abdullah bin Rawahah. Khalid mengambil alih komando, menukar susunan hadapan-belakang dan kanan-kiri pasukan serta menerbangkan debu dari belakang sehingga tentera Rum menyangka bala bantuan tiba lalu Khalid berjaya mengundurkan tentera dengan selamat.',
    keyPoints: [
      'Pembunuhan al-Harith bin Umayr al-Azdi',
      'Syahidnya Zayd, Ja\'far (Dhu al-Janahayn) dan Ibnu Rawahah',
      'Taktik pertukaran formasi & helah debu oleh Khalid r.a.',
    ],
  },
  {
    id: 'sirah-ex-3-2',
    subjectId: 'sirah',
    lessonId: 3,
    questionNumber: 'Soalan Kitab س٦ (m.s. 74)',
    arabicQuestion:
      'اذْكُرْ وَصَايَا النَّبِيِّ ﷺ لِجَيْشِ مُؤْتَةَ وَأَهَمَّ العِبَرِ المُسْتَفَادَةِ مِنْهَا وَمَوْقِفَهُ مَعَ آلِ جَعْفَرَ.',
    malayQuestion:
      'Sebutkan wasiat etika perang Nabi SAW kepada pasukan Mu\'tah, tindakan Baginda terhadap keluarga Ja\'far serta ibrah terpenting peperangan ini.',
    modelAnswerArabic:
      'أَوْصَاهُمْ بِدَعْوَةِ العَدُوِّ لِلْإِسْلَامِ أَوَّلًا، وَأَلَّا يَقْتُلُوْا امْرَأَةً وَلَا طِفْلًا وَلَا شَيْخًا فَانِيًا وَلَا رَاهِبًا، وَأَلَّا يَقْطَعُوْا شَجَرًا وَلَا يَهْدِمُوْا بَيْتًا. وَأَمَرَ أَهْلَهُ بِصُنْعِ الطَّعَامِ لِآلِ جَعْفَرَ قَائِلًا: «فَقَدْ أَتَاهُمْ مَا يَشْغَلُهُمْ». وَمِنْ عِبَرِهَا: حُرْمَةُ الرُّسُلِ، وَضَرُوْرَةُ التَّدْبِيْرِ الحَكِيْمِ مَعَ الشَّجَاعَةِ.',
    modelAnswerMalay:
      'Wasiat Nabi SAW: dakwah dahulu sebelum perang, haram membunuh wanita, kanak-kanak, warga tua dan rahib, serta dilarang memusnahkan pokok dan bangunan. Kepada keluarga Ja\'far, Baginda mengarahkan ahli keluarganya memasakkan juadah makanan buat mereka. Ibrahnya: utusan wajib dihormati dan keberanian mesti diiringi kebijaksanaan taktikal.',
    keyPoints: [
      'Etika perang Islam menjaga orang awam, rahib & alam sekitar',
      'Sunnah menyediakan makanan buat keluarga si mati',
      'Pengunduran strategik Khalid dipuji Nabi sebagai al-Karrarun',
    ],
  },

  // PELAJARAN 04 (س٧ & س٨ m.s. 74–75)
  {
    id: 'sirah-ex-4-1',
    subjectId: 'sirah',
    lessonId: 4,
    questionNumber: 'Soalan Kitab س٧ (m.s. 74)',
    arabicQuestion:
      'مَا السَّبَبُ المُبَاشِرُ لِفَتْحِ مَكَّةَ؟ وَمَا الخُطَّةُ الَّتِي اتَّبَعَهَا النَّبِيُّ ﷺ لِفَتْحِهَا دُوْنَ قِتَالٍ؟',
    malayQuestion:
      'Apakah sebab langsung Pembukaan Kota Makkah dan apakah strategi yang digunakan oleh Nabi SAW untuk membukanya tanpa pertumpahan darah?',
    modelAnswerArabic:
      'السَّبَبُ نَقْضُ قُرَيْشٍ لِصُلْحِ الحُدَيْبِيَةِ بِإِعَانَةِ بَنِي بَكْرٍ بِالسِّلَاحِ وَالرِّجَالِ عَلَى قَبِيْلَةِ خُزَاعَةَ حَلِيْفَةِ النَّبِيِّ ﷺ. فَاسْتَعَدَّ ﷺ فِي سِرِّيَّةٍ تَامَّةٍ فِي ١٠,٠٠٠ مُقَاتِلٍ، وَأَوْقَدَ عَشَرَةَ آلَافِ شُعْلَةٍ بِمَرِّ الظَّهْرَانِ، وَأَعْلَنَ الأَمَانَ لِمَنْ دَخَلَ دَارَ أَبِي سُفْيَانَ أَوْ أَغْلَقَ بَابَهُ أَوْ دَخَلَ المَسْجِدَ.',
    modelAnswerMalay:
      'Sebabnya ialah pencabulan Perjanjian Hudaybiyyah apabila Quraisy membekalkan senjata dan lelaki kepada Bani Bakr menyerang kabilah Khuza\'ah (sekutu Nabi SAW). Strateginya: persiapan rahsia 10,000 tentera, menyalakan 10,000 obor api di Marr al-Zahran untuk menggentarkan Quraisy agar menyerah damai, dan mengisytiharkan jaminan keselamatan menyeluruh di rumah Abu Sufyan, di rumah sendiri atau di Masjidil Haram.',
    keyPoints: [
      'Serangan Bani Bakr dibantu Quraisy terhadap Khuza\'ah',
      'Persiapan sulit 10,000 tentera & 10,000 unggun api',
      'Jaminan aman tiga tempat menyelamatkan nyawa penduduk Makkah',
    ],
  },
  {
    id: 'sirah-ex-4-2',
    subjectId: 'sirah',
    lessonId: 4,
    questionNumber: 'Soalan Kitab س٨ (m.s. 74–75)',
    arabicQuestion:
      'اذْكُرْ مَا فَعَلَهُ النَّبِيُّ ﷺ عِنْدَ دُخُوْلِ مَكَّةَ وَنَتَائِجَ الفَتْحِ وَأَهَمَّ العِبَرِ مِنْهُ.',
    malayQuestion:
      'Ceritakan tindakan Rasulullah SAW sebaik memasuki Makkah serta sebutkan natijah dan ibrah teragung daripada peristiwa ini.',
    modelAnswerArabic:
      'دَخَلَ ﷺ مَكَّةَ مُتَوَاضِعًا يَقْرَأُ سُوْرَةَ الفَتْحِ، فَطَافَ وَحَطَّمَ الأَصْنَامَ، وَأَمَرَ بِلَالًا فَأَذَّنَ فَوْقَ الكَعْبَةِ، وَعَفَا عَنْ قُرَيْشٍ قَائِلًا: «اذْهَبُوْا فَأَنْتُمُ الطُّلَقَاءُ». وَمِنْ نَتَائِجِهِ: نَصْرُ التَّوْحِيْدِ وَدُخُوْلُ النَّاسِ فِي الإِسْلَامِ أَفْوَاجًا. وَالعِبْرَتَانِ: العَفْوُ عِنْدَ المَقْدِرَةِ وَحِفْظُ الدِّمَاءِ.',
    modelAnswerMalay:
      'Baginda masuk dengan kepala tunduk tawaduk membaca Surah al-Fath, tawaf dan meruntuhkan berhala, memerintahkan Bilal azan dari atas Kaabah, serta mengurniakan amnesti agung "Idhhabu fa-antum al-tulaqa\'". Natijahnya: dakwah merebak ke seluruh Arab dan kemuliaan tauhid terserlah. Ibrahnya: kemaafan ketika berkuasa penuh serta memelihara darah manusia.',
    keyPoints: [
      'Tawaduk di Kaabah & amnesti "Antum al-Tulaqa\'"',
      'Kejatuhan kesombongan Quraisy & penyebaran Islam meluas',
      'Dua ibrah utama: Al-\'Afw \'inda al-maqdirah & memelihara nyawa',
    ],
  },

  // PELAJARAN 05 (س٩ & س١٠ m.s. 75)
  {
    id: 'sirah-ex-5-1',
    subjectId: 'sirah',
    lessonId: 5,
    questionNumber: 'Soalan Kitab س٩ (m.s. 75)',
    arabicQuestion:
      'مَا سَبَبُ انْكِشَافِ المُسْلِمِيْنَ فِي بَدْءِ غَزْوَةِ حُنَيْنٍ؟ وَكَيْفَ تَحَوَّلَتِ الهَزِيْمَةُ إِلَى نَصْرٍ مُبِيْنٍ؟',
    malayQuestion:
      'Apakah punca pengunduran awal tentera Islam dalam Perang Hunayn, dan bagaimanakah kekalahan itu bertukar menjadi kemenangan besar?',
    modelAnswerArabic:
      'سَبَبُهُ اعْتِزَازُ بَعْضِهِمْ بِكَثْرَةِ العَدَدِ (١٢,٠٠٠) قَائِلِيْنَ «لَنْ نُغْلَبَ اليَوْمَ مِنْ قِلَّةٍ» مَعَ كَمِيْنِ رُمَاةِ هَوَازِنَ فِي مَضَايِقِ الوَادِي قَبْلَ الفَجْرِ. فَتَحَوَّلَ إِلَى نَصْرٍ بِثَبَاتِ النَّبِيِّ ﷺ عَلَى بَغْلَتِهِ وَنِدَاءِ العَبَّاسِ لِلْأَنْصَارِ وَأَصْحَابِ السَّمُرَةِ فَعَادُوْا وَأَنْزَلَ اللّٰهُ سَكِيْنَتَهُ.',
    modelAnswerMalay:
      'Puncanya ialah segelintir tentera berasa bangga dengan jumlah ramai (12,000 orang) serta serang hendap pemanah Hawazin sebelum subuh di gaung sempit Hunayn. Kemenangan dicapai semula apabila Nabi SAW kekal teguh tidak berganjak, mengarahkan al-Abbas menyeru ahli Bai\'ah al-Ridwan dan kaum Ansar supaya berkumpul semula sehingga Allah menurunkan ketenangan dan bantuan malaikat.',
    keyPoints: [
      'Sikap ujub "Lan nughlab al-yawm min qillah" (al-Tawbah: 25)',
      'Serang hendap lembah Hunayn waktu subuh',
      'Keteguhan Nabi SAW & seruan lantang al-Abbas r.a.',
    ],
  },
  {
    id: 'sirah-ex-5-2',
    subjectId: 'sirah',
    lessonId: 5,
    questionNumber: 'Soalan Kitab س١٠ (m.s. 75)',
    arabicQuestion:
      'لِمَاذَا حَاصَرَ النَّبِيُّ ﷺ الطَّائِفَ وَتَرَكَهُ؟ وَكَيْفَ قَسَّمَ غَنَائِمَ حُنَيْنٍ بِالجِعْرَانَةِ؟',
    malayQuestion:
      'Mengapakah Rasulullah SAW mengepung Ta\'if kemudian menangguhkannya, dan bagaimanakah Baginda membahagikan ghanimah Hunayn di Ji\'ranah?',
    modelAnswerArabic:
      'حَاصَرَ الطَّائِفَ نَحْوَ عِشْرِيْنَ لَيْلَةً لِفِرَارِ هَوَازِنَ وَثَقِيْفٍ إِلَيْهَا، ثُمَّ رَفَعَهُ رَحْمَةً وَدَعَا لَهُمْ بِالهِدَايَةِ فَأَسْلَمُوْا بَعْدَهَا طَوْعًا. وَفِي الجِعْرَانَةِ أَعْطَى المُؤَلَّفَةَ قُلُوْبُهُمْ عَطَاءً جَزِيْلًا لِتَأْلِيْفِهِمْ وَرَضِيَ الأَنْصَارُ بِرَسُوْلِ اللّٰهِ ﷺ وَأُعْتِقَ سَبْيُ هَوَازِنَ.',
    modelAnswerMalay:
      'Nabi SAW mengepung Ta\'if sekitar 20 malam kerana saki-baki Hawazin dan Thaqif berlindung di kubu tersebut, lalu menangguhkan serangan dan mendoakan hidayah buat kaum Thaqif hingga mereka memeluk Islam secara sukarela kelak. Di Ji\'ranah, Baginda membahagikan harta kepada muallafah qulubuhum, memujuk hati Ansar bahawa memiliki Rasulullah SAW jauh lebih bernilai daripada kambing dan unta, serta memerdekakan 6,000 tawanan.',
    keyPoints: [
      'Kepungan 20 malam & doa hidayah buat Thaqif',
      'Siasah agihan harta muallafah qulubuhum & pujukan mesra buat Ansar',
    ],
  },

  // PELAJARAN 06 (س١١ & س١٢ m.s. 75)
  {
    id: 'sirah-ex-6-1',
    subjectId: 'sirah',
    lessonId: 6,
    questionNumber: 'Soalan Kitab س١١ (m.s. 75)',
    arabicQuestion:
      'لِمَاذَا سُمِّيَتْ غَزْوَةُ تَبُوْكَ «غَزْوَةَ العُسْرَةِ»؟ وَمَا مَوْقِفُ كُلٍّ مِنَ الصَّحَابَةِ وَالبَكَّائِيْنَ وَالمُنَافِقِيْنَ فِيْهَا؟',
    malayQuestion:
      'Mengapakah Perang Tabuk dinamakan Ghazwat al-\'Usrah, dan nyatakan sikap para sahabat berharta, golongan al-Baka\'un serta kaum munafik?',
    modelAnswerArabic:
      'سُمِّيَتْ غَزْوَةَ العُسْرَةِ لِشِدَّةِ الحَرِّ وَالجَدْبِ وَبُعْدِ المَسَافَةِ وَقِلَّةِ الرَّوَاحِلِ. بَذَلَ أَبُو بَكْرٍ مَالَهُ كُلَّهُ وَعُمَرُ نِصْفَ مَالِهِ وَجَهَّزَ عُثْمَانُ الجَيْشَ بِـ٩٠٠ بَعِيْرٍ وَ١٠٠ فَرَسٍ وَ١,٠٠٠ دِيْنَارٍ، وَحَزِنَ البَكَّاؤُوْنَ السَّبْعَةُ لِعَجْزِهِمْ، أَمَّا المُنَافِقُوْنَ فَقَالُوْا ﴿لَا تَنفِرُوا فِي الْحَرِّ﴾ وَبَنَوْا مَسْجِدَ الضِّرَارِ.',
    modelAnswerMalay:
      'Dinamakan Ghazwat al-\'Usrah kerana cuaca panas terik, kemarau, perjalanan amat jauh ke Syam dan kekurangan tunggangan. Abu Bakar menyumbang seluruh hartanya, Umar separuh harta, Uthman membiayai 900 unta + 100 kuda + 1,000 dinar; al-Baka\'un menangis kerana tiada bekalan untuk turut serta; manakala kaum munafik menghasut umat Islam supaya tidak berangkat dan membina Masjid Dirar.',
    keyPoints: [
      '4 faktor kesulitan: panas terik, kemarau, jarak jauh, kurang bekalan',
      'Perbandingan pengorbanan Abu Bakar/Umar/Uthman, kesedihan al-Baka\'un & tipu daya munafik',
    ],
  },
  {
    id: 'sirah-ex-6-2',
    subjectId: 'sirah',
    lessonId: 6,
    questionNumber: 'Soalan Kitab س١٢ (m.s. 75)',
    arabicQuestion:
      'مَنِ الثَّلَاثَةُ الَّذِيْنَ خُلِّفُوْا فِي غَزْوَةِ تَبُوْكَ؟ وَمَاذَا حَدَثَ لَهُمْ؟ وَمَا الدَّرْسُ المُسْتَفَادُ مِنْ قِصَّتِهِمْ؟',
    malayQuestion:
      'Siapakah tiga orang sahabat yang ditangguhkan taubat mereka selepas Perang Tabuk, apakah ujian yang mereka lalui dan apakah pengajarannya?',
    modelAnswerArabic:
      'هُمْ: كَعْبُ بْنُ مَالِكٍ، وَمُرَارَةُ بْنُ الرَّبِيْعِ، وَهِلَالُ بْنُ أُمَيَّةَ رَضِيَ اللّٰهُ عَنْهُمْ. صَدَقُوْا النَّبِيَّ ﷺ وَلَمْ يَكْذِبُوْا كَالمُنَافِقِيْنَ، فَأَمَرَ بِمُقَاطَعَتِهِمْ خَمْسِيْنَ لَيْلَةً حَتَّى ضَاقَتْ عَلَيْهِمُ الأَرْضُ، ثُمَّ تَابَ اللّٰهُ عَلَيْهِمْ فِي سُوْرَةِ التَّوْبَةِ ١١٨. وَالدَّرْسُ أَنَّ الصِّدْقَ يُنْجِي وَلَوْ بَعْدَ ابْتِلَاءٍ.',
    modelAnswerMalay:
      'Mereka ialah Ka\'b bin Malik, Murarah bin al-Rabi\' dan Hilal bin Umayyah r.a. Mereka mengakui kesilapan secara jujur tanpa mereka-reka alasan palsu lalu dipulaukan selama 50 malam sehingga bumi terasa sempit buat mereka, sebelum Allah menurunkan keampunan dalam Surah al-Tawbah ayat 118. Pengajarannya: kejujuran sentiasa membawa keselamatan di sisi Allah.',
    keyPoints: [
      'Nama 3 sahabat: Ka\'b bin Malik, Murarah bin al-Rabi\', Hilal bin Umayyah',
      'Tempoh pemulauan 50 malam & ayat penerimaan taubat al-Tawbah: 118',
    ],
  },

  // PELAJARAN 07 (س١٣ m.s. 76)
  {
    id: 'sirah-ex-7-1',
    subjectId: 'sirah',
    lessonId: 7,
    questionNumber: 'Soalan Kitab س١٣ (m.s. 76)',
    arabicQuestion:
      'لِمَاذَا سُمِّيَتْ سَنَتَا ٩–١٠ هـ بِعَامِ الوُفُوْدِ؟ وَبِمَ أَجَابَ النَّبِيُّ ﷺ وَفْدَ ثَقِيْفٍ وَمُسَيْلِمَةَ الكَذَّابَ؟',
    malayQuestion:
      'Mengapakah tahun ke-9 dan ke-10 Hijrah digelar Tahun Wufud, dan apakah jawapan Nabi SAW kepada syarat rombongan Thaqif serta permintaan Musaylamah al-Kadhdhab?',
    modelAnswerArabic:
      'لِتَوَافُدِ قَبَائِلِ العَرَبِ مِنْ كُلِّ جِهَةٍ لِلْإِسْلَامِ بَعْدَ فَتْحِ مَكَّةَ وَتَبُوْكَ. وَقَدْ رَفَضَ ﷺ شَرْطَ ثَقِيْفٍ إِبْقَاءَ «اللَّاتِ» وَإِعْفَاءَهُمْ مِنَ الصَّلَاةِ قَائِلًا: «لَا خَيْرَ فِي دِيْنٍ لَا صَلَاةَ فِيْهِ». وَرَفَضَ طَلَبَ مُسَيْلِمَةَ وَقَالَ: «لَوْ سَأَلْتَنِي هٰذَا العَسِيْبَ مَا أَعْطَيْتُكَهُ».',
    modelAnswerMalay:
      'Kerana kabilah-kabilah seluruh Semenanjung Arab beramai-ramai menghantar utusan memeluk Islam selepas Pembukaan Makkah dan Tabuk. Terhadap Thaqif, Nabi SAW menolak keras penangguhan berhala al-Lat serta pengecualian solat ("Tiada kebaikan agama tanpa solat"). Terhadap Musaylamah yang menuntut kuasa, Nabi SAW memegang pelepah kurma dan menolak tegas sebarang tuntutannya.',
    keyPoints: [
      'Kabilah Arab menunggu nasib Quraisy lalu beriman selepas Fath Makkah',
      'Ketegasan tauhid & tiang solat terhadap Thaqif dan Musaylamah',
    ],
  },

  // PELAJARAN 08 (س١٤ m.s. 76)
  {
    id: 'sirah-ex-8-1',
    subjectId: 'sirah',
    lessonId: 8,
    questionNumber: 'Soalan Kitab س١٤ (m.s. 76)',
    arabicQuestion:
      'اذْكُرْ تَارِيْخَ حَجَّةِ الوَدَاعِ، وَأَهَمَّ المَبَادِئِ الَّتِي قَرَّرَتْهَا خُطْبَةُ الوَدَاعِ، وَالآيَةَ الَّتِي نَزَلَتْ فِيْهَا.',
    malayQuestion:
      'Nyatakan tarikh Haji Wada\', prinsip-prinsip terpenting dalam Khutbah Arafah serta ayat al-Quran yang turun pada hari mulia tersebut.',
    modelAnswerArabic:
      'وَقَعَتْ فِي ذِي القَعْدَةِ وَذِي الحِجَّةِ سَنَةَ ١٠ هـ (٦٣٢ م) بِحُضُوْرِ أَكْثَرَ مِنْ مِائَةِ أَلْفِ مُسْلِمٍ. قَرَّرَتِ الخُطْبَةُ حُرْمَةَ الدِّمَاءِ وَالأَمْوَالِ، وَإِبْطَالَ الرِّبَا وَالنَّسِيْءِ، وَالوَصِيَّةَ بِالنِّسَاءِ، وَالمُسَاوَاةَ عَلَى التَّقْوَى، وَالتَّمَسُّكَ بِالكِتَابِ وَالسُّنَّةِ. وَنَزَلَتْ يَوْمَ عَرَفَةَ: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ...﴾ (المَائِدَةُ: ٣).',
    modelAnswerMalay:
      'Berlaku pada akhir Zulkaedah hingga Zulhijjah tahun 10H (632M) dihadiri lebih 100,000 umat Islam. Teras khutbah: kesucian nyawa/harta/maruah, pembatalan dendam dan riba, pengharaman al-Nasi\', pesanan menjaga hak wanita, persaudaraan tanpa beza warna kulit kecuali takwa, dan pegangan al-Quran serta Sunnah. Pada hari Arafah itu turun Surah al-Ma\'idah ayat 3.',
    keyPoints: [
      'Zulkaedah-Zulhijjah 10H bersama 100,000+ jemaah',
      '6 teras Khutbah Wada\' & Surah al-Ma\'idah ayat 3',
    ],
  },

  // PELAJARAN 09 (س١٥ m.s. 76)
  {
    id: 'sirah-ex-9-1',
    subjectId: 'sirah',
    lessonId: 9,
    questionNumber: 'Soalan Kitab س١٥ (m.s. 76)',
    arabicQuestion:
      'مَتَى تُوُفِّيَ رَسُوْلُ اللّٰهِ ﷺ؟ وَأَيْنَ مُرِّضَ وَدُفِنَ؟ وَمَا حَدِيْثُهُ السِّرِّيُّ مَعَ ابْنَتِهِ فَاطِمَةَ؟',
    malayQuestion:
      'Bilakah Rasulullah SAW wafat, di manakah Baginda dirawat dan dimakamkan, dan apakah isi dua bisikan rahsia Baginda kepada Fatimah r.a.?',
    modelAnswerArabic:
      'تُوُفِّيَ ﷺ يَوْمَ الإِثْنَيْنِ ١٢ رَبِيْعٍ الأَوَّلِ سَنَةَ ١١ هـ (٦٣٣ م) عَنْ ٦٣ سَنَةً بَعْدَ ٢٣ سَنَةً مِنَ الرِّسَالَةِ. مُرِّضَ وَدُفِنَ فِي حُجْرَةِ عَائِشَةَ رَضِيَ اللّٰهُ عَنْهَا. وَأَسَرَّ إِلَى فَاطِمَةَ أَنَّهُ يُقْبَضُ فِي مَرَضِهِ فَبَكَتْ، ثُمَّ أَنَّهَا أَوَّلُ أَهْلِهِ لُحُوْقًا بِهِ فَضَحِكَتْ.',
    modelAnswerMalay:
      'Baginda wafat pada Isnin 12 Rabiulawal 11H (633M) dalam usia 63 tahun setelah 23 tahun berdakwah. Baginda dirawat dan dimakamkan di bilik Sayyidah Aishah r.a. Dalam bisikan pertama, Baginda memberitahu akan wafat lalu Fatimah menangis; dalam bisikan kedua, Baginda mengkhabarkan Fatimah ahli keluarga terawal menyusul Baginda lalu beliau gembira tersenyum.',
    keyPoints: [
      '12 Rabiulawal 11H / 633M — usia 63 tahun (23 tahun risalah)',
      'Bilik Sayyidah Aishah r.a. & dua bisikan rahsia kepada Fatimah r.a.',
    ],
  },

  // PELAJARAN 10 (س١٦ m.s. 76–77)
  {
    id: 'sirah-ex-10-1',
    subjectId: 'sirah',
    lessonId: 10,
    questionNumber: 'Soalan Kitab س١٦ (m.s. 76–77)',
    arabicQuestion:
      'وَضِّحْ مَعَ التَّمْثِيْلِ السِّتَّةَ مَظَاهِرَ لِلْجَانِبِ الخُلُقِيِّ الَّذِي ظَهَرَ بِهِ ﷺ بَعْدَ الهِجْرَةِ.',
    malayQuestion:
      'Huraikan berserta contoh enam sifat akhlak kepimpinan Rasulullah SAW yang terserlah selepas Hijrah.',
    modelAnswerArabic:
      '١. الشَّجَاعَةُ (ثَبَاتُهُ فِي أُحُدٍ وَحُنَيْنٍ)؛ ٢. السِّيَاسَةُ الرَّشِيْدَةُ (المُؤَاخَاةُ وَوَثِيْقَةُ المَدِيْنَةِ وَالحُدَيْبِيَةُ)؛ ٣. الوَفَاءُ بِالعَهْدِ (رَدُّ حُذَيْفَةَ يَوْمَ بَدْرٍ وَأَبِي جَنْدَلٍ)؛ ٤. الحِلْمُ (عَفْوُهُ عَنِ الأَعْرَابِيِّ وَعَدَمُ قَوْلِ أُفٍّ لِأَنَسٍ)؛ ٥. الجُوْدُ (عَطَاءُ غَنَمٍ بَيْنَ جَبَلَيْنِ)؛ ٦. الزُّهْدُ (النَّوْمُ عَلَى حَصِيْرٍ وَمُرُوْرُ شَهْرَيْنِ دُوْنَ نَارٍ).',
    modelAnswerMalay:
      '1. Keberanian (berdiri di hadapan musuh di Badar, Uhud & Hunayn); 2. Kebijaksanaan siasah (persaudaraan Ansar-Muhajirin, Piagam Madinah & Hudaybiyyah); 3. Menunaikan janji (melarang Hudhayfah berperang di Badar demi janji kepada Quraisy); 4. Sifat hilm (bersabar dengan Arab Badwi menarik selendangnya & khidmat Anas 10 tahun); 5. Pemurah (memberi kambing antara dua gunung); 6. Zuhud (tidur atas tikar & dua bulan tanpa dapur berasap).',
    keyPoints: [
      '6 teras: al-Shaja\'ah, al-Siyasah al-Rashidah, al-Wafa\' bil-\'Ahd, al-Hilm, al-Jud, al-Zuhd',
      'Contoh autentik daripada teks halaman 41–45 bagi setiap sifat',
    ],
  },
];

export const SIRAH_FLASHCARDS_PART_1: Flashcard[] = [
  {
    id: 'sirah-fc-1-1',
    subjectId: 'sirah',
    lessonId: 1,
    frontArabic: 'هِرَقْلُ · كِسْرَى · المُقَوْقِسُ · النَّجَاشِيُّ',
    frontHintMalay: 'Utusan-utusan Nabi SAW kepada 4 raja',
    backTitleMalay: '4 Pasangan Pemerintah & Sahabat Utusan',
    backExplanationMalay:
      'Heraclius (Dihyah al-Kalbi), Kisra (Abdullah bin Hudhafah), al-Muqawqis (Hatib bin Abi Balta\'ah) & al-Najashi (Amr bin Umayyah al-Damri).',
    dalilRef: 'm.s. 7–9',
  },
  {
    id: 'sirah-fc-1-2',
    subjectId: 'sirah',
    lessonId: 1,
    frontArabic: 'مَارِيَةُ وَسِيْرِيْنُ وَالبَغْلَةُ دُلْدُلُ',
    frontHintMalay: 'Hadiah diraja dari Mesir',
    backTitleMalay: 'Pemberian Al-Muqawqis (m.s. 8)',
    backExplanationMalay:
      'Hadiah balas al-Muqawqis kepada Nabi SAW bersama 1,000 mithqal emas, 20 pakaian dan keldai Ya\'fur.',
    dalilRef: 'Ali \'Imran 3:64 · m.s. 8',
  },
  {
    id: 'sirah-fc-2-1',
    subjectId: 'sirah',
    lessonId: 2,
    frontArabic: 'لَأُعْطِيَنَّ الرَّايَةَ غَدًا رَجُلًا يُحِبُّ اللّٰهَ وَرَسُوْلَهُ',
    frontHintMalay: 'Siapakah penerima panji pembuka Khaybar?',
    backTitleMalay: 'Ali bin Abi Talib r.a. & Pertarungan Marhab',
    backExplanationMalay:
      'Mata Ali disembuhkan Nabi SAW lalu beliau menewaskan Marhab di Hisn al-Na\'im dengan rajaz "Ana alladhi sammatni ummi Haydarah".',
    dalilRef: 'm.s. 12–13',
  },
  {
    id: 'sirah-fc-2-2',
    subjectId: 'sirah',
    lessonId: 2,
    frontArabic: 'صُحُفُ التَّوْرَاةِ وَنِصْفُ الثَّمَرِ',
    frontHintMalay: 'Toleransi Islam selepas Pembukaan Khaybar',
    backTitleMalay: 'Pemulangan Kitab & Syarat Muzara\'ah',
    backExplanationMalay:
      'Lembaran Taurat dipulangkan kepada kaum Yahudi sebagai tanda menghormati kitab samawi, dan mereka dibenarkan bertani dengan kongsi separuh hasil.',
    dalilRef: 'm.s. 13–14',
  },
  {
    id: 'sirah-fc-3-1',
    subjectId: 'sirah',
    lessonId: 3,
    frontArabic: 'زَيْدٌ ← جَعْفَرٌ ← عَبْدُ اللّٰهِ بْنُ رَوَاحَةَ',
    frontHintMalay: 'Susunan panglima Perang Mu\'tah (8H)',
    backTitleMalay: 'Tiga Syuhada Panglima Mu\'tah',
    backExplanationMalay:
      'Berjuang menentang 100,000 tentera Rum hanya dengan 3,000 tentera demi menuntut bela atas pembunuhan utusan al-Harith bin Umayr.',
    dalilRef: 'm.s. 16–18',
  },
  {
    id: 'sirah-fc-3-2',
    subjectId: 'sirah',
    lessonId: 3,
    frontArabic: 'لَيْسُوْا بِالفَرَّارِيْنَ، وَلٰكِنَّهُمُ الكَرَّارُوْنَ',
    frontHintMalay: 'Pembelaan Nabi SAW ke atas taktik Khalid',
    backTitleMalay: 'Pengunduran Strategik Khalid bin al-Walid',
    backExplanationMalay:
      'Khalid menukar posisi hadapan-belakang serta sayap pasukan dan menerbangkan debu sehingga tentera Rum takut dan gagal mengejar pasukan Islam.',
    dalilRef: 'm.s. 18',
  },
  {
    id: 'sirah-fc-4-1',
    subjectId: 'sirah',
    lessonId: 4,
    frontArabic: 'اذْهَبُوْا فَأَنْتُمُ الطُّلَقَاءُ',
    frontHintMalay: 'Ucapan bersejarah 20 Ramadan 8H di Makkah',
    backTitleMalay: 'Amnesti Agung Pembukaan Makkah',
    backExplanationMalay:
      'Menzahirkan akhlak "al-\'afw \'inda al-maqdirah" (memaafkan ketika berkuasa penuh) dan prinsip memelihara nyawa penduduk Makkah.',
    dalilRef: 'm.s. 22–26',
  },
  {
    id: 'sirah-fc-4-2',
    subjectId: 'sirah',
    lessonId: 4,
    frontArabic: 'مَرُّ الظَّهْرَانِ · ١٠,٠٠٠ شُعْلَةٍ',
    frontHintMalay: 'Helah perang saraf menuju Makkah',
    backTitleMalay: 'Strategi Menundukkan Quraisy Tanpa Perang',
    backExplanationMalay:
      'Setiap tentera menyalakan unggun api pada waktu malam untuk menunjukkan kekuatan mutlak sehingga Abu Sufyan memeluk Islam dan Makkah menyerah aman.',
    dalilRef: 'm.s. 21',
  },
  {
    id: 'sirah-fc-5-1',
    subjectId: 'sirah',
    lessonId: 5,
    frontArabic: 'لَنْ نُغْلَبَ اليَوْمَ مِنْ قِلَّةٍ',
    frontHintMalay: 'Punca ujian awal di Lembah Hunayn',
    backTitleMalay: 'Pengajaran Surah Al-Tawbah 9:25–26',
    backExplanationMalay:
      'Rasa ujub dengan jumlah 12,000 tentera membawa kekalahan sementara ketika diserang hendap sebelum keteguhan Nabi SAW membalikkan kemenangan.',
    dalilRef: 'Al-Tawbah 9:25–26 · m.s. 27–29',
  },
  {
    id: 'sirah-fc-5-2',
    subjectId: 'sirah',
    lessonId: 5,
    frontArabic: 'أَنَا النَّبِيُّ لَا كَذِبْ ۞ أَنَا ابْنُ عَبْدِ المُطَّلِبْ',
    frontHintMalay: 'Seruan keberanian Nabi SAW di Hunayn',
    backTitleMalay: 'Peralihan Kekalahan Kepada Kemenangan',
    backExplanationMalay:
      'Diikuti laungan al-Abbas menyeru ahli Bai\'ah al-Ridwan dan Ansar sehingga 24,000 unta serta 40,000 kambing dirampas di Ji\'ranah.',
    dalilRef: 'm.s. 28',
  },
  {
    id: 'sirah-fc-6-1',
    subjectId: 'sirah',
    lessonId: 6,
    frontArabic: 'غَزْوَةُ العُسْرَةِ · رَجَب ٩ هـ',
    frontHintMalay: 'Gelaran lain bagi Peperangan Tabuk',
    backTitleMalay: '30,000 Tentera & Infak Abu Bakar, Umar, Uthman',
    backExplanationMalay:
      'Berlaku ketika panas terik dan kemarau. Uthman r.a. membiayai 900 unta, 100 kuda dan 1,000 dinar; Abu Bakar menyerahkan semua hartanya.',
    dalilRef: 'm.s. 31–32',
  },
  {
    id: 'sirah-fc-6-2',
    subjectId: 'sirah',
    lessonId: 6,
    frontArabic: 'كَعْبُ بْنُ مَالِكٍ · مُرَارَةُ · هِلَالٌ',
    frontHintMalay: 'Tiga sahabat jujur dalam Perang Tabuk',
    backTitleMalay: 'Ujian Pemulauan 50 Malam & Al-Tawbah 118',
    backExplanationMalay:
      'Mereka enggan berbohong seperti kaum munafik lalu dipulaukan selama 50 hari sebelum Allah menurunkan ayat menerima taubat mereka.',
    dalilRef: 'Al-Tawbah 9:118 · m.s. 33–34',
  },
  {
    id: 'sirah-fc-7-1',
    subjectId: 'sirah',
    lessonId: 7,
    frontArabic: 'لَا خَيْرَ فِي دِيْنٍ لَا صَلَاةَ فِيْهِ',
    frontHintMalay: 'Jawapan Nabi SAW kepada utusan Thaqif',
    backTitleMalay: 'Ketegasan Prinsip Dalam Tahun Wufud (9–10H)',
    backExplanationMalay:
      'Nabi SAW menolak syarat Thaqif mengekalkan berhala al-Lat atau dikecualikan daripada solat fardu.',
    dalilRef: 'm.s. 35–36',
  },
  {
    id: 'sirah-fc-8-1',
    subjectId: 'sirah',
    lessonId: 8,
    frontArabic: 'الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ',
    frontHintMalay: 'Ayat agung yang turun pada Hari Arafah 10H',
    backTitleMalay: 'Surah Al-Ma\'idah 5:3 & Khutbah Haji Wada\'',
    backExplanationMalay:
      'Menghimpunkan lebih 100,000 Muslim: memansuhkan riba dan al-Nasi\', memuliakan hak wanita dan berpegang kepada al-Quran serta Sunnah.',
    dalilRef: 'Al-Ma\'idah 5:3 · m.s. 37–39',
  },
  {
    id: 'sirah-fc-9-1',
    subjectId: 'sirah',
    lessonId: 9,
    frontArabic: '١٢ رَبِيْع الأَوَّل ١١ هـ · الرَّفِيْقُ الأَعْلَى',
    frontHintMalay: 'Tarikh & kata-kata akhir Rasulullah SAW',
    backTitleMalay: 'Kewafatan Nabi SAW (Usia 63 Tahun)',
    backExplanationMalay:
      'Setelah 23 tahun berdakwah, Baginda dirawat dan dimakamkan di bilik Sayyidah Aishah r.a. selepas memilih al-Rafiq al-A\'la.',
    dalilRef: 'm.s. 40',
  },
  {
    id: 'sirah-fc-10-1',
    subjectId: 'sirah',
    lessonId: 10,
    frontArabic: 'الشَّجَاعَةُ · السِّيَاسَةُ · الوَفَاءُ · الحِلْمُ · الجُوْدُ · الزُّهْدُ',
    frontHintMalay: 'Enam sifat kepimpinan Nabi SAW selepas Hijrah',
    backTitleMalay: 'Model Akhlak Kenabian (m.s. 41–45)',
    backExplanationMalay:
      'Daripada keberanian di medan perang dan kebijaksanaan Piagam Madinah hingga kesederhanaan tidur di atas tikar dan kurma-air.',
    dalilRef: 'Al-Qalam 68:4 · Taha 20:131',
  },
];

export const SIRAH_QUIZZES_PART_1: QuizQuestion[] = [
  {
    id: 'sirah-q-1-1',
    subjectId: 'sirah',
    lessonId: 1,
    questionMalay:
      'Siapakah sahabat yang diutus membawa surat dakwah Rasulullah SAW kepada Raja Parsi (Kisra) yang bertindak angkuh mengoyakkan warkah tersebut?',
    options: [
      'Dihyah bin Khalifah al-Kalbi r.a.',
      'Abdullah bin Hudhafah al-Sahmi r.a.',
      'Hatib bin Abi Balta\'ah r.a.',
      'Amr bin Umayyah al-Damri r.a.',
    ],
    correctIndex: 1,
    explanationMalay:
      'Abdullah bin Hudhafah al-Sahmi diutus kepada Kisra (Parsi); manakala Dihyah kepada Heraclius, Hatib kepada al-Muqawqis dan Amr bin Umayyah kepada al-Najashi.',
  },
  {
    id: 'sirah-q-1-2',
    subjectId: 'sirah',
    lessonId: 1,
    questionMalay:
      'Raja manakah yang segera turun dari singgahsana, meletakkan surat Nabi SAW di matanya serta mengucap dua kalimah syahadah?',
    options: [
      'Heraclius, Maharaja Rum',
      'Al-Muqawqis, pembesar Mesir',
      'Al-Najashi (Ashamah), Raja Habasyah',
      'Kisra Abrawiz, Raja Parsi',
    ],
    correctIndex: 2,
    explanationMalay:
      'Raja al-Najashi di Habasyah segera memeluk Islam, memuliakan utusan Amr bin Umayyah dan menguruskan pernikahan Nabi SAW dengan Ummu Habibah r.a.',
  },
  {
    id: 'sirah-q-2-1',
    subjectId: 'sirah',
    lessonId: 2,
    questionMalay:
      'Siapakah panglima Yahudi Khaybar yang ditewaskan oleh Sayyidina Ali bin Abi Talib r.a. di hadapan Hisn al-Na\'im?',
    options: [
      'Sallam bin Mishkam',
      'Marhab',
      'Ka\'b bin al-Ashraf',
      'Huyayy bin Akhtab',
    ],
    correctIndex: 1,
    explanationMalay:
      'Selepas mata Ali disembuhkan oleh Nabi SAW, beliau menewaskan pahlawan terhandal Khaybar iaitu Marhab sambil melaungkan syair rajaz Haydarah.',
  },
  {
    id: 'sirah-q-2-2',
    subjectId: 'sirah',
    lessonId: 2,
    questionMalay:
      'Bagaimanakah tindakan Rasulullah SAW terhadap lembaran kitab Taurat yang ditemui dalam harta rampasan perang di Khaybar?',
    options: [
      'Membakar kesemuanya di medan perang',
      'Memulangkannya kepada kaum Yahudi sebagai tanda menghormati kitab samawi',
      'Menjualnya kepada penduduk Fadak',
      'Mengirimnya kepada Raja al-Najashi',
    ],
    correctIndex: 1,
    explanationMalay:
      'Nabi SAW memulangkan semua naskhah Taurat kepada kaum Yahudi sebagai bukti toleransi dan penghormatan Islam terhadap kitab wahyu terdahulu.',
  },
  {
    id: 'sirah-q-3-1',
    subjectId: 'sirah',
    lessonId: 3,
    questionMalay:
      'Apakah punca langsung tercetusnya Peperangan Mu\'tah pada Jamadilawal tahun 8 Hijrah?',
    options: [
      'Serangan Bani Bakr ke atas kabilah Khuza\'ah',
      'Pembunuhan utusan Nabi SAW iaitu al-Harith bin Umayr al-Azdi oleh Shurahbil al-Ghassani',
      'Penutupan laluan dagangan ke Mesir',
      'Penahanan Hatib bin Abi Balta\'ah di Busra',
    ],
    correctIndex: 1,
    explanationMalay:
      'Al-Harith bin Umayr al-Azdi r.a. ialah satu-satunya utusan rasmi Nabi SAW yang dibunuh kejam oleh Shurahbil al-Ghassani di wilayah Syam.',
  },
  {
    id: 'sirah-q-3-2',
    subjectId: 'sirah',
    lessonId: 3,
    questionMalay:
      'Apakah taktik bijaksana Khalid bin al-Walid r.a. pada hari kedua Perang Mu\'tah untuk mengelirukan 100,000 tentera Rum?',
    options: [
      'Menyamar sebagai utusan Rum ke khemah Heraclius',
      'Menggali parit dalam di sekeliling Ma\'an',
      'Menukar posisi hadapan-belakang & kanan-kiri pasukan serta menerbangkan debu agar disangka bantuan baru tiba',
      'Menyerang pada tengah malam menggunakan manjaniq',
    ],
    correctIndex: 2,
    explanationMalay:
      'Pertukaran susunan tentera dan kepulan debu membuatkan tentera Rum menyangka bala bantuan dari Madinah tiba, membolehkan Khalid berundur dengan selamat.',
  },
  {
    id: 'sirah-q-4-1',
    subjectId: 'sirah',
    lessonId: 4,
    questionMalay:
      'Berapakah bilangan tentera Islam dan bilakah tarikh bersejarah kemasukan Rasulullah SAW membuka Kota Makkah?',
    options: [
      '3,000 tentera pada 17 Ramadan 2H',
      '10,000 tentera pada 20 Ramadan 8H',
      '12,000 tentera pada 10 Syawal 8H',
      '30,000 tentera pada Rejab 9H',
    ],
    correctIndex: 1,
    explanationMalay:
      'Nabi SAW mengetuai 10,000 tentera menyalakan 10,000 obor di Marr al-Zahran dan memasuki Makkah secara aman pada 20 Ramadan 8H.',
  },
  {
    id: 'sirah-q-4-2',
    subjectId: 'sirah',
    lessonId: 4,
    questionMalay:
      'Apakah ucapan pemaaf Rasulullah SAW kepada kaum Quraisy selepas Kaabah dibersihkan daripada berhala?',
    options: [
      'Lan nughlab al-yawm min qillah',
      'Idhhabu fa-antum al-tulaqa\'',
      'La khayra fi dinin la salata fihi',
      'Bal al-Rafiq al-A\'la',
    ],
    correctIndex: 1,
    explanationMalay:
      'Baginda bersabda "Pergilah kamu, sesungguhnya kamu bebas merdeka (al-Tulaqa\')" sebagai lambang kemaafan tertinggi ketika berkuasa penuh.',
  },
  {
    id: 'sirah-q-5-1',
    subjectId: 'sirah',
    lessonId: 5,
    questionMalay:
      'Menurut Surah al-Tawbah ayat 25, mengapakah sebahagian tentera Islam mengalami kekalahan awal dalam Perang Hunayn walaupun berjumlah 12,000 orang?',
    options: [
      'Kerana mereka kekurangan senjata pedang',
      'Kerana mereka berasa bangga (ujub) dengan bilangan yang ramai',
      'Kerana mereka tidak membawa ahli keluarga bersama',
      'Kerana mereka kelaparan sepanjang perjalanan',
    ],
    correctIndex: 1,
    explanationMalay:
      'Segelintir tentera berkata "Kita tidak akan kalah hari ini kerana sedikit", lalu Allah menguji mereka dengan serang hendap supaya mereka sedar kemenangan hakiki datang dari Allah.',
  },
  {
    id: 'sirah-q-5-2',
    subjectId: 'sirah',
    lessonId: 5,
    questionMalay:
      'Mengapakah Rasulullah SAW akhirnya mengangkat kepungan selama 20 hari terhadap kota Ta\'if?',
    options: [
      'Kerana musim dingin telah berakhir',
      'Atas dasar rahmat, lalu Baginda mendoakan agar Allah memberi hidayah kepada kaum Thaqif',
      'Kerana Hawazin menyerang Madinah secara senyap',
      'Kerana Abu Sufyan memohon gencatan senjata',
    ],
    correctIndex: 1,
    explanationMalay:
      'Nabi SAW berdoa "Allahumma ihdi Thaqifan wa\'ti bihim", dan tidak lama kemudian penduduk Thaqif datang memeluk Islam secara sukarela.',
  },
  {
    id: 'sirah-q-6-1',
    subjectId: 'sirah',
    lessonId: 6,
    questionMalay:
      'Sahabat manakah yang menaja pasukan Perang Tabuk (Ghazwat al-\'Usrah) dengan sumbangan besar 900 ekor unta, 100 ekor kuda dan 1,000 dinar?',
    options: [
      'Uthman bin Affan r.a.',
      'Talhah bin Ubaydillah r.a.',
      'Sa\'d bin Abi Waqqas r.a.',
      'Amr bin al-\'As r.a.',
    ],
    correctIndex: 0,
    explanationMalay:
      'Uthman bin Affan r.a. membiayai hampir satu pertiga angkatan Tabuk hingga Nabi SAW bersabda: "Tiada apa yang membahayakan Uthman selepas perbuatannya hari ini."',
  },
  {
    id: 'sirah-q-6-2',
    subjectId: 'sirah',
    lessonId: 6,
    questionMalay:
      'Berapa harikah Ka\'b bin Malik, Murarah bin al-Rabi\' dan Hilal bin Umayyah dipulaukan sebelum Allah menurunkan ayat menerima taubat mereka?',
    options: [
      '20 malam',
      '30 malam',
      '40 malam',
      '50 malam',
    ],
    correctIndex: 3,
    explanationMalay:
      'Mereka jujur mengakui kesalahan tanpa alasan palsu, dipulaukan selama 50 malam lalu diterima taubatnya dalam Surah al-Tawbah ayat 118.',
  },
  {
    id: 'sirah-q-7-1',
    subjectId: 'sirah',
    lessonId: 7,
    questionMalay:
      'Apakah dua syarat utama rombongan Thaqif yang ditolak tegas oleh Rasulullah SAW dalam Tahun Wufud?',
    options: [
      'Membebaskan tawanan Hunayn dan membatalkan jizyah',
      'Menangguhkan pemusnahan berhala al-Lat dan pengecualian solat fardu',
      'Membina masjid baharu di Yaman dan Oman',
      'Memilih Musaylamah sebagai pembantu utusan',
    ],
    correctIndex: 1,
    explanationMalay:
      'Nabi SAW sama sekali tidak membenarkan penangguhan berhala al-Lat walaupun sesaat dan menegaskan: "Tiada kebaikan pada agama yang tiada solat di dalamnya."',
  },
  {
    id: 'sirah-q-8-1',
    subjectId: 'sirah',
    lessonId: 8,
    questionMalay:
      'Riba kepunyaan siapakah yang mula-mula dibatalkan oleh Rasulullah SAW sebagai teladan pelaksanaan Khutbah Wada\' di Arafah?',
    options: [
      'Riba Abu Sufyan bin Harb',
      'Riba bapa saudara Baginda sendiri, al-Abbas bin Abdul Muttalib',
      'Riba kaum Thaqif di Ta\'if',
      'Riba kaum Yahudi Fadak',
    ],
    correctIndex: 1,
    explanationMalay:
      'Rasulullah SAW memulakan pembatalan amalan riba jahiliah daripada ahli keluarga Baginda sendiri iaitu al-Abbas bin Abdul Muttalib sebelum mewajibkannya ke atas seluruh umat.',
  },
  {
    id: 'sirah-q-9-1',
    subjectId: 'sirah',
    lessonId: 9,
    questionMalay:
      'Bilakah tarikh kewafatan Rasulullah SAW dan pada usia berapakah Baginda kembali ke rahmatullah?',
    options: [
      '12 Rabiulawal 10H pada usia 60 tahun',
      '12 Rabiulawal 11H pada usia 63 tahun',
      '27 Rejab 11H pada usia 65 tahun',
      '10 Zulhijjah 11H pada usia 63 tahun',
    ],
    correctIndex: 1,
    explanationMalay:
      'Nabi SAW wafat pada hari Isnin 12 Rabiulawal tahun 11H (633M) dalam usia 63 tahun selepas 23 tahun menggalas amanah kenabian.',
  },
  {
    id: 'sirah-q-10-1',
    subjectId: 'sirah',
    lessonId: 10,
    questionMalay:
      'Mengapakah Rasulullah SAW melarang Hudhayfah bin al-Yaman dan bapanya menyertai tentera Islam dalam Perang Badar?',
    options: [
      'Kerana mereka berdua terlalu muda usianya',
      'Kerana mereka tidak memiliki tunggangan kuda',
      'Kerana mereka telah berjanji dengan Quraisy untuk tidak memerangi mereka ketika dilepaskan menuju Madinah',
      'Kerana Baginda melantik mereka sebagai penulis wahyu di Madinah',
    ],
    correctIndex: 2,
    explanationMalay:
      'Inilah bukti keagungan akhlak "al-Wafa\' bil-\'Ahd" (menepati janji): Baginda tidak mahu janji yang diucapkan kepada musuh dilanggar walau ketika umat Islam sangat memerlukan tentera.',
  },
];
