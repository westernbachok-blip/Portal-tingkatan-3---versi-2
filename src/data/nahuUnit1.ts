import type {
  Flashcard,
  Lesson,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';
import { NAHU_BOOK_METADATA } from './nahuMetadata';

export const NAHU_UNIT1_LESSONS: Lesson[] = [
  {
    id: 1,
    subjectId: 'nahu',
    numberLabel: '01',
    arabicTitle: 'الكَلَامُ وَأَقْسَامُ الكَلِمَةِ',
    malayTitle: 'Al-Kalam, Kalimah & Tanda-Tandanya',
    category: 'muqaddimah_nahu',
    pageRange: 'm.s. 4–23',
    pdfPages: 'hlm. 218–237 (PDF songsang)',
    startBookPage: 4,
    summaryMalay:
      'Memahami perbezaan antara al-Kalam, al-Kalim, al-Kalimah, al-Qawl dan al-Lafz; mengenal lima tanda khusus Isim (termasuk empat jenis Tanwin khas isim), empat tanda Fiil, tanda Harf, serta tiga jenis Fiil dan Ism Fiil.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab Pembuka Kitab Taudhih al-Nahwi (m.s. 4–23): asas pengenalan struktur ayat Arab (al-Kalam) dan pengkelasan kalimah kepada Isim, Fiil serta Harf menurut huraian Ibnu Aqil.',
    subtopics: [
      { titleArabic: 'الكَلَامُ وَالكَلِمُ وَالكَلِمَةُ وَالقَوْلُ', titleMalay: 'Al-Kalam, al-Kalim, al-Kalimah & al-Qawl', bookPage: 4 },
      { titleArabic: 'أَقْسَامُ الكَلِمَةِ وَعَلَامَاتُ الاِسْمِ الخَمْسُ', titleMalay: 'Pembahagian Kalimah & 5 Tanda Isim', bookPage: 9 },
      { titleArabic: 'عَلَامَاتُ الفِعْلِ وَعَلَامَاتُ الحَرْفِ', titleMalay: '4 Tanda Fiil & Tanda Harf', bookPage: 16 },
      { titleArabic: 'أَنْوَاعُ الفِعْلِ وَاسْمُ الفِعْلِ', titleMalay: '3 Jenis Fiil & Ism Fiil', bookPage: 19 },
    ],
    sections: [
      {
        id: 'n1-kalam',
        headingArabic: 'الكَلَامُ، وَالكَلِمُ، وَالكَلِمَةُ، وَالقَوْلُ',
        headingMalay: '1. Al-Kalam, al-Kalim, al-Kalimah & al-Qawl (m.s. 4–8)',
        arabicParagraphs: [
          'الكَلَامُ فِي اصْطِلَاحِ النُّحَاةِ: هُوَ اللَّفْظُ المُفِيْدُ فَائِدَةً يَحْسُنُ السُّكُوْتُ عَلَيْهَا، مِثْلُ: فَازَ المُجْتَهِدُ، واللهُ وَاحِدٌ، مَاءُ النِّيْلِ عَذْبٌ، اسْتَقِمْ، اشْرَبْ.',
          'فَلَا بُدَّ فِي الكَلَامِ مِنْ أَمْرَيْنِ: التَّرْكِيْبُ، وَالإِفَادَةُ. وَأَقَلُّ مَا يَتَرَكَّبُ مِنْهُ الكَلَامُ: اسْمَانِ، مِثْلُ: اللهُ وَاحِدٌ — أَوْ فِعْلٌ وَاسْمٌ، مِثْلُ: فَازَ المُجْتَهِدُ. وَقَدْ يَكُوْنُ بَعْضُ أَلْفَاظِهِ مُقَدَّرًا نَحْوُ: اسْتَقِمْ، أَيْ: اسْتَقِمْ أَنْتَ.',
          'أَمَّا الكَلِمُ: فَهُوَ مَا تَرَكَّبَ مِنْ ثَلَاثِ كَلِمَاتٍ فَأَكْثَرَ، سَوَاءٌ أَفَادَ مَعْنًى يَحْسُنُ السُّكُوْتُ عَلَيْهِ أَمْ لَمْ يُفِدْ؛ مِثْلُ: إِنْ لِلصِّدْقِ فَضِيْلَةً (مُفِيْدٌ)، وَمِثْلُ: إِنْ اجْتَهَدَ الطَّالِبُ (غَيْرُ مُفِيْدٍ). وَالكَلِمُ: اسْمُ جِنْسٍ جَمْعِيٌّ وَاحِدُهُ كَلِمَةٌ.',
          'أَمَّا الكَلِمَةُ: فَهِيَ اللَّفْظُ المَوْضُوْعُ لِمَعْنًى مُفْرَدٍ، سَوَاءٌ أَكَانَ اسْمًا مِثْلَ: مُحَمَّدٌ، أَمْ فِعْلًا مِثْلَ: نَصَرَ، أَمْ حَرْفًا مِثْلَ: فِي. وَالقَوْلُ: هُوَ اللَّفْظُ الدَّالُّ عَلَى مَعْنًى مُفْرَدًا كَانَ أَمْ مُرَكَّبًا، وَهُوَ أَعَمُّ مِنَ الثَّلَاثَةِ؛ وَاللَّفْظُ أَعَمُّ المُصْطَلَحَاتِ كُلِّهَا لِأَنَّهُ يَشْمَلُ المُسْتَعْمَلَ وَالمُهْمَلَ كَـ«دَيْزٍ» مَقْلُوْبِ زَيْدٍ.',
        ],
        malayParagraphs: [
          'Menurut istilah ulama Nahu, al-Kalam ialah lafaz yang memberi faedah sempurna sehingga elok seseorang pembicara berhenti padanya, seperti: فَازَ المُجْتَهِدُ (orang yang rajin telah berjaya), اللهُ وَاحِدٌ (Allah Maha Esa), مَاءُ النِّيْلِ عَذْبٌ (air Sungai Nil tawar), اسْتَقِمْ (istiqamahlah), dan اشْرَبْ (minumlah).',
          'Maka al-Kalam wajib memenuhi dua syarat: tersusun (al-Tarkib) dan memberi kefahaman sempurna (al-Ifadah). Binaan paling minimum bagi al-Kalam ialah dua isim (اللهُ وَاحِدٌ) atau satu fiil dan satu isim (فَازَ المُجْتَهِدُ), walaupun salah satunya ditakdirkan seperti pada fiil amar اسْتَقِمْ (takdirnya: اسْتَقِمْ أَنْتَ).',
          'Al-Kalim pula ialah susunan daripada tiga kalimah atau lebih, sama ada membawa faedah sempurna seperti إِنْ لِلصِّدْقِ فَضِيْلَةً atau tidak memberi faedah seperti إِنْ اجْتَهَدَ الطَّالِبُ. Al-Kalim ialah Ism Jins Jam\'i yang kata tunggalnya ialah Kalimah.',
          'Al-Kalimah ialah lafaz yang diletakkan untuk satu makna tunggal (Isim, Fiil atau Harf). Al-Qawl pula lebih umum kerana meliputi semua yang bermakna sama ada tunggal mahupun tersusun, manakala al-Lafz ialah istilah paling luas kerana merangkumi lafaz bermakna dan lafaz terbiar (muhmal) seperti دَيْزٌ.',
        ],
        bulletPointsArabic: [
          'الكَلَامُ وَالكَلِمُ يَجْتَمِعَانِ فِي مِثْلِ: القُطْنُ ثَرْوَةُ مِصْرَ (ثَلَاثُ كَلِمَاتٍ وَمُفِيْدٌ).',
          'يَنْفَرِدُ الكَلَامُ فِي مِثْلِ: العِلْمُ نُوْرٌ (كَلِمَتَانِ وَمُفِيْدٌ).',
          'يَنْفَرِدُ الكَلِمُ فِي مِثْلِ: إِنِ اجْتَهَدَ الطَّالِبُ (ثَلَاثُ كَلِمَاتٍ وَغَيْرُ مُفِيْدٍ).',
        ],
        bulletPointsMalay: [
          'Kalam & Kalim bertemu apabila ayat mempunyai 3 kalimah atau lebih serta difahami: القُطْنُ ثَرْوَةُ مِصْرَ.',
          'Kalam sahaja (bukan Kalim) apabila hanya 2 kalimah dan difahami: العِلْمُ نُوْرٌ.',
          'Kalim sahaja (bukan Kalam) apabila 3 kalimah tetapi belum sempurna maknanya: إِنِ اجْتَهَدَ الطَّالِبُ.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 4–8 (Bahagian Rumusan/Khulasah).',
      },
      {
        id: 'n1-isim',
        headingArabic: 'أَقْسَامُ الكَلِمَةِ وَعَلَامَاتُ الاِسْمِ الخَمْسُ',
        headingMalay: '2. Pembahagian Kalimah & 5 Tanda Isim (m.s. 9–16)',
        arabicParagraphs: [
          'الكَلِمَةُ ثَلَاثَةُ أَقْسَامٍ: اسْمٌ (مَا دَلَّ عَلَى مَعْنًى فِي نَفْسِهِ غَيْرَ مُقْتَرِنٍ بِزَمَانٍ مِثْلُ: مُحَمَّدٌ)، وَفِعْلٌ (مَا دَلَّ عَلَى مَعْنًى فِي نَفْسِهِ مُقْتَرِنًا بِزَمَانٍ مِثْلُ: قَرَأَ – يَقْرَأُ – اقْرَأْ)، وَحَرْفٌ (مَا لَا يَدُلُّ عَلَى مَعْنًى فِي نَفْسِهِ وَإِنَّمَا يَظْهَرُ مَعْنَاهُ فِي غَيْرِهِ مِثْلُ: مِنْ، إِلَى، رُبَّ).',
          'يَتَمَيَّزُ الاِسْمُ عَنِ الفِعْلِ وَالحَرْفِ بِخَمْسِ عَلَامَاتٍ، وَهِيَ: ١– الجَرُّ (بِالحَرْفِ وَبِالإِضَافَةِ وَبِالتَّبَعِيَّةِ نَحْوُ: ذَهَبْتُ إِلَى بَيْتِ صَدِيْقٍ عَزِيْزٍ). ٢– التَّنْوِيْنُ الخَاصُّ بِالاِسْمِ. ٣– النِّدَاءُ (يَا مُحَمَّدُ). ٤– أَلْ غَيْرُ المَوْصُوْلَةِ (الرَّجُلُ). ٥– الإِسْنَادُ إِلَيْهِ (الإِخْبَارُ عَنْهُ، مِثْلُ: عَلِيٌّ سَافَرَ، وَحَضَرْتُ اليَوْمَ).',
          'وَالتَّنْوِيْنُ الَّذِي يَخْتَصُّ بِالاِسْمِ أَرْبَعَةُ أَقْسَامٍ: تَنْوِيْنُ التَّمْكِيْنِ (مُحَمَّدٌ)، وَتَنْوِيْنُ التَّنْكِيْرِ (سِيْبَوَيْهِ النَّكِرَةُ)، وَتَنْوِيْنُ المُقَابَلَةِ (مُسْلِمَاتٌ)، وَتَنْوِيْنُ العِوَضِ (عَنْ جُمْلَةٍ كَحِيْنَئِذٍ، أَوْ عَنِ اسْمٍ كَكُلٌّ، أَوْ عَنْ حَرْفٍ كَجَوَارٍ). أَمَّا تَنْوِيْنُ التَّرَنُّمِ وَالتَّنْوِيْنُ الغَالِي فَيَدْخُلَانِ عَلَى الاِسْمِ وَالفِعْلِ وَالحَرْفِ.',
        ],
        malayParagraphs: [
          'Kalimah terbahagi kepada tiga: Isim (menunjukkan makna tersendiri tanpa terikat dengan masa), Fiil (menunjukkan makna tersendiri berserta masa lampau, kini atau akan datang), dan Harf (maknanya hanya jelas apabila digabungkan dengan kata lain).',
          'Isim dibezakan daripada Fiil dan Harf melalui lima tanda utama: (1) Al-Jarr — merangkumi jarr dengan huruf, idafah, dan tabi\'iyyah seperti إِلَى بَيْتِ صَدِيْقٍ عَزِيْزٍ; (2) Al-Tanwin (nun mati tambahan pada lafaz); (3) Al-Nida\' (seruan seperti يَا مُحَمَّدُ); (4) Masuknya Al selain Al-Mawsulah; dan (5) Al-Isnad Ilayh iaitu disandarkan hukum/cerita kepadanya seperti عَلِيٌّ سَافَرَ dan ضَمِيْر التاء dalam حَضَرْتُ.',
          'Daripada enam jenis Tanwin, hanya empat yang khusus bagi Isim: Tamkin (pada isim mu\'rab biasa), Tankir (membezakan isim mabni makrifah dan nakirah seperti سِيْبَوَيْهِ), Muqabalah (pada Jam\' Mu\'annath Salim seperti مُسْلِمَاتٌ), dan \'Iwad (ganti ayat حِيْنَئِذٍ, ganti kata كُلٌّ, atau ganti huruf ya\' pada جَوَارٍ). Adapun Tanwin Tarannum dan Ghali turut masuk pada fiil dan huruf dalam syair.',
        ],
        footnote: 'Al-Isnad Ilayh merupakan tanda isim paling kuat kerana membuktikan keisiman kata ganti (Damir) seperti تاء الفاعل.',
      },
      {
        id: 'n1-fiil-harf',
        headingArabic: 'عَلَامَاتُ الفِعْلِ وَالحَرْفِ وَأَنْوَاعُ الفِعْلِ',
        headingMalay: '3. Tanda Fiil, Jenis Fiil, Ism Fiil & Tanda Harf (m.s. 16–22)',
        arabicParagraphs: [
          'يَخْتَصُّ الفِعْلُ بِأَرْبَعِ عَلَامَاتٍ: تَاءُ الفَاعِلِ المُتَحَرِّكَةُ (سَمِعْتُ، سَمِعْتَ، سَمِعْتِ)، وَتَاءُ التَّأْنِيْثِ السَّاكِنَةُ (قَامَتْ سُعَادُ، وَبِهَا اسْتُدِلَّ عَلَى فِعْلِيَّةِ نِعْمَ وَبِئْسَ)، وَيَاءُ المُخَاطَبَةِ (أَحْسِنِيْ، تَنَالِيْنَ)، وَنُوْنُ التَّوْكِيْدِ ثَقِيْلَةً أَوْ خَفِيْفَةً (لَأُدَافِعَنَّ، لَنَسْفَعًا).',
          'أَنْوَاعُ الفِعْلِ ثَلَاثَةٌ وَعَلَامَةُ كُلِّ نَوْعٍ: المُضَارِعُ وَعَلَامَتُهُ قَبُوْلُ «لَمْ» (لَمْ يَلِدْ وَلَمْ يُوْلَدْ)، وَالمَاضِي وَعَلَامَتُهُ قَبُوْلُ إِحْدَى التَّاءَيْنِ، وَالأَمْرُ وَعَلَامَتُهُ قَبُوْلُ نُوْنِ التَّوْكِيْدِ مَعَ دَلَالَتِهِ عَلَى الطَّلَبِ بِصِيْغَتِهِ (اجْتَهِدَنَّ). فَإِنْ دَلَّتِ الكَلِمَةُ عَلَى مَعْنَى الفِعْلِ وَلَمْ تَقْبَلْ عَلَامَتَهُ فَهِيَ اسْمُ فِعْلٍ (مِثْلُ: صَهْ، حَيَّهَلَ، هَيْهَاتَ، أُفٍّ).',
          'وَيَمْتَازُ الحَرْفُ عَنِ الاِسْمِ وَالفِعْلِ بِعَدَمِ قَبُوْلِهِ شَيْئًا مِنْ عَلَامَاتِ الأَسْمَاءِ وَلَا الأَفْعَالِ، وَيَنْقَسِمُ إِلَى غَيْرِ مُخْتَصٍّ كَـ«هَلْ» فَلَا يَعْمَلُ، وَمُخْتَصٍّ بِالأَسْمَاءِ كَحُرُوْفِ الجَرِّ فَيَجُرُّهَا، وَمُخْتَصٍّ بِالأَفْعَالِ كَحُرُوْفِ الجَزْمِ وَالنَّصْبِ فَيَعْمَلُ فِيْهَا.',
        ],
        malayParagraphs: [
          'Fiil memiliki empat tanda pembeza utama: (1) Ta\' al-Fa\'il yang berbaris untuk penutur, lawan cakap lelaki dan perempuan; (2) Ta\' al-Ta\'nith al-Sakinah di akhir fiil madi (dengannya ulama Basrah membuktikan نِعْمَ dan بِئْسَ adalah fiil); (3) Ya\' al-Mukhatabah pada mudari\' dan amr; serta (4) Nun al-Tawkid berat atau ringan.',
          'Setiap jenis fiil mempunyai tanda khas: Mudari\' menerima لَمْ di hadapannya; Madi menerima salah satu daripada dua Ta\' (Ta\' Fa\'il atau Ta\' Ta\'nith Sakinah); manakala Amr menerima Nun Tawkid serta menunjukkan tuntutan melalui bentuk lafaznya sendiri. Jika suatu kata membawa makna fiil tetapi menolak tandanya, ia ialah Ism Fiil (seperti صَهْ, حَيَّهَلَ, هَيْهَاتَ, dan أُفٍّ).',
          'Harf pula dikenali dengan sifat \'adamiyyah (tiada sebarang tanda isim mahupun fiil). Ia terbahagi kepada Ghayr Mukhtass (masuk pada isim dan fiil seperti هَلْ dan tidak beramal), Mukhtass bil-Asma\' (seperti huruf jarr yang men-jarr-kan isim), dan Mukhtass bil-Af\'al (seperti لَمْ dan لَنْ).',
        ],
      },
    ],
    evidences: [
      {
        id: 'n1-alf-1',
        type: 'alfiyah',
        arabicText:
          'كَلَامُنَا لَفْظٌ مُفِيْدٌ — كَاسْتَقِمْ * وَاسْمٌ وَفِعْلٌ، ثُمَّ حَرْفٌ الكَلِمْ\nوَاحِدُهُ كَلِمَةٌ، وَالقَوْلُ عَمّ * وَكِلْمَةٌ بِهَا كَلَامٌ قَدْ يُؤَمّ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٨',
        sourceMalay: 'Alfiyah Ibnu Malik · Bab al-Kalam (m.s. 8)',
        malayTranslation:
          'Kalam menurut kami ialah lafaz yang memberi faedah (seperti استقم); sedangkan isim, fiil, kemudian harf membentuk al-Kalim. Kata tunggalnya ialah Kalimah, al-Qawl lebih umum, dan lafaz Kalimah kadang-kadang dimaksudkan sebagai Kalam.',
        takeawayMalay:
          'Merangkum definisi al-Kalam (dengan contoh استقم yang mengandungi dhamir mustatir), tiga komponen al-Kalim, keluasan makna al-Qawl, serta majaz penggunaan Kalimah bagi maksud Kalam (seperti كَلِمَةُ الإِخْلَاصِ).',
      },
      {
        id: 'n1-alf-2',
        type: 'alfiyah',
        arabicText:
          'بِالجَرِّ وَالتَّنْوِيْنِ وَالنِّدَا، وَأَلْ * وَمُسْنَدٍ — لِلِاسْمِ تَمْيِيْزٌ حَصَلْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٥',
        sourceMalay: 'Alfiyah Ibnu Malik · Tanda Isim (m.s. 15)',
        malayTranslation:
          'Dengan tanda jarr, tanwin, nida\', alif-lam (Al), dan musnad ilayh — terhasillah perbezaan khusus bagi Isim.',
        takeawayMalay:
          'Menghimpunkan lima tanda pengenalan Isim yang tidak dimiliki oleh Fiil dan Harf.',
      },
      {
        id: 'n1-alf-3',
        type: 'alfiyah',
        arabicText:
          'بِتَا فَعَلْتَ وَأَتَتْ، وَيَا افْعَلِيْ * وَنُوْنِ أَقْبِلَنَّ فِعْلٌ يَنْجَلِيْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٧',
        sourceMalay: 'Alfiyah Ibnu Malik · Tanda Fiil (m.s. 17)',
        malayTranslation:
          'Dengan Ta\' pada فَعَلْتَ dan أَتَتْ, serta Ya\' pada افْعَلِيْ, dan Nun pada أَقْبِلَنَّ — terserlah jelaslah hakikat Fiil.',
        takeawayMalay:
          'Empat tanda praktikal Fiil menggunakan contoh ringkas daripada Ibnu Malik.',
      },
      {
        id: 'n1-alf-4',
        type: 'alfiyah',
        arabicText:
          'سِوَاهُمَا الحَرْفُ كَهَلْ وَفِيْ وَلَمْ * فِعْلٌ مُضَارِعٌ يَلِي (لَمْ) كَيَشَمْ\nوَمَاضِيَ الأَفْعَالِ — بِالتَّا مِزْ، وَسِمْ * بِالنُّوْنِ فِعْلَ الأَمْرِ، إِنْ أَمْرٌ فُهِمْ\nوَالأَمْرُ إِنْ لَمْ يَكُ لِلنُّوْنِ مَحَلْ * فِيْهِ، هُوَ اسْمُ فِعْلٍ، نَحْوُ: صَهْ وَحَيَّهَلْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٨ وَ ٢١',
        sourceMalay: 'Alfiyah Ibnu Malik · Harf, Jenis Fiil & Ism Fiil (m.s. 18 & 21)',
        malayTranslation:
          'Selain kedua-duanya (Isim dan Fiil) ialah Harf seperti هل, في dan لم. Fiil Mudari\' mengiringi لم seperti يَشَمّ; bezakan Fiil Madi dengan Ta\', tandailah Fiil Amr dengan Nun jika difahami makna suruhan; dan kata perintah yang tiada tempat bagi Nun tawkid padanya ialah Ism Fiil seperti صَهْ dan حَيَّهَلَ.',
        takeawayMalay:
          'Garis pemisah tepat antara Harf, Mudari\', Madi, Amr, dan Ism Fiil.',
      },
    ],
    irabModels: [
      {
        id: 'n1-irab-1',
        titleMalay: 'Model I\'rab Bait Pertama: كَلَامُنَا لَفْظٌ مُفِيْدٌ كَاسْتَقِمْ (m.s. 8)',
        sentenceArabic: 'كَلَامُنَا لَفْظٌ مُفِيْدٌ كَاسْتَقِمْ',
        contextMalay: 'Nota kaki pengarang (m.s. 8) menghuraikan kedudukan setiap kata dalam bait Ibnu Malik.',
        breakdown: [
          {
            wordArabic: 'كَلَامُنَا',
            analysisArabic: 'كَلَامُ: مُبْتَدَأٌ مَرْفُوْعٌ وَهُوَ مُضَافٌ، وَ(نَا): ضَمِيْرٌ مُتَّصِلٌ مَبْنِيٌّ فِيْ مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Mubtada\' marfu\' dan mudaf; (نَا) mudaf ilayh.',
          },
          {
            wordArabic: 'لَفْظٌ',
            analysisArabic: 'خَبَرُ المُبْتَدَأِ مَرْفُوْعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ.',
            analysisMalay: 'Khabar bagi Mubtada\' marfu\' dengan dammah.',
          },
          {
            wordArabic: 'مُفِيْدٌ',
            analysisArabic: 'نَعْتٌ لِـ(لَفْظٌ) مَرْفُوْعٌ مِثْلُهُ.',
            analysisMalay: 'Na\'t (sifat) bagi لَفْظٌ, marfu\'.',
          },
          {
            wordArabic: 'كَاسْتَقِمْ',
            analysisArabic: 'الكَافُ حَرْفُ جَرٍّ، وَ(اسْتَقِمْ) مَجْرُوْرٌ بِالكَافِ لِأَنَّهُ قُصِدَ لَفْظُهُ، وَالجَارُّ وَالمَجْرُوْرُ خَبَرٌ لِمُبْتَدَأٍ مَحْذُوْفٍ تَقْدِيْرُهُ: وَذٰلِكَ كَاسْتَقِمْ.',
            analysisMalay: 'Dijarr-kan oleh Kaf kerana dimaksudkan lafaznya; menjadi khabar kepada mubtada\' mahdhuf.',
          },
        ],
      },
      {
        id: 'n1-irab-2',
        titleMalay: 'Model I\'rab Bait Tanda Isim: بِالجَرِّ وَالتَّنْوِيْنِ... لِلِاسْمِ تَمْيِيْزٌ حَصَلْ (m.s. 15)',
        sentenceArabic: 'بِالجَرِّ وَالتَّنْوِيْنِ وَالنِّدَا وَأَلْ * وَمُسْنَدٍ لِلِاسْمِ تَمْيِيْزٌ حَصَلْ',
        contextMalay: 'Huraian I\'rab bait tanda Isim daripada nota kaki pengarang (m.s. 15).',
        breakdown: [
          {
            wordArabic: 'بِالجَرِّ',
            analysisArabic: 'جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِالفِعْلِ (حَصَلَ).',
            analysisMalay: 'Jarr dan majrur bertakluk kepada fiil حَصَلَ.',
          },
          {
            wordArabic: 'وَالتَّنْوِيْنِ وَالنِّدَا وَأَلْ وَمُسْنَدٍ',
            analysisArabic: 'مَعْطُوْفَاتٌ بِالوَاوِ عَلَى (الجَرِّ) مَجْرُوْرَةٌ مِثْلُهُ.',
            analysisMalay: 'Kesemuanya ma\'tuf kepada الجَرِّ dalam keadaan majrur.',
          },
          {
            wordArabic: 'لِلِاسْمِ',
            analysisArabic: 'جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِمَحْذُوْفٍ خَبَرٍ مُقَدَّمٍ.',
            analysisMalay: 'Jarr dan majrur bertakluk kepada khabar muqaddam yang dibuang.',
          },
          {
            wordArabic: 'تَمْيِيْزٌ',
            analysisArabic: 'مُبْتَدَأٌ مُؤَخَّرٌ مَرْفُوْعٌ بِالضَّمَّةِ.',
            analysisMalay: 'Mubtada\' mu\'akhkhar marfu\'.',
          },
          {
            wordArabic: 'حَصَلْ',
            analysisArabic: 'فِعْلٌ مَاضٍ وَفَاعِلُهُ مُسْتَتِرٌ، وَالجُمْلَةُ فِيْ مَحَلِّ رَفْعٍ صِفَةٌ لِـ(تَمْيِيْزٌ).',
            analysisMalay: 'Fiil madi dan fa\'il mustatir; jumlah menjadi sifat kepada تَمْيِيْزٌ.',
          },
        ],
      },
    ],
    glossary: [
      { termArabic: 'الكَلَامُ', transliteration: 'al-Kalam', meaningMalay: 'Lafaz tersusun yang memberi faedah sempurna', note: 'Contoh: اللهُ وَاحِدٌ، اسْتَقِمْ.' },
      { termArabic: 'الكَلِمُ', transliteration: 'al-Kalim', meaningMalay: 'Susunan 3 kalimah atau lebih (sama ada difahami atau tidak)', note: 'Kata tunggalnya ialah Kalimah.' },
      { termArabic: 'الكَلِمَةُ', transliteration: 'al-Kalimah', meaningMalay: 'Lafaz tunggal yang diletakkan untuk satu makna', note: 'Terbahagi kepada Isim, Fiil dan Harf.' },
      { termArabic: 'القَوْلُ', transliteration: 'al-Qawl', meaningMalay: 'Setiap lafaz yang bermakna (tunggal atau tersusun)', note: 'Lebih umum daripada Kalam, Kalim dan Kalimah.' },
      { termArabic: 'تَنْوِيْنُ التَّمْكِيْنِ', transliteration: 'Tanwin al-Tamkin', meaningMalay: 'Tanwin isim mu\'rab yang sempurna keisimannya', note: 'Contoh: مُحَمَّدٌ، خَالِدٌ.' },
      { termArabic: 'تَنْوِيْنُ التَّنْكِيْرِ', transliteration: 'Tanwin al-Tankir', meaningMalay: 'Tanwin pembeda nakirah pada sebahagian isim mabni', note: 'Contoh: سِيْبَوَيْهِ (makrifah) vs سِيْبَوَيْهٍ (nakirah).' },
      { termArabic: 'تَنْوِيْنُ المُقَابَلَةِ', transliteration: 'Tanwin al-Muqabalah', meaningMalay: 'Tanwin pada akhir Jam\' Mu\'annath Salim', note: 'Seimbang dengan Nun pada مُسْلِمُوْنَ (contoh: مُسْلِمَاتٌ).' },
      { termArabic: 'تَنْوِيْنُ العِوَضِ', transliteration: 'Tanwin al-\'Iwad', meaningMalay: 'Tanwin ganti ayat, kata atau huruf yang digugurkan', note: 'Contoh: حِيْنَئِذٍ، كُلٌّ، جَوَارٍ.' },
      { termArabic: 'الإِسْنَادُ إِلَيْهِ', transliteration: 'al-Isnad Ilayh', meaningMalay: 'Menyandarkan cerita/hukum kepada suatu kalimah', note: 'Tanda isim paling menyeluruh (seperti دُمْتُ / ضَمِيْر).' },
      { termArabic: 'اسْمُ الفِعْلِ', transliteration: 'Ism al-Fi\'il', meaningMalay: 'Kata bermakna fiil yang tidak menerima tanda fiil', note: 'Contoh: صَهْ (diamlah), هَيْهَاتَ (jauh sekali).' },
    ],
    practicalReflection: {
      titleMalay: 'Strategi Mengenal Jenis Kalimah dalam Ayat Arab',
      pointsMalay: [
        'Uji dahulu dengan tanda mudah Isim seperti ال، الجَرُّ atau التَّنْوِيْنُ; jika tiada tanda zahir, perhatikan sama ada ia menjadi subjek (al-Isnad Ilayh).',
        'Bezakan Fiil dengan menguji لَمْ bagi Mudari\', تَاءُ الفَاعِلِ bagi Madi, dan gabungan makna perintah + نُوْنُ التَّوْكِيْدِ bagi Fiil Amr.',
        'Ingat bahawa perkataan perintah seperti صَهْ dan حَيَّهَلَ adalah Ism Fi\'l al-Amr apabila ia menolak masuknya Nun Tawkid.',
      ],
      actionPromptMalay: 'Buka teks pendek atau ayat Al-Quran harian, kemudian kelaskan 5 perkataan pertamanya kepada Isim, Fiil atau Harf beserta tandanya.',
    },
    tutorPrompts: [
      'Apakah perbezaan tepat antara al-Kalam dan al-Kalim berserta contoh setiap satunya?',
      'Terangkan 4 jenis Tanwin yang khusus untuk Isim sahaja dan mengapa Tanwin Tarannum tidak termasuk.',
      'Bagaimanakah kita membezakan Fiil Amr daripada Ism Fi\'l al-Amr seperti صَهْ?',
    ],
  },
  {
    id: 2,
    subjectId: 'nahu',
    numberLabel: '02',
    arabicTitle: 'المُعْرَبُ وَالمَبْنِيُّ وَأَنْوَاعُ الإِعْرَابِ',
    malayTitle: 'Mu\'rab, Mabni & Jenis Tanda I\'rab',
    category: 'irab_bina',
    pageRange: 'm.s. 24–42',
    pdfPages: 'hlm. 199–217 (PDF songsang)',
    startBookPage: 24,
    summaryMalay:
      'Memahami perubahan akhir kalimah (Mu\'rab) dan kekekalannya (Mabni); empat bentuk keserupaan Isim kepada Harf; hukum Bina\' serta I\'rab pada Isim, Fiil dan Harf; serta empat jenis I\'rab berserta tanda asli dan tujuh bab tanda far\'i.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Bab Asas I\'rab dan Bina\' (m.s. 24–42): memahami sebab isim menjadi mabni, syarat fiil mudari\' menjadi mu\'rab atau mabni, serta pembahagian tanda I\'rab asli dan cabang.',
    subtopics: [
      { titleArabic: 'المُعْرَبُ وَالمَبْنِيُّ', titleMalay: 'Definisi I\'rab & Bina\'', bookPage: 24 },
      { titleArabic: 'أَوْجُهُ شَبَهِ الاِسْمِ لِلْحَرْفِ', titleMalay: '4 Sebab Bina\' Isim (Serupa Harf)', bookPage: 26 },
      { titleArabic: 'المُعْرَبُ وَالمَبْنِيُّ مِنَ الأَفْعَالِ وَالحُرُوْفِ', titleMalay: 'Hukum Mu\'rab/Mabni Fiil & Harf', bookPage: 33 },
      { titleArabic: 'أَنْوَاعُ البِنَاءِ وَالإِعْرَابِ وَالأَبْوَابُ السَّبْعَةُ', titleMalay: '4 Jenis Bina\', 4 Jenis I\'rab & 7 Bab Niyabah', bookPage: 39 },
    ],
    sections: [
      {
        id: 'n2-murab-mabni',
        headingArabic: 'تَعْرِيْفُ الإِعْرَابِ وَالبِنَاءِ وَأَسْبَابُ بِنَاءِ الاِسْمِ',
        headingMalay: '1. Definisi I\'rab & Bina\' serta 4 Sebab Bina\' Isim (m.s. 24–32)',
        arabicParagraphs: [
          'الإِعْرَابُ فِي الاِصْطِلَاحِ: هُوَ تَغَيُّرُ أَوَاخِرِ الكَلِمِ تَبَعًا لِاخْتِلَافِ العَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظًا مِثْلُ: حَضَرَ خَالِدٌ — رَأَيْتُ خَالِدًا — أَعْجَبْتُ بِخَالِدٍ، أَوْ تَقْدِيْرًا مِثْلُ: جَاءَ الفَتَى — شَاهَدْتُ الفَتَى — نَظَرْتُ إِلَى الفَتَى.',
          'أَمَّا البِنَاءُ فِي الاِصْطِلَاحِ: فَهُوَ لُزُوْمُ آخِرِ الكَلِمَةِ حَالَةً وَاحِدَةً مَهْمَا تَغَيَّرَتِ التَّرَاكِيْبُ، مِثْلُ: أَقْبَلَ هٰؤُلَاءِ — صَافَحْتُ هٰؤُلَاءِ — نَظَرْتُ إِلَى هٰؤُلَاءِ.',
          'الأَصْلُ فِي الأَسْمَاءِ الإِعْرَابُ، وَإِنَّمَا يُبْنَى الاِسْمُ إِذَا أَشْبَهَ الحَرْفَ شَبَهًا قَوِيًّا فِيْ وَاحِدٍ مِنْ أَرْبَعَةِ أَوْجُهٍ: ١– الشَّبَهُ الوَضْعِيُّ (الضَّمَائِرُ لِكَوْنِهَا عَلَى حَرْفٍ أَوْ حَرْفَيْنِ كَـ«جِئْتَنَا»). ٢– الشَّبَهُ المَعْنَوِيُّ (أَسْمَاءُ الشَّرْطِ وَالاِسْتِفْهَامِ وَالإِشَارَةِ مَا عَدَا أَيًّا وَالمُثَنَّى). ٣– الشَّبَهُ الاِسْتِعْمَالِيُّ (أَسْمَاءُ الأَفْعَالِ لِأَنَّهَا تَعْمَلُ وَلَا تَتَأَثَّرُ بِالعَوَامِلِ كَـ«دَرَاكِ»). ٤– الشَّبَهُ الاِفْتِقَارِيُّ (المَوْصُوْلَاتُ — عَدَا اللَّذَانِ وَاللَّتَانِ — لِافْتِقَارِهَا إِلَى جُمْلَةِ الصِّلَةِ).',
          'وَيَنْقَسِمُ الاِسْمُ المُعْرَبُ (المُتَمَكِّنُ) إِلَى: صَحِيْحِ الآخِرِ وَمُعْتَلِّ الآخِرِ؛ وَإِلَى مُتَمَكِّنٍ أَمْكَنَ (المُنَوَّنُ المَصْرُوْفُ مِثْلُ: مُحَمَّدٌ) وَمُتَمَكِّنٍ غَيْرِ أَمْكَنَ (المَمْنُوْعُ مِنَ الصَّرْفِ مِثْلُ: أَحْمَدُ، مَسَاجِدُ).',
        ],
        malayParagraphs: [
          'I\'rab ialah perubahan baris akhir kalimah mengikut perubahan amil (kata pengaruh) yang memasukinya, sama ada secara nyata (lafzi) seperti pada خَالِدٌ atau secara ditakdirkan (taqdiri) seperti pada الفَتَى. Sebaliknya, Bina\' ialah kekalnya akhir kalimah dalam satu keadaan tetap walaupun susunan ayat berubah, seperti هٰؤُلَاءِ.',
          'Hukum asal bagi Isim ialah Mu\'rab. Namun Isim menjadi Mabni apabila menyerupai Harf dalam empat sudut kuat: (1) Shabah Wad\'i — bentuk huruf yang hanya satu atau dua huruf seperti kata ganti تاء dan نَا dalam جِئْتَنَا; (2) Shabah Ma\'nawi — mengandungi makna huruf seperti isim syarat, istifham dan isharah (kecuali أَيّ serta مثنى); (3) Shabah Isti\'mali — seperti Ism Fi\'l (دَرَاكِ) yang memberi kesan amalan kepada kata lain tanpa dipengaruhi oleh amil luar; dan (4) Shabah Iftiqari — memerlukan ayat penyempurna (silah) seperti Isim Mawsul.',
          'Isim Mu\'rab (dinamakan Mutamakkin) terbahagi pula kepada Sahih al-Akhir dan Mu\'tall al-Akhir, serta kepada Mutamakkin Amkan (menerima tanwin seperti مُحَمَّدٌ) dan Mutamakkin Ghayr Amkan (Mamnu\' min al-Sarf seperti أَحْمَدُ dan مَسَاجِدُ).',
        ],
        footnote: 'Enam kelompok Isim Mabni: Damir, Asma\' al-Shart, Asma\' al-Istifham, Asma\' al-Isharah, Asma\' al-Af\'al, dan Asma\' al-Mawsul.',
      },
      {
        id: 'n2-afal',
        headingArabic: 'المُعْرَبُ وَالمَبْنِيُّ مِنَ الأَفْعَالِ وَالحُرُوْفِ',
        headingMalay: '2. Hukum Mu\'rab & Mabni bagi Fiil serta Harf (m.s. 33–38)',
        arabicParagraphs: [
          'مَذْهَبُ البَصْرِيِّيْنَ — وَهُوَ الأَصَحُّ — أَنَّ الأَصْلَ فِي الأَفْعَالِ البِنَاءُ وَالإِعْرَابَ فَرْعٌ فِيْهَا، بِخِلَافِ الكُوْفِيِّيْنَ. فَالْمَاضِيْ مَبْنِيٌّ بِاتِّفَاقٍ عَلَى الفَتْحِ (قَدِمَ)، أَوِ السُّكُوْنِ مَعَ ضَمِيْرِ الرَّفْعِ المُتَحَرِّكِ (خَرَجْتُ، رَكِبْنَا، رَكِبْنَ)، أَوِ الضَّمِّ مَعَ وَاوِ الجَمَاعَةِ (حَضَرُوْا).',
          'وَالأَمْرُ مَبْنِيٌّ عَلَى الأَصَحِّ عَلَى مَا يُجْزَمُ بِهِ مُضَارِعُهُ: عَلَى السُّكُوْنِ (أَحْسِنْ)، أَوْ حَذْفِ النُّوْنِ (أَقِيْمَا، أَقِيْمُوْا، أَقِيْمِيْ)، أَوْ حَذْفِ حَرْفِ العِلَّةِ (اسْعَ، ادْعُ، اقْضِ)، أَوْ عَلَى الفَتْحِ عِنْدَ اتِّصَالِهِ بِنُوْنِ التَّوْكِيْدِ (اجْتَهِدَنَّ).',
          'أَمَّا المُضَارِعُ فَهُوَ مُعْرَبٌ بِشَرْطِ أَلَّا يَتَّصِلَ بِآخِرِهِ نُوْنُ التَّوْكِيْدِ اتِّصَالًا مُبَاشِرًا وَلَا نُوْنُ النِّسْوَةِ. فَإِذَا بَاشَرَتْهُ نُوْنُ التَّوْكِيْدِ بُنِيَ عَلَى الفَتْحِ (لَأُدَافِعَنَّ)، وَإِنْ فَصَلَ بَيْنَهُمَا فَاصِلٌ كَأَلِفِ الاِثْنَيْنِ أَوْ وَاوِ الجَمَاعَةِ أَوْ يَاءِ المُخَاطَبَةِ كَانَ مُعْرَبًا (هَلْ تَضْرِبَانِّ؟). وَإِنِ اتَّصَلَتْ بِهِ نُوْنُ النِّسْوَةِ بُنِيَ عَلَى السُّكُوْنِ (يَعْرِفْنَ). أَمَّا الحُرُوْفُ فَكُلُّهَا مَبْنِيَّةٌ دُوْنَ اسْتِثْنَاءٍ.',
        ],
        malayParagraphs: [
          'Menurut mazhab ulama Basrah (pendapat yang paling tepat), hukum asal bagi Fiil ialah Mabni. Fiil Madi sepakat dihukumkan Mabni atas tiga keadaan: Fath (asalnya), Sukun apabila bersambung dengan damir rafa\' mutaharrik (خَرَجْتُ، رَكِبْنَا، رَكِبْنَ), dan Damm apabila bersambung dengan Waw al-Jama\'ah (حَضَرُوْا).',
          'Fiil Amr pula (menurut Basrah) Mabni mengikut tanda jazam mudari\'nya: Sukun (أَحْسِنْ), Hadhf al-Nun (أَقِيْمُوْا), Hadhf Harf al-\'Illah (اسْعَ، ادْعُ، اقْضِ), dan Fath apabila bersambung dengan Nun al-Tawkid (اجْتَهِدَنَّ).',
          'Fiil Mudari\' sahaja yang Mu\'rab, dengan syarat tidak bersambung secara langsung dengan Nun al-Tawkid atau Nun al-Niswah. Jika Nun al-Tawkid bersambung secara langsung ia Mabni atas Fath (لَأُدَافِعَنَّ), tetapi jika terpisah oleh Alif al-Ithnayn, Waw al-Jama\'ah atau Ya\' al-Mukhatabah maka ia kekal Mu\'rab (تَضْرِبَانِّ). Dengan Nun al-Niswah pula ia Mabni atas Sukun (يَعْرِفْنَ). Semua Harf pula Mabni tanpa pengecualian.',
        ],
      },
      {
        id: 'n2-anwa-irab',
        headingArabic: 'أَنْوَاعُ البِنَاءِ وَأَنْوَاعُ الإِعْرَابِ وَعَلَامَاتُهُ',
        headingMalay: '3. 4 Jenis Bina\', 4 Jenis I\'rab & 7 Bab I\'rab Niyabah (m.s. 39–42)',
        arabicParagraphs: [
          'أَنْوَاعُ البِنَاءِ أَرْبَعَةٌ: البِنَاءُ عَلَى السُّكُوْنِ وَعَلَى الفَتْحِ (وَيَكُوْنَانِ فِي الاِسْمِ وَالفِعْلِ وَالحَرْفِ نَحْوُ: كَمْ، وَاجْلِسْ، وَلَمْ، وَأَيْنَ، وَقَامَ، وَإِنَّ)، وَالبِنَاءُ عَلَى الكَسْرِ وَعَلَى الضَّمِّ (وَيَكُوْنَانِ فِي الاِسْمِ وَالحَرْفِ فَقَطْ وَلَا يَدْخُلَانِ الفِعْلَ لِثِقَلِهِمَا نَحْوُ: أَمْسِ، جَيْرِ، حَيْثُ، مُنْذُ).',
          'أَنْوَاعُ الإِعْرَابِ أَرْبَعَةٌ: الرَّفْعُ وَالنَّصْبُ (وَيَشْتَرِكُ فِيْهِمَا الاِسْمُ وَالفِعْلُ، نَحْوُ: الكَسُوْلُ يَنْدَمُ، لَنْ يَفْلَحَ)، وَالجَرُّ (مُخْتَصٌّ بِالاِسْمِ)، وَالجَزْمُ (مُخْتَصٌّ بِالفِعْلِ).',
          'عَلَامَاتُ الإِعْرَابِ الأَصْلِيَّةُ أَرْبَعٌ: الضَّمَّةُ لِلرَّفْعِ، وَالفَتْحَةُ لِلنَّصْبِ، وَالكَسْرَةُ لِلْجَرِّ، وَالسُّكُوْنُ لِلْجَزْمِ. وَيَنُوْبُ عَنْهَا عَلَامَاتٌ فَرْعِيَّةٌ فِي سَبْعَةِ أَبْوَابٍ تُسَمَّى أَبْوَابَ الإِعْرَابِ بِالنِّيَابَةِ: ١– الأَسْمَاءُ السِّتَّةُ، ٢– المُثَنَّى، ٣– جَمْعُ المُذَكَّرِ السَّالِمُ، ٤– جَمْعُ المُؤَنَّثِ السَّالِمُ، ٥– الاِسْمُ الَّذِي لَا يَنْصَرِفُ، ٦– الأَفْعَالُ الخَمْسَةُ، ٧– الفِعْلُ المُضَارِعُ المُعْتَلُّ الآخِرُ.',
        ],
        malayParagraphs: [
          'Bina\' terbahagi kepada empat: Sukun dan Fath (berlaku pada Isim, Fiil dan Harf), manakala Kasr dan Damm hanya berlaku pada Isim dan Harf sahaja (tidak pada Fiil kerana berat; damm pada حَضَرُوْا hanyalah tanda mendatang disebabkan Waw al-Jama\'ah).',
          'I\'rab pula ada empat jenis: Raf\' (رَفْعٌ) dan Nasb (نَصْبٌ) dikongsi bersama oleh Isim dan Fiil Mudari\'; Jarr (جَرٌّ) khusus bagi Isim sahaja; manakala Jazm (جَزْمٌ) khusus bagi Fiil Mudari\' sahaja.',
          'Empat tanda asal I\'rab ialah Dammah untuk Raf\', Fathah untuk Nasb, Kasrah untuk Jarr, dan Sukun untuk Jazm. Apabila tanda asal tidak digunakan, tanda cabang (Far\'iyyah) menggantikannya dalam tujuh bab utama yang akan dikaji secara terperinci mulai halaman 43.',
        ],
      },
    ],
    evidences: [
      {
        id: 'n2-alf-1',
        type: 'alfiyah',
        arabicText:
          'وَالاِسْمُ مِنْهُ مُعْرَبٌ وَمَبْنِيْ * لِشَبَهٍ مِنَ الحُرُوْفِ مُدْنِيْ\nكَالشَّبَهِ الوَضْعِيِّ فِي اسْمَيْ جِئْتَنَا * وَالمَعْنَوِيِّ فِي مَتَى وَفِي هُنَا\nوَكَنِيَابَةٍ عَنِ الفِعْلِ بِلَا * تَأَثُّرٍ وَكَافْتِقَارٍ أُصِّلَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٢٦ وَ ٣٠',
        sourceMalay: 'Alfiyah Ibnu Malik · Sebab Bina\' Isim (m.s. 26 & 30)',
        malayTranslation:
          'Isim itu sebahagiannya Mu\'rab dan sebahagiannya Mabni kerana keserupaan yang mendekatkannya kepada Harf; seperti keserupaan Wad\'i pada dua isim dalam جِئْتَنَا, keserupaan Ma\'nawi pada مَتَى dan هُنَا, keserupaan menggantikan Fiil tanpa dipengaruhi amil, serta keserupaan berkehendakkan ayat asal.',
        takeawayMalay:
          'Menyenaraikan punca utama mengapa sesetengah isim menjadi mabni bersama contoh setiap jenis keserupaan.',
      },
      {
        id: 'n2-alf-2',
        type: 'alfiyah',
        arabicText:
          'وَفِعْلُ أَمْرٍ، وَمُضِيٍّ بُنِيَا * وَأَعْرَبُوا مُضَارِعًا إِنْ عَرِيَا\nمِنْ نُوْنِ تَوْكِيْدٍ مُبَاشِرٍ، وَمِنْ * نُوْنِ إِنَاثٍ، كَيَرُعْنَ مَنْ فُتِنْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٣٨',
        sourceMalay: 'Alfiyah Ibnu Malik · Mu\'rab & Mabni Fiil (m.s. 38)',
        malayTranslation:
          'Fiil Amr dan Fiil Madi kedua-duanya Mabni; mereka me-mu\'rab-kan Fiil Mudari\' jika ia sunyi daripada Nun Tawkid yang bersambung terus dan daripada Nun Inath seperti يَرُعْنَ مَنْ فُتِنْ.',
        takeawayMalay:
          'Syarat tepat bila Fiil Mudari\' kekal Mu\'rab dan bila ia berubah menjadi Mabni.',
      },
      {
        id: 'n2-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَكُلُّ حَرْفٍ مُسْتَحِقٌّ لِلْبِنَا * وَالأَصْلُ فِي المَبْنِيِّ أَنْ يُسَكَّنَا\nوَمِنْهُ ذُوْ فَتْحٍ وَذُوْ كَسْرٍ وَضَمّ * كَأَيْنَ أَمْسِ حَيْثُ وَالسَّاكِنُ كَمْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٤٠',
        sourceMalay: 'Alfiyah Ibnu Malik · Jenis Bina\' & Harf (m.s. 40)',
        malayTranslation:
          'Setiap Harf berhak kepada Bina\', dan hukum asal bagi yang Mabni ialah diberi sukun; sebahagiannya berbaris fath, kasr dan damm seperti أَيْنَ, أَمْسِ, حَيْثُ dan yang sukun ialah كَمْ.',
        takeawayMalay:
          'Rumusan 4 tanda Bina\' bersama contoh klasik dalam satu bait ringkas.',
      },
      {
        id: 'n2-alf-4',
        type: 'alfiyah',
        arabicText:
          'وَالرَّفْعَ وَالنَّصْبَ اجْعَلَنْ إِعْرَابَا * لِاسْمٍ وَفِعْلٍ، نَحْوُ: لَنْ أَهَابَا\nوَالاِسْمُ قَدْ خُصِّصَ بِالجَرِّ كَمَا * قَدْ خُصِّصَ الفِعْلُ بِأَنْ يَنْجَزِمَا\nفَارْفَعْ بِضَمٍّ وَانْصِبَنْ فَتْحًا وَجُرّ * كَسْرًا، كَذِكْرُ اللهِ عَبْدَهُ يَسُرّ\nوَاجْزِمْ بِتَسْكِيْنٍ، وَغَيْرُ مَا ذُكِرْ * يَنُوْبُ نَحْوُ: جَا أَخُوْ بَنِيْ نَمِرْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٤١',
        sourceMalay: 'Alfiyah Ibnu Malik · Jenis & Tanda I\'rab (m.s. 41)',
        malayTranslation:
          'Jadikanlah Raf\' dan Nasb sebagai I\'rab bagi Isim dan Fiil seperti لَنْ أَهَابَا. Isim dikhususkan dengan Jarr sebagaimana Fiil dikhususkan dengan Jazm. Maka rafa\'lah dengan dammah, nasabkan dengan fathah, jarrkan dengan kasrah seperti ذِكْرُ اللهِ عَبْدَهُ يَسُرّ, dan jazamkan dengan sukun; selain itu menggantinya seperti جَا أَخُوْ بَنِيْ نَمِرْ.',
        takeawayMalay:
          'Memperkenalkan contoh lengkap tiga tanda asli I\'rab (ذِكْرُ اللهِ عَبْدَهُ يَسُرّ) serta pengenalan kepada tanda far\'i (أَخُوْ بَنِيْ).',
      },
    ],
    irabModels: [
      {
        id: 'n2-irab-1',
        titleMalay: 'Model I\'rab Tanda Asli: ذِكْرُ اللهِ عَبْدَهُ يَسُرّ (m.s. 41)',
        sentenceArabic: 'ذِكْرُ اللهِ عَبْدَهُ يَسُرُّ',
        contextMalay: 'Contoh dalam Alfiyah (m.s. 41) yang menghimpunkan Raf\', Jarr dan Nasb dalam satu ayat.',
        breakdown: [
          {
            wordArabic: 'ذِكْرُ',
            analysisArabic: 'مُبْتَدَأٌ مَرْفُوْعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ الظَّاهِرَةُ، وَهُوَ مُضَافٌ.',
            analysisMalay: 'Mubtada\' marfu\' dengan tanda dammah zahirah; mudaf.',
          },
          {
            wordArabic: 'اللهِ',
            analysisArabic: 'لَفْظُ الجَلَالَةِ مُضَافٌ إِلَيْهِ مَجْرُوْرٌ وَعَلَامَةُ جَرِّهِ الكَسْرَةُ الظَّاهِرَةُ.',
            analysisMalay: 'Mudaf ilayh majrur dengan tanda kasrah zahirah.',
          },
          {
            wordArabic: 'عَبْدَهُ',
            analysisArabic: 'عَبْدَ: مَفْعُوْلٌ بِهِ لِلْمَصْدَرِ (ذِكْرُ) مَنْصُوْبٌ بِالفَتْحَةِ الظَّاهِرَةِ، وَالهَاءُ ضَمِيْرٌ مُتَّصِلٌ مَبْنِيٌّ فِيْ مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Maf\'ul bih bagi masdar ذِكْرُ mansub dengan fathah; Ha\' mudaf ilayh.',
          },
          {
            wordArabic: 'يَسُرُّ',
            analysisArabic: 'فِعْلٌ مُضَارِعٌ مَرْفُوْعٌ بِالضَّمَّةِ وَفَاعِلُهُ ضَمِيْرٌ مُسْتَتِرٌ تَقْدِيْرُهُ هُوَ، وَالجُمْلَةُ فِيْ مَحَلِّ رَفْعٍ خَبَرُ المُبْتَدَأِ.',
            analysisMalay: 'Fiil mudari\' marfu\' dengan fa\'il mustatir; jumlah menjadi khabar Mubtada\'.',
          },
        ],
      },
      {
        id: 'n2-irab-2',
        titleMalay: 'Model I\'rab Fiil Mudari\' Berpisah dengan Nun Tawkid: هَلْ تَضْرِبَانِّ؟ (m.s. 36)',
        sentenceArabic: 'هَلْ تَضْرِبَانِّ يَا رَجُلَانِ؟',
        contextMalay: 'Nota kaki pengarang (m.s. 36) menerangkan mengapa تَضْرِبَانِّ kekal Mu\'rab bukan Mabni.',
        breakdown: [
          {
            wordArabic: 'هَلْ',
            analysisArabic: 'حَرْفُ اسْتِفْهَامٍ مَبْنِيٌّ عَلَى السُّكُوْنِ لَا مَحَلَّ لَهُ مِنَ الإِعْرَابِ.',
            analysisMalay: 'Harf istifham mabni atas sukun, tiada kedudukan i\'rab.',
          },
          {
            wordArabic: 'تَضْرِبَانِّ',
            analysisArabic: 'فِعْلٌ مُضَارِعٌ مَرْفُوْعٌ بِثُبُوْتِ النُّوْنِ المَحْذُوْفَةِ لِتَوَالِي الأَمْثَالِ، وَأَلِفُ الاِثْنَيْنِ ضَمِيْرٌ مُتَّصِلٌ مَبْنِيٌّ فِيْ مَحَلِّ رَفْعٍ فَاعِلٌ، وَالنُّوْنُ المُشَدَّدَةُ لِلتَّوْكِيْدِ.',
            analysisMalay: 'Mudari\' marfu\' dengan thubut al-nun (dibuang kerana berturutan tiga nun); Alif Ithnayn fa\'il; Nun tawkid mubashir terhalang oleh Alif maka fiil kekal mu\'rab.',
          },
        ],
      },
    ],
    glossary: [
      { termArabic: 'المُعْرَبُ', transliteration: 'al-Mu\'rab', meaningMalay: 'Kalimah yang berubah akhirannya mengikut perubahan amil', note: 'Sama ada secara zahir (خَالِدٌ) atau taqdiri (الفَتَى).' },
      { termArabic: 'المَبْنِيُّ', transliteration: 'al-Mabni', meaningMalay: 'Kalimah yang akhirannya kekal dalam satu bentuk tetap', note: 'Contoh: هٰؤُلَاءِ، الَّذِيْ، كَمْ.' },
      { termArabic: 'الشَّبَهُ الوَضْعِيُّ', transliteration: 'al-Shabah al-Wad\'i', meaningMalay: 'Keserupaan isim dengan harf dari segi bilangan huruf (1 atau 2 huruf)', note: 'Sebab bina\' bagi kata ganti seperti تاء dan نَا dalam جِئْتَنَا.' },
      { termArabic: 'الشَّبَهُ المَعْنَوِيُّ', transliteration: 'al-Shabah al-Ma\'nawi', meaningMalay: 'Keserupaan isim dengan harf dari segi makna tersirat', note: 'Sebab bina\' isim syarat, istifham dan isharah.' },
      { termArabic: 'الشَّبَهُ الاِسْتِعْمَالِيُّ', transliteration: 'al-Shabah al-Isti\'mali', meaningMalay: 'Isim yang beramal pada kata lain tanpa dipengaruhi amil luar', note: 'Contoh: Ism Fi\'l seperti دَرَاكِ زَيْدًا.' },
      { termArabic: 'الشَّبَهُ الاِفْتِقَارِيُّ', transliteration: 'al-Shabah al-Iftiqari', meaningMalay: 'Kebergantungan asal isim kepada ayat selepasnya', note: 'Sebab bina\' isim mawsul (الَّذِيْ) dan zarf إِذْ، إِذَا، حَيْثُ.' },
      { termArabic: 'مُتَمَكِّنٌ أَمْكَنُ', transliteration: 'Mutamakkin Amkan', meaningMalay: 'Isim Mu\'rab yang menerima tanwin (Munsarif)', note: 'Contoh: مُحَمَّدٌ، أَرْضٌ.' },
      { termArabic: 'الاتِّصَالُ المُبَاشِرُ', transliteration: 'al-Ittisal al-Mubashir', meaningMalay: 'Bersambung terus antara akhir Mudari\' dan Nun al-Tawkid', note: 'Syarat supaya Mudari\' menjadi Mabni atas Fath.' },
      { termArabic: 'العَلَامَاتُ الأَصْلِيَّةُ', transliteration: 'al-\'Alamat al-Asliyyah', meaningMalay: 'Dammah (Raf\'), Fathah (Nasb), Kasrah (Jarr), Sukun (Jazm)', note: 'Empat tanda asas I\'rab.' },
      { termArabic: 'الإِعْرَابُ بِالنِّيَابَةِ', transliteration: 'al-I\'rab bil-Niyabah', meaningMalay: 'Penggantian tanda asal I\'rab oleh tanda cabang (huruf/baris lain)', note: 'Meliputi 7 bab utama daripada Asma\' Sittah hingga Fiil Mu\'tall.' },
    ],
    practicalReflection: {
      titleMalay: 'Panduan Pantas Menentukan Mu\'rab atau Mabni',
      pointsMalay: [
        'Apabila berjumpa Harf, Fiil Madi atau Fiil Amr, terus tetapkan ia sebagai Mabni dan lihat huruf akhirnya (Fath, Sukun, Damm, atau Hadhf).',
        'Apabila berjumpa Fiil Mudari\', periksa hujungnya: hanya jika terdapat Nun al-Niswah (Sukun) atau Nun al-Tawkid tanpa pemisah (Fath) barulah ia Mabni; selainnya sentiasa Mu\'rab.',
        'Apabila berjumpa Isim, ingat 6 kelompok Mabni (Damir, Shart, Istifham, Isharah, Ism Fi\'l, Mawsul); selain itu dan bentuk muthannanya adalah Mu\'rab.',
      ],
      actionPromptMalay: 'Kaji tiga ayat daripada Surah al-Ikhlas atau al-Fatihah dan catatkan kalimah mana yang Mu\'rab dan mana yang Mabni beserta sebabnya.',
    },
    tutorPrompts: [
      'Apakah empat sudut keserupaan Isim kepada Harf yang menyebabkan Isim menjadi Mabni?',
      'Mengapakah هَلْ تَضْرِبَانِّ kekal Mu\'rab walaupun mengandungi Nun al-Tawkid?',
      'Sebutkan empat tanda asal I\'rab dan apakah tujuh bab yang menggunakan tanda cabang (Far\'iyyah)?',
    ],
  },
];

export const NAHU_UNIT1_EXERCISES: TextbookExercise[] = [
  {
    id: 'nahu-ex-1-1',
    subjectId: 'nahu',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 1 (m.s. 23)',
    arabicQuestion: 'عَرِّفِ الكَلَامَ فِي اصْطِلَاحِ النُّحَاةِ، وَاشْرَحِ التَّعْرِيْفَ.',
    malayQuestion: 'Takrifkan al-Kalam menurut istilah ahli Nahu dan huraikan unsur-unsur takrif tersebut.',
    modelAnswerArabic:
      'الكَلَامُ فِي اصْطِلَاحِ النُّحَاةِ: هُوَ اللَّفْظُ المُفِيْدُ فَائِدَةً يَحْسُنُ السُّكُوْتُ عَلَيْهَا. فَالْمُرَادُ بِاللَّفْظِ: الصَّوْتُ المُشْتَمِلُ عَلَى بَعْضِ الحُرُوْفِ، وَبِالمُفِيْدِ: مَا أَفَادَ مَعْنًى تَامًّا يَحْسُنُ السُّكُوْتُ عَلَيْهِ لَا يَحْتَاجُ السَّامِعُ بَعْدَهُ إِلَى انْتِظَارِ شَيْءٍ آخَرَ.',
    modelAnswerMalay:
      'Al-Kalam ialah lafaz yang memberi faedah sempurna sehingga elok berhenti padanya. Lafaz bermaksud suara yang mengandungi huruf, manakala Mufid bermaksud menyampaikan maksud yang lengkap sehingga pendengar tidak tertunggu-tunggu pelengkap lagi; justeru ia mesti memenuhi dua syarat: al-Tarkib (tersusun sekurang-kurangnya 2 kalimah) dan al-Ifadah.',
    keyPoints: [
      'Menyebut takrif: اللَّفْظُ المُفِيْدُ فَائِدَةً يَحْسُنُ السُّكُوْتُ عَلَيْهَا',
      'Menghuraikan maksud al-Lafz (suara mengandungi huruf) yang mengecualikan isyarat/tulisan',
      'Menghuraikan al-Tarkib dan al-Ifadah (sekurang-kurangnya dua isim atau fiil dan isim)',
    ],
  },
  {
    id: 'nahu-ex-1-2',
    subjectId: 'nahu',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 2 (m.s. 23)',
    arabicQuestion:
      'فَرِّقْ بَيْنَ الكَلَامِ وَالكَلِمِ — ذَاكِرًا مِثَالًا يَجْتَمِعَانِ فِيْهِ، وَمِثَالًا خَاصًّا لِكُلٍّ مِنْهُمَا مَعَ بَيَانِ السَّبَبِ.',
    malayQuestion:
      'Bezakan antara al-Kalam dan al-Kalim dengan menyatakan satu contoh kedua-duanya bertemu, satu contoh al-Kalam sahaja, dan satu contoh al-Kalim sahaja beserta sebabnya.',
    modelAnswerArabic:
      'يَجْتَمِعَانِ فِيْ مِثْلِ: القُطْنُ ثَرْوَةُ مِصْرَ (لِأَنَّهُ تَرَكَّبَ مِنْ ثَلَاثِ كَلِمَاتٍ وَأَفَادَ). وَيَنْفَرِدُ الكَلَامُ فِيْ مِثْلِ: العِلْمُ نُوْرٌ (لِأَنَّهُ أَفَادَ وَلَكِنَّهُ أَقَلُّ مِنْ ثَلَاثِ كَلِمَاتٍ). وَيَنْفَرِدُ الكَلِمُ فِيْ مِثْلِ: إِنِ اجْتَهَدَ الطَّالِبُ (لِأَنَّهُ تَرَكَّبَ مِنْ ثَلَاثِ كَلِمَاتٍ وَلَكِنَّهُ لَمْ يُفِدْ).',
    modelAnswerMalay:
      'Kedua-duanya bertemu pada: القُطْنُ ثَرْوَةُ مِصْرَ (3 kalimah dan difahami). Kalam sahaja pada: العِلْمُ نُوْرٌ (difahami tetapi kurang daripada 3 kalimah). Kalim sahaja pada: إِنِ اجْتَهَدَ الطَّالِبُ (3 kalimah tetapi belum sempurna maknanya).',
    keyPoints: [
      'Menyatakan hubungan umum dan khusus wajhi (عُمُوْمٌ وَخُصُوْصٌ وَجْهِيٌّ)',
      'Contoh gabungan Kalam + Kalim (3+ kalimah dan mufid)',
      'Contoh Kalam sahaja (2 kalimah mufid) dan Kalim sahaja (3+ kalimah tidak mufid)',
    ],
  },
  {
    id: 'nahu-ex-1-3',
    subjectId: 'nahu',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 3 & 4 (m.s. 23)',
    arabicQuestion:
      'اذْكُرِ التَّنْوِيْنَ الخَاصَّ بِالاِسْمِ، وَالتَّنْوِيْنَ الَّذِي لَا يَخْتَصُّ بِالاِسْمِ، ثُمَّ وَضِّحْ نَوْعَ التَّنْوِيْنِ فِيْ: صَهٍ، مُسْلِمَاتٌ، يَوْمَئِذٍ، غَوَاشٍ.',
    malayQuestion:
      'Nyatakan jenis Tanwin yang khusus bagi Isim dan yang tidak khusus bagi Isim, kemudian jelaskan jenis Tanwin dalam perkataan صَهٍ, مُسْلِمَاتٌ, يَوْمَئِذٍ, dan غَوَاشٍ.',
    modelAnswerArabic:
      'التَّنْوِيْنُ الخَاصُّ بِالاِسْمِ أَرْبَعَةٌ: تَنْوِيْنُ التَّمْكِيْنِ، وَالتَّنْكِيْرِ، وَالمُقَابَلَةِ، وَالعِوَضِ. وَغَيْرُ الخَاصِّ بِالاِسْمِ: تَنْوِيْنُ التَّرَنُّمِ وَالتَّنْوِيْنُ الغَالِي. أَمَّا صَهٍ فَتَنْوِيْنُ تَنْكِيْرٍ، وَمُسْلِمَاتٌ تَنْوِيْنُ مُقَابَلَةٍ، وَيَوْمَئِذٍ تَنْوِيْنُ عِوَضٍ عَنْ جُمْلَةٍ، وَغَوَاشٍ تَنْوِيْنُ عِوَضٍ عَنْ حَرْفٍ (اليَاءِ المَحْذُوْفَةِ).',
    modelAnswerMalay:
      'Empat Tanwin khas Isim ialah Tamkin, Tankir, Muqabalah dan \'Iwad; manakala Tarannum dan Ghali tidak khusus kepada Isim. Pada contoh: صَهٍ ialah Tanwin Tankir (bermakna diam dari sebarang ucapan), مُسْلِمَاتٌ ialah Tanwin Muqabalah, يَوْمَئِذٍ ialah Tanwin \'Iwad \'an Jumlah, dan غَوَاشٍ ialah Tanwin \'Iwad \'an Harf (ganti Ya\' yang gugur).',
    keyPoints: [
      'Membezakan 4 Tanwin khas Isim vs 2 Tanwin syair (Tarannum & Ghali)',
      'صَهٍ = Tanwin Tankir; مُسْلِمَاتٌ = Tanwin Muqabalah',
      'يَوْمَئِذٍ = Tanwin \'Iwad ganti ayat; غَوَاشٍ = Tanwin \'Iwad ganti huruf Ya\'',
    ],
  },
  {
    id: 'nahu-ex-1-4',
    subjectId: 'nahu',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 5 & 6 (m.s. 23)',
    arabicQuestion:
      'مَا الفَرْقُ بَيْنَ قَوْلِكَ لِمُحَدِّثِكَ: صَهٍ (بِالتَّنْوِيْنِ) وَصَهْ (بِدُوْنِ تَنْوِيْنٍ)؟ وَلِمَاذَا وُصِفَ الأَوَّلُ بِمَعْرِفَةٍ وَالثَّانِي بِنَكِرَةٍ فِيْ: مَرَرْتُ بِسِيْبَوَيْهِ العَالِمِ، وَسِيْبَوَيْهٍ آخَرَ؟',
    malayQuestion:
      'Apakah perbezaan antara صَهٍ (bertanwin) dan صَهْ (tanpa tanwin)? Mengapakah سِيْبَوَيْهِ yang pertama disifatkan dengan kata makrifah dan yang kedua dengan kata nakirah?',
    modelAnswerArabic:
      'صَهٍ (بِالتَّنْوِيْنِ) نَكِرَةٌ مَعْنَاهَا: اسْكُتْ عَنْ كُلِّ حَدِيْثٍ، أَمَّا صَهْ (بِدُوْنِ تَنْوِيْنٍ) فَمَعْرِفَةٌ مَعْنَاهَا: اسْكُتْ عَنْ هٰذَا الحَدِيْثِ المَعْلُوْمِ فَقَطْ. وَكَذٰلِكَ سِيْبَوَيْهِ بِدُوْنِ تَنْوِيْنٍ مَعْرِفَةٌ يُرَادُ بِهِ الإِمَامُ المَعْرُوْفُ فَوُصِفَ بِالمَعْرِفَةِ (العَالِمِ)، وَسِيْبَوَيْهٍ بِالتَّنْوِيْنِ نَكِرَةٌ يُرَادُ بِهِ أَيُّ شَخْصٍ اسْمُهُ سِيْبَوَيْهِ فَوُصِفَ بِنَكِرَةٍ (آخَرَ).',
    modelAnswerMalay:
      'صَهٍ (dengan Tanwin Tankir) berstatus nakirah yang bermaksud "diamlah daripada apa jua perbualan", manakala صَهْ (tanpa tanwin) ialah makrifah yang bermaksud "diamlah daripada topik perbualan tertentu ini sahaja". Begitu juga سِيْبَوَيْهِ tanpa tanwin merujuk tokoh nahu tertentu (makrifah → sifatnya العَالِمِ), manakala سِيْبَوَيْهٍ bertanwin merujuk sesiapa sahaja yang bernama Sibawayh (nakirah → sifatnya آخَرَ).',
    keyPoints: [
      'Menjelaskan fungsi Tanwin al-Tankir menukar isim mabni makrifah menjadi nakirah',
      'صَهْ = diam daripada percakapan tertentu; صَهٍ = diam daripada segala percakapan',
      'Keselarasan Na\'t dengan Man\'ut dari sudut makrifah dan nakirah',
    ],
  },
  {
    id: 'nahu-ex-1-5',
    subjectId: 'nahu',
    lessonId: 1,
    questionNumber: 'Bab 01 · Soalan 7 & 9 (m.s. 23)',
    arabicQuestion:
      'اذْكُرْ عَلَامَاتِ الأَفْعَالِ مُوَضِّحًا العَلَامَةَ الخَاصَّةَ بِكُلِّ فِعْلٍ وَالمُشْتَرَكَةَ، ثُمَّ بَيِّنْ عَلَامَةَ الأَفْعَالِ فِيْ قَوْلِهِ تَعَالَى: ﴿إِنْ أَحْسَنْتُمْ أَحْسَنْتُمْ لِأَنْفُسِكُمْ﴾ وَ﴿لَيَنْصُرَنَّ اللهُ مَنْ يَنْصُرُهُ﴾.',
    malayQuestion:
      'Nyatakan tanda khusus bagi setiap jenis Fiil serta tanda yang dikongsi, kemudian tentukan jenis dan tanda Fiil pada: أَحْسَنْتُمْ dan لَيَنْصُرَنَّ.',
    modelAnswerArabic:
      'عَلَامَةُ المُضَارِعِ الخَاصَّةُ: دُخُوْلُ «لَمْ»؛ وَعَلَامَةُ المَاضِيْ: قَبُوْلُ تَاءِ الفَاعِلِ أَوْ تَاءِ التَّأْنِيْثِ السَّاكِنَةِ؛ وَعَلَامَةُ الأَمْرِ: دَلَالَتُهُ عَلَى الطَّلَبِ مَعَ قَبُوْلِ نُوْنِ التَّوْكِيْدِ. وَتَشْتَرِكُ يَاءُ المُخَاطَبَةِ وَنُوْنُ التَّوْكِيْدِ بَيْنَ المُضَارِعِ وَالأَمْرِ. وَفِي الآيَةِ: أَحْسَنْتُمْ فِعْلٌ مَاضٍ لِاتِّصَالِهِ بِتَاءِ الفَاعِلِ، وَلَيَنْصُرَنَّ فِعْلٌ مُضَارِعٌ لِدُخُوْلِ نُوْنِ التَّوْكِيْدِ مَعَ عَدَمِ دَلَالَتِهِ عَلَى الطَّلَبِ بِصِيْغَتِهِ.',
    modelAnswerMalay:
      'Tanda khas Mudari\' ialah menerima لَمْ; tanda Madi ialah menerima Ta\' Fa\'il atau Ta\' Ta\'nith Sakinah; tanda Amr ialah gabungan makna perintah pada lafaznya dan menerima Nun Tawkid (adapun Ya\' Mukhatabah dan Nun Tawkid dikongsi oleh Mudari\' dan Amr). Pada ayat: أَحْسَنْتُمْ ialah Fiil Madi bertanda Ta\' al-Fa\'il; manakala يَنْصُرَنَّ ialah Fiil Mudari\' bertanda Nun al-Tawkid.',
    keyPoints: [
      'Menyebut tanda khas Mudari\' (لَمْ), Madi (تَاءَانِ), Amr (الطَّلَبُ + النُّوْنُ)',
      'Mengenal pasti tanda kongsi (يَاءُ المُخَاطَبَةِ dan نُوْنُ التَّوْكِيْدِ)',
      'Menganalisis أَحْسَنْتُمْ (Madi + تَاءُ الفَاعِلِ) dan لَيَنْصُرَنَّ (Mudari\' + نُوْنُ التَّوْكِيْدِ)',
    ],
  },
  {
    id: 'nahu-ex-2-1',
    subjectId: 'nahu',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 1 (m.s. 24–31)',
    arabicQuestion:
      'مَا الفَرْقُ بَيْنَ المُعْرَبِ وَالمَبْنِيِّ؟ وَاذْكُرْ أَوْجُهَ شَبَهِ الاِسْمِ لِلْحَرْفِ مَعَ التَّمْثِيْلِ لِكُلِّ وَجْهٍ.',
    malayQuestion:
      'Apakah perbezaan antara Mu\'rab dan Mabni? Sebutkan empat bentuk keserupaan Isim kepada Harf berserta contoh setiap satunya.',
    modelAnswerArabic:
      'المُعْرَبُ مَا يَتَغَيَّرُ آخِرُهُ بِتَغَيُّرِ العَوَامِلِ (مِثْلُ: خَالِدٌ، الفَتَى)، وَالمَبْنِيُّ مَا لَزِمَ آخِرُهُ حَالَةً وَاحِدَةً (مِثْلُ: هٰؤُلَاءِ). وَأَوْجُهُ شَبَهِ الاِسْمِ لِلْحَرْفِ أَرْبَعَةٌ: ١– الشَّبَهُ الوَضْعِيُّ كَتَاءِ جِئْتُ، ٢– الشَّبَهُ المَعْنَوِيُّ كَمَتَى وَهُنَا، ٣– الشَّبَهُ الاِسْتِعْمَالِيُّ كَاسْمِ الفِعْلِ دَرَاكِ، ٤– الشَّبَهُ الاِفْتِقَارِيُّ كَالمَوْصُوْلِ الَّذِيْ.',
    modelAnswerMalay:
      'Mu\'rab berubah akhirannya mengikut amil (seperti خَالِدٌ), manakala Mabni tetap akhirannya pada satu baris/sukun (seperti هٰؤُلَاءِ). Empat keserupaan Isim kepada Harf ialah: Wad\'i (ضَمِيْر seperti التاء dalam جِئْتُ), Ma\'nawi (مَتَى / هُنَا), Isti\'mali (دَرَاكِ yang beramal dan tidak diamalkan), serta Iftiqari (الَّذِيْ yang sentiasa berhajat kepada Silah).',
    keyPoints: [
      'Takrif tepat al-Mu\'rab dan al-Mabni',
      '4 sudut keserupaan: Wad\'i, Ma\'nawi, Isti\'mali, Iftiqari',
      'Satu contoh tepat bagi setiap jenis keserupaan',
    ],
  },
  {
    id: 'nahu-ex-2-2',
    subjectId: 'nahu',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 2 (m.s. 32)',
    arabicQuestion:
      'مَا المَقْصُوْدُ بِالمُتَمَكِّنِ الأَمْكَنِ وَالمُتَمَكِّنِ غَيْرِ الأَمْكَنِ؟ مَثِّلْ لِكُلٍّ مِنْهُمَا.',
    malayQuestion:
      'Apakah yang dimaksudkan dengan Mutamakkin Amkan dan Mutamakkin Ghayr Amkan? Berikan contoh bagi kedua-duanya.',
    modelAnswerArabic:
      'المُتَمَكِّنُ الأَمْكَنُ: هُوَ الاِسْمُ المُعْرَبُ المُنَوَّنُ (المُنْصَرِفُ)، مِثْلُ: مُحَمَّدٌ، مَحْمُوْدٌ، أَرْضٌ. وَالمُتَمَكِّنُ غَيْرُ الأَمْكَنِ: هُوَ الاِسْمُ المُعْرَبُ غَيْرُ المُنَوَّنِ (المَمْنُوْعُ مِنَ الصَّرْفِ)، مِثْلُ: أَحْمَدُ، سُعَادُ، مَسَاجِدُ، مَنَادِيْلُ.',
    modelAnswerMalay:
      'Mutamakkin Amkan ialah Isim Mu\'rab yang menerima tanwin (Munsarif), seperti مُحَمَّدٌ dan أَرْضٌ. Mutamakkin Ghayr Amkan ialah Isim Mu\'rab yang tidak menerima tanwin (Mamnu\' min al-Sarf), seperti أَحْمَدُ, سُعَادُ dan مَسَاجِدُ.',
    keyPoints: [
      'Menghubungkan istilah Mutamakkin dengan Isim Mu\'rab',
      'Amkan = Munsarif bertanwin; Ghayr Amkan = Mamnu\' min al-Sarf tanpa tanwin',
      'Contoh yang sahih daripada kitab (m.s. 32)',
    ],
  },
  {
    id: 'nahu-ex-2-3',
    subjectId: 'nahu',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 3 (m.s. 34–38)',
    arabicQuestion:
      'مَتَى يُعْرَبُ الفِعْلُ المُضَارِعُ وَمَتَى يُبْنَى؟ وَمَا حُكْمُ الفِعْلِ فِيْ: وَاللهِ لَأُدَافِعَنَّ، هَلْ تَضْرِبَانِّ، الفَتَيَاتُ يَعْرِفْنَ؟',
    malayQuestion:
      'Bilakah Fiil Mudari\' dihukumkan Mu\'rab dan bilakah ia Mabni? Nyatakan hukum bagi ketiga-tiga contoh tersebut.',
    modelAnswerArabic:
      'يُعْرَبُ المُضَارِعُ إِذَا لَمْ يَتَّصِلْ بِآخِرِهِ نُوْنُ التَّوْكِيْدِ اتِّصَالًا مُبَاشِرًا وَلَا نُوْنُ النِّسْوَةِ. فَلَأُدَافِعَنَّ مَبْنِيٌّ عَلَى الفَتْحِ لِمُبَاشَرَةِ نُوْنِ التَّوْكِيْدِ، وَتَضْرِبَانِّ مُعْرَبٌ مَرْفُوْعٌ بِثُبُوْتِ النُّوْنِ لِلْفَصْلِ بِأَلِفِ الاِثْنَيْنِ، وَيَعْرِفْنَ مَبْنِيٌّ عَلَى السُّكُوْنِ لِاتِّصَالِهِ بِنُوْنِ النِّسْوَةِ.',
    modelAnswerMalay:
      'Mudari\' adalah Mu\'rab selagi tidak bersambung terus dengan Nun Tawkid atau Nun Niswah. Maka: لَأُدَافِعَنَّ adalah Mabni atas Fath; تَضْرِبَانِّ kekal Mu\'rab marfu\' dengan thubut nun (kerana terpisah oleh Alif Ithnayn); dan يَعْرِفْنَ adalah Mabni atas Sukun.',
    keyPoints: [
      'Syarat ittisaal mubashir bagi Nun Tawkid (Fath)',
      'Pemisah zahir/muqaddar (Alif/Waw/Ya\') mengekalkan ke-mu\'rab-an Mudari\'',
      'Nun al-Niswah menjadikan Mudari\' Mabni atas Sukun',
    ],
  },
  {
    id: 'nahu-ex-2-4',
    subjectId: 'nahu',
    lessonId: 2,
    questionNumber: 'Bab 02 · Soalan 4 (m.s. 39–42)',
    arabicQuestion:
      'أَعْرِبْ: ذِكْرُ اللهِ عَبْدَهُ يَسُرُّ، ثُمَّ بَيِّنْ مَا يَخْتَصُّ بِالاِسْمِ وَمَا يَخْتَصُّ بِالفِعْلِ مِنْ أَنْوَاعِ الإِعْرَابِ وَالبِنَاءِ.',
    malayQuestion:
      'Berikan I\'rab penuh bagi ذِكْرُ اللهِ عَبْدَهُ يَسُرُّ, kemudian terangkan jenis I\'rab dan Bina\' yang khusus bagi Isim atau Fiil.',
    modelAnswerArabic:
      'ذِكْرُ: مُبْتَدَأٌ مَرْفُوْعٌ بِالضَّمَّةِ وَهُوَ مُضَافٌ، اللهِ: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِالكَسْرَةِ، عَبْدَ: مَفْعُوْلٌ بِهِ لِلْمَصْدَرِ مَنْصُوْبٌ بِالفَتْحَةِ وَالهَاءُ مُضَافٌ إِلَيْهِ، يَسُرُّ: فِعْلٌ مُضَارِعٌ مَرْفُوْعٌ بِالضَّمَّةِ وَفَاعِلُهُ مُسْتَتِرٌ وَالجُمْلَةُ خَبَرٌ. وَيَخْتَصُّ الجَرُّ بِالاِسْمِ وَالجَزْمُ بِالفِعْلِ، أَمَّا البِنَاءُ عَلَى الكَسْرِ وَالضَّمِّ فَيَخْتَصَّانِ بِالاِسْمِ وَالحَرْفِ فَقَطْ.',
    modelAnswerMalay:
      'ذِكْرُ ialah mubtada\' marfu\' (dammah), اللهِ mudaf ilayh majrur (kasrah), عَبْدَهُ maf\'ul bih bagi masdar mansub (fathah), dan يَسُرُّ jumlah fi\'liyyah khabar. Dari segi jenis I\'rab, Jarr khusus bagi Isim dan Jazm khusus bagi Fiil; manakala Bina\' Kasr dan Damm hanya masuk pada Isim dan Harf (bukan Fiil).',
    keyPoints: [
      'Ketepatan I\'rab setiap perkataan (Mubtada\', Mudaf Ilayh, Maf\'ul Bih lil-Masdar, Jumlah Khabar)',
      'Jarr khusus Isim; Jazm khusus Fiil',
      'Bina\' Kasr & Damm hanya pada Isim dan Harf',
    ],
  },
];

export const NAHU_UNIT1_FLASHCARDS: Flashcard[] = [
  {
    id: 'nahu-fc-1-1',
    subjectId: 'nahu',
    lessonId: 1,
    frontArabic: 'الكَلَامُ عِنْدَ النُّحَاةِ',
    frontHintMalay: 'Takrif & 2 Syarat Utama (m.s. 4–5)',
    backTitleMalay: 'Lafaz Yang Memberi Faedah Sempurna',
    backExplanationMalay:
      'Wajib memenuhi al-Tarkib (minimum 2 isim atau fiil + isim) dan al-Ifadah (elok diam padanya), seperti: اللهُ وَاحِدٌ dan اسْتَقِمْ.',
    dalilRef: 'كَلَامُنَا لَفْظٌ مُفِيْدٌ — كَاسْتَقِمْ',
  },
  {
    id: 'nahu-fc-1-2',
    subjectId: 'nahu',
    lessonId: 1,
    frontArabic: 'تَنْوِيْنُ التَّمْكِيْنِ وَالتَّنْكِيْرِ وَالمُقَابَلَةِ وَالعِوَضِ',
    frontHintMalay: '4 Tanwin Khas Isim (m.s. 10–12)',
    backTitleMalay: 'Empat Pembahagian Tanwin Penentu Isim',
    backExplanationMalay:
      'Tamkin (مُحَمَّدٌ), Tankir (سِيْبَوَيْهٍ nakirah), Muqabalah (مُسْلِمَاتٌ), dan \'Iwad (حِيْنَئِذٍ / كُلٌّ / جَوَارٍ). Tarannum dan Ghali masuk juga pada fiil/harf.',
    dalilRef: 'بِالجَرِّ وَالتَّنْوِيْنِ وَالنِّدَا وَأَلْ...',
  },
  {
    id: 'nahu-fc-1-3',
    subjectId: 'nahu',
    lessonId: 1,
    frontArabic: 'صَهْ وَحَيَّهَلَ وَهَيْهَاتَ',
    frontHintMalay: 'Jenis Kalimah & Sebabnya (m.s. 20–21)',
    backTitleMalay: 'Ism al-Fi\'il (اسْمُ الفِعْلِ)',
    backExplanationMalay:
      'Membawa makna fiil tetapi menolak tanda fiil seperti Nun al-Tawkid atau Ta\' al-Fa\'il, maka ia tergolong sebagai Isim.',
    dalilRef: 'وَالأَمْرُ إِنْ لَمْ يَكُ لِلنُّوْنِ مَحَلْ * فِيْهِ، هُوَ اسْمُ فِعْلٍ',
  },
  {
    id: 'nahu-fc-2-1',
    subjectId: 'nahu',
    lessonId: 2,
    frontArabic: 'أَوْجُهُ شَبَهِ الاِسْمِ لِلْحَرْفِ الأَرْبَعَةُ',
    frontHintMalay: 'Punca Isim Menjadi Mabni (m.s. 26–30)',
    backTitleMalay: 'Wad\'i, Ma\'nawi, Isti\'mali & Iftiqari',
    backExplanationMalay:
      'Wad\'i (جِئْتَنَا), Ma\'nawi (مَتَى / هُنَا), Isti\'mali (دَرَاكِ), dan Iftiqari (الَّذِيْ). Selain keserupaan ini, Isim kekal Mu\'rab.',
    dalilRef: 'كَالشَّبَهِ الوَضْعِيِّ فِي اسْمَيْ جِئْتَنَا...',
  },
  {
    id: 'nahu-fc-2-2',
    subjectId: 'nahu',
    lessonId: 2,
    frontArabic: 'شَرْطُ إِعْرَابِ الفِعْلِ المُضَارِعِ',
    frontHintMalay: 'Mu\'rab vs Mabni pada Mudari\' (m.s. 35–38)',
    backTitleMalay: 'Sunyi daripada Nun Tawkid Mubashir & Nun Niswah',
    backExplanationMalay:
      'Bersambung terus Nun Tawkid → Mabni Fath (لَأُدَافِعَنَّ); bersambung Nun Niswah → Mabni Sukun (يَعْرِفْنَ); terpisah pemisah → Mu\'rab (تَضْرِبَانِّ).',
    dalilRef: 'وَأَعْرَبُوا مُضَارِعًا إِنْ عَرِيَا * مِنْ نُوْنِ تَوْكِيْدٍ مُبَاشِرٍ...',
  },
  {
    id: 'nahu-fc-2-3',
    subjectId: 'nahu',
    lessonId: 2,
    frontArabic: 'أَبْوَابُ الإِعْرَابِ بِالنِّيَابَةِ السَّبْعَةُ',
    frontHintMalay: 'Tanda I\'rab Cabang / Far\'iyyah (m.s. 42)',
    backTitleMalay: '7 Bab Pengganti Dammah, Fathah, Kasrah & Sukun',
    backExplanationMalay:
      '1) Asma\' Sittah, 2) Muthanna, 3) Jam\' Mudhakkar Salim, 4) Jam\' Mu\'annath Salim, 5) Mamnu\' min al-Sarf, 6) Af\'al Khamsah, 7) Mudari\' Mu\'tall al-Akhir.',
    dalilRef: 'وَغَيْرُ مَا ذُكِرْ يَنُوْبُ نَحْوُ: جَا أَخُوْ بَنِيْ نَمِرْ',
  },
];

export const NAHU_UNIT1_QUIZZES: QuizQuestion[] = [
  {
    id: 'nahu-q-1-1',
    subjectId: 'nahu',
    lessonId: 1,
    questionMalay: 'Manakah antara contoh berikut yang merupakan al-Kalam dan juga al-Kalim secara serentak?',
    questionArabic: 'أَيُّ الأَمْثِلَةِ الآتِيَةِ يَجْتَمِعُ فِيْهِ الكَلَامُ وَالكَلِمُ مَعًا؟',
    options: [
      'العِلْمُ نُوْرٌ (2 kalimah difahami)',
      'إِنِ اجْتَهَدَ الطَّالِبُ (3 kalimah tidak difahami)',
      'القُطْنُ ثَرْوَةُ مِصْرَ (3 kalimah dan difahami)',
      'دَيْزٌ (lafaz muhmal)',
    ],
    correctIndex: 2,
    explanationMalay:
      'القُطْنُ ثَرْوَةُ مِصْرَ mempunyai tiga kalimah (syarat al-Kalim) dan memberi makna yang sempurna (syarat al-Kalam).',
  },
  {
    id: 'nahu-q-1-2',
    subjectId: 'nahu',
    lessonId: 1,
    questionMalay: 'Apakah jenis Tanwin yang terdapat pada kalimah «جَوَارٍ» dalam حالة الرفع والجر?',
    questionArabic: 'مَا نَوْعُ التَّنْوِيْنِ فِيْ قَوْلِكَ: هٰؤُلَاءِ جَوَارٍ؟',
    options: [
      'Tanwin al-Tamkin',
      'Tanwin al-\'Iwad \'an Harf (ganti huruf Ya\' yang dibuang)',
      'Tanwin al-Muqabalah',
      'Tanwin al-Tankir',
    ],
    correctIndex: 1,
    explanationMalay:
      'Asalnya ialah جَوَارِيُ; huruf Ya\' digugurkan pada keadaan rafa\' dan jarr lalu digantikan dengan Tanwin \'Iwad \'an Harf.',
  },
  {
    id: 'nahu-q-1-3',
    subjectId: 'nahu',
    lessonId: 1,
    questionMalay: 'Mengapakah kalimah «صَهْ» dikelaskan sebagai Ism Fi\'l al-Amr bukan Fiil Amr?',
    questionArabic: 'لِمَاذَا تُعَدُّ كَلِمَةُ (صَهْ) اسْمَ فِعْلِ أَمْرٍ وَلَيْسَتْ فِعْلَ أَمْرٍ؟',
    options: [
      'Kerana ia menerima Alif dan Lam (ال)',
      'Kerana ia menunjukkan makna perintah tetapi tidak menerima Nun al-Tawkid',
      'Kerana ia menerima huruf Jarr لَمْ',
      'Kerana ia terdiri daripada dua huruf sahaja',
    ],
    correctIndex: 1,
    explanationMalay:
      'Tanda Fiil Amr ialah makna perintah beserta penerimaan Nun Tawkid; oleh kerana صَهْ menolak Nun Tawkid (tidak boleh disebut صَهَنَّ), maka ia Ism Fi\'l.',
  },
  {
    id: 'nahu-q-2-1',
    subjectId: 'nahu',
    lessonId: 2,
    questionMalay: 'Apakah jenis keserupaan Isim kepada Harf yang menyebabkan kata ganti «تاء» dan «نا» dalam «جِئْتَنَا» menjadi Mabni?',
    questionArabic: 'مَا وَجْهُ شَبَهِ الضَّمِيْرِ بِالحَرْفِ فِيْ مِثَالِ: جِئْتَنَا؟',
    options: [
      'Al-Shabah al-Ma\'nawi',
      'Al-Shabah al-Iftiqari',
      'Al-Shabah al-Wad\'i',
      'Al-Shabah al-Isti\'mali',
    ],
    correctIndex: 2,
    explanationMalay:
      'Al-Shabah al-Wad\'i berlaku kerana kata ganti tersebut diletakkan pada satu huruf (تَ) atau dua huruf (نَا) menyamai bentuk asal Harf.',
  },
  {
    id: 'nahu-q-2-2',
    subjectId: 'nahu',
    lessonId: 2,
    questionMalay: 'Apakah hukum I\'rab atau Bina\' bagi fiil «تَضْرِبَانِّ» dalam ayat «هَلْ تَضْرِبَانِّ يَا رَجُلَانِ»?',
    questionArabic: 'مَا حُكْمُ الفِعْلِ (تَضْرِبَانِّ) فِيْ قَوْلِكَ: هَلْ تَضْرِبَانِّ؟',
    options: [
      'Mabni atas Fath kerana ada Nun Tawkid',
      'Mu\'rab marfu\' dengan Thubut al-Nun kerana terpisah oleh Alif al-Ithnayn',
      'Mabni atas Sukun kerana tidak ada Nun Niswah',
      'Majzum dengan Hadhf al-Nun',
    ],
    correctIndex: 1,
    explanationMalay:
      'Menurut jumhur dan Ibnu Malik, Alif al-Ithnayn menghalang persambungan langsung (ittisal mubashir) antara Mudari\' dan Nun Tawkid, maka ia kekal Mu\'rab.',
  },
  {
    id: 'nahu-q-2-3',
    subjectId: 'nahu',
    lessonId: 2,
    questionMalay: 'Dua jenis Bina\' manakah yang TIDAK masuk pada Fiil dan hanya terdapat pada Isim serta Harf?',
    questionArabic: 'أَيُّ نَوْعَيْنِ مِنَ البِنَاءِ يَخْتَصَّانِ بِالاِسْمِ وَالحَرْفِ وَلَا يَدْخُلَانِ الفِعْلَ؟',
    options: [
      'Sukun dan Fath',
      'Kasr dan Damm',
      'Sukun dan Damm',
      'Fath dan Kasr',
    ],
    correctIndex: 1,
    explanationMalay:
      'Bina\' atas Kasr (أَمْسِ، جَيْرِ) dan Damm (حَيْثُ، مُنْذُ) hanya berlaku pada Isim dan Harf sahaja.',
  },
];
