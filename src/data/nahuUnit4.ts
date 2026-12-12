import type {
  Flashcard,
  Lesson,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';
import { NAHU_BOOK_METADATA } from './nahuMetadata';

export const NAHU_UNIT4_LESSONS: Lesson[] = [
  {
    id: 10,
    subjectId: 'nahu',
    numberLabel: '10',
    arabicTitle: 'المُبْتَدَأُ وَالخَبَرُ وَأَحْكَامُهُمَا',
    malayTitle: 'Mubtada\' & Khabar, Penyesuaian, Taqdim, Hadhf & Ta\'addud',
    category: 'jumlah_ismiyyah',
    pageRange: 'm.s. 186–239',
    pdfPages: 'hlm. 2–55 (PDF songsang)',
    startBookPage: 186,
    summaryMalay:
      'Memulakan dan melengkapkan Unit 4 (Al-Jumlah al-Ismiyyah): dua kategori Mubtada\' (berserta Khabar vs Wasf merafa\'kan Fa\'il/Na\'ib Fa\'il Sadda Masadd al-Khabar) dan syarat serta penyesuaiannya; \'Amil bagi Mubtada\' & Khabar; tiga jenis Khabar (Jumlah & Rabitnya, Mufrad Jamid/Mushtaq serta Ibraz al-Damir, dan Shibh Jumlah); Ikhbar bil-Zarf; 25 Musawighat Ibtida\' bil-Nakirah; hukum wajib Ta\'khir dan wajib Taqdim al-Khabar; Hadhf al-Mubtada\' & al-Khabar (harus & wajib); Ta\'addud al-Khabar; serta himpunan Tatbiqat dan model I\'rab rasmi.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 4 Kitab Taudhih al-Nahwi (m.s. 186–239): perbahasan menyeluruh tentang al-Mubtada\' wal-Khabar menurut Syarah Ibnu Aqil sehingga penamat kitab.',
    subtopics: [
      {
        titleArabic: 'المُبْتَدَأُ قِسْمَانِ وَشُرُوْطُ المُبْتَدَأِ المُسْتَغْنِي عَنِ الخَبَرِ',
        titleMalay: 'Mubtada\' Berserta Khabar vs Sadda Masadda',
        bookPage: 186,
      },
      {
        titleArabic: 'تَطَابُقُ الوَصْفِ مَعَ مَرْفُوْعِهِ وَالعَامِلُ فِيْهِمَا',
        titleMalay: 'Tatabuq Wasf & \'Amil Mubtada\' Khabar',
        bookPage: 193,
      },
      {
        titleArabic: 'الخَبَرُ وَأَنْوَاعُهُ، الجُمْلَةُ، وَإِبْرَازُ الضَّمِيْرِ وَاسْتِتَارُهُ',
        titleMalay: 'Jenis Khabar & Hukum Damirnya',
        bookPage: 198,
      },
      {
        titleArabic: 'الإِخْبَارُ بِالظُّرُوْفِ وَالاِبْتِدَاءُ بِالنَّكِرَةِ وَمُسَوِّغَاتُهُ',
        titleMalay: 'Ikhbar bil-Zarf & Musawighat Nakirah',
        bookPage: 208,
      },
      {
        titleArabic: 'تَقْدِيْمُ الخَبَرِ وَتَأْخِيْرُهُ وُجُوْبًا',
        titleMalay: 'Wajib Ta\'khir & Wajib Taqdim Khabar',
        bookPage: 216,
      },
      {
        titleArabic: 'حَذْفُ المُبْتَدَأِ وَالخَبَرِ وَتَعَدُّدُ الخَبَرِ + تَطْبِيْقَاتٌ وَإِعْرَابٌ',
        titleMalay: 'Hadhf, Ta\'addud al-Khabar & Penutup',
        bookPage: 226,
      },
    ],
    sections: [
      {
        id: 'n10-mubtada-qisman',
        headingArabic: '١ – تَعْرِيْفُ المُبْتَدَإِ وَقِسْمَاهُ وَشُرُوْطُ الوَصْفِ المُسْتَغْنِي عَنِ الخَبَرِ',
        headingMalay: '1. Takrif Mubtada\', Dua Bahagiannya & Syarat Wasf Sadda Masadd al-Khabar (m.s. 186–192)',
        arabicParagraphs: [
          'المُبْتَدَأُ هُوَ الاِسْمُ المَرْفُوْعُ المُجَرَّدُ مِنَ العَوَامِلِ اللَّفْظِيَّةِ غَيْرِ الزَّائِدَةِ، مُخْبَرًا عَنْهُ، أَوْ وَصْفًا رَافِعًا لِمُسْتَغْنًى بِهِ عَنِ الخَبَرِ. وَيَشْمَلُ الاِسْمَ الصَّرِيْحَ (اللهُ رَبُّنَا، مُحَمَّدٌ نَبِيُّنَا) وَالمُؤَوَّلَ بِالصَّرِيْحِ كَقَوْلِهِ تَعَالَى: ﴿وَأَنْ تَصُوْمُوْا خَيْرٌ لَكُمْ﴾ أَيْ: صِيَامُكُمْ خَيْرٌ لَكُمْ. وَيَنْقَسِمُ قِسْمَيْنِ: ١– مُبْتَدَأٌ لَهُ خَبَرٌ (العِلْمُ نُوْرٌ، زَيْدٌ عَاذِرٌ مَنِ اعْتَذَرَ). ٢– مُبْتَدَأٌ لَهُ مَرْفُوْعٌ (فَاعِلٌ أَوْ نَائِبُ فَاعِلٍ) سَدَّ مَسَدَّ الخَبَرِ وَلَيْسَ لَهُ خَبَرٌ مَحْذُوْفٌ، بَلْ أَغْنَى عَنِ الخَبَرِ وَاكْتَفَى بِهِ، نَحْوُ: «أَمُسَافِرٌ أَخَوَاكَ؟» و«أَمَحْبُوْبٌ المُجِدَّانِ؟» و«مَا غَائِبٌ الشَّاهِدَانِ». وَيُشْتَرَطُ فِيْ هٰذَا الوَصْفِ المُشْتَقِّ (اسْمِ الفَاعِلِ، وَاسْمِ المَفْعُوْلِ، وَالصِّفَةِ المُشَبَّهَةِ كَـ«هَلْ كَرِيْمٌ الضَّيْفَانِ»، وَالمُؤَوَّلِ بِالمُشْتَقِّ كَالمَنْسُوْبِ «أَعَرَبِيٌّ الشَّاعِرَانِ» وَذُوْ بِمَعْنَى صَاحِبٍ) ثَلَاثَةُ شُرُوْطٍ:',
          'الشَّرْطُ الأَوَّلُ: أَنْ يَعْتَمِدَ عَلَى اسْتِفْهَامٍ (بِالحَرْفِ نَحْوُ «أَمُقِيْمٌ الضَّيْفَانِ؟» أَوْ بِالاِسْمِ نَحْوُ «كَيْفَ جَالِسٌ الضَّيْفَانِ؟» و«مَتَى ذَاهِبٌ أَخَوَاكَ؟») أَوْ نَفْيٍ (بِالحَرْفِ «مَا غَائِبٌ الشَّاهِدَانِ»، أَوْ بِالفِعْلِ «لَيْسَ رَاحِلٌ الصَّدِيْقَانِ»، أَوْ بِالاِسْمِ «غَيْرُ نَاجِحٍ المُهْمِلَانِ» وَشَاهِدُهُ: «غَيْرُ لَاهٍ عِدَاكَ فَاطَّرِحِ اللَّهْوَ» وَ«غَيْرُ مَأْسُوْفٍ عَلَى زَمَنٍ * يَنْقَضِيْ بِالهَمِّ وَالحَزَنِ»). الشَّرْطُ الثَّانِيْ: أَنْ يَرْفَعَ اسْمًا ظَاهِرًا (أَنَاجِحٌ الطَّالِبَانِ؟) أَوْ ضَمِيْرًا مُنْفَصِلًا (أَحَافِظٌ أَنْتُمَا العَهْدَ؟). فَإِنْ رَفَعَ ضَمِيْرًا مُسْتَتِرًا لَمْ يَكُنْ مُبْتَدَأً، كَقَوْلِكَ: «مَا مُحَمَّدٌ قَائِمٌ وَلَا قَاعِدٌ» فَقَاعِدٌ مَعْطُوْفٌ عَلَى قَائِمٍ لَا مُبْتَدَأٌ. الشَّرْطُ الثَّالِثُ: أَنْ يَتِمَّ الكَلَامُ بِالمَرْفُوْعِ؛ فَإِنْ قُلْتَ: «هَلْ حَاضِرٌ أَخَوَاهُ عَلِيٌّ؟» لَمْ يَتِمَّ الكَلَامُ بِـ«أَخَوَاهُ» فَتَعَيَّنَ أَنْ يَكُوْنَ «حَاضِرٌ» خَبَرًا مُقَدَّمًا و«عَلِيٌّ» مُبْتَدَأً مُؤَخَّرًا.',
          'وَقَدِ اخْتَلَفَ النُّحَاةُ فِيْ اشْتِرَاطِ الاِعْتِمَادِ عَلَى النَّفْيِ وَالاِسْتِفْهَامِ إِلَى ثَلَاثَةِ مَذَاهِبَ: ١– مَذْهَبُ البَصْرِيِّيْنَ (إِلَّا الأَخْفَشَ): المَنْعُ إِنْ لَمْ يَعْتَمِدْ عَلَى نَفْيٍ أَوِ اسْتِفْهَامٍ، فَلَا يَجُوْزُ «قَائِمٌ الزَّيْدَانِ». ٢– مَذْهَبُ الكُوْفِيِّيْنَ وَالأَخْفَشِ: الجَوَازُ مُطْلَقًا بِلَا قُبْحٍ، وَاسْتَدَلُّوْا بِقَوْلِ الشَّاعِرِ: «فَخَيْرٌ نَحْنُ عِنْدَ النَّاسِ مِنْكُمْ» وَ«خَبِيْرٌ بَنُوْ لِهْبٍ فَلَا تَكُ مُلْغِيًا». ٣– مَذْهَبُ ابْنِ مَالِكٍ: جَوَازُهُ بِقِلَّةٍ وَقُبْحٍ («وَقَدْ يَجُوْزُ نَحْوُ فَائِزٌ أُوْلُو الرَّشَدْ»). وَقَدْ أَوَّلَ البَصْرِيُّوْنَ البَيْتَيْنِ بِحَذْفِ مُبْتَدَأٍ فِيْ الأَوَّلِ (نَحْنُ خَيْرٌ، و«نَحْنُ» الثَّانِيَةُ تَوْكِيْدٌ) وَبِتَقْدِيْمِ الخَبَرِ فِيْ الثَّانِيْ لِأَنَّ «خَبِيْرٌ» بِوَزْنِ فَعِيْلٍ يَسْتَوِيْ فِيْهِ المُفْرَدُ وَالجَمْعُ ﴿وَالْمَلَائِكَةُ بَعْدَ ذٰلِكَ ظَهِيْرٌ﴾.',
        ],
        malayParagraphs: [
          'Mubtada\' ialah kata nama yang marfu\' lagi sunyi daripada \'amil lafzi (selain huruf tambahan/zaid), sama ada berbentuk isim sarih («اللهُ رَبُّنَا») atau masdar mu\'awwal (﴿وَأَنْ تَصُوْمُوْا خَيْرٌ لَكُمْ﴾ = «صِيَامُكُمْ»). Ia terbahagi dua: (1) Mubtada\' yang mempunyai Khabar («العِلْمُ نُوْرٌ»); dan (2) Mubtada\' berupa kata sifat (wasf) yang merafa\'kan fa\'il atau na\'ib fa\'il sehingga mencukupinya daripada khabar (*sadda masadd al-khabar*, bukan bermakna khabarnya dibuang). Wasf ini merangkumi ism fa\'il, ism maf\'ul, sifah mushabbahah («هَلْ كَرِيْمٌ الضَّيْفَانِ؟»), kata nisbah («أَعَرَبِيٌّ الشَّاعِرَانِ؟»), dan «ذُوْ» bermakna pemilik («أَذُوْ عِلْمٍ العُمَرَانِ؟»).',
          'Wasf yang mencukupkan marfu\'nya tanpa khabar wajib memenuhi tiga syarat: (1) Bergantung pada kata tanya (sama ada huruf «أَمُقِيْمٌ...» atau isim «كَيْفَ جَالِسٌ الضَّيْفَانِ؟», «مَتَى ذَاهِبٌ أَخَوَاكَ؟») atau nafi (sama ada huruf «مَا», fiil «لَيْسَ رَاحِلٌ الصَّدِيْقَانِ», atau isim «غَيْرُ نَاجِحٍ المُهْمِلَانِ» — seperti syahid «غَيْرُ لَاهٍ عِدَاكَ...» dan «غَيْرُ مَأْسُوْفٍ عَلَى زَمَنٍ...»); (2) Merafa\'kan isim zahir atau damir munfasil («أَحَافِظٌ أَنْتُمَا العَهْدَ؟»), bukan damir mustatir («مَا مُحَمَّدٌ قَائِمٌ وَلَا قَاعِدٌ» — di sini «قَاعِدٌ» hanya ma\'tuf); dan (3) Ayat menjadi sempurna dengan marfu\' itu (dalam «هَلْ حَاضِرٌ أَخَوَاهُ عَلِيٌّ؟», makna tidak lengkap dengan «أَخَوَاهُ», maka «حَاضِرٌ» wajib khabar muqaddam dan «عَلِيٌّ» mubtada\' mu\'akhkhar).',
          'Terdapat tiga mazhab mengenai syarat bergantung pada nafi/istifham: (1) Mazhab Basrah (kecuali al-Akhfash) melarang tanpanya seperti «قَائِمٌ الزَّيْدَانِ»; (2) Mazhab Kufah & al-Akhfash mengharuskan secara mutlak tanpa celaan berdalilkan syair «فَخَيْرٌ نَحْنُ...» dan «خَبِيْرٌ بَنُوْ لِهْبٍ...»; dan (3) Mazhab Ibnu Malik mengharuskan secara jarang dan lemah. Pihak Basrah mentakwil dua syair itu: «نَحْنُ» kedua sebagai tawkid bagi mubtada\' mahdhuf («نَحْنُ خَيْرٌ»), manakala «خَبِيْرٌ» wazan fa\'il yang sama bentuk mufrad/jamak lalu menjadi khabar muqaddam.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 186–192.',
      },
      {
        id: 'n10-tatabuq-amil',
        headingArabic: '٢ – تَطَابُقُ الوَصْفِ مَعَ مَرْفُوْعِهِ وَالعَامِلُ فِيْ المُبْتَدَإِ وَالخَبَرِ',
        headingMalay: '2. Penyesuaian Wasf & Marfu\'nya serta \'Amil bagi Mubtada\' & Khabar (m.s. 193–197)',
        arabicParagraphs: [
          'لِلْوَصْفِ مَعَ مَرْفُوْعِهِ ثَلَاثُ حَالَاتٍ فِيْ التَّطَابُقِ: ١– إِنْ تَطَابَقَا فِيْ الإِفْرَادِ (أَحَاضِرٌ مُحَمَّدٌ؟ مَا مَنْصُوْرٌ البَاطِلُ) — أَوْ كَانَ الوَصْفُ مِمَّا يَسْتَوِيْ فِيْهِ المُفْرَدُ وَالمُثَنَّى وَالجَمْعُ كَـ«أَجَرِيْحٌ مُحَمَّدٌ / أَصَدِيْقٌ المُحَمَّدَانِ» — جَازَ وَجْهَانِ: أَنْ يَكُوْنَ الوَصْفُ مُبْتَدَأً وَمَا بَعْدَهُ فَاعِلٌ سَدَّ مَسَدَّ الخَبَرِ، أَوْ خَبَرًا مُقَدَّمًا وَمَا بَعْدَهُ مُبْتَدَأٌ مُؤَخَّرٌ. وَقَدْ يَتَعَيَّنُ الوَجْهُ الأَوَّلُ لِمَانِعٍ كَقَوْلِهِ تَعَالَى: ﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ يَا إِبْرَاهِيْمُ﴾، لِأَنَّ «عَنْ آلِهَتِيْ» مَعْمُوْلُ «رَاغِبٌ»، فَلَوْ أُعْرِبَ «أَنْتَ» مُبْتَدَأً لَزِمَ الفَصْلُ بَيْنَ العَامِلِ وَمَعْمُوْلِهِ بِأَجْنَبِيٍّ؛ وَقَدْ يَتَعَيَّنُ أَيْضًا لِمُرَاعَاةِ التَّذْكِيْرِ وَالتَّأْنِيْثِ كَـ«أَجَالِسٌ فِيْ البَيْتِ فَتَاةٌ».',
          '٢– إِنْ تَطَابَقَا فِيْ التَّثْنِيَةِ أَوِ الجَمْعِ (مَا حَاضِرَانِ المُحَمَّدَانِ، مَا حَاضِرُوْنَ المُحَمَّدُوْنَ): تَعَيَّنَ عَلَى اللُّغَةِ المَشْهُوْرَةِ كَوْنُ الوَصْفِ خَبَرًا مُقَدَّمًا وَمَا بَعْدَهُ مُبْتَدَأً مُؤَخَّرًا، وَيَجُوْزُ عَلَى لُغَةٍ ضَعِيْفَةٍ (لُغَةِ «أَكَلُوْنِيْ البَرَاغِيْثُ») إِعْرَابُهُ مُبْتَدَأً وَمَا بَعْدَهُ فَاعِلًا سَدَّ مَسَدَّ الخَبَرِ. ٣– إِنْ لَمْ يَتَطَابَقَا: فَالجَائِزُ أَنْ يَكُوْنَ الوَصْفُ مُفْرَدًا وَمَا بَعْدَهُ مُثَنًّى أَوْ جَمْعًا («أَفَاهِمٌ المُجِدَّانِ؟»)، وَيَتَعَيَّنُ هُنَا كَوْنُ الوَصْفِ مُبْتَدَأً وَمَا بَعْدَهُ فَاعِلًا سَدَّ مَسَدَّ الخَبَرِ؛ وَيَمْتَنِعُ العَكْسُ بِأَنْ يَكُوْنَ الوَصْفُ مُثَنًّى أَوْ جَمْعًا وَالمَرْفُوْعُ مُفْرَدًا («أَحَاضِرَانِ مُحَمَّدٌ؟») أَوْ مُخْتَلِفَيْنِ فِيْ التَّثْنِيَةِ وَالجَمْعِ («أَحَاضِرُوْنَ المُحَمَّدَانِ؟»).',
          'وَأَمَّا العَامِلُ فِيْ المُبْتَدَإِ وَالخَبَرِ فَفِيْهِ مَذَاهِبُ: أَصَحُّهَا مَذْهَبُ سِيْبَوَيْهِ وَجُمْهُوْرِ البَصْرِيِّيْنَ: أَنَّ المُبْتَدَأَ مَرْفُوْعٌ بِالاِبْتِدَاءِ (عَامِلٌ مَعْنَوِيٌّ هُوَ التَّجَرُّدُ عَنِ العَوَامِلِ اللَّفْظِيَّةِ غَيْرِ الزَّائِدَةِ، كَـ«بِحَسْبِكَ دِرْهَمٌ» وَ«رُبَّ رَجُلٍ قَائِمٌ وَامْرَأَةٌ»)، وَأَنَّ الخَبَرَ مَرْفُوْعٌ بِالمُبْتَدَإِ (عَامِلٌ لَفْظِيٌّ). وَقِيْلَ: كِلَاهُمَا مَرْفُوْعٌ بِالاِبْتِدَاءِ؛ وَقِيْلَ: المُبْتَدَأُ بِالاِبْتِدَاءِ وَالخَبَرُ بِالاِبْتِدَاءِ وَالمُبْتَدَإِ مَعًا؛ وَقِيْلَ (مَذْهَبُ الكُوْفِيِّيْنَ): تَرَافَعَا (كُلٌّ مِنْهُمَا رَفَعَ الآخَرَ).',
        ],
        malayParagraphs: [
          'Terdapat tiga keadaan penyesuaian (Tatabuq) antara Wasf dan marfu\'nya: (1) Sepadan dalam Mufrad («أَحَاضِرٌ مُحَمَّدٌ؟» atau sifat yang sama bentuk mufrad/jamaknya seperti «أَجَرِيْحٌ»): harus dua wajah I\'rab — sama ada Wasf sebagai mubtada\' (+ fa\'il sadda masadd al-khabar), ataupun Wasf sebagai khabar muqaddam (+ mubtada\' mu\'akhkhar). Kadang-kadang wajah pertama wajib kerana halangan tertentu, seperti ﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ يَا إِبْرَاهِيْمُ﴾ kerana «عَنْ آلِهَتِيْ» ialah ma\'mul kepada «رَاغِبٌ», dan jika «أَنْتَ» menjadi mubtada\' akan berlaku pemisahan antara \'amil dan ma\'mul oleh kata asing (atau dalam «أَجَالِسٌ فِيْ البَيْتِ فَتَاةٌ» agar tidak mengkhabarkan muannath dengan muzakkar).',
          '(2) Sepadan dalam Muthanna atau Jamak («مَا حَاضِرَانِ المُحَمَّدَانِ»): menurut bahasa Arab yang masyhur (fiil/sifat beramal tidak menerima tanda muthanna/jamak di hadapan), WAJIB Wasf menjadi khabar muqaddam dan kata selepasnya mubtada\' mu\'akhkhar; dan hanya harus secara lemah sebagai mubtada\' mengikut dialek «أَكَلُوْنِيْ البَرَاغِيْثُ». (3) Tidak sepadan: bentuk yang sah hanyalah Wasf mufrad diikuti marfu\' muthanna/jamak («أَفَاهِمٌ المُجِدَّانِ؟») dan wajib Wasf menjadi mubtada\' (+ fa\'il sadda masadda); manakala Wasf muthanna/jamak diikuti mufrad atau bercampur muthanna-jamak adalah fasid dan dilarang.',
          'Mengenai \'Amil yang merafa\'kan Mubtada\' dan Khabar, mazhab paling adil dan muktamad (Sibawayh & jumhur Basrah) ialah Mubtada\' dirafa\'kan oleh *al-Ibtida\'* (\'amil ma\'nawi, iaitu sunyi daripada \'amil lafzi selain huruf jarr zaid/shabih bil-zaid seperti «بِحَسْبِكَ دِرْهَمٌ» dan «رُبَّ رَجُلٍ قَائِمٌ وَامْرَأَةٌ») dan Khabar dirafa\'kan oleh Mubtada\' (\'amil lafzi). Pendapat lain mengatakan kedua-duanya oleh Ibtida\', atau Khabar oleh kedua-duanya, atau kedua-duanya saling merafa\'kan satu sama lain (*tarafa\'a*).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 193–197.',
      },
      {
        id: 'n10-khabar-anwa',
        headingArabic: '٣ – الخَبَرُ وَأَنْوَاعُهُ (الجُمْلَةُ، المُفْرَدُ، الشِّبْهُ) وَإِبْرَازُ الضَّمِيْرِ',
        headingMalay: '3. Tiga Jenis Khabar, Rabit Jumlah & Hukum Menzahirkan Damir (m.s. 197–207)',
        arabicParagraphs: [
          'الخَبَرُ هُوَ الجُزْءُ الَّذِيْ يَتِمُّ بِهِ الفَائِدَةُ مَعَ مُبْتَدَأٍ غَيْرِ الوَصْفِ المُكْتَفِيْ بِمَرْفُوْعِهِ («الحَقُّ وَاضِحٌ، اللهُ بَرٌّ وَالأَيَادِيْ شَاهِدَةٌ»)؛ وَبِهٰذَا القَيْدِ احْتُرِزَ عَنْ تَعْرِيْفِ ابْنِ مَالِكٍ الَّذِيْ يَشْمَلُ الفَاعِلَ مَعَ فِعْلِهِ وَفَاعِلَ الوَصْفِ. وَيَنْقَسِمُ الخَبَرُ ثَلَاثَةَ أَقْسَامٍ: ١– الجُمْلَةُ (فِعْلِيَّةً: مُحَمَّدٌ سَافَرَ، أَوِ اسْمِيَّةً: الرَّبِيْعُ جَوُّهُ مُعْتَدِلٌ؛ وَيُشْتَرَطُ أَلَّا تَكُوْنَ نِدَائِيَّةً وَلَا مُصَدَّرَةً بِلٰكِنْ/بَلْ/حَتَّى). فَإِنْ لَمْ تَكُنِ الجُمْلَةُ هِيَ المُبْتَدَأَ فِيْ المَعْنَى وَجَبَ اشْتِمَالُهَا عَلَى رَابِطٍ، وَأَشْهَرُ الرَّوَابِطِ أَرْبَعَةٌ: (أ) الضَّمِيْرُ، ظَاهِرًا (الوَالِدُ فَضْلُهُ كَبِيْرٌ)، مُسْتَتِرًا (مُحَمَّدٌ سَافَرَ)، أَوْ مُقَدَّرًا لِلْعِلْمِ بِهِ (الثَّوْبُ مِتْرَانِ بِدِيْنَارٍ = مِنْهُ، السَّمْنُ مَنَوَانِ بِدِرْهَمٍ)؛ (ب) الإِشَارَةُ ﴿وَلِبَاسُ التَّقْوَى ذٰلِكَ خَيْرٌ﴾؛ (ج) إِعَادَةُ المُبْتَدَإِ بِلَفْظِهِ ﴿الحَاقَّةُ مَا الحَاقَّةُ﴾ أَوْ مَعْنَاهُ (زَيْدٌ جَاءَ أَبُوْ عَبْدِ اللهِ)؛ (د) العُمُوْمُ (مُحَمَّدٌ نِعْمَ الرَّجُلُ)؛ وَقَدْ يَخْلُوْ ثُمَّ يُعْطَفُ بِفَاءٍ/وَاوٍ ذَاتِ ضَمِيْرٍ أَوْ يَتْلُوْهُ شَرْطٌ فِيْهِ ضَمِيْرٌ. وَإِنْ كَانَتْ نَفْسَ المُبْتَدَإِ فِيْ المَعْنَى لَمْ تَحْتَجْ إِلَى رَابِطٍ: «نُطْقِيْ: اللهُ حَسْبِيْ وَكَفَى»، «حَدِيْثِيْ: الجَوُّ مُعْتَدِلٌ».',
          '٢– المُفْرَدُ (مَا لَيْسَ جُمْلَةً وَلَا شِبْهَ جُمْلَةٍ): إِمَّا جَامِدٌ، وَهُوَ فَارِغٌ مِنَ الضَّمِيْرِ عِنْدَ ابْنِ مَالِكٍ (هٰذَا إِبْرَاهِيْمُ، الذَّهَبُ مَعْدِنٌ)، وَيَتَحَمَّلُهُ مُطْلَقًا عِنْدَ الكُوْفِيِّيْنَ، وَيَتَحَمَّلُهُ عِنْدَ البَصْرِيِّيْنَ إِذَا أُوِّلَ بِالمُشْتَقِّ (الجُنْدِيُّ أَسَدٌ = شُجَاعٌ) دُوْنَ غَيْرِهِ. وَإِمَّا مُشْتَقٌّ: إِنْ كَانَ جَارِيًا مَجْرَى الفِعْلِ (اسْمَ فَاعِلٍ، اسْمَ مَفْعُوْلٍ، صِفَةً مُشَبَّهَةً، أَفْعَلَ تَفْضِيْلٍ) وَلَمْ يَرْفَعْ ظَاهِرًا تَحَمَّلَ ضَمِيْرًا (مُحَمَّدٌ نَاجِحٌ = هُوَ)؛ وَإِنْ رَفَعَ ظَاهِرًا (مُحَمَّدٌ نَاجِحٌ أَخُوْهُ) أَوْ ضَمِيْرًا بَارِزًا أَوْ لَمْ يَجْرِ مَجْرَى الفِعْلِ (اسْمُ الآلَةِ وَالزَّمَانِ وَالمَكَانِ كَـ«مِفْتَاحٌ، مَرْمًى، مَوْعِدٌ») لَمْ يَتَحَمَّلْ ضَمِيْرًا. وَالمُشْتَقُّ المُتَحَمِّلُ لِلضَّمِيْرِ إِذَا جَرَى عَلَى مَنْ هُوَ لَهُ اسْتَتَرَ ضَمِيْرُهُ (مُحَمَّدٌ قَائِمٌ) وَإِنْ أُبْرِزَ أُعْرِبَ تَوْكِيْدًا أَوْ فَاعِلًا؛ وَإِذَا جَرَى عَلَى غَيْرِ مَا هُوَ لَهُ («مُحَمَّدٌ خَالِدٌ ضَارِبُهُ هُوَ»، «زَيْدٌ هِنْدٌ ضَارِبُهَا هُوَ»): وَجَبَ إِبْرَازُ الضَّمِيْرِ عِنْدَ البَصْرِيِّيْنَ وَابْنِ مَالِكٍ مُطْلَقًا أُمِنَ اللَّبْسُ أَمْ خِيْفَ؛ وَأَمَّا الكُوْفِيُّوْنَ فَأَوْجَبُوْهُ عِنْدَ خَوْفِ اللَّبْسِ وَأَجَازُوْا الإِبْرَازَ وَالاِسْتِتَارَ عِنْدَ أَمْنِ اللَّبْسِ كَقَوْلِ الشَّاعِرِ: «قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا وَقَدْ عَلِمَتْ * بِكُنْهِ ذٰلِكَ عَدْنَانٌ وَقَحْطَانُ».',
          '٣– شِبْهُ الجُمْلَةِ (الظَّرْفُ وَالجَارُّ وَالمَجْرُوْرُ التَّامَّانِ، نَحْوُ: مُحَمَّدٌ عِنْدَكَ، الحَقُّ مَعَكَ، سُعَادُ فِيْ البَيْتِ): مُتَعَلِّقَانِ بِمَحْذُوْفٍ وُجُوْبًا (صُرِّحَ بِهِ شُذُوْذًا فِيْ قَوْلِهِ: «فَأَنْتَ لَدَى بَحْبُوْحَةِ الهُوْنِ كَائِنُ»). وَاخْتَلَفُوْا فِيْ المُتَعَلَّقِ المَحْذُوْفِ: فَالْأَخْفَشُ يَرَاهُ اسْمَ فَاعِلٍ (كَائِنٌ/مُسْتَقِرٌّ) مِنْ بَابِ المُفْرَدِ؛ وَجُمْهُوْرُ البَصْرِيِّيْنَ يَرَوْنَهُ فِعْلًا (اسْتَقَرَّ) مِنْ بَابِ الجُمْلَةِ؛ وَقِيْلَ يَجُوْزُ الأَمْرَانِ (ظَاهِرُ قَوْلِ ابْنِ مَالِكٍ: «نَاوِيْنَ مَعْنَى كَائِنٍ أَوِ اسْتَقَرْ») إِلَّا فِيْ الصِّلَةِ فَيَتَعَيَّنُ الفِعْلُ «اسْتَقَرَّ»؛ وَذَهَبَ ابْنُ السَّرَّاجِ إِلَى أَنَّهُ قِسْمٌ بِرَأْسِهِ.',
        ],
        malayParagraphs: [
          'Khabar ialah bahagian yang menyempurnakan faedah ayat bersama Mubtada\' yang bukan wasf mencukupkan marfu\'nya (berbanding takrif Ibnu Malik «الجُزْءُ المُتِمُّ الفَائِدَةَ» yang jika tidak dikecualikan merangkumi fa\'il fiil). Khabar terbahagi kepada tiga: Pertama, Jumlah (Fi\'liyyah atau Ismiyyah; bukan ayat seruan dan bukan berawal لٰكِنْ/بَلْ/حَتَّى). Jika jumlah itu bukan makna mubtada\' itu sendiri, ia wajib memiliki *Rabit* (pengikat) antaranya: (1) Damir zahir, mustatir, atau muqaddar («السَّمْنُ مَنَوَانِ بِدِرْهَمٍ» = مِنْهُ); (2) Isharah (﴿وَلِبَاسُ التَّقْوَى ذٰلِكَ خَيْرٌ﴾); (3) Mengulang lafaz mubtada\' untuk pengagungan/amaran atau penghinaan (﴿الحَاقَّةُ مَا الحَاقَّةُ﴾, «زَيْدٌ مَا زَيْدٌ»); dan (4) Makna umum («مُحَمَّدٌ نِعْمَ الرَّجُلُ»). Sebaliknya jika jumlah itu adalah makna mubtada\' itu sendiri («نُطْقِيْ: اللهُ حَسْبِيْ وَكَفَى»), ia TIDAK memerlukan Rabit.',
          'Kedua, Mufrad: sama ada Jamid (kosong damir di sisi Ibnu Malik; mengandungi damir mutlak di sisi Kufah; dan di sisi Basrah hanya mengandungi damir jika boleh ditakwil mushtaq seperti «الجُنْدِيُّ أَسَدٌ» = شُجَاعٌ) atau Mushtaq. Mushtaq yang beramal seperti fiil (ism fa\'il, ism maf\'ul, sifah mushabbahah, af\'al tafdil) serta tidak merafa\'kan isim zahir atau damir bariz akan menyimpan damir mustatir; adapun ism alah, zaman dan makan («مِفْتَاحٌ، مَرْمًى، مَوْعِدٌ») tidak mengandung damir. Apabila khabar mushtaq berjalan atas pemilik hakikinya («مُحَمَّدٌ قَائِمٌ»), damirnya wajib mustatir; namun apabila berjalan atas bukan pemiliknya (*jara \'ala ghayr ma huwa lah*, seperti «مُحَمَّدٌ خَالِدٌ ضَارِبُهُ هُوَ» atau «زَيْدٌ هِنْدٌ ضَارِبُهَا هُوَ»), mazhab Basrah dan Ibnu Malik MEWAJIBKAN damir dizahirkan sama ada aman kekeliruan atau takut keliru, manakala Kufah membolehkan mustatir ketika aman kekeliruan seperti syair «قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا...».',
          'Ketiga, Shibh Jumlah (Zaraf & Jarr Majrur yang tam — memberi makna lengkap): bertakluk pada kata yang WAJIB digugurkan (penyebutannya seperti «...لَدَى بَحْبُوْحَةِ الهُوْنِ كَائِنُ» adalah shadh). Para ulama berkhilaf tentang takdir muta\'allaq tersebut: al-Akhfash menakdirkan ism fa\'il («كَائِنٌ/مُسْتَقِرٌّ» = kategori mufrad), jumhur Basrah menakdirkan fiil («اسْتَقَرَّ» = kategori jumlah), sebahagian (zahir ungkapan Ibnu Malik) mengharuskan kedua-duanya (namun bagi silah mawsul wajib fiil «اسْتَقَرَّ»), manakala Ibnu al-Sarraj menganggapnya bahagian tersendiri.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 197–207.',
      },
      {
        id: 'n10-zarf-nakirah',
        headingArabic: '٤ – الإِخْبَارُ بِالظُّرُوْفِ وَمُسَوِّغَاتُ الاِبْتِدَاءِ بِالنَّكِرَةِ',
        headingMalay: '4. Khabar Zaraf Zaman/Makan & 25 Musawighat Ibtida\' bil-Nakirah (m.s. 208–216)',
        arabicParagraphs: [
          'الإِخْبَارُ بِالظُّرُوْفِ: ظَرْفُ المَكَانِ يُخْبَرُ بِهِ عَنِ المَعْنَى (القِتَالُ أَمَامَكَ، الحَقُّ مَعَكَ) وَعَنِ الجُثَّةِ أَيِ الذَّاتِ (مُحَمَّدٌ عِنْدَكَ، الشَّجَرَةُ وَرَاءَكَ). أَمَّا ظَرْفُ الزَّمَانِ فَيُخْبَرُ بِهِ عَنِ اسْمِ المَعْنَى بِلَا شَرْطٍ (القِتَالُ يَوْمَ الجُمُعَةِ، الصِّيَامُ اليَوْمَ)، وَلَا يُخْبَرُ بِهِ عَنِ الذَّاتِ عِنْدَ البَصْرِيِّيْنَ مُطْلَقًا (وَيُؤَوِّلُوْنَ المَسْمُوْعَ بِتَقْدِيْرِ مُضَافٍ مَعْنَوِيٍّ: الهِلَالُ اللَّيْلَةَ = طُلُوْعُ الهِلَالِ)، وَأَجَازَهُ ابْنُ مَالِكٍ بِشَرْطِ الإِفَادَةِ الَّتِيْ تَحْصُلُ بِثَلَاثَةٍ: ١– تَخْصِيْصُ الظَّرْفِ بِوَصْفٍ (نَحْنُ فِيْ شَهْرٍ مُبَارَكٍ)، إِضَافَةٍ (نَحْنُ فِيْ يَوْمِ الخَمِيْسِ)، أَوْ عَلَمِيَّةٍ مَجْرُوْرًا بِـ«فِيْ» (نَحْنُ فِيْ رَمَضَانَ)؛ ٢– أَنْ تَكُوْنَ الذَّاتُ مِمَّا يَتَجَدَّدُ ظُهُوْرُهُ وَقْتًا دُوْنَ وَقْتٍ (الرُّطَبُ شَهْرَيْ رَبِيْعٍ، الهِلَالُ اللَّيْلَةَ، العِنَبُ صَيْفًا)؛ ٣– تَقْدِيْرُ مُضَافٍ قَبْلَ الذَّاتِ (قَوْلُ امْرِئِ القَيْسِ: «اليَوْمَ خَمْرٌ وَغَدًا أَمْرٌ» أَيْ شُرْبُ خَمْرٍ).',
          'الأَصْلُ فِيْ المُبْتَدَإِ أَنْ يَكُوْنَ مَعْرِفَةً لِأَنَّ الحُكْمَ عَلَى المَجْهُوْلِ لَا يُفِيْدُ؛ وَلَا يَجُوْزُ الاِبْتِدَاءُ بِالنَّكِرَةِ إِلَّا إِذَا أَفَادَتْ بِمُسَوِّغٍ. وَقَدْ ذَكَرَ ابْنُ مَالِكٍ سِتَّةَ مُسَوِّغَاتٍ رَئِيْسَةٍ: ١– أَنْ يَتَقَدَّمَ الخَبَرُ عَلَيْهَا وَهُوَ ظَرْفٌ أَوْ جَارٌّ وَمَجْرُوْرٌ أَوْ جُمْلَةٌ مُخْتَصَّةٌ (فِيْ الدَّارِ رَجُلٌ، عِنْدَ زَيْدٍ نَمِرَةٌ، نَفَعَكَ إِخْلَاصُهُ وَلَدٌ — بِخِلَافِ «قَائِمٌ رَجُلٌ» أَوْ «عِنْدَ رَجُلٍ ثَوْبٌ» لِعَدَمِ الاِخْتِصَاصِ)؛ ٢– أَنْ تُسْبَقَ بِنَفْيٍ (مَا خِلٌّ لَنَا)؛ ٣– أَنْ تُسْبَقَ بِاسْتِفْهَامٍ (هَلْ فَتًى فِيْكُمْ؟ ﴿أَإِلٰهٌ مَعَ اللهِ﴾)؛ ٤– أَنْ تُوْصَفَ بِوَصْفٍ مُخَصِّصٍ (رَجُلٌ مِنَ الكِرَامِ عِنْدَنَا — لَا بِغَيْرِ مُخَصِّصٍ كَـ«رَجُلٌ مِنَ النَّاسِ»)؛ ٥– أَنْ تَكُوْنَ عَامِلَةً كَالمَصْدَرِ (رَغْبَةٌ فِيْ الخَيْرِ خَيْرٌ، أَمْرٌ بِمَعْرُوْفٍ صَدَقَةٌ)؛ ٦– أَنْ تَكُوْنَ مُضَافَةً (عَمَلُ بِرٍّ يَزِيْنُ، كَلِمَةُ خَيْرٍ تَجْذِبُ النَّاسَ).',
          'وَذَكَرَ النُّحَاةُ نَحْوَ خَمْسَةٍ وَعِشْرِيْنَ مُسَوِّغًا (وَتَبْلُغُ أَكْثَرَ مِنْ ثَلَاثِيْنَ)، مِنْ أَهَمِّهَا بَعْدَ السِّتَّةِ: (٧) كَوْنُهَا اسْمَ شَرْطٍ أَوِ اسْتِفْهَامٍ (﴿مَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ﴾، مَنْ عِنْدَكَ؟)؛ (٨) وُقُوْعُهَا جَوَابًا لِاسْتِفْهَامٍ (رَجُلٌ عِنْدِيْ)؛ (٩) العُمُوْمُ (كُلٌّ يَمُوْتُ)؛ (١٠) التَّنْوِيْعُ وَالتَّقْسِيْمُ («فَثَوْبٌ لَبِسْتُ وَثَوْبٌ أَجُرُّ»)؛ (١١) الدُّعَاءُ (سَلَامٌ عَلَى إِبْرَاهِيْمَ، ﴿وَيْلٌ لِلْمُطَفِّفِيْنَ﴾)؛ (١٢) مَعْنَى التَّعَجُّبِ (مَا أَحْسَنَ مُحَمَّدًا)؛ (١٣) خَلَفًا لِمَوْصُوْفٍ مَحْذُوْفٍ (مُؤْمِنٌ خَيْرٌ مِنْ مُشْرِكٍ = عَبْدٌ مُؤْمِنٌ)؛ (١٤) التَّصْغِيْرُ (رُجَيْلٌ عِنْدَنَا)؛ (١٥) الحَصْرُ لَفْظًا أَوْ مَعْنًى (إِنَّمَا ضَيْفٌ عِنْدَنَا، «شَرٌّ أَهَرَّ ذَا نَابٍ» — أَيْ مَا أَهَرَّ إِلَّا شَرٌّ أَوْ شَرٌّ عَظِيْمٌ)؛ (١٦) وُقُوْعُهَا صَدْرَ جُمْلَةِ الحَالِ بِوَاوٍ أَوْ بِدُوْنِهَا («سَرَيْنَا وَنَجْمٌ قَدْ أَضَاءَ»، «وَكُلُّ يَوْمٍ تَرَانِيْ مُدْيَةٌ بِيَدِيْ»)؛ (١٧–٢٠) العَطْفُ فِيْ أَرْبَعِ صُوَرٍ (مُحَمَّدٌ وَخَادِمٌ، خَادِمٌ وَمُحَمَّدٌ، رَجُلٌ طَوِيْلٌ وَصَدِيْقٌ، رَجُلٌ وَامْرَأَةٌ طَوِيْلَةٌ)؛ (٢١) الإِبْهَامُ لِلتَّحْقِيْرِ («مُرَسَّعَةٌ بَيْنَ أَرْسَاغِهِ»)؛ (٢٢) بَعْدَ «لَوْلَا» («لَوْلَا اصْطِبَارٌ لَأَوْدَى كُلُّ ذِيْ مِقَةٍ»)؛ (٢٣) بَعْدَ فَاءِ الجَزَاءِ («إِنْ ذَهَبَ عَيْرٌ فَعَيْرٌ فِيْ الرِّبَاطِ»)؛ (٢٤) بَعْدَ «كَمْ» الخَبَرِيَّةِ («كَمْ عَمَّةٌ يَا جَرِيْرُ وَخَالَةٌ فَدْعَاءُ»)؛ (٢٥) دُخُوْلُ لَامِ الاِبْتِدَاءِ (لَرَجُلٌ نَافِعٌ).',
        ],
        malayParagraphs: [
          'Berhubung khabar daripada Zaraf: Zaraf Makan boleh dijadikan khabar bagi kata abstrak/Ma\'na («الحَقُّ مَعَكَ») mahupun benda nyata/Juththah («مُحَمَّدٌ عِنْدَكَ»). Sebaliknya Zaraf Zaman hanya sah bagi Ma\'na («الصِّيَامُ اليَوْمَ») dan TIDAK boleh dijadikan khabar bagi Dhat/benda nyata menurut jumhur Basrah secara mutlak (ayat Arab seperti «الهِلَالُ اللَّيْلَةَ» ditakwilkan dengan menggugurkan mudaf «طُلُوْعُ الهِلَالِ»). Namun Ibnu Malik mengharuskannya apabila memberi faedah melalui salah satu daripada tiga syarat: (1) Zaraf ditakhsis dengan sifat, idafah, atau nama bulan bersama «فِيْ» («نَحْنُ فِيْ رَمَضَانَ»); (2) Dhat itu benda yang muncul bermusim («الرُّطَبُ شَهْرَيْ رَبِيْعٍ»); atau (3) Takdir mudaf ma\'na («اليَوْمُ خَمْرٌ» = شُرْبُ خَمْرٍ).',
          'Asalnya Mubtada\' mesti Ma\'rifah kerana menghukum sesuatu yang tidak diketahui tidak memberi faedah. Justeru Mubtada\' tidak boleh Nakirah melainkan apabila membawa faedah melalui perkara yang dinamakan *Musawighat Ibtida\' bil-Nakirah*. Ibnu Malik menyebut enam musawigh utama dalam Alfiyah: (1) Khabar zaraf, jarr majrur, atau jumlah yang mukhtas didahulukan («عِنْدَ زَيْدٍ نَمِرَةٌ» — tidak sah «قَائِمٌ رَجُلٌ» atau «فِيْ حُجْرَةٍ فَتَاةٌ»); (2) Didahului nafi («مَا خِلٌّ لَنَا»); (3) Didahului istifham («هَلْ فَتًى فِيْكُمْ؟», ﴿أَإِلٰهٌ مَعَ اللهِ﴾); (4) Disifatkan dengan sifat yang mengkhususkan («رَجُلٌ مِنَ الكِرَامِ» — tidak sah sifat umum «رَجُلٌ مِنَ النَّاسِ»); (5) Nakirah beramal seperti masdar («رَغْبَةٌ فِيْ الخَيْرِ خَيْرٌ»); dan (6) Di-idafahkan («عَمَلُ بِرٍّ يَزِيْنُ»).',
          'Selain enam asas Ibnu Malik, para ulama menyenaraikan sehingga 25–30 lebih musawigh yang semuanya kembali kepada terhasilnya faedah ayat: kata syarat/istifham (7), jawapan soalan (8), umum seperti «كُلٌّ يَمُوْتُ» (9), pembahagian/tanwi\' seperti «فَثَوْبٌ لَبِسْتُ وَثَوْبٌ أَجُرُّ» (10), doa seperti ﴿وَيْلٌ لِلْمُطَفِّفِيْنَ﴾ (11), ta\'ajjub (12), pengganti kata yang disifati seperti «مُؤْمِنٌ خَيْرٌ مِنْ مُشْرِكٍ» (13), tasghir seperti «رُجَيْلٌ عِنْدَنَا» (14), hasr lafaz/makna seperti «شَرٌّ أَهَرَّ ذَا نَابٍ» (15), permulaan jumlah hal sama ada dengan Waw atau tanpa Waw («وَنَجْمٌ قَدْ أَضَاءَ», «مُدْيَةٌ بِيَدِيْ») (16), empat bentuk \'atf dengan ma\'rifah/mawsuf (17–20), ibham untuk menghina («مُرَسَّعَةٌ بَيْنَ أَرْسَاغِهِ») (21), selepas «لَوْلَا» («لَوْلَا اصْطِبَارٌ») (22), selepas fa\' jaza\' («فَعَيْرٌ فِيْ الرِّبَاطِ») (23), selepas «كَمْ» khabariyyah («كَمْ عَمَّةٌ») (24), dan kemasukan Lam Ibtida\' («لَرَجُلٌ نَافِعٌ») (25).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 208–216.',
      },
      {
        id: 'n10-taqdim-takhir',
        headingArabic: '٥ – تَقْدِيْمُ الخَبَرِ وَتَأْخِيْرُهُ (الجَوَازُ، وُجُوْبُ التَّأْخِيْرِ، وُجُوْبُ التَّقْدِيْمِ)',
        headingMalay: '5. Susunan Mubtada\' & Khabar: Harus Taqdim, Wajib Ta\'khir (5) & Wajib Taqdim (4) (m.s. 216–225)',
        arabicParagraphs: [
          'الأَصْلُ تَقْدِيْمُ المُبْتَدَإِ وَتَأْخِيْرُ الخَبَرِ، وَلَهُ ثَلَاثَةُ أَحْوَالٍ: ١– جَوَازُ التَّقْدِيْمِ وَالتَّأْخِيْرِ: يَجُوْزُ عِنْدَ البَصْرِيِّيْنَ مُطْلَقًا إِذَا أُمِنَ اللَّبْسُ وَلَمْ يَمْنَعْ مَانِعٌ، سَوَاءٌ أَكَانَ الخَبَرُ مُفْرَدًا («مَشْنُوْءٌ مَنْ يَشْنَؤُكَ»)، أَمْ جُمْلَةً فِعْلِيَّةً («قَدْ ثَكِلَتْ أُمُّهُ مَنْ كُنْتَ وَاجِدَهُ»)، أَمْ جُمْلَةً اسْمِيَّةً («إِلَى مَلِكٍ مَا أُمُّهُ مِنْ مُحَارِبٍ * أَبُوْهُ»)، أَمْ شِبْهَ جُمْلَةٍ (عِنْدَكَ الخَيْرُ). وَالثَّابِتُ عَنِ الكُوْفِيِّيْنَ مَنْعُ التَّقْدِيْمِ فِيْ المُفْرَدِ وَالجُمْلَةِ وَجَوَازُهُ فِيْ الظَّرْفِ وَالجَارِّ وَالمَجْرُوْرِ (فِيْ دَارِهِ زَيْدٌ)، وَالصَّحِيْحُ مَذْهَبُ البَصْرِيِّيْنَ.',
          '٢– وُجُوْبُ تَأْخِيْرِ الخَبَرِ فِيْ خَمْسَةِ مَوَاضِعَ: (١) أَنْ يَسْتَوِيَ الجُزْآنِ تَعْرِيْفًا أَوْ تَنْكِيْرًا صَالِحًا لِلِابْتِدَاءِ بِلَا قَرِيْنَةٍ (مُحَمَّدٌ أَخُوْكَ، أَجْمَلُ مِنْ سُعَادَ أَجْمَلُ مِنْ فَاطِمَةَ)؛ فَإِنْ وُجِدَتْ قَرِيْنَةٌ كَالتَّشْبِيْهِ جَازَ التَّقْدِيْمُ (أَبُوْ حَنِيْفَةَ أَبُوْ يُوْسُفَ، وَ«بَنُوْنَا بَنُوْ أَبْنَائِنَا» — لِأَنَّ المُشَبَّهَ بِهِ دَائِمًا خَبَرٌ). (٢) أَنْ يَكُوْنَ الخَبَرُ فِعْلًا رَافِعًا لِضَمِيْرٍ مُسْتَتِرٍ (مُحَمَّدٌ سَافَرَ — إِذْ لَوْ قُدِّمَ لَصَارَ مُحَمَّدٌ فَاعِلًا؛ أَمَّا إِذَا رَفَعَ ظَاهِرًا كَـ«سَافَرَ أَبُوْهُ مُحَمَّدٌ» أَوْ ضَمِيْرًا بَارِزًا كَـ«سَافَرَا المُحَمَّدَانِ» جَازَ تَقْدِيْمُهُ، وَبِهٰذَا يُسْتَدْرَكُ عَلَى إِطْلَاقِ ابْنِ مَالِكٍ: «كَذَا إِذَا مَا الفِعْلُ كَانَ الخَبَرَا»). (٣) أَنْ يَكُوْنَ الخَبَرُ مَحْصُوْرًا بِـ«إِنَّمَا» (إِنَّمَا شَوْقِيْ شَاعِرٌ) أَوْ «إِلَّا» (﴿وَمَا مُحَمَّدٌ إِلَّا رَسُوْلٌ﴾) وَشَذَّ تَقْدِيْمُهُ فِيْ «فَيَا رَبِّ هَلْ إِلَّا بِكَ النَّصْرُ يُرْتَجَى * عَلَيْهِمْ وَهَلْ إِلَّا عَلَيْكَ المُعَوَّلُ». (٤) أَنْ تَدْخُلَ عَلَى المُبْتَدَإِ لَامُ الاِبْتِدَاءِ (لَأَنْتَ نَاجِحٌ) وَشَذَّ «خَالِيْ لَأَنْتَ». (٥) أَنْ يَكُوْنَ المُبْتَدَأُ مِمَّا لَهُ الصَّدَارَةُ كَالاِسْتِفْهَامِ وَالشَّرْطِ وَ«مَا» التَّعَجُّبِيَّةِ وَ«كَمْ» الخَبَرِيَّةِ وَالمُضَافِ إِلَيْهَا (مَنْ لِيْ مُنْجِدًا؟، مَنْ يَتُبْ يَغْفِرِ اللهُ لَهُ، كَمْ كُتُبٍ قَرَأْتَهَا؟، مَا أَجْمَلَ الوَرْدَةَ، صَاحِبُ مَنِ القَادِمُ؟)، وَيُضَافُ الخَبَرُ المَقْرُوْنُ بِالفَاءِ أَوِ الطَّلَبِيُّ (الَّذِيْ يَنْصَحُنِيْ فَلَهُ الشُّكْرُ).',
          '٣– وُجُوْبُ تَقْدِيْمِ الخَبَرِ فِيْ أَرْبَعَةِ مَوَاضِعَ: (١) أَنْ يَكُوْنَ المُبْتَدَأُ نَكِرَةً لَا مُسَوِّغَ لَهَا إِلَّا تَقْدِيْمُ الخَبَرِ، وَالخَبَرُ ظَرْفٌ أَوْ جَارٌّ وَمَجْرُوْرٌ (عِنْدِيْ دِرْهَمٌ، فِيْ الدَّارِ رَجُلٌ، لِئَلَّا يُتَوَهَّمَ كَوْنُهُ نَعْتًا؛ فَإِنْ وُجِدَ مُسَوِّغٌ آخَرُ جَازَ الوَجْهَانِ: رَجُلٌ ظَرِيْفٌ فِيْ الدَّارِ / فِيْ الدَّارِ رَجُلٌ ظَرِيْفٌ). (٢) أَنْ يَشْتَمِلَ المُبْتَدَأُ عَلَى ضَمِيْرٍ يَعُوْدُ عَلَى جُزْءٍ فِيْ الخَبَرِ (فِيْ الدَّارِ صَاحِبُهَا، عَلَى التَّمْرَةِ مِثْلُهَا زُبْدًا، و«وَلٰكِنْ مِلْءُ عَيْنٍ حَبِيْبُهَا» — لِئَلَّا يَعُوْدَ الضَّمِيْرُ عَلَى مُتَأَخِّرٍ لَفْظًا وَرُتْبَةً مَعَ اخْتِلَافِ العَامِلِ فِيْهِمَا، بِخِلَافِ «ضَرَبَ غُلَامُهُ زَيْدًا» حَيْثُ اشْتَرَكَا فِيْ عَامِلٍ وَاحِدٍ). (٣) أَنْ يَكُوْنَ الخَبَرُ مِمَّا لَهُ الصَّدَارَةُ كَاسْمِ الاِسْتِفْهَامِ (أَيْنَ مَنْ عَلِمْتَهُ نَصِيْرًا؟، مَتَى نَصْرُ اللهِ؟). (٤) أَنْ يَكُوْنَ المُبْتَدَأُ مَحْصُوْرًا فَيَجِبَ تَقْدِيْمُ الخَبَرِ (إِنَّمَا فِيْ الدَّارِ مُحَمَّدٌ، مَا فِيْ البَيْتِ إِلَّا الأَهْلُ، «وَمَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا»).',
        ],
        malayParagraphs: [
          'Pada asalnya Mubtada\' didahulukan dan Khabar diakhirkan, namun susunannya terbahagi kepada tiga hukum: Pertama, Harus mendahulukan Khabar (*Jawaz al-Taqdim*) menurut mazhab Basrah secara mutlak apabila tiada kekeliruan dan halangan, sama ada khabar mufrad («مَشْنُوْءٌ مَنْ يَشْنَؤُكَ»), jumlah fi\'liyyah («قَدْ ثَكِلَتْ أُمُّهُ مَنْ كُنْتَ وَاجِدَهُ»), jumlah ismiyyah («مَا أُمُّهُ مِنْ مُحَارِبٍ أَبُوْهُ»), ataupun shibh jumlah («عِنْدَكَ الخَيْرُ»). Adapun ahli nahu Kufah melarang taqdim bagi khabar mufrad dan jumlah serta hanya mengharuskan bagi zaraf dan jarr majrur.',
          'Kedua, Khabar WAJIB diakhirkan (*Wujub al-Ta\'khir*) pada lima tempat utama: (1) Mubtada\' dan khabar sama taraf ma\'rifah atau nakirahnya tanpa sebarang petunjuk pembeza («مُحَمَّدٌ أَخُوْكَ»); namun jika ada petunjuk seperti tashbih (kerana *mushabbah bih* sentiasa khabar) maka harus didahulukan («أَبُوْ حَنِيْفَةَ أَبُوْ يُوْسُفَ» & «بَنُوْنَا بَنُوْ أَبْنَائِنَا»); (2) Khabar adalah fiil yang merafa\'kan damir mustatir («مُحَمَّدٌ سَافَرَ» — jika didahulukan ia menjadi fiil+fa\'il; namun jika merafa\'kan isim zahir atau damir bariz maka harus didahulukan); (3) Khabar dikhususkan (*mahsur*) dengan «إِنَّمَا» atau «إِلَّا» (﴿وَمَا مُحَمَّدٌ إِلَّا رَسُوْلٌ﴾; bait «هَلْ إِلَّا عَلَيْكَ المُعَوَّلُ» adalah shadh); (4) Mubtada\' dimasuki Lam Ibtida\' («لَأَنْتَ نَاجِحٌ»; bait «خَالِيْ لَأَنْتَ» adalah shadh); dan (5) Mubtada\' tergolong dalam kata yang berhak di hadapan (*sadr kalam*) seperti kata tanya, syarat, «مَا» ta\'ajjub, «كَمْ» khabariyyah, serta mudaf kepadanya (juga khabar berawal fa\' atau ayat talab).',
          'Ketiga, Khabar WAJIB didahulukan (*Wujub al-Taqdim*) pada empat tempat: (1) Mubtada\' nakirah tanpa musawigh selain pendahuluan khabar zaraf/jarr majrur («فِيْ الدَّارِ رَجُلٌ», «عِنْدِيْ دِرْهَمٌ», supaya pendengar tidak menyangka ia sifat; jika ada musawigh lain harus kedua-duanya); (2) Mubtada\' mengandungi damir yang kembali kepada sebahagian unsur khabar («فِيْ الدَّارِ صَاحِبُهَا», «مِلْءُ عَيْنٍ حَبِيْبُهَا» — dilarang meletakkannya di belakang secara ijma\' kerana damir tidak boleh kembali kepada kata yang terkemudian lafaz dan kedudukan apabila berlainan \'amil, berbeza daripada «ضَرَبَ غُلَامُهُ زَيْدًا» yang berkongsi satu \'amil); (3) Khabar merupakan kata berhak *sadr kalam* («أَيْنَ مَنْ عَلِمْتَهُ نَصِيْرًا؟»); dan (4) Mubtada\' bersifat *mahsur* («إِنَّمَا فِيْ الدَّارِ مُحَمَّدٌ», «مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا»).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 216–225.',
      },
      {
        id: 'n10-hadhf-taaddud',
        headingArabic: '٦ – حَذْفُ المُبْتَدَإِ وَالخَبَرِ (جَوَازًا وَوُجُوْبًا) وَتَعَدُّدُ الخَبَرِ',
        headingMalay: '6. Pengguguran Mubtada\' & Khabar (Harus & Wajib) serta Ta\'addud al-Khabar (m.s. 226–236)',
        arabicParagraphs: [
          'أَوَّلًا — الحَذْفُ جَوَازًا: يُحْذَفُ الخَبَرُ لِقَرِيْنَةٍ («مَنْ عِنْدَكَ؟ مُحَمَّدٌ»، «خَرَجْتُ فَإِذَا السَّبُعُ»، «نَحْنُ بِمَا عِنْدَنَا وَأَنْتَ بِمَا * عِنْدَكَ رَاضٍ»)، وَيُحْذَفُ المُبْتَدَأُ لِقَرِيْنَةٍ («كَيْفَ زَيْدٌ؟ صَحِيْحٌ»، ﴿مَنْ عَمِلَ صَالِحًا فَلِنَفْسِهِ وَمَنْ أَسَاءَ فَعَلَيْهَا﴾)، وَيُحْذَفَانِ مَعًا («نَعَمْ» فِيْ جَوَابِ «هَلْ أَنْتَ نَاجِحٌ؟»، وَ﴿وَاللَّائِيْ يَئِسْنَ... فَعِدَّتُهُنَّ ثَلَاثَةُ أَشْهُرٍ وَاللَّائِيْ لَمْ يَحِضْنَ﴾).',
          'ثَانِيًا — حَذْفُ الخَبَرِ وُجُوْبًا فِيْ أَرْبَعَةِ مَوَاضِعَ: (١) بَعْدَ «لَوْلَا» («لَوْلَا مُحَمَّدٌ لَزُرْتُكَ»)، وَفِيْهِ ثَلَاثَةُ مَذَاهِبَ: الأَوَّلُ أَنَّهُ وَاجِبٌ إِلَّا قَلِيْلًا؛ وَالثَّانِيْ (الجُمْهُوْرُ) وَاجِبٌ دَائِمًا وَشَذَّ أَوْ أُوِّلَ «لَوْلَا أَبُوْكَ وَلَوْلَا قَبْلَهُ عُمَرُ»؛ وَالثَّالِثُ (الأَصَحُّ المُخْتَارُ) أَنَّهُ إِنْ كَانَ كَوْنًا مُطْلَقًا (مَوْجُوْدٌ) وَجَبَ حَذْفُهُ، وَإِنْ كَانَ كَوْنًا مُقَيَّدًا بِلَا دَلِيْلٍ وَجَبَ ذِكْرُهُ («لَوْلَا زَيْدٌ مُحْسِنٌ مَا زُرْتُهُ»)، وَمَعَ الدَّلِيْلِ جَازَ الحَذْفُ وَالذِّكْرُ («فَلَوْلَا الغِمْدُ يُمْسِكُهُ لَسَالَا»). (٢) أَنْ يَكُوْنَ المُبْتَدَأُ نَصًّا فِيْ اليَمِيْنِ («لَعَمْرُكَ لَأُسَاعِدَنَّ المُحْتَاجَ» = قَسَمِيْ؛ بِخِلَافِ «يَمِيْنُ اللهِ» فَيَجُوْزُ كَوْنُهُ مَحْذُوْفَ المُبْتَدَإِ أَوِ الخَبَرِ، وَبِخِلَافِ «عَهْدُ اللهِ» فَلَيْسَ نَصًّا فَيَجُوْزُ ذِكْرُ خَبَرِهِ). (٣) بَعْدَ وَاوِ المَعِيَّةِ النَّصِّ («كُلُّ رَجُلٍ وَضَيْعَتُهُ»، «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ» = مُقْتَرِنَانِ؛ خِلَافًا لِابْنِ عُصْفُوْرٍ، وَبِخِلَافِ «زَيْدٌ وَعَمْرٌو مُتَخَاصِمَانِ»). (٤) مُبْتَدَأٌ مَصْدَرٌ (أَوْ مُضَافٌ إِلَى مَصْدَرٍ) بَعْدَهُ حَالٌ سَدَّتْ مَسَدَّ الخَبَرِ وَلَا تَصْلُحُ خَبَرًا («ضَرْبِيَ العَبْدَ مُسِيْئًا»، «شُرْبِيَ الشَّايَ مَخْلُوْطًا»، «أَتَمُّ تَبْيِيْنِيْ الحَقَّ مَنُوْطًا بِالحِكَمِ» = إِذَا كَانَ/إِذْ كَانَ؛ بِخِلَافِ «زَيْدٌ قَائِمًا» لِصَلَاحِيَتِهَا خَبَرًا). وَأَمَّا حَذْفُ المُبْتَدَإِ وُجُوْبًا (لَمْ يَذْكُرْهُ ابْنُ مَالِكٍ) فَفِيْ أَرْبَعَةٍ: (١) النَّعْتُ المَقْطُوْعُ لِلرَّفْعِ فِيْ مَدْحٍ/ذَمٍّ/تَرَحُّمٍ (مَرَرْتُ بِمُحَمَّدٍ الكَرِيْمُ)؛ (٢) مَخْصُوْصُ نِعْمَ/بِئْسَ المُؤَخَّرُ (نِعْمَ الرَّجُلُ خَالِدٌ)؛ (٣) الخَبَرُ المُسْتَعْمَلُ فِيْ القَسَمِ (فِيْ ذِمَّتِيْ لَأُطِيْعَنَّ اللهَ = يَمِيْنٌ)؛ (٤) المَصْدَرُ المَرْفُوْعُ نَائِبًا عَنْ فِعْلِهِ (﴿فَصَبْرٌ جَمِيْلٌ﴾ = صَبْرِيْ صَبْرٌ جَمِيْلٌ).',
          'ثَالِثًا — تَعَدُّدُ الخَبَرِ لِمُبْتَدَأٍ وَاحِدٍ: ١– بِحَرْفِ عَطْفٍ: جَائِزٌ بِالإِجْمَاعِ (إِلَّا إِذَا كَانَا فِيْ مَعْنًى وَاحِدٍ فَيَمْتَنِعُ العَطْفُ). ٢– بِلَا حَرْفِ عَطْفٍ: نَوْعَانِ، تَعَدُّدٌ فِيْ اللَّفْظِ دُوْنَ المَعْنَى («الرُّمَّانُ حُلْوٌ حَامِضٌ» أَيْ مُرٌّ — جَائِزٌ إِجْمَاعًا وَيَمْتَنِعُ العَطْفُ)، وَتَعَدُّدٌ فِيْ اللَّفْظِ وَالمَعْنَى («شَوْقِيْ شَاعِرٌ كَاتِبٌ حَكِيْمٌ»). وَفِيْهِ ثَلَاثَةُ آرَاءٍ: الجَوَازُ مُطْلَقًا وَهُوَ الصَّحِيْحُ وَمَذْهَبُ ابْنِ مَالِكٍ لِقَوْلِهِ تَعَالَى ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ المَجِيْدُ﴾ وَقَوْلِ الشَّاعِرِ «هٰذَا بَتِّيْ مُقَيِّظٌ مُصَيِّفٌ مُشَتِّيْ» وَ«فَهُوَ يَقْظَانُ نَائِمُ»؛ وَالثَّانِيْ مَنْعُهُ إِلَّا إِذَا كَانَا بِمَعْنَى وَاحِدٍ وَتَقْدِيْرُ مُبْتَدَأٍ مَحْذُوْفٍ فِيْ الآيَةِ؛ وَالثَّالِثُ اشْتِرَاطُ اتِّحَادِ الجِنْسِ (ضَعِيْفٌ لِإِعْرَابِهِمْ ﴿فَإِذَا هِيَ حَيَّةٌ تَسْعَى﴾ خَبَرَيْنِ). أَمَّا تَعَدُّدُ الخَبَرِ لِتَعَدُّدِ المُبْتَدَإِ («أَصْدِقَائِيْ شَاعِرٌ وَخَطِيْبٌ») فَيَجِبُ فِيْهِ العَطْفُ.',
        ],
        malayParagraphs: [
          'Pertama — Menggugurkan Mubtada\' atau Khabar secara Harus (*Jawazan*) apabila ada petunjuk (qarinah): boleh membuang Khabar («مَنْ عِنْدَكَ؟ مُحَمَّدٌ» & syair «نَحْنُ بِمَا عِنْدَنَا...»), membuang Mubtada\' («كَيْفَ زَيْدٌ؟ صَحِيْحٌ» & ﴿مَنْ عَمِلَ صَالِحًا فَلِنَفْسِهِ﴾), atau membuang kedua-duanya («نَعَمْ» & ﴿وَاللَّائِيْ لَمْ يَحِضْنَ﴾).',
          'Kedua — Wajib membuang Khabar (*Wujuban*) pada 4 tempat: (1) Selepas «لَوْلَا» — ada 3 mazhab: (a) wajib kecuali sedikit; (b) wajib sentiasa (Jumhur — syair «وَلَوْلَا قَبْلَهُ عُمَرُ» adalah shadh/takwil); dan (c) mazhab terpilih iaitu wajib gugur jika *kawn mutlak* («لَوْلَا مُحَمَّدٌ لَزُرْتُكَ» = مَوْجُوْدٌ), wajib disebut jika *kawn muqayyad* tanpa dalil («لَوْلَا زَيْدٌ مُحْسِنٌ...»), dan harus disebut/dibuang jika ada dalil («فَلَوْلَا الغِمْدُ يُمْسِكُهُ»); (2) Mubtada\' nass dalam sumpah («لَعَمْرُكَ لَأُسَاعِدَنَّ» — berbanding «يَمِيْنُ اللهِ» & «عَهْدُ اللهِ»); (3) Selepas Waw al-Ma\'iyyah yang jelas bermakna bersama («كُلُّ رَجُلٍ وَضَيْعَتُهُ» = مُقْتَرِنَانِ — berbanding «زَيْدٌ وَعَمْرٌو مُتَخَاصِمَانِ»); dan (4) Mubtada\' masdar atau mudaf kepada masdar diikuti Hal yang tidak layak jadi khabar («ضَرْبِيَ العَبْدَ مُسِيْئًا», «أَتَمُّ تَبْيِيْنِيْ الحَقَّ مَنُوْطًا بِالحِكَمِ»). Manakala Mubtada\' WAJIB dibuang pada 4 tempat (tidak disebut dalam Alfiyah): na\'at maqtu\' marfu\', makhsus «نِعْمَ/بِئْسَ» mu\'akhkhar, khabar sumpah («فِيْ ذِمَّتِيْ»), dan masdar marfu\' pengganti fiil («صَبْرٌ جَمِيْلٌ»).',
          'Ketiga — Berbilang Khabar (*Ta\'addud al-Khabar*) bagi satu Mubtada\': apabila disertai huruf \'atf ia harus secara ijma\' (melainkan jika dua khabar membentuk satu makna). Tanpa huruf \'atf, ada dua bentuk: (1) Berbilang lafaz sahaja pada satu makna («الرُّمَّانُ حُلْوٌ حَامِضٌ» = kelat — harus ijma\' dan haram \'atf); dan (2) Berbilang lafaz dan makna («شَوْقِيْ شَاعِرٌ كَاتِبٌ حَكِيْمٌ») — pendapat sahih & Ibnu Malik mengharuskan secara mutlak seperti ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ المَجِيْدُ﴾ dan bait «هٰذَا بَتِّيْ مُقَيِّظٌ مُصَيِّفٌ مُشَتِّيْ»; pihak kedua melarang kecuali satu makna (menakdirkan mubtada\' bagi setiap khabar tambahan); dan pihak ketiga mensyaratkan satu jenis sahaja (pendapat lemah kerana ﴿فَإِذَا هِيَ حَيَّةٌ تَسْعَى﴾). Apabila mubtada\' berbilang maknanya («أَصْدِقَائِيْ شَاعِرٌ وَخَطِيْبٌ»), \'atf adalah wajib.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 226–236.',
      },
    ],
    evidences: [
      {
        id: 'n10-alf-1',
        type: 'alfiyah',
        arabicText:
          'مُبْتَدَأٌ زَيْدٌ، وَعَاذِرٌ خَبَرْ * إِنْ قُلْتَ: زَيْدٌ عَاذِرٌ مَنِ اعْتَذَرْ\nوَأَوَّلٌ مُبْتَدَأٌ، وَالثَّانِيْ * فَاعِلٌ أَغْنَى فِيْ «أَسَارٍ ذَانِ»؟\nوَقِسْ، وَكَاسْتِفْهَامٍ النَّفْيُ، وَقَدْ * يَجُوْزُ نَحْوُ: فَائِزٌ أُوْلُو الرَّشَدْ\nوَالثَّانِ مُبْتَدًا، وَذَا الوَصْفُ خَبَرْ * إِنْ فِيْ سِوَى الإِفْرَادِ طِبْقًا اسْتَقَرْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٩٢ وَ ١٩٥',
        sourceMalay: 'Alfiyah Ibnu Malik · Dua Jenis Mubtada\', Syarat Wasf & Tatabuq (m.s. 192 & 195)',
        malayTranslation:
          'زَيْدٌ ialah mubtada\' dan عَاذِرٌ khabarnya jika engkau sebut «زَيْدٌ عَاذِرٌ مَنِ اعْتَذَرْ». Dan perkataan pertama («سَارٍ») ialah mubtada\', manakala yang kedua («ذَانِ») ialah fa\'il yang mencukupkan dalam «أَسَارٍ ذَانِ؟». Qiaskanlah demikian, dan seperti istifham ialah nafi; kadang-kadang harus contoh «فَائِزٌ أُوْلُو الرَّشَدْ». Yang kedua menjadi mubtada\' dan sifat ini khabar jika sepadan dalam selain mufrad.',
        takeawayMalay:
          'Merangkumkan dua jenis mubtada\', kedudukan sifat bersama istifham/nafi, khilaf kebolehan tanpa sandaran, dan hukum tatabuq muthanna/jamak.',
      },
      {
        id: 'n10-alf-2',
        type: 'alfiyah',
        arabicText:
          'وَرَفَعُوْا مُبْتَدَأً بِالاِبْتِدَا * كَذَاكَ رَفْعُ خَبَرٍ بِالمُبْتَدَا\nوَالمُفْرَدُ الجَامِدُ فَارِغٌ، وَإِنْ * يُشْتَقَّ فَهُوَ ذُوْ ضَمِيْرٍ مُسْتَكِنْ\nوَأَبْرِزَنْهُ مُطْلَقًا حَيْثُ تَلَا * مَا لَيْسَ مَعْنَاهُ لَهُ مُحَصَّلَا\nوَأَخْبَرُوْا بِظَرْفٍ أَوْ بِحَرْفِ جَرْ * نَاوِيْنَ مَعْنَى «كَائِنٍ» أَوِ «اسْتَقَرْ»',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٩٧، ٢٠٣، ٢٠٥ وَ ٢٠٧',
        sourceMalay: 'Alfiyah Ibnu Malik · \'Amil, Khabar Jamid/Mushtaq, Ibraz al-Damir & Shibh Jumlah',
        malayTranslation:
          'Mereka merafa\'kan mubtada\' dengan Ibtida\' dan rafa\'nya khabar oleh mubtada\'. Khabar mufrad jamid kosong daripada damir, jika mushtaq ia mengandungi damir tersembunyi. Zahirkanlah damir itu secara mutlak apabila mengikut mubtada\' yang bukan pemilik makna sebenarnya. Mereka mengkhabarkan dengan zaraf atau huruf jarr dengan meniatkan makna «كَائِنٌ» atau «اسْتَقَرَّ».',
        takeawayMalay:
          'Menegaskan mazhab Sibawayh tentang \'amil, perbezaan jamid dan mushtaq, kewajipan ibraz al-damir di sisi Basrah, dan takdir muta\'allaq shibh jumlah.',
      },
      {
        id: 'n10-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَلَا يَجُوْزُ الاِبْتِدَا بِالنَّكِرَةْ * مَا لَمْ تُفِدْ، كَـ«عِنْدَ زَيْدٍ نَمِرَةْ»\n«وَهَلْ فَتًى فِيْكُمْ؟»، «فَمَا خِلٌّ لَنَا»، * «وَرَجُلٌ مِنَ الكِرَامِ عِنْدَنَا»\n«وَرَغْبَةٌ فِيْ الخَيْرِ خَيْرٌ»، «وَعَمَلْ * بِرٍّ يَزِيْنُ»، وَلْيُقَسْ مَا لَمْ يُقَلْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٢١٦',
        sourceMalay: 'Alfiyah Ibnu Malik · Enam Musawigh Asas Ibtida\' bil-Nakirah (m.s. 216)',
        malayTranslation:
          'Tidak harus memulakan ayat dengan nakirah selagi tidak memberi faedah, seperti enam contoh: «عِنْدَ زَيْدٍ نَمِرَةْ» (khabar zaraf terdahulu), «هَلْ فَتًى فِيْكُمْ؟» (istifham), «مَا خِلٌّ لَنَا» (nafi), «رَجُلٌ مِنَ الكِرَامِ عِنْدَنَا» (disifatkan), «رَغْبَةٌ فِيْ الخَيْرِ خَيْرٌ» (beramal), «عَمَلُ بِرٍّ يَزِيْنُ» (idafah); dan hendaklah dikiaskan contoh lain yang belum disebut.',
        takeawayMalay:
          'Menghimpunkan enam syarat asas memulakan ayat dengan isim nakirah serta kaedah induk bahawa apa sahaja yang memberi faedah boleh dikiaskan.',
      },
      {
        id: 'n10-alf-4',
        type: 'alfiyah',
        arabicText:
          'فَامْنَعْهُ حِيْنَ يَسْتَوِيْ الجُزْآنِ * عُرْفًا، وَنُكْرًا عَادِمَيْ بَيَانِ\nكَذَا إِذَا مَا الفِعْلُ كَانَ الخَبَرَا * أَوْ قُصِدَ اسْتِعْمَالُهُ مُنْحَصِرَا\nأَوْ كَانَ مُسْنَدًا لِذِيْ لَامِ ابْتِدَا * أَوْ لَازِمِ الصَّدْرِ، كَـ«مَنْ لِيْ مُنْجِدَا»',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٢٢٢',
        sourceMalay: 'Alfiyah Ibnu Malik · Lima Tempat Wajib Ta\'khir al-Khabar (m.s. 222)',
        malayTranslation:
          'Halanglah pendahuluan khabar apabila kedua-dua bahagian setaraf ma\'rifah atau nakirah tanpa petunjuk pembeza; begitu juga apabila fiil menjadi khabar (yang berdamir mustatir), atau dimaksudkan penggunaannya secara mahsur, atau disandarkan kepada kata berlam ibtida\', atau kata yang wajib di hadapan seperti «مَنْ لِيْ مُنْجِدَا».',
        takeawayMalay:
          'Merangkumkan lima kedudukan di mana Khabar haram mendahului Mubtada\' (termasuk pembetulan pada jenis fiil khabar).',
      },
      {
        id: 'n10-alf-5',
        type: 'alfiyah',
        arabicText:
          'وَنَحْوُ «عِنْدِيْ دِرْهَمٌ وَلِيْ وَطَرْ» * مُلْتَزَمٌ فِيْهِ تَقَدُّمْ\nكَذَا إِذَا عَادَ عَلَيْهِ مُضْمَرْ * مِمَّا بِهِ عَنْهُ مُبِيْنًا يُخْبَرْ\nكَذَا إِذَا يَسْتَوْجِبُ التَّصْدِيْرَا * كَـ«أَيْنَ مَنْ عَلِمْتَهُ نَصِيْرَا»\nوَخَبَرَ المَحْصُوْرِ قَدِّمْ أَبَدَا * كَـ«مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا»',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٢٢٥',
        sourceMalay: 'Alfiyah Ibnu Malik · Empat Tempat Wajib Taqdim al-Khabar (m.s. 225)',
        malayTranslation:
          'Contoh «عِنْدِيْ دِرْهَمٌ وَلِيْ وَطَرٌ» diwajibkan padanya taqdim khabar. Begitu juga apabila kembali kepada (sebahagian) khabar itu damir daripada mubtada\'; begitu juga apabila khabar berhak menduduki awal ayat seperti «أَيْنَ مَنْ عَلِمْتَهُ نَصِيْرًا»; dan khabar bagi mubtada\' yang mahsur hendaklah sentiasa didahulukan seperti «مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا».',
        takeawayMalay:
          'Empat kaedah wajib mendahulukan khabar ke atas mubtada\' secara lengkap.',
      },
      {
        id: 'n10-alf-6',
        type: 'alfiyah',
        arabicText:
          'وَبَعْدَ «لَوْلَا» غَالِبًا حَذْفُ الخَبَرْ * حَتْمٌ، وَفِيْ نَصِّ يَمِيْنٍ ذَا اسْتَقَرْ\nوَبَعْدَ وَاوٍ عَيَّنَتْ مَفْهُوْمَ «مَعْ» * كَمِثْلِ: «كُلُّ صَانِعٍ وَمَا صَنَعْ»\nوَقَبْلَ حَالٍ لَا يَكُوْنُ خَبَرَا * عَنِ الَّذِيْ خَبَرُهُ قَدْ أُضْمِرَا\nكَـ«ضَرْبِيَ العَبْدَ مُسِيْئًا» وَ«أَتَمْ * تَبْيِيْنِيَ الحَقَّ مَنُوْطًا بِالحِكَمْ»\nوَأَخْبَرُوْا بِاثْنَيْنِ أَوْ بِأَكْثَرَا * عَنْ وَاحِدٍ كَـ«هُمْ سُرَاةٌ شُعَرَا»',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٢٣٢ وَ ٢٣٦',
        sourceMalay: 'Alfiyah Ibnu Malik · Empat Tempat Wajib Hadhf al-Khabar & Ta\'addud al-Khabar',
        malayTranslation:
          'Selepas «لَوْلَا» kebiasaannya wajib membuang khabar; dan pada nass sumpah ia tetap wajib; dan selepas Waw yang menetapkan makna «bersama» seperti «كُلُّ صَانِعٍ وَمَا صَنَعْ»; dan sebelum Hal yang tidak layak jadi khabar kepada mubtada\' yang khabarnya disembunyikan seperti «ضَرْبِيَ العَبْدَ مُسِيْئًا» dan «أَتَمُّ تَبْيِيْنِيَ الحَقَّ مَنُوْطًا بِالحِكَمْ». Mereka juga mengkhabarkan dua khabar atau lebih bagi satu mubtada\' seperti «هُمْ سُرَاةٌ شُعَرَا».',
        takeawayMalay:
          'Menghimpunkan keempat-empat kedudukan wajib hazaf khabar serta dalil keharusan berbilang khabar tanpa huruf \'atf.',
      },
      {
        id: 'n10-quran-1',
        type: 'quran',
        arabicText:
          '﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ يَا إِبْرَاهِيْمُ﴾ ۞ ﴿وَلِبَاسُ التَّقْوَى ذٰلِكَ خَيْرٌ﴾ ۞ ﴿الحَاقَّةُ مَا الحَاقَّةُ﴾ ۞ ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ المَجِيْدُ﴾',
        sourceArabic: 'القُرْآنُ الكَرِيْمُ — م.س. ١٩٤، ١٩٩، ٢٠٠ وَ ٢٣٥',
        sourceMalay: 'Dalil Al-Quran · Wasf Sadda Masadda, Rabit Jumlah & Ta\'addud al-Khabar',
        malayTranslation:
          'Apakah engkau membenci tuhan-tuhanku wahai Ibrahim? (Maryam 19:46); Dan pakaian takwa itulah yang terbaik (al-A\'raf 7:26); Hari Kiamat, apakah Hari Kiamat itu? (al-Haqqah 69:1–2); Dan Dialah Yang Maha Pengampun, Maha Pengasih, Pemilik \'Arasy, Yang Maha Mulia (al-Buruj 85:14–15).',
        takeawayMalay:
          'Empat dalil al-Quran yang membuktikan: wajib wasf sebagai mubtada\' pada ﴿أَرَاغِبٌ أَنْتَ﴾, rabit isharah ﴿ذٰلِكَ﴾, rabit ulangan lafaz ﴿الحَاقَّةُ﴾, dan ta\'addud khabar tanpa \'atf.',
      },
      {
        id: 'n10-syahid-1',
        type: 'syahid',
        arabicText:
          'قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا وَقَدْ عَلِمَتْ * بِكُنْهِ ذٰلِكَ عَدْنَانٌ وَقَحْطَانُ\nبَنُوْنَا بَنُوْ أَبْنَائِنَا، وَبَنَاتُنَا * بَنُوْهُنَّ أَبْنَاءُ الرِّجَالِ الأَبَاعِدِ\nأَهَابُكِ إِجْلَالًا وَمَا بِكِ قُدْرَةٌ * عَلَيَّ وَلٰكِنْ مِلْءُ عَيْنٍ حَبِيْبُهَا\nهٰذَا بَتِّيْ مُقَيِّظٌ مُصَيِّفٌ مُشَتِّيْ',
        sourceArabic: 'شَوَاهِدُ الكِتَابِ — م.س. ٢٠٥، ٢٢٠، ٢٢٤ وَ ٢٣٥',
        sourceMalay: 'Empat Syahid Utama · Istitar Damir Kufah, Taqdim Qarinah, Wajib Taqdim & Ta\'addud',
        malayTranslation:
          '(1) Kaumkulah pembina puncak kemuliaan; (2) Anak-anak lelaki kami ialah anak kepada anak lelaki kami; (3) Aku menghormatimu sedangkan penuh pandangan mata ialah kekasihnya; (4) Ini jubah tebal saya yang melindungi musim panas, luruh, dan sejuk.',
        takeawayMalay:
          'Menghimpunkan empat syahid utama bab: hujah Kufah menyembunyikan damir apabila aman keliru («بَانُوْهَا»), taqdim khabar kerana qarinah tashbih («بَنُوْنَا»), wajib taqdim kerana damir («مِلْءُ عَيْنٍ حَبِيْبُهَا»), dan berbilang khabar tanpa \'atf.',
      },
    ],
    irabModels: [
      {
        id: 'n10-irab-1',
        titleMalay: 'Model I\'rab Kitab (1 & 2): أَمُحْسِنٌ أَبُوْكَ؟ · وَمَا بِكُمْ مِنْ نِعْمَةٍ فَمِنَ اللهِ (m.s. 239)',
        sentenceArabic: 'أَمُحْسِنٌ أَبُوْكَ؟ ۞ ﴿وَمَا بِكُمْ مِنْ نِعْمَةٍ فَمِنَ اللهِ﴾',
        contextMalay:
          'Dua model I\'rab rasmi pertama penutup kitab (m.s. 239): wasf bersama istifham (dua wajah harus) serta mubtada\' mawsul bersama fa\' pada khabarnya.',
        breakdown: [
          {
            wordArabic: 'أَمُحْسِنٌ أَبُوْكَ؟',
            analysisArabic: 'الهَمْزَةُ: حَرْفُ اسْتِفْهَامٍ مَبْنِيٌّ عَلَى الفَتْحِ لَا مَحَلَّ لَهُ. «مُحْسِنٌ»: مُبْتَدَأٌ مَرْفُوْعٌ بِالضَّمَّةِ الظَّاهِرَةِ، و«أَبُوْكَ»: فَاعِلٌ سَدَّ مَسَدَّ الخَبَرِ مَرْفُوْعٌ بِالوَاوِ لِأَنَّهُ مِنَ الأَسْمَاءِ السِّتَّةِ وَالكَافُ مُضَافٌ إِلَيْهِ. وَيَجُوْزُ أَنْ يَكُوْنَ «مُحْسِنٌ» خَبَرًا مُقَدَّمًا و«أَبُوْكَ» مُبْتَدَأً مُؤَخَّرًا لِتَطَابُقِهِمَا فِيْ الإِفْرَادِ.',
            analysisMalay: 'Hamzah istifham; مُحْسِنٌ mubtada\' dan أَبُوْكَ fa\'il sadda masadd al-khabar (marfu\' dengan Waw). Harus juga مُحْسِنٌ khabar muqaddam dan أَبُوْكَ mubtada\' mu\'akhkhar kerana kedua-duanya mufrad.',
          },
          {
            wordArabic: 'وَمَا بِكُمْ مِنْ نِعْمَةٍ فَمِنَ اللهِ',
            analysisArabic: '«مَا»: اسْمٌ مَوْصُوْلٌ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ (أَوْ شَرْطِيَّةٌ). «بِكُمْ»: جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِمَحْذُوْفٍ صِلَةُ المَوْصُوْلِ. «مِنْ نِعْمَةٍ»: بَيَانٌ لِـ«مَا» (جَارٌّ وَمَجْرُوْرٌ). «فَمِنَ اللهِ»: الفَاءُ وَاقِعَةٌ فِيْ الخَبَرِ لِشَبَهِ المَوْصُوْلِ بِالشَّرْطِ، و«مِنَ اللهِ» جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِمَحْذُوْفٍ خَبَرُ «مَا».',
            analysisMalay: 'مَا ism mawsul (mubtada\'); بِكُمْ bertakluk pada silah mahdhuf; مِنْ نِعْمَةٍ penerangan kepada مَا; Fa\' masuk pada khabar kerana mawsul menyerupai syarat, dan مِنْ اللهِ bertakluk pada khabar mahdhuf.',
          },
        ],
      },
      {
        id: 'n10-irab-2',
        titleMalay: 'Model I\'rab Kitab (3 & 4): لَعَمْرُكَ إِنَّهُمْ لَفِيْ سَكْرَتِهِمْ · خَيْرُ اقْتِرَابِيْ مِنَ المَوْلَى حَلِيْفَ رِضًا (m.s. 239)',
        sentenceArabic: '﴿لَعَمْرُكَ إِنَّهُمْ لَفِيْ سَكْرَتِهِمْ﴾ ۞ خَيْرُ اقْتِرَابِيْ مِنَ المَوْلَى حَلِيْفَ رِضًا',
        contextMalay:
          'Dua model I\'rab rasmi terakhir kitab (m.s. 239): wajib buang khabar pada nass sumpah («لَعَمْرُكَ») dan wajib buang khabar pada mudaf kepada masdar diikuti Hal sadda masadda («خَيْرُ اقْتِرَابِيْ... حَلِيْفَ رِضًا»).',
        breakdown: [
          {
            wordArabic: 'لَعَمْرُكَ إِنَّهُمْ لَفِيْ سَكْرَتِهِمْ',
            analysisArabic: '«لَعَمْرُكَ»: اللَّامُ لَامُ الاِبْتِدَاءِ، و«عَمْرُ» مُبْتَدَأٌ مَرْفُوْعٌ بِالضَّمَّةِ الظَّاهِرَةِ وَالكَافُ مُضَافٌ إِلَيْهِ، وَالخَبَرُ مَحْذُوْفٌ وُجُوْبًا تَقْدِيْرُهُ: قَسَمِيْ، لِكَوْنِ المُبْتَدَإِ نَصًّا فِيْ اليَمِيْنِ. وَجُمْلَةُ «إِنَّهُمْ لَفِيْ سَكْرَتِهِمْ» جَوَابُ القَسَمِ لَا مَحَلَّ لَهَا مِنَ الإِعْرَابِ.',
            analysisMalay: 'Lam ibtida\'; عَمْرُ mubtada\' marfu\' dengan dammah; khabarnya WAJIB digugurkan (takdir: قَسَمِيْ) kerana mubtada\' ialah kata sumpah khusus (nass fi al-yamin); ayat selepasnya jawap qasam.',
          },
          {
            wordArabic: 'خَيْرُ اقْتِرَابِيْ مِنَ المَوْلَى حَلِيْفَ رِضًا',
            analysisArabic: '«خَيْرُ»: مُبْتَدَأٌ مَرْفُوْعٌ بِالضَّمَّةِ. «اقْتِرَابِيْ»: مُضَافٌ إِلَيْهِ وَمُضَافٌ وَيَاءُ المُتَكَلِّمِ مُضَافٌ إِلَيْهِ مِنْ إِضَافَةِ المَصْدَرِ إِلَى فَاعِلِهِ. «مِنَ المَوْلَى»: مُتَعَلِّقٌ بِـ«اقْتِرَابِ». «حَلِيْفَ»: حَالٌ سَدَّتْ مَسَدَّ خَبَرِ المُبْتَدَإِ (وَرِضًا مُضَافٌ إِلَيْهِ)، وَصَاحِبُ الحَالِ ضَمِيْرٌ مُسْتَتِرٌ وَاقِعٌ فَاعِلًا لِفِعْلٍ مَحْذُوْفٍ وَهُوَ مَعَ فَاعِلِهِ الخَبَرُ، وَالتَّقْدِيْرُ: خَيْرُ اقْتِرَابِيْ مِنَ المَوْلَى إِذَا كَانَ حَلِيْفَ رِضًا.',
            analysisMalay: 'خَيْرُ mubtada\' (mudaf kepada masdar اقْتِرَابِ); حَلِيْفَ ialah Hal sadda masadd al-khabar; khabar sebenar wajib digugurkan dengan takdir «إِذَا كَانَ حَلِيْفَ رِضًا».',
          },
        ],
      },
      {
        id: 'n10-irab-3',
        titleMalay: 'Model I\'rab Syahid Pilihan: أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ · قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا (m.s. 194 & 205)',
        sentenceArabic: '﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ يَا إِبْرَاهِيْمُ﴾ ۞ قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا',
        contextMalay:
          'Dua syahid analisis penting bab: sebab wajibnya «رَاغِبٌ» sebagai mubtada\' bukan khabar muqaddam, serta hujah Kufah pada pembuangan damir mustatir apabila aman kekeliruan.',
        breakdown: [
          {
            wordArabic: 'أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ',
            analysisArabic: 'الهَمْزَةُ: لِلِاسْتِفْهَامِ. «رَاغِبٌ»: مُبْتَدَأٌ مَرْفُوْعٌ. «أَنْتَ»: ضَمِيْرٌ مُنْفَصِلٌ فَاعِلٌ لِـ«رَاغِبٌ» سَدَّ مَسَدَّ الخَبَرِ (وَيَتَعَيَّنُ هٰذَا الإِعْرَابُ لِأَنَّ «عَنْ آلِهَتِيْ» مُتَعَلِّقٌ بِـ«رَاغِبٌ»، وَلَوْ أُعْرِبَ «أَنْتَ» مُبْتَدَأً لَزِمَ الفَصْلُ بَيْنَ العَامِلِ وَمَعْمُوْلِهِ بِأَجْنَبِيٍّ).',
            analysisMalay: 'رَاغِبٌ mubtada\', أَنْتَ fa\'il sadda masadd al-khabar. Wajah ini wajib kerana «عَنْ آلِهَتِيْ» bertakluk pada رَاغِبٌ dan tidak boleh dipisah oleh mubtada\' asing.',
          },
          {
            wordArabic: 'قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا',
            analysisArabic: '«قَوْمِيْ»: مُبْتَدَأٌ أَوَّلُ وَيَاءُ المُتَكَلِّمِ مُضَافٌ إِلَيْهِ. «ذُرَا المَجْدِ»: مُبْتَدَأٌ ثَانٍ وَمُضَافٌ إِلَيْهِ. «بَانُوْهَا»: جَمْعُ «بَانٍ» خَبَرُ المُبْتَدَإِ الثَّانِيْ وَ«هَا» مُضَافٌ إِلَيْهِ، وَقَدْ جَرَى الخَبَرُ عَلَى غَيْرِ مَا هُوَ لَهُ (إِذِ البَانُوْنَ هُمُ القَوْمُ) وَلَمْ يَبْرُزِ الضَّمِيْرُ «هُمْ» لِأَمْنِ اللَّبْسِ عِنْدَ الكُوْفِيِّيْنَ.',
            analysisMalay: 'بَانُوْهَا berjalan atas bukan pemiliknya (pembina ialah القَوْم bukan ذُرَا المَجْدِ), namun damir «هُمْ» tidak dizahirkan kerana aman daripada kekeliruan menurut hujah Kufah.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'مَرْفُوْعٌ سَدَّ مَسَدَّ الخَبَرِ',
        transliteration: 'Marfu\' Sadda Masadd al-Khabar',
        meaningMalay: 'Fa\'il atau Na\'ib Fa\'il bagi kata sifat (wasf) selepas nafi/istifham yang mencukupkan ayat tanpa memerlukan khabar',
        note: 'Bukan khabar mahdhuf, tetapi wasf dan marfu\'nya berdiri sebagai jumlah sempurna.',
      },
      {
        termArabic: 'الاِبْتِدَاءُ (عَامِلٌ مَعْنَوِيٌّ)',
        transliteration: 'al-Ibtida\'',
        meaningMalay: 'Kesunyian kata nama daripada \'amil lafzi selain huruf jarr zaid/shabih bil-zaid yang merafa\'kan Mubtada\'',
        note: 'Mazhab Sibawayh & Jumhur: Ibtida\' merafa\'kan Mubtada\', dan Mubtada\' merafa\'kan Khabar.',
      },
      {
        termArabic: 'الرَّابِطُ فِيْ جُمْلَةِ الخَبَرِ',
        transliteration: 'al-Rabit',
        meaningMalay: 'Pengikat yang menghubungkan jumlah khabar dengan mubtada\' (damir, isharah, ulangan lafaz, atau umum)',
        note: 'Tidak diperlukan sekiranya jumlah khabar adalah makna mubtada\' itu sendiri (نُطْقِيْ اللهُ حَسْبِيْ).',
      },
      {
        termArabic: 'الخَبَرُ الجَارِيْ عَلَى غَيْرِ مَا هُوَ لَهُ',
        transliteration: 'al-Jari \'ala Ghayr ma Huwa Lah',
        meaningMalay: 'Khabar mushtaq yang secara makna menjadi sifat kepada mubtada\' pertama, bukan mubtada\' kedua di sisinya',
        note: 'Basrah & Ibnu Malik: wajib zahirkan damir mutlak («مُحَمَّدٌ خَالِدٌ ضَارِبُهُ هُوَ»); Kufah: hanya wajib jika takut keliru.',
      },
      {
        termArabic: 'المُتَعَلَّقُ المَحْذُوْفُ (كَائِنٌ / اسْتَقَرَّ)',
        transliteration: 'al-Muta\'allaq al-Mahdhuf',
        meaningMalay: 'Kata asal yang digugurkan wajib di hadapan zaraf atau jarr majrur apabila menjadi khabar/sifat/hal/silah',
        note: 'Al-Akhfash menakdirkan اسم فاعل «كَائِنٌ» (mufrad); Jumhur menakdirkan fiil «اسْتَقَرَّ» (jumlah).',
      },
      {
        termArabic: 'مُسَوِّغَاتُ الاِبْتِدَاءِ بِالنَّكِرَةِ',
        transliteration: 'Musawighat al-Ibtida\' bil-Nakirah',
        meaningMalay: 'Sebab-sebab yang menjadikan kata nama nakirah memberi faedah lalu sah dijadikan Mubtada\'',
        note: 'Ibnu Malik menyebut 6 musawigh teras; ulama menambah sehingga melebihi 25–30 sebab.',
      },
      {
        termArabic: 'الكَوْنُ المُطْلَقُ وَالكَوْنُ المُقَيَّدُ',
        transliteration: 'al-Kawn al-Mutlaq wal-Muqayyad',
        meaningMalay: 'Kewujudan mutlak (مَوْجُوْدٌ) vs keadaan khusus (مُحْسِنٌ/يُمْسِكُهُ) sebagai khabar selepas «لَوْلَا»',
        note: 'Kawn mutlak wajib buang khabar; Kawn muqayyad wajib disebut jika tiada dalil, harus jika ada dalil.',
      },
      {
        termArabic: 'تَعَدُّدُ الخَبَرِ',
        transliteration: 'Ta\'addud al-Khabar',
        meaningMalay: 'Satu Mubtada\' menerima dua atau lebih Khabar sama ada satu makna (حُلْوٌ حَامِضٌ) atau berbeza makna (شَاعِرٌ كَاتِبٌ حَكِيْمٌ)',
        note: 'Apabila satu makna haram \'atf secara ijma\'; apabila berbeza makna sah tanpa \'atf menurut Ibnu Malik & pendapat sahih.',
      },
    ],
    practicalReflection: {
      titleMalay: 'Panduan Pantas Menguasai Bab Mubtada\' & Khabar (Bab 10)',
      pointsMalay: [
        'Apabila menemui kata sifat selepas huruf/isim tanya atau nafi («أَمُحْسِنٌ أَبُوْكَ؟» / «أَنَاجِحٌ الطَّالِبَانِ؟»), semak bilangan dan ta\'alluq: jika sifat mufrad sedangkan marfu\'nya muthanna/jamak, sifat WAJIB menjadi mubtada\'; jika kedua-duanya muthanna/jamak, sifat WAJIB menjadi khabar muqaddam menurut bahasa masyhur.',
        'Bezakan antara dua susunan yang nampak serupa: «زَيْدٌ هِنْدٌ ضَارِبُهَا هُوَ» (mubtada\' kedua + sifat berjalan atas mubtada\' pertama: wajib zahirkan «هُوَ» di sisi Basrah) dengan «فِيْ الدَّارِ صَاحِبُهَا» (mubtada\' ada damir merujuk unsur khabar: khabar wajib didahulukan secara ijma\').',
        'Dalam ujian susunan dan hazaf, ingat dua pasangan wajib teras: selepas «لَوْلَا» pada kawn mutlak, sumpah khusus «لَعَمْرُكَ», Waw Ma\'iyyah «كُلُّ صَانِعٍ وَمَا صَنَعْ», dan masdar+hal «ضَرْبِيَ العَبْدَ مُسِيْئًا», khabarnya WAJIB digugurkan; manakala pada na\'at maqtu\', makhsus «نِعْمَ», «فِيْ ذِمَّتِيْ», dan «صَبْرٌ جَمِيْلٌ», mubtada\'nya WAJIB digugurkan.',
      ],
      actionPromptMalay:
        'Tentukan kedudukan I\'rab dan hukum susunan atau hazaf bagi: «أَنَاجِحُوْنَ المُجْتَهِدُوْنَ؟»، «أَكْبَرُ مِنْكَ سِنًّا أَكْثَرُ مِنْكَ تَجْرِبَةً»، «أَيْنَ بَيْتُكَ؟»، «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ»، dan «خَيْرُ اقْتِرَابِيْ مِنَ المَوْلَى حَلِيْفَ رِضًا».',
    },
    tutorPrompts: [
      'Apakah perbezaan antara tiga syarat Wasf Sadda Masadd al-Khabar serta khilaf Basrah, Kufah, dan Ibnu Malik apabila ia tidak didahului nafi atau istifham?',
      'Huraikan kesemua 5 tempat Khabar wajib diakhirkan dan 4 tempat Khabar wajib didahulukan beserta contoh dan sebab setiap satunya.',
      'Bilakah Mubtada\' dan Khabar wajib digugurkan, dan apakah perbezaan hukum «لَوْلَا» menurut ketiga-tiga mazhab nahu?',
    ],
  },
];

export const NAHU_UNIT4_EXERCISES: TextbookExercise[] = [
  {
    id: 'nahu-ex-10-1',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Soalan 1 & 2 (m.s. 237)',
    arabicQuestion:
      '١– عَرِّفِ المُبْتَدَأَ وَأَذْكُرْ أَقْسَامَهُ، مُمَثِّلًا لِكُلِّ قِسْمٍ مِنْهَا. ٢– قَدْ يَسْتَغْنِيْ المُبْتَدَأُ عَنِ الخَبَرِ، فَمَتَى؟ وَمَا شَرْطُ الوَصْفِ المُسْتَغْنِيْ بِمَرْفُوْعِهِ عَنِ الخَبَرِ؟',
    malayQuestion:
      '(1) Takrifkan Mubtada\' dan nyatakan pembahagiannya beserta contoh bagi setiap bahagian. (2) Bilakah Mubtada\' mencukupkan marfu\'nya tanpa khabar dan apakah syarat-syarat sifat tersebut?',
    modelAnswerArabic:
      '١– المُبْتَدَأُ: هُوَ الاِسْمُ المَرْفُوْعُ المُجَرَّدُ مِنَ العَوَامِلِ اللَّفْظِيَّةِ غَيْرِ الزَّائِدَةِ مُخْبَرًا عَنْهُ، أَوْ وَصْفًا رَافِعًا لِمُسْتَغْنًى بِهِ عَنِ الخَبَرِ. وَيَنْقَسِمُ قِسْمَيْنِ: (أ) مُبْتَدَأٌ لَهُ خَبَرٌ: «العِلْمُ نُوْرٌ» و﴿وَأَنْ تَصُوْمُوْا خَيْرٌ لَكُمْ﴾؛ (ب) مُبْتَدَأٌ لَهُ مَرْفُوْعٌ سَدَّ مَسَدَّ الخَبَرِ: «أَمُسَافِرٌ أَخَوَاكَ؟» و«مَا غَائِبٌ الشَّاهِدَانِ».\n٢– يَسْتَغْنِيْ المُبْتَدَأُ عَنِ الخَبَرِ إِذَا كَانَ وَصْفًا مُشْتَقًّا (كَاسْمِ الفَاعِلِ وَالمَفْعُوْلِ وَالصِّفَةِ المُشَبَّهَةِ) رَافِعًا لِفَاعِلٍ أَوْ نَائِبِ فَاعِلٍ بِثَلَاثَةِ شُرُوْطٍ: (١) أَنْ يَعْتَمِدَ عَلَى اسْتِفْهَامٍ أَوْ نَفْيٍ عِنْدَ البَصْرِيِّيْنَ (بِحَرْفٍ أَوْ فِعْلٍ أَوِ اسْمٍ)؛ (٢) أَنْ يَرْفَعَ اسْمًا ظَاهِرًا أَوْ ضَمِيْرًا مُنْفَصِلًا (لَا مُسْتَتِرًا)؛ (٣) أَنْ يَتِمَّ الكَلَامُ بِذٰلِكَ المَرْفُوْعِ.',
    modelAnswerMalay:
      '(1) Mubtada\' ialah kata nama marfu\' yang sunyi daripada \'amil lafzi bukan tambahan; ia terbahagi dua: Mubtada\' yang mempunyai Khabar («العِلْمُ نُوْرٌ») dan Mubtada\' berupa sifat yang marfu\'nya mencukupi tempat khabar («أَمُسَافِرٌ أَخَوَاكَ؟»).\n(2) Sifat mencukupi tempat khabar apabila memenuhi 3 syarat: bergantung pada nafi atau istifham (di sisi Basrah), merafa\'kan isim zahir atau damir munfasil (bukan mustatir), dan menyempurnakan makna ayat dengannya.',
    keyPoints: [
      'Takrif lengkap merangkumi isim sarih, mu\'awwal dan wasf sadda masadda',
      'Pembahagian dua kategori mubtada\' beserta contoh sahih',
      'Ketiga-tiga syarat wasf mustaghni beserta khilaf Basrah/Kufah/Ibnu Malik',
    ],
  },
  {
    id: 'nahu-ex-10-2',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Soalan 3 & 4 (m.s. 237)',
    arabicQuestion:
      '٣– لِلْوَصْفِ مَعَ مَرْفُوْعِهِ أَحْوَالٌ: فَمَتَى يَجِبُ فِيْ الوَصْفِ أَنْ يَكُوْنَ مُبْتَدَأً؟ وَمَتَى يَجِبُ أَنْ يَكُوْنَ خَبَرًا؟ وَمَتَى يَجُوْزُ الوَجْهَانِ؟ ٤– مَا مُسَوِّغَاتُ الاِبْتِدَاءِ بِالنَّكِرَةِ الَّتِيْ ذَكَرَهَا ابْنُ مَالِكٍ فِيْ أَلْفِيَّتِهِ وَأَهَمُّ المُسَوِّغَاتِ الأُخْرَى؟',
    malayQuestion:
      '(3) Bilakah Wasf bersama marfu\'nya WAJIB menjadi mubtada\', WAJIB menjadi khabar, dan HARUS kedua-dua wajah? (4) Apakah 6 musawigh Ibtida\' bil-Nakirah dalam Alfiyah serta musawigh lain yang ditambah ulama?',
    modelAnswerArabic:
      '٣– يَتَعَيَّنُ الوَصْفُ مُبْتَدَأً إِذَا كَانَ مُفْرَدًا وَالمَرْفُوْعُ مُثَنًّى أَوْ جَمْعًا («أَفَاهِمٌ المُجِدَّانِ؟») أَوْ تَطَابَقَا فِيْ الإِفْرَادِ مَعَ مَانِعٍ مِنْ تَقْدِيْمِ الخَبَرِ كَـ﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ﴾. وَيَجِبُ (عَلَى اللُّغَةِ المَشْهُوْرَةِ) كَوْنُهُ خَبَرًا مُقَدَّمًا إِذَا تَطَابَقَا فِيْ التَّثْنِيَةِ أَوِ الجَمْعِ («مَا حَاضِرَانِ المُحَمَّدَانِ»). وَيَجُوْزُ الوَجْهَانِ إِذَا تَطَابَقَا فِيْ الإِفْرَادِ بِلَا مَانِعٍ («أَحَاضِرٌ مُحَمَّدٌ؟»).\n٤– مُسَوِّغَاتُ ابْنِ مَالِكٍ السِّتَّةُ: تَقَدُّمُ الخَبَرِ الظَّرْفِ أَوِ الجَارِّ وَالمَجْرُوْرِ المُخْتَصِّ («عِنْدَ زَيْدٍ نَمِرَةٌ»)، التَّقَدُّمُ بِنَفْيٍ («مَا خِلٌّ لَنَا»)، أَوِ اسْتِفْهَامٍ («هَلْ فَتًى فِيْكُمْ؟»)، الوَصْفُ المُخَصِّصُ («رَجُلٌ مِنَ الكِرَامِ عِنْدَنَا»)، كَوْنُهَا عَامِلَةً («رَغْبَةٌ فِيْ الخَيْرِ خَيْرٌ»)، وَالإِضَافَةُ («عَمَلُ بِرٍّ يَزِيْنُ»). وَمِنْ أَهَمِّ البَقِيَّةِ: الشَّرْطُ وَالاِسْتِفْهَامُ، الجَوَابُ، العُمُوْمُ، التَّنْوِيْعُ، الدُّعَاءُ، التَّصْغِيْرُ، الحَصْرُ، صَدْرُ الحَالِ، العَطْفُ، بَعْدَ «لَوْلَا» وَفَاءِ الجَزَاءِ وَ«كَمْ» الخَبَرِيَّةِ، وَلَامُ الاِبْتِدَاءِ.',
    modelAnswerMalay:
      '(3) Wasf wajib mubtada\' jika ia mufrad dan marfu\'nya muthanna/jamak («أَفَاهِمٌ المُجِدَّانِ؟») atau mufrad+mufrad yang ada halangan («أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ»); wajib khabar muqaddam menurut bahasa masyhur jika sepadan dalam muthanna/jamak («مَا حَاضِرَانِ المُحَمَّدَانِ»); dan harus kedua-duanya jika sepadan dalam mufrad tanpa halangan.\n(4) Enam musawigh Alfiyah: khabar zaraf/jarr majrur mukhtas di hadapan, didahului nafi, didahului istifham, disifatkan sifat mukhassasah, nakirah beramal, dan mudaf; ditambah musawigh seperti doa, tasghir, tanwi\', jumlah hal, selepas لَوْلَا, dan sebagainya.',
    keyPoints: [
      'Tiga hukum tatabuq Wasf dan marfu\'nya beserta contoh ﴿أَرَاغِبٌ أَنْتَ﴾',
      'Enam musawigh asas dalam Alfiyah Ibnu Malik',
      'Musawigh tambahan seperti doa, hal, tanwi\', لَوْلَا, dan fa\' jaza\'',
    ],
  },
  {
    id: 'nahu-ex-10-3',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Soalan 5, 6 & 7 (m.s. 237)',
    arabicQuestion:
      '٥– مَتَى تَحْتَاجُ جُمْلَةُ الخَبَرِ إِلَى رَابِطٍ وَمَتَى لَا تَحْتَاجُ؟ وَمَا أَنْوَاعُ الرَّابِطِ؟ ٦– مَتَى يُفِيْدُ الإِخْبَارُ بِظَرْفِ الزَّمَانِ عَنِ الذَّاتِ؟ ٧– مَتَى يَجُوْزُ تَقْدِيْمُ الخَبَرِ وَمَا خِلَافُ البَصْرِيِّيْنَ وَالكُوْفِيِّيْنَ فِيْهِ؟',
    malayQuestion:
      '(5) Bilakah jumlah khabar perlu dan tidak perlu Rabit beserta jenis-jenisnya? (6) Bilakah zaraf zaman memberi faedah apabila mengkhabarkan tentang Dhat? (7) Nyatakan khilaf Basrah & Kufah tentang keharusan mendahulukan khabar.',
    modelAnswerArabic:
      '٥– تَحْتَاجُ إِلَى رَابِطٍ إِذَا لَمْ تَكُنْ نَفْسَ المُبْتَدَإِ فِيْ المَعْنَى، وَأَنْوَاعُهُ: الضَّمِيْرُ (الوَالِدُ فَضْلُهُ كَبِيْرٌ)، الإِشَارَةُ ﴿وَلِبَاسُ التَّقْوَى ذٰلِكَ خَيْرٌ﴾، إِعَادَةُ المُبْتَدَإِ بِلَفْظِهِ ﴿الحَاقَّةُ مَا الحَاقَّةُ﴾، وَالعُمُوْمُ (مُحَمَّدٌ نِعْمَ الرَّجُلُ). وَلَا تَحْتَاجُ إِلَى رَابِطٍ إِذَا كَانَتْ نَفْسَ المُبْتَدَإِ مَعْنًى: «نُطْقِيْ: اللهُ حَسْبِيْ».\n٦– يُفِيْدُ عِنْدَ ابْنِ مَالِكٍ بِثَلَاثَةٍ: تَخْصِيْصُ الظَّرْفِ (نَحْنُ فِيْ رَمَضَانَ / شَهْرٍ مُبَارَكٍ)، تَجَدُّدُ الذَّاتِ (الرُّطَبُ شَهْرَيْ رَبِيْعٍ)، أَوْ تَقْدِيْرُ مُضَافٍ (اليَوْمُ خَمْرٌ).\n٧– يَجُوْزُ التَّقْدِيْمُ عِنْدَ البَصْرِيِّيْنَ مُطْلَقًا إِذَا أُمِنَ اللَّبْسُ، وَالثَّابِتُ عَنِ الكُوْفِيِّيْنَ مَنْعُهُ فِيْ المُفْرَدِ وَالجُمْلَةِ وَجَوَازُهُ فِيْ الظَّرْفِ وَالجَارِّ وَالمَجْرُوْرِ؛ وَالرَّاجِحُ مَذْهَبُ البَصْرِيِّيْنَ لِوُرُوْدِ السَّمَاعِ كَـ«مَشْنُوْءٌ مَنْ يَشْنَؤُكَ» وَ«قَدْ ثَكِلَتْ أُمُّهُ مَنْ كُنْتَ وَاجِدَهُ».',
    modelAnswerMalay:
      '(5) Jumlah khabar perlukan Rabit jika maknanya bukan mubtada\' itu sendiri (melalui damir, isharah, ulangan lafaz, atau umum); dan tidak perlukan Rabit jika maknanya sama dengan mubtada\' («نُطْقِيْ: اللهُ حَسْبِيْ»).\n(6) Zaraf zaman memberi faedah bagi Dhat menurut Ibnu Malik dengan 3 cara: ditakhsis, Dhat bermusim, atau takdir mudaf ma\'na.\n(7) Basrah membenarkan taqdim secara mutlak apabila tiada bahaya kekeliruan (pendapat terpilih berdasarkan syair Arab), sedangkan Kufah melarang bagi mufrad dan jumlah serta membenarkan bagi zaraf/jarr majrur.',
    keyPoints: [
      'Empat jenis Rabit vs jumlah khabar sama makna mubtada\'',
      'Tiga syarat faedah zaraf zaman pada Dhat menurut Ibnu Malik vs penolakan Jumhur',
      'Hujah kemenangan Basrah berbanding Kufah dalam jawaz al-taqdim',
    ],
  },
  {
    id: 'nahu-ex-10-4',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Soalan 8 & 9 (m.s. 237)',
    arabicQuestion:
      '٨– اذْكُرْ مَوَاضِعَ تَقْدِيْمِ الخَبَرِ عَلَى المُبْتَدَإِ وُجُوْبًا مَعَ التَّمْثِيْلِ. ٩– مَا مَوَاضِعُ تَأْخِيْرِ الخَبَرِ عَلَى المُبْتَدَإِ وُجُوْبًا مُمَثِّلًا؟',
    malayQuestion:
      '(8) Nyatakan 4 tempat Khabar WAJIB didahulukan ke atas Mubtada\' beserta contoh. (9) Nyatakan 5 tempat Khabar WAJIB diakhirkan beserta contoh.',
    modelAnswerArabic:
      '٨– يَجِبُ تَقْدِيْمُ الخَبَرِ فِيْ أَرْبَعَةٍ: (١) المُبْتَدَأُ نَكِرَةٌ لَا مُسَوِّغَ لَهَا إِلَّا التَّقْدِيْمُ وَالخَبَرُ شِبْهُ جُمْلَةٍ: «عِنْدِيْ دِرْهَمٌ»؛ (٢) اتِّصَالُ المُبْتَدَإِ بِضَمِيْرٍ يَعُوْدُ عَلَى جُزْءٍ فِيْ الخَبَرِ: «فِيْ الدَّارِ صَاحِبُهَا»؛ (٣) الخَبَرُ مِمَّا لَهُ الصَّدَارَةُ: «أَيْنَ زَيْدٌ؟»؛ (٤) المُبْتَدَأُ مَحْصُوْرٌ: «إِنَّمَا فِيْ الدَّارِ مُحَمَّدٌ» و«مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا».\n٩– يَجِبُ تَأْخِيْرُ الخَبَرِ فِيْ خَمْسَةٍ: (١) اسْتِوَاءُ الجُزْأَيْنِ بِلَا قَرِيْنَةٍ: «مُحَمَّدٌ أَخُوْكَ»؛ (٢) كَوْنُ الخَبَرِ فِعْلًا رَافِعًا لِضَمِيْرٍ مُسْتَتِرٍ: «مُحَمَّدٌ سَافَرَ»؛ (٣) حَصْرُ الخَبَرِ: «إِنَّمَا شَوْقِيْ شَاعِرٌ» و﴿وَمَا مُحَمَّدٌ إِلَّا رَسُوْلٌ﴾؛ (٤) اقْتِرَانُ المُبْتَدَإِ بِلَامِ الاِبْتِدَاءِ: «لَأَنْتَ نَاجِحٌ»؛ (٥) كَوْنُ المُبْتَدَإِ لَهُ الصَّدَارَةُ: «مَنْ لِيْ مُنْجِدًا؟» و«مَنْ يَتُبْ يَغْفِرِ اللهُ لَهُ».',
    modelAnswerMalay:
      '(8) Empat tempat wajib taqdim khabar: mubtada\' nakirah tanpa musawigh selain khabar shibh jumlah («عِنْدِيْ دِرْهَمٌ»), mubtada\' ada damir kembali pada khabar («فِيْ الدَّارِ صَاحِبُهَا»), khabar berhak sadr kalam («أَيْنَ زَيْدٌ؟»), dan mubtada\' mahsur («مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا»).\n(9) Lima tempat wajib ta\'khir khabar: kedua-dua setaraf tanpa qarinah («مُحَمَّدٌ أَخُوْكَ»), khabar fiil berdamir mustatir («مُحَمَّدٌ سَافَرَ»), khabar mahsur (﴿وَمَا مُحَمَّدٌ إِلَّا رَسُوْلٌ﴾), mubtada\' berlam ibtida\' («لَأَنْتَ نَاجِحٌ»), dan mubtada\' berhak sadr kalam («مَنْ لِيْ مُنْجِدًا؟»).',
    keyPoints: [
      '4 tempat wajib mendahulukan khabar beserta contoh tepat',
      '5 tempat wajib mengakhirkan khabar beserta contoh tepat',
      'Menjelaskan pengecualian qarinah tashbih dan fiil merafa\'kan zahir',
    ],
  },
  {
    id: 'nahu-ex-10-5',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Soalan 10, 11 & 12 (m.s. 237)',
    arabicQuestion:
      '١٠– اذْكُرِ المَوَاضِعَ الَّتِيْ يُحْذَفُ فِيْهَا الخَبَرُ وُجُوْبًا. ١١– مَتَى يَجِبُ حَذْفُ المُبْتَدَإِ وُجُوْبًا؟ ١٢– مَتَى يَجُوْزُ حَذْفُهُمَا مَعًا؟ وَهَلْ يَجُوْزُ تَعَدُّدُ الخَبَرِ مَعَ إِعْرَابِ ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ﴾؟',
    malayQuestion:
      '(10) Nyatakan 4 tempat Khabar wajib dibuang. (11) Nyatakan 4 tempat Mubtada\' wajib dibuang. (12) Bilakah kedua-duanya boleh dibuang serentak, serta bagaimanakah hukum dan I\'rab ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ﴾ mengikut pendapat yang mengharuskan vs melarang Ta\'addud al-Khabar?',
    modelAnswerArabic:
      '١٠– يُحْذَفُ الخَبَرُ وُجُوْبًا فِيْ أَرْبَعَةٍ: بَعْدَ «لَوْلَا» فِيْ الكَوْنِ المُطْلَقِ («لَوْلَا مُحَمَّدٌ لَزُرْتُكَ»)، فِيْ نَصِّ اليَمِيْنِ («لَعَمْرُكَ لَأُسَاعِدَنَّ»)، بَعْدَ وَاوِ المَعِيَّةِ النَّصِّ («كُلُّ رَجُلٍ وَضَيْعَتُهُ»)، وَقَبْلَ حَالٍ سَدَّتْ مَسَدَّ الخَبَرِ وَلَا تَصْلُحُ خَبَرًا («ضَرْبِيَ العَبْدَ مُسِيْئًا»).\n١١– يُحْذَفُ المُبْتَدَأُ وُجُوْبًا فِيْ أَرْبَعَةٍ: النَّعْتُ المَقْطُوْعُ لِلرَّفْعِ («مَرَرْتُ بِمُحَمَّدٍ الكَرِيْمُ»)، مَخْصُوْصُ نِعْمَ/بِئْسَ المُؤَخَّرُ («نِعْمَ الرَّجُلُ خَالِدٌ»)، الخَبَرُ فِيْ القَسَمِ («فِيْ ذِمَّتِيْ لَأُطِيْعَنَّ»)، وَالمَصْدَرُ النَّائِبُ عَنْ فِعْلِهِ («صَبْرٌ جَمِيْلٌ»).\n١٢– يَجُوْزُ حَذْفُهُمَا مَعًا لِقَرِيْنَةٍ كَـ«نَعَمْ» وَ﴿وَاللَّائِيْ لَمْ يَحِضْنَ﴾. وَتَعَدُّدُ الخَبَرِ جَائِزٌ عَلَى الرَّأْيِ الصَّحِيْحِ، فَعَلَى رَأْيِ المُجَوِّزِ: «الغَفُوْرُ» خَبَرٌ أَوَّلُ و«الوَدُوْدُ» خَبَرٌ ثَانٍ و«ذُوْ العَرْشِ» خَبَرٌ ثَالِثٌ؛ وَعَلَى رَأْيِ المَانِعِ: كُلٌّ مِنْ «الوَدُوْدُ» وَ«ذُوْ» خَبَرٌ لِمُبْتَدَأٍ مَحْذُوْفٍ تَقْدِيْرُهُ: هُوَ الوَدُوْدُ وَهُوَ ذُوْ العَرْشِ.',
    modelAnswerMalay:
      '(10) Wajib buang khabar (4 tempat): selepas لَوْلَا (kawn mutlak), nass sumpah (لَعَمْرُكَ), selepas Waw Ma\'iyyah (كُلُّ رَجُلٍ وَضَيْعَتُهُ), dan masdar+hal (ضَرْبِيَ العَبْدَ مُسِيْئًا).\n(11) Wajib buang mubtada\' (4 tempat): na\'at maqtu\' marfu\', makhsus نِعْمَ/بِئْسَ mu\'akhkhar, sumpah فِيْ ذِمَّتِيْ, dan masdar marfu\' pengganti fiil (صَبْرٌ جَمِيْلٌ).\n(12) Boleh dibuang kedua-duanya apabila difahami daripada konteks («نَعَمْ»). Tentang ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ﴾: menurut pendapat yang mengharuskan Ta\'addud (Ibnu Malik), «الغَفُوْرُ»، «الوَدُوْدُ»، «ذُوْ العَرْشِ» ialah khabar 1, 2, dan 3; menurut pendapat yang melarang, setiap satunya menjadi khabar kepada mubtada\' mahdhuf («هُوَ»).',
    keyPoints: [
      'Empat tempat wajib buang khabar vs empat tempat wajib buang mubtada\'',
      'Contoh hazaf kedua-duanya (نَعَمْ & ﴿وَاللَّائِيْ لَمْ يَحِضْنَ﴾)',
      'Perbezaan I\'rab ﴿وَهُوَ الغَفُوْرُ الوَدُوْدُ ذُوْ العَرْشِ﴾ antara Mujawiz dan Mani\'',
    ],
  },
  {
    id: 'nahu-ex-10-6',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Tatbiq 1, 2 & 3 (m.s. 238)',
    arabicQuestion:
      '١– مَا مُسَوِّغُ الاِبْتِدَاءِ بِالنَّكِرَةِ فِيْ: ﴿لَيْلَةُ القَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ﴾، «فَقُلْ سَلَامٌ عَلَيْكُمْ»، ﴿وَيْلٌ لِلْمُطَفِّفِيْنَ﴾، ﴿طُوْبَى لَهُمْ وَحُسْنُ مَآبٍ﴾؟ ٢– بَيِّنِ الرَّابِطَ فِيْ: ﴿وَلِبَاسُ التَّقْوَى ذٰلِكَ خَيْرٌ﴾، ﴿فَأَصْحَابُ المَيْمَنَةِ مَا أَصْحَابُ المَيْمَنَةِ﴾، «القُطْنُ القِنْطَارُ بِثَلَاثِيْنَ جُنَيْهًا»، «مُحَمَّدٌ نِعْمَ الرَّجُلُ». ٣– لِمَاذَا لَا تَحْتَاجُ جُمْلَةُ الخَبَرِ إِلَى رَابِطٍ فِيْ ﴿قُلْ هُوَ اللهُ أَحَدٌ﴾ وَ«حَدِيْثِيْ: إِنَّكَ رَجُلٌ فَاضِلٌ»؟',
    malayQuestion:
      'Jawab Tatbiq 1–3 (m.s. 238): nyatakan musawigh nakirah (Tatbiq 1), jenis Rabit dalam jumlah khabar (Tatbiq 2), dan mengapa tidak perlu Rabit dalam Tatbiq 3.',
    modelAnswerArabic:
      '١– المُسَوِّغَاتُ: «لَيْلَةُ القَدْرِ» الإِضَافَةُ؛ «سَلَامٌ عَلَيْكُمْ» الدُّعَاءُ؛ «وَيْلٌ لِلْمُطَفِّفِيْنَ» الدُّعَاءُ؛ «طُوْبَى لَهُمْ» التَّنْوِيْنُ/الدُّعَاءُ، و«حُسْنُ مَآبٍ» الإِضَافَةُ وَالعَطْفُ عَلَى مَا يَسُوْغُ الاِبْتِدَاءُ بِهِ.\n٢– الرَّابِطُ: «ذٰلِكَ خَيْرٌ» الإِشَارَةُ إِلَى المُبْتَدَإِ؛ «مَا أَصْحَابُ المَيْمَنَةِ» إِعَادَةُ المُبْتَدَإِ بِلَفْظِهِ؛ «القِنْطَارُ بِثَلَاثِيْنَ» الضَّمِيْرُ المُقَدَّرُ (أَيِ القِنْطَارُ مِنْهُ)؛ «نِعْمَ الرَّجُلُ» العُمُوْمُ فِيْ «الرَّجُلُ».\n٣– لَا تَحْتَاجُ إِلَى رَابِطٍ لِأَنَّ جُمْلَةَ «اللهُ أَحَدٌ» هِيَ نَفْسُ ضَمِيْرِ الشَّأْنِ «هُوَ» فِيْ المَعْنَى، وَجُمْلَةَ «إِنَّكَ رَجُلٌ فَاضِلٌ» هِيَ نَفْسُ «حَدِيْثِيْ» فِيْ المَعْنَى.',
    modelAnswerMalay:
      '(1) Musawigh nakirah: «لَيْلَةُ القَدْرِ» kerana Idafah; «سَلَامٌ عَلَيْكُمْ» dan ﴿وَيْلٌ لِلْمُطَفِّفِيْنَ﴾ kerana Doa; «طُوْبَى» kerana Doa dan «حُسْنُ مَآبٍ» kerana Idafah serta di\'atafkan kepada kata yang sah menjadi mubtada\'.\n(2) Rabit: «ذٰلِكَ» = Isharah; «مَا أَصْحَابُ المَيْمَنَةِ» = ulangan lafaz mubtada\'; «القِنْطَارُ بِثَلَاثِيْنَ» = damir muqaddar («القِنْطَارُ مِنْهُ»); «نِعْمَ الرَّجُلُ» = makna umum pada «الرَّجُلُ».\n(3) Kedua-duanya tidak perlukan Rabit kerana jumlah khabar tersebut adalah makna mubtada\' itu sendiri (damir sha\'n «هُوَ» dan «حَدِيْثِيْ»).',
    keyPoints: [
      'Musawigh Idafah, Doa, dan \'Atf pada Tatbiq 1',
      'Kesemua 4 jenis Rabit terwakili dalam Tatbiq 2',
      'Konsep jumlah khabar sebagai makna mubtada\' sendiri pada damir sha\'n & «حَدِيْثِيْ»',
    ],
  },
  {
    id: 'nahu-ex-10-7',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Tatbiq 4, 5 & 6 (m.s. 238)',
    arabicQuestion:
      '٤– بَيِّنْ حُكْمَ التَّقْدِيْمِ وَالتَّأْخِيْرِ فِيْ: ﴿وَمَا مُحَمَّدٌ إِلَّا رَسُوْلٌ﴾، ﴿مَتَى نَصْرُ اللهِ﴾، «أَكْبَرُ مِنْكَ سِنًّا أَكْثَرُ مِنْكَ تَجْرِبَةً»، «أَيْنَ بَيْتُكَ؟»، «فِيْ المَصْنَعِ عُمَّالُهُ». ٥– بَيِّنِ المَحْذُوْفَ وَسَبَبَهُ فِيْ: ﴿وَيَقُوْلُوْنَ طَاعَةٌ﴾، «فَصَبْرٌ جَمِيْلٌ»، «إِكْرَامِيْ الطَّالِبَةَ مُهَذَّبَةً»، «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ»، ﴿أُكُلُهَا دَائِمٌ وَظِلُّهَا﴾، «أَعُوْذُ بِاللهِ مِنَ الشَّيْطَانِ الرَّجِيْمُ». ٦– لِمَاذَا جَازَ ذِكْرُ الخَبَرِ فِيْ «مُحَمَّدٌ وَعَلِيٌّ مُجْتَمِعَانِ» وَامْتَنَعَ فِيْ «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ»؟',
    malayQuestion:
      'Jawab Tatbiq 4–6 (m.s. 238): tentukan hukum taqdim/ta\'khir (Tatbiq 4), kenal pasti unsur yang digugurkan & sebabnya (Tatbiq 5), serta jelaskan perbezaan antara dua ayat dalam Tatbiq 6.',
    modelAnswerArabic:
      '٤– حُكْمُ الخَبَرِ: «إِلَّا رَسُوْلٌ» وَاجِبُ التَّأْخِيْرِ لِحَصْرِهِ؛ «أَكْبَرُ... أَكْثَرُ» وَاجِبُ التَّأْخِيْرِ لِاسْتِوَاءِ الجُزْأَيْنِ بِلَا قَرِيْنَةٍ؛ «مَتَى نَصْرُ اللهِ»، «أَيْنَ بَيْتُكَ؟»، و«فِيْ المَصْنَعِ عُمَّالُهُ» وَاجِبُ التَّقْدِيْمِ (لِلصَّدَارَةِ فِيْ الأَوَّلَيْنِ، وَلِعَوْدِ الضَّمِيْرِ عَلَى جُزْءٍ فِيْ الخَبَرِ فِيْ الثَّالِثِ).\n٥– المَحْذُوْفُ: «طَاعَةٌ» حُذِفَ المُبْتَدَأُ جَوَازًا (أَمْرُنَا طَاعَةٌ)؛ «فَصَبْرٌ جَمِيْلٌ» حُذِفَ المُبْتَدَأُ وُجُوْبًا (مَصْدَرٌ نَائِبٌ عَنْ فِعْلِهِ)؛ «إِكْرَامِيْ الطَّالِبَةَ مُهَذَّبَةً» وَ«أَكْثَرُ إِكْرَامِيْ الطَّالِبَ مُجْتَهِدًا» حُذِفَ الخَبَرُ وُجُوْبًا (حَالٌ سَدَّتْ مَسَدَّ الخَبَرِ لَا تَصْلُحُ خَبَرًا)؛ «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ» حُذِفَ الخَبَرُ وُجُوْبًا (بَعْدَ وَاوِ المَعِيَّةِ = مُقْتَرِنَانِ)؛ «وَظِلُّهَا» حُذِفَ الخَبَرُ جَوَازًا لِدَلَالَةِ مَا قَبْلَهُ (دَائِمٌ)؛ «الرَّجِيْمُ» حُذِفَ المُبْتَدَأُ وُجُوْبًا (نَعْتٌ مَقْطُوْعٌ لِلرَّفْعِ فِيْ الذَّمِّ = هُوَ الرَّجِيْمُ).\n٦– جَازَ ذِكْرُ «مُجْتَمِعَانِ» لِأَنَّ الوَاوَ لِمُجَرَّدِ التَّشْرِيْكِ فِيْ العَطْفِ وَلَيْسَتْ نَصًّا فِيْ المَعِيَّةِ، بِخِلَافِ «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ» فَإِنَّ الوَاوَ نَصٌّ فِيْ المَعِيَّةِ وَالمُصَاحَبَةِ.',
    modelAnswerMalay:
      '(4) Wajib ta\'khir: «إِلَّا رَسُوْلٌ» (khabar mahsur) dan «أَكْبَرُ مِنْكَ... أَكْثَرُ...» (setaraf tanpa qarinah); Wajib taqdim: «مَتَى» & «أَيْنَ» (sadr kalam) serta «فِيْ المَصْنَعِ عُمَّالُهُ» (mubtada\' ada damir kembali pada خَبَر).\n(5) Buang mubtada\' harus: «طَاعَةٌ» (أَمْرُنَا طَاعَةٌ); buang mubtada\' wajib: «فَصَبْرٌ جَمِيْلٌ» (masdar ganti fiil) & «الرَّجِيْمُ» (na\'at maqtu\' marfu\'); buang khabar wajib: «مُهَذَّبَةً» / «مُجْتَهِدًا» (hal sadda masadd khabar) & «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ» (Waw Ma\'iyyah); buang khabar harus: «وَظِلُّهَا» (takdir: دَائِمٌ).\n(6) «مُجْتَمِعَانِ» harus disebut kerana Waw sekadar berkongsi perbuatan (\'atf mutlak), tidak seperti Waw pada «كُلُّ شَيْخٍ وَطَرِيْقَتُهُ» yang menjadi nass makna Ma\'iyyah.',
    keyPoints: [
      'Analisis lengkap taqdim dan ta\'khir pada Tatbiq 4',
      'Membezakan hazaf wajib vs hazaf harus pada Tatbiq 5',
      'Beza Waw \'Atf mutlak vs Waw nass Ma\'iyyah pada Tatbiq 6',
    ],
  },
  {
    id: 'nahu-ex-10-8',
    subjectId: 'nahu',
    lessonId: 10,
    questionNumber: 'Bab 10 · Tatbiq 7 & Model I\'rab (m.s. 238–239)',
    arabicQuestion:
      'أَعْرِبْ مَا تَحْتَهُ خَطٌّ فِيْمَا يَأْتِيْ مَعَ بَيَانِ الأَوْجُهِ الجَائِزَةِ: ١– «أَنَاجِحٌ المُجْتَهِدَانِ» وَ«أَنَاجِحُوْنَ المُجْتَهِدُوْنَ»؛ ٢– «فَمَا بَاسِطٌ خَيْرًا وَلَا دَافِعٌ أَذًى * عَنِ النَّاسِ إِلَّا أَنْتُمْ آلَ دَارِمِ»؛ ٣– «الَّذِيْ يَصْبِرُ فَلَهُ الجَزَاءُ الأَوْفَى».',
    malayQuestion:
      'I\'rabkan perkataan penting berikut daripada Tatbiq 7 (m.s. 238) berserta wajah yang harus jika ada: «أَنَاجِحٌ المُجْتَهِدَانِ»، «أَنَاجِحُوْنَ المُجْتَهِدُوْنَ»، «فَمَا بَاسِطٌ... إِلَّا أَنْتُمْ»، dan «الَّذِيْ يَصْبِرُ فَلَهُ الجَزَاءُ الأَوْفَى».',
    modelAnswerArabic:
      '١– «أَنَاجِحٌ المُجْتَهِدَانِ»: الهَمْزَةُ لِلِاسْتِفْهَامِ، «نَاجِحٌ» مُبْتَدَأٌ مَرْفُوْعٌ، وَ«المُجْتَهِدَانِ» فَاعِلٌ سَدَّ مَسَدَّ الخَبَرِ مَرْفُوْعٌ بِالأَلِفِ (يَتَعَيَّنُ هٰذَا الوَجْهُ لِعَدَمِ التَّطَابُقِ). أَمَّا «أَنَاجِحُوْنَ المُجْتَهِدُوْنَ»: فَيَتَعَيَّنُ عَلَى اللُّغَةِ المَشْهُوْرَةِ كَوْنُ «نَاجِحُوْنَ» خَبَرًا مُقَدَّمًا و«المُجْتَهِدُوْنَ» مُبْتَدَأً مُؤَخَّرًا (وَيَجُوْزُ عَلَى لُغَةِ «أَكَلُوْنِيْ البَرَاغِيْثُ» كَوْنُهُ مُبْتَدَأً).\n٢– «فَمَا بَاسِطٌ خَيْرًا... إِلَّا أَنْتُمْ»: «مَا» نَافِيَةٌ، «بَاسِطٌ» مُبْتَدَأٌ مَرْفُوْعٌ، «خَيْرًا» مَفْعُوْلُهُ، و«أَنْتُمْ» ضَمِيْرٌ مُنْفَصِلٌ فَاعِلٌ سَدَّ مَسَدَّ الخَبَرِ (بَعْدَ النَّفْيِ وَقَدِ اعْتَمَدَ عَلَيْهِ).\n٣– «الَّذِيْ يَصْبِرُ فَلَهُ الجَزَاءُ الأَوْفَى»: «الَّذِيْ» اسْمٌ مَوْصُوْلٌ مُبْتَدَأٌ أَوَّلُ، «يَصْبِرُ» صِلَتُهُ، «فَلَهُ» الفَاءُ زَائِدَةٌ دَاخِلَةٌ عَلَى الخَبَرِ لِتَضَمُّنِ المَوْصُوْلِ مَعْنَى الشَّرْطِ، و«لَهُ» جَارٌّ وَمَجْرُوْرٌ خَبَرٌ مُقَدَّمٌ لِلْمُبْتَدَإِ الثَّانِيْ «الجَزَاءُ»، وَالجُمْلَةُ خَبَرُ «الَّذِيْ» (أَوْ «لَهُ» مُتَعَلِّقٌ بِـ«الجَزَاءُ» وَ«الجَزَاءُ» خَبَرٌ وَالرَّابِطُ الضَّمِيْرُ فِيْ «لَهُ»).',
    modelAnswerMalay:
      '(1) «أَنَاجِحٌ المُجْتَهِدَانِ»: «نَاجِحٌ» wajib mubtada\' dan «المُجْتَهِدَانِ» fa\'il sadda masadd al-khabar (tidak sepadan mufrad vs muthanna). «أَنَاجِحُوْنَ المُجْتَهِدُوْنَ»: wajib khabar muqaddam menurut bahasa masyhur dan harus mubtada\' pada dialek lemah «أَكَلُوْنِيْ البَرَاغِيْثُ».\n(2) «فَمَا بَاسِطٌ خَيْرًا... إِلَّا أَنْتُمْ»: «بَاسِطٌ» mubtada\', «خَيْرًا» maf\'ul bih, dan «أَنْتُمْ» damir munfasil fa\'il sadda masadd al-khabar.\n(3) «الَّذِيْ يَصْبِرُ فَلَهُ الجَزَاءُ الأَوْفَى»: «الَّذِيْ» mubtada\' (mempunyai makna syarat sehingga Fa\' masuk ke khabar), «لَهُ» khabar muqaddam kepada «الجَزَاءُ» (mubtada\' kedua), dan jumlah keduanya ialah khabar kepada «الَّذِيْ».',
    keyPoints: [
      'Beza I\'rab «أَنَاجِحٌ المُجْتَهِدَانِ» vs «أَنَاجِحُوْنَ المُجْتَهِدُوْنَ»',
      'Damir munfasil «أَنْتُمْ» sebagai fa\'il sadda masadd al-khabar selepas nafi',
      'Kemasukan Fa\' pada khabar mawsul bermakna syarat («الَّذِيْ يَصْبِرُ فَلَهُ»)',
    ],
  },
];

export const NAHU_UNIT4_FLASHCARDS: Flashcard[] = [
  {
    id: 'nahu-fc-10-1',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'قِسْمَا المُبْتَدَإِ وَشُرُوْطُ الوَصْفِ السَّادِّ مَسَدَّ الخَبَرِ',
    frontHintMalay: 'Tiga Syarat Wasf Mencukupkan Marfu\'nya Tanpa Khabar (m.s. 186–192)',
    backTitleMalay: 'Bergantung Nafi/Istifham · Zahir/Munfasil · Sempurna Makna',
    backExplanationMalay:
      'Mubtada\' terbahagi dua: ada khabar («العِلْمُ نُوْرٌ») dan wasf merafa\'kan marfu\' sadda masadd al-khabar («أَمُسَافِرٌ أَخَوَاكَ؟»). Syaratnya: bergantung pada nafi/istifham (Basrah), merafa\'kan isim zahir atau damir munfasil, dan menyempurnakan makna ayat.',
    dalilRef: 'وَأَوَّلٌ مُبْتَدَأٌ وَالثَّانِيْ * فَاعِلٌ أَغْنَى فِيْ «أَسَارٍ ذَانِ»؟',
  },
  {
    id: 'nahu-fc-10-2',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'تَطَابُقُ الوَصْفِ وَالعَامِلُ فِيْ المُبْتَدَإِ وَالخَبَرِ',
    frontHintMalay: 'Hukum Mufrad vs Muthanna/Jamak & Mazhab Sibawayh (m.s. 193–197)',
    backTitleMalay: '3 Keadaan Tatabuq & \'Amil Ma\'nawi vs Lafzi',
    backExplanationMalay:
      'Mufrad+Mufrad: harus 2 wajah (kecuali ﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ﴾ wajib mubtada\'); Muthanna/Jamak sepadan: wajib khabar muqaddam; Mufrad+Muthanna/Jamak: wajib mubtada\'. Sibawayh: Ibtida\' (\'amil ma\'nawi) merafa\'kan Mubtada\', dan Mubtada\' (\'amil lafzi) merafa\'kan Khabar.',
    dalilRef: 'وَرَفَعُوْا مُبْتَدَأً بِالاِبْتِدَا * كَذَاكَ رَفْعُ خَبَرٍ بِالمُبْتَدَا',
  },
  {
    id: 'nahu-fc-10-3',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'أَنْوَاعُ الرَّابِطِ فِيْ جُمْلَةِ الخَبَرِ',
    frontHintMalay: 'Bilakah Jumlah Khabar Perlukan Rabit? (m.s. 198–201)',
    backTitleMalay: '4 Jenis Rabit vs Sama Makna Mubtada\'',
    backExplanationMalay:
      'Jika jumlah khabar ialah makna mubtada\' itu sendiri («نُطْقِيْ: اللهُ حَسْبِيْ»), tiada Rabit diperlukan. Jika tidak, wajib ada Rabit: (1) Damir zahir/mustatir/muqaddar; (2) Isharah (﴿وَلِبَاسُ التَّقْوَى ذٰلِكَ خَيْرٌ﴾); (3) Ulang lafaz mubtada\' (﴿الحَاقَّةُ مَا الحَاقَّةُ﴾); (4) Makna umum («مُحَمَّدٌ نِعْمَ الرَّجُلُ»).',
    dalilRef: 'وَإِنْ تَكُنْ إِيَّاهُ مَعْنًى اكْتَفَى * بِهَا كَنُطْقِيْ: اللهُ حَسْبِيْ وَكَفَى',
  },
  {
    id: 'nahu-fc-10-4',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'إِبْرَازُ الضَّمِيْرِ وَاسْتِتَارُهُ فِيْ الخَبَرِ المُشْتَقِّ',
    frontHintMalay: 'Jara \'ala Man Huwa Lah vs Ghayr Ma Huwa Lah (m.s. 202–205)',
    backTitleMalay: 'Wajib Mustatir vs Wajib Zahir (Basrah) / Harus jika Aman (Kufah)',
    backExplanationMalay:
      'Khabar jamid kosong damir (kecuali ditakwil mushtaq di sisi Basrah). Khabar mushtaq jika berjalan atas pemilik hakikinya wajib mustatir; jika berjalan atas bukan pemiliknya («زَيْدٌ هِنْدٌ ضَارِبُهَا هُوَ»): Basrah & Ibnu Malik wajib zahirkan mutlak, manakala Kufah membenarkan mustatir jika aman kekeliruan («بَانُوْهَا»).',
    dalilRef: 'وَأَبْرِزَنْهُ مُطْلَقًا حَيْثُ تَلَا * مَا لَيْسَ مَعْنَاهُ لَهُ مُحَصَّلَا',
  },
  {
    id: 'nahu-fc-10-5',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'الإِخْبَارُ بِالظُّرُوْفِ وَمُسَوِّغَاتُ الاِبْتِدَاءِ بِالنَّكِرَةِ',
    frontHintMalay: 'Zaraf Zaman bagi Dhat & 6 Musawigh Teras Alfiyah (m.s. 208–216)',
    backTitleMalay: 'Syarat Faedah pada Zaraf Zaman & Nakirah',
    backExplanationMalay:
      'Zaraf Makan sah untuk Ma\'na & Dhat; Zaraf Zaman hanya untuk Ma\'na kecuali memberi faedah menurut Ibnu Malik (ditakhsis, bermusim, takdir mudaf). Nakirah sah menjadi Mubtada\' jika berfaedah: 6 asas Alfiyah ialah khabar mukhtas terdahulu, nafi, istifham, sifat mukhassasah, beramal, dan idafah.',
    dalilRef: 'وَلَا يَجُوْزُ الاِبْتِدَا بِالنَّكِرَةْ * مَا لَمْ تُفِدْ كَـ«عِنْدَ زَيْدٍ نَمِرَةْ»',
  },
  {
    id: 'nahu-fc-10-6',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'مَوَاضِعُ وُجُوْبِ تَأْخِيْرِ الخَبَرِ (٥ مَوَاضِعَ)',
    frontHintMalay: 'Bilakah Khabar HARAM Mendahului Mubtada\'? (m.s. 219–223)',
    backTitleMalay: 'Setaraf · Fiil Damir Mustatir · Mahsur · Lam Ibtida\' · Sadr Kalam',
    backExplanationMalay:
      '(1) Setaraf ma\'rifah/nakirah tanpa qarinah tashbih; (2) Khabar fiil berdamir mustatir («مُحَمَّدٌ سَافَرَ»); (3) Khabar mahsur dengan «إِنَّمَا»/«إِلَّا»; (4) Mubtada\' disertai Lam Ibtida\' («لَأَنْتَ نَاجِحٌ»); (5) Mubtada\' kata berhak sadr kalam (kata tanya, syarat, كَمْ khabariyyah, مَا ta\'ajjubiyyah).',
    dalilRef: 'فَامْنَعْهُ حِيْنَ يَسْتَوِيْ الجُزْآنِ * عُرْفًا وَنُكْرًا عَادِمَيْ بَيَانِ',
  },
  {
    id: 'nahu-fc-10-7',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'مَوَاضِعُ وُجُوْبِ تَقْدِيْمِ الخَبَرِ (٤ مَوَاضِعَ)',
    frontHintMalay: 'Bilakah Khabar WAJIB Mendahului Mubtada\'? (m.s. 223–225)',
    backTitleMalay: 'Nakirah Tiada Musawigh · Damir di Mubtada\' · Sadr · Hasr Mubtada\'',
    backExplanationMalay:
      '(1) Mubtada\' nakirah tiada musawigh lain dan khabar zaraf/jarr majrur («فِيْ الدَّارِ رَجُلٌ»); (2) Mubtada\' ada damir merujuk unsur khabar («فِيْ الدَّارِ صَاحِبُهَا»); (3) Khabar kata berhak sadr kalam («أَيْنَ مَنْ عَلِمْتَهُ نَصِيْرًا»); (4) Mubtada\' mahsur («مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا»).',
    dalilRef: 'وَخَبَرَ المَحْصُوْرِ قَدِّمْ أَبَدَا * كَـ«مَا لَنَا إِلَّا اتِّبَاعُ أَحْمَدَا»',
  },
  {
    id: 'nahu-fc-10-8',
    subjectId: 'nahu',
    lessonId: 10,
    frontArabic: 'حَذْفُ الخَبَرِ وَالمُبْتَدَإِ وُجُوْبًا وَتَعَدُّدُ الخَبَرِ',
    frontHintMalay: '4 Tempat Wajib Buang Khabar, 4 Wajib Buang Mubtada\' & Hukum Ta\'addud (m.s. 228–236)',
    backTitleMalay: 'Pasangan Wajib Hazaf & Berbilang Khabar',
    backExplanationMalay:
      'Wajib buang Khabar: selepas لَوْلَا (kawn mutlak), sumpah لَعَمْرُكَ, Waw Ma\'iyyah (كُلُّ صَانِعٍ وَمَا صَنَعْ), dan masdar+hal (ضَرْبِيَ العَبْدَ مُسِيْئًا). Wajib buang Mubtada\': na\'at maqtu\' marfu\', makhsus نِعْمَ/بِئْسَ, فِيْ ذِمَّتِيْ, dan صَبْرٌ جَمِيْلٌ. Ta\'addud tanpa \'atf harus secara mutlak menurut Ibnu Malik.',
    dalilRef: 'وَبَعْدَ لَوْلَا غَالِبًا حَذْفُ الخَبَرْ * حَتْمٌ، وَفِيْ نَصِّ يَمِيْنٍ ذَا اسْتَقَرْ',
  },
];

export const NAHU_UNIT4_QUIZZES: QuizQuestion[] = [
  {
    id: 'nahu-q-10-1',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Mengapakah kata «رَاغِبٌ» dalam firman Allah ﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ يَا إِبْرَاهِيْمُ﴾ wajib di-i\'rab sebagai Mubtada\' (dan «أَنْتَ» sebagai Fa\'il sadda masadd al-khabar), bukan Khabar Muqaddam?',
    questionArabic:
      'لِمَاذَا يَتَعَيَّنُ إِعْرَابُ «رَاغِبٌ» فِيْ ﴿أَرَاغِبٌ أَنْتَ عَنْ آلِهَتِيْ﴾ مُبْتَدَأً وَلَا يَجُوْزُ كَوْنُهُ خَبَرًا مُقَدَّمًا؟',
    options: [
      'Kerana «رَاغِبٌ» ialah bentuk jamak sedangkan «أَنْتَ» mufrad',
      'Kerana jarr majrur «عَنْ آلِهَتِيْ» ialah ma\'mul kepada «رَاغِبٌ»; jika «أَنْتَ» dijadikan mubtada\' akan berlaku pemisahan antara \'amil dan ma\'mul oleh kata asing',
      'Kerana «أَنْتَ» ialah damir muttasil yang tidak boleh menjadi mubtada\'',
      'Kerana kata sifat selepas hamzah istifham tidak pernah boleh menjadi khabar muqaddam',
    ],
    correctIndex: 1,
    explanationMalay:
      'Apabila «أَنْتَ» menjadi fa\'il bagi «رَاغِبٌ», ia bukan kata asing lalu tidak menghalang hubungan «رَاغِبٌ» dengan ma\'mulnya «عَنْ آلِهَتِيْ». Jika «أَنْتَ» dianggap mubtada\', ia menjadi asing daripada amal «رَاغِبٌ» lalu memisahkan \'amil daripada ma\'mulnya.',
  },
  {
    id: 'nahu-q-10-2',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Manakah antara ayat berikut yang BETUL dan WAJIB menjadikan kata sifat sebagai Khabar Muqaddam menurut bahasa Arab yang masyhur?',
    questionArabic:
      'أَيُّ الجُمَلِ التَّالِيَةِ صَحِيْحَةٌ وَيَتَعَيَّنُ فِيْهَا كَوْنُ الوَصْفِ خَبَرًا مُقَدَّمًا عَلَى اللُّغَةِ المَشْهُوْرَةِ؟',
    options: [
      'أَفَاهِمٌ المُجِدَّانِ؟',
      'أَحَاضِرَانِ مُحَمَّدٌ؟',
      'مَا حَاضِرَانِ المُحَمَّدَانِ وَمَا حَاضِرُوْنَ المُحَمَّدُوْنَ',
      'أَحَاضِرُوْنَ المُحَمَّدَانِ؟',
    ],
    correctIndex: 2,
    explanationMalay:
      'Apabila Wasf dan marfu\'nya sepadan dalam muthanna atau jamak («مَا حَاضِرَانِ المُحَمَّدَانِ»), menurut bahasa masyhur Wasf WAJIB di-i\'rab sebagai khabar muqaddam dan marfu\' selepasnya sebagai mubtada\' mu\'akhkhar.',
  },
  {
    id: 'nahu-q-10-3',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Apakah perbezaan antara pendapat Basrah (termasuk Ibnu Malik) dengan pendapat Kufah dalam ayat «زَيْدٌ هِنْدٌ ضَارِبُهَا هُوَ»?',
    questionArabic:
      'مَا الفَرْقُ بَيْنَ مَذْهَبِ البَصْرِيِّيْنَ وَمَذْهَبِ الكُوْفِيِّيْنَ فِيْ «زَيْدٌ هِنْدٌ ضَارِبُهَا هُوَ»؟',
    options: [
      'Basrah wajib menzahirkan damir «هُوَ» secara mutlak sama ada aman kekeliruan atau tidak; Kufah membolehkan sama ada zahir atau tersembunyi apabila aman kekeliruan',
      'Basrah mengharamkan damir «هُوَ» dizahirkan apabila aman kekeliruan; Kufah mewajibkannya',
      'Kedua-dua mazhab melarang pemakaian damir zahir dalam khabar mushtaq',
      'Basrah menganggap «ضَارِبُهَا» sebagai isim jamid yang kosong daripada damir',
    ],
    correctIndex: 0,
    explanationMalay:
      'Khabar «ضَارِبُهَا» berjalan atas bukan pemiliknya (yang memukul ialah Zaid, bukan Hind). Basrah dan Ibnu Malik mewajibkan penzahiran damir («هُوَ») secara mutlak baik aman kekeliruan atau tidak; Kufah hanya mewajibkannya ketika takut keliru dan membolehkan mustatir ketika aman kekeliruan seperti bait «قَوْمِيْ ذُرَا المَجْدِ بَانُوْهَا».',
  },
  {
    id: 'nahu-q-10-4',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Mengapakah tidak boleh memulakan ayat dengan bentuk «عِنْدَ رَجُلٍ ثَوْبٌ» atau «فِيْ حُجْرَةٍ فَتَاةٌ», sedangkan «عِنْدَ زَيْدٍ نَمِرَةٌ» dan «فِيْ الدَّارِ رَجُلٌ» dibenarkan?',
    questionArabic:
      'لِمَاذَا يَمْتَنِعُ «عِنْدَ رَجُلٍ ثَوْبٌ» وَ«فِيْ حُجْرَةٍ فَتَاةٌ» بَيْنَمَا يَجُوْزُ «عِنْدَ زَيْدٍ نَمِرَةٌ» وَ«فِيْ الدَّارِ رَجُلٌ»؟',
    options: [
      'Kerana «ثَوْبٌ» dan «فَتَاةٌ» ialah kata jamak bukan mufrad',
      'Kerana syarat khabar zaraf/jarr majrur yang didahulukan sebagai musawigh nakirah ialah ia mesti *mukhtas* (di-idafahkan kepada ma\'rifah atau majrur dengan ma\'rifah), bukan nakirah semata-mata',
      'Kerana zaraf makan tidak boleh menjadi khabar bagi dhat',
      'Kerana «نَمِرَةٌ» dan «رَجُلٌ» ialah isim ma\'rifah yang tidak perlukan musawigh',
    ],
    correctIndex: 1,
    explanationMalay:
      'Untuk mengharuskan ibtida\' bil-nakirah dengan mendahulukan khabar zaraf atau jarr majrur, khabar tersebut mesti mukhtas (berpaut kepada kata yang layak menjadi mubtada\' seperti «زَيْدٍ» dan «الدَّارِ»), bukan nakirah biasa seperti «رَجُلٍ» dan «حُجْرَةٍ».',
  },
  {
    id: 'nahu-q-10-5',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Dalam ayat «فِيْ الدَّارِ صَاحِبُهَا» dan bait «وَلٰكِنْ مِلْءُ عَيْنٍ حَبِيْبُهَا», mengapakah Khabar WAJIB didahulukan sedangkan dalam «ضَرَبَ غُلَامُهُ زَيْدًا» ia diharuskan?',
    questionArabic:
      'لِمَاذَا يَجِبُ تَقْدِيْمُ الخَبَرِ فِيْ «فِيْ الدَّارِ صَاحِبُهَا» وَيَجُوْزُ نَحْوُ «ضَرَبَ غُلَامُهُ زَيْدًا»؟',
    options: [
      'Kerana dalam «فِيْ الدَّارِ صَاحِبُهَا», amil bagi mubtada\' (Ibtida\') dan amil bagi tempat rujuk damir (harf jarr فِيْ) berbeza, maka jika dibelakangkan kembalinya damir pada kata terkemudian lafaz & kedudukan terlarang secara ijma\'',
      'Kerana «صَاحِبُهَا» ialah isim nakirah yang tidak boleh didahulukan',
      'Kerana «فِيْ الدَّارِ» ialah kata tanya yang berhak di hadapan ayat',
      'Kerana «ضَرَبَ غُلَامُهُ زَيْدًا» juga haram secara ijma\' di sisi Basrah',
    ],
    correctIndex: 0,
    explanationMalay:
      'Dalam «ضَرَبَ غُلَامُهُ زَيْدًا», fa\'il dan maf\'ul berkongsi satu \'amil iaitu fiil «ضَرَبَ»; sebaliknya dalam «صَاحِبُهَا فِيْ الدَّارِ», \'amil mubtada\' (Ibtida\') berbeza dengan \'amil «الدَّارِ» (huruf jarr «فِيْ»), lalu terlarang secara ijma\' mengemudiankan khabar.',
  },
  {
    id: 'nahu-q-10-6',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Manakah antara situasi berikut Khabar WAJIB diakhirkan (*Wujub al-Ta\'khir*) walaupun terdapat contoh syair shadh yang mendahulukannya?',
    questionArabic:
      'فِيْ أَيِّ مَوْضِعٍ يَجِبُ تَأْخِيْرُ الخَبَرِ عَلَى المُبْتَدَإِ رَغْمَ وُرُوْدِ بَعْضِ الشَّوَاهِدِ الشَّاذَّةِ؟',
    options: [
      'Apabila mubtada\' disertai Lam Ibtida\' («لَأَنْتَ نَاجِحٌ») atau khabar mahsur dengan «إِلَّا» (﴿وَمَا مُحَمَّدٌ إِلَّا رَسُوْلٌ﴾)',
      'Apabila khabar berbentuk jumlah ismiyyah yang ada damir («هَشَّامٌ أَخْلَاقُهُ كَرِيْمَةٌ»)',
      'Apabila dua kata ma\'rifah disatukan dengan qarinah tashbih («بَنُوْنَا بَنُوْ أَبْنَائِنَا»)',
      'Apabila khabar fiil merafa\'kan isim zahir («مُحَمَّدٌ سَافَرَ أَبُوْهُ»)',
    ],
    correctIndex: 0,
    explanationMalay:
      'Apabila mubtada\' berlam ibtida\' («خَالِيْ لَأَنْتَ») atau khabar mahsur dengan «إِلَّا» («هَلْ إِلَّا عَلَيْكَ المُعَوَّلُ»), khabar WAJIB diakhirkan dan pendahuluannya dalam dua syair tersebut dihukum shadh. Tiga pilihan lain diharuskan taqdimnya.',
  },
  {
    id: 'nahu-q-10-7',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Menurut mazhab ketiga yang paling sahih tentang khabar selepas «لَوْلَا», bilakah khabar wajib disebut, bilakah wajib dibuang, dan bilakah harus kedua-duanya?',
    questionArabic:
      'مَا التَّفْصِيْلُ الأَصَحُّ فِيْ حُكْمِ الخَبَرِ بَعْدَ «لَوْلَا»؟',
    options: [
      'Wajib disebut dalam kawn mutlak; wajib dibuang dalam kawn muqayyad tanpa dalil',
      'Wajib dibuang jika kawn mutlak (مَوْجُوْدٌ); wajib disebut jika kawn muqayyad tanpa dalil («لَوْلَا زَيْدٌ مُحْسِنٌ مَا زُرْتُهُ»); dan harus kedua-duanya jika kawn muqayyad ada dalil («فَلَوْلَا الغِمْدُ يُمْسِكُهُ»)',
      'Wajib dibuang selalu tanpa pengecualian walaupun kawn muqayyad',
      'Harus disebut atau dibuang dalam semua keadaan secara mutlak',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kaedah terpilih membezakan *kawn mutlak* (kewujudan am = wajib dibuang seperti «لَوْلَا مُحَمَّدٌ لَزُرْتُكَ») daripada *kawn muqayyad* (keadaan khusus seperti ihsan atau memegang): jika tiada dalil wajib disebut agar difahami, dan jika ada dalil harus kedua-duanya.',
  },
  {
    id: 'nahu-q-10-8',
    subjectId: 'nahu',
    lessonId: 10,
    questionMalay:
      'Mengenai Ta\'addud al-Khabar, apakah hukum menggabungkan «و» \'atf dalam ungkapan «الرُّمَّانُ حُلْوٌ حَامِضٌ» (bermakna kelat) berbanding «أَصْدِقَائِيْ شَاعِرٌ وَخَطِيْبٌ»?',
    questionArabic:
      'مَا حُكْمُ العَطْفِ فِيْ تَعَدُّدِ الخَبَرِ فِيْ: «الرُّمَّانُ حُلْوٌ حَامِضٌ» وَ«أَصْدِقَائِيْ شَاعِرٌ وَخَطِيْبٌ»؟',
    options: [
      'Wajib \'atf dalam kedua-duanya secara ijma\'',
      'Haram \'atf secara ijma\' dalam «حُلْوٌ حَامِضٌ» (berbilang lafaz dengan satu makna: kelat), sedangkan pada «أَصْدِقَائِيْ شَاعِرٌ وَخَطِيْبٌ» wajib \'atf kerana mubtada\'nya berbilang individu',
      'Haram \'atf dalam kedua-duanya menurut Ibnu Malik',
      'Harus \'atf atau meninggalkannya pada «حُلْوٌ حَامِضٌ»',
    ],
    correctIndex: 1,
    explanationMalay:
      'Dalam «الرُّمَّانُ حُلْوٌ حَامِضٌ», kedua-dua sifat bergabung melahirkan satu makna sahaja iaitu kelat/masam-manis, maka haram di\'atafkan secara ijma\'. Sebaliknya dalam «أَصْدِقَائِيْ شَاعِرٌ وَخَطِيْبٌ», mubtada\' adalah jamak merangkumi sahabat berbeza lalu wajib \'atf.',
  },
];
