import type {
  Flashcard,
  Lesson,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';
import { NAHU_BOOK_METADATA } from './nahuMetadata';

export const NAHU_UNIT3_LESSONS: Lesson[] = [
  {
    id: 5,
    subjectId: 'nahu',
    numberLabel: '05',
    arabicTitle: 'النَّكِرَةُ وَالمَعْرِفَةُ — الضَّمِيْرُ وَنُوْنُ الوِقَايَةِ',
    malayTitle: 'Nakirah & Ma\'rifah: Damir & Nun al-Wiqayah',
    category: 'maarif',
    pageRange: 'm.s. 83–117',
    pdfPages: 'hlm. 124–158 (PDF songsang)',
    startBookPage: 83,
    summaryMalay:
      'Memulakan Unit 3 (Al-Nakirah wal-Ma\'arif) dengan takrif Nakirah dan enam kategori Ma\'rifah; pembahagian Damir Bariz (Muttasil & Munfasil) serta Damir Mustatir (Wajib & Ja\'iz); hukum ittisal, infisal, dan tertib antara dua damir beserta khilaf Ibnu Malik dengan Sibawayh; serta hukum lengkap Nun al-Wiqayah bersama fiil, huruf nasikh/jarr, dan tiga isim khas (لَدُنْ، قَدْ، قَطْ).',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 3 Kitab Taudhih al-Nahwi (m.s. 83–117): perbahasan menyeluruh tentang al-Nakirah, al-Ma\'arif, al-Damir, dan Nun al-Wiqayah menurut Syarah Ibnu Aqil.',
    subtopics: [
      {
        titleArabic: 'النَّكِرَةُ وَالمَعْرِفَةُ',
        titleMalay: 'Nakirah & 6 Jenis Ma\'rifah',
        bookPage: 83,
      },
      {
        titleArabic: 'الضَّمِيْرُ: المُتَّصِلُ وَالمُنْفَصِلُ وَالمُسْتَتِرُ',
        titleMalay: 'Damir Muttasil, Munfasil & Mustatir',
        bookPage: 85,
      },
      {
        titleArabic: 'اتِّصَالُ الضَّمِيْرِ بِعَامِلِهِ وَانْفِصَالُهُ',
        titleMalay: 'Hukum Ittisal, Infisal & Tertib Damir',
        bookPage: 95,
      },
      {
        titleArabic: 'نُوْنُ الوِقَايَةِ قَبْلَ يَاءِ المُتَكَلِّمِ + تَطْبِيْقٌ وَإِعْرَابٌ',
        titleMalay: 'Nun al-Wiqayah & Model I\'rab',
        bookPage: 106,
      },
    ],
    sections: [
      {
        id: 'n5-nakirah-marifah',
        headingArabic: 'النَّكِرَةُ وَالمَعْرِفَةُ وَأَقْسَامُهَا السِّتَّةُ',
        headingMalay: '1. Takrif Nakirah & Enam Jenis Ma\'rifah (m.s. 83–84)',
        arabicParagraphs: [
          'يَنْقَسِمُ الاِسْمُ إِلَى قِسْمَيْنِ: ١– نَكِرَةٌ، ٢– مَعْرِفَةٌ. فَالنَّكِرَةُ: كُلُّ اسْمٍ يَقْبَلُ «أَلْ» وَتُؤَثِّرُ فِيْهِ التَّعْرِيْفَ، أَوْ يَقَعُ مَوْقِعَ مَا يَقْبَلُ «أَلْ». فَمِثَالُ مَا يَقْبَلُ «أَلْ» وَتُؤَثِّرُ فِيْهِ التَّعْرِيْفَ: رَجُلٌ، وَتِلْمِيْذٌ، وَزَهْرَةٌ (فَتَقُوْلُ: الرَّجُلُ، وَالتِّلْمِيْذُ، وَالزَّهْرَةُ). وَاشْتَرَطْنَا أَنْ تَكُوْنَ مُؤَثِّرَةً احْتِرَازًا عَمَّا يَقْبَلُ «أَلْ» وَلَا تُؤَثِّرُ فِيْهِ التَّعْرِيْفَ مِثْلُ: عَبَّاسٍ، وَحَسَنٍ، وَحُسَيْنٍ؛ فَلَيْسَ كُلٌّ مِنْهَا نَكِرَةً لِأَنَّهُ مَعْرِفَةٌ قَبْلَ دُخُوْلِ «أَلْ».',
          'وَمِثَالُ مَا يَقَعُ مَوْقِعَ مَا يَقْبَلُ «أَلْ»: كَلِمَةُ «ذُوْ» الَّتِيْ بِمَعْنَى صَاحِبٍ، مِثْلُ: جَاءَنِيْ ذُوْ فَضْلٍ؛ فَـ«ذُوْ» فِيْ هٰذَا المِثَالِ نَكِرَةٌ وَإِنْ كَانَتْ لَا تَقْبَلُ «أَلْ»، لِأَنَّهَا وَقَعَتْ مَوْقِعَ «صَاحِبٍ»، وَ«صَاحِبٌ» يَقْبَلُ «أَلْ» فَتَقُوْلُ: الصَّاحِبُ.',
          'أَمَّا المَعْرِفَةُ: فَهِيَ غَيْرُ النَّكِرَةِ، أَيِ الاِسْمُ المَوْضُوْعُ لِيُسْتَعْمَلَ فِيْ شَيْءٍ بِعَيْنِهِ، وَهِيَ سِتَّةُ أَقْسَامٍ: ١– الضَّمِيْرُ (أَنَا، أَنْتَ، هِيَ)، ٢– اسْمُ الإِشَارَةِ (ذَا، ذِيْ)، ٣– العَلَمُ (خَالِدٌ، هِنْدٌ)، ٤– المُحَلَّى بِالأَلِفِ وَاللَّامِ (الرَّجُلُ، الجَمَلُ، الزَّهْرَةُ)، ٥– المَوْصُوْلُ (الَّذِيْ، الَّتِيْ)، ٦– المُضَافُ إِلَى وَاحِدٍ مِمَّا ذُكِرَ (ابْنِيْ، كِتَابُ هٰذَا الطَّالِبِ، خَادِمُ هِنْدٍ، زَهْرَةُ البَنَفْسَجِ، كِتَابُ الَّذِيْ حَضَرَ).',
          'وَمِنْ حُكْمِ الجُمْلَةِ وَشِبْهِ الجُمْلَةِ فِيْ المَعْرِفَةِ وَالنَّكِرَةِ: أَنَّ الجُمْلَةَ سَوَاءٌ كَانَتْ فِعْلِيَّةً أَوِ اسْمِيَّةً فِيْ حُكْمِ النَّكِرَةِ، وَلِذَا قَالُوْا إِنَّ الجُمْلَةَ إِذَا وَقَعَتْ بَعْدَ نَكِرَةٍ أُعْرِبَتْ صِفَةً (رَأَيْتُ رَجُلًا يَضْحَكُ أَوْ وَجْهُهُ مُشْرِقٌ)، وَإِنْ وَقَعَتْ بَعْدَ مَعْرِفَةٍ أُعْرِبَتْ حَالًا (رَأَيْتُ مُحَمَّدًا يَضْحَكُ أَوْ وَجْهُهُ مُشْرِقٌ)، وَكَذٰلِكَ الشَّأْنُ فِيْ شِبْهِ الجُمْلَةِ.',
        ],
        malayParagraphs: [
          'Kata nama (Isim) terbahagi kepada dua: Nakirah dan Ma\'rifah. Nakirah ialah setiap isim yang menerima «أَلْ» dan «أَلْ» tersebut memberi kesan penetapan (ta\'rif) kepadanya, atau kata yang menempati kedudukan kata yang menerima «أَلْ». Contoh yang menerima «أَلْ» secara berkesan ialah رَجُلٌ, تِلْمِيْذٌ, dan زَهْرَةٌ (menjadi الرَّجُلُ، التِّلْمِيْذُ، الزَّهْرَةُ). Syarat «memberi kesan ta\'rif» mengecualikan kata nama khas seperti عَبَّاسٌ, حَسَنٌ, dan حُسَيْنٌ kerana walaupun ia boleh dimasuki «أَلْ» (العَبَّاسُ), kata-kata itu sudah pun Ma\'rifah sebelum dimasuki «أَلْ».',
          'Contoh kata yang menempati kedudukan kata yang menerima «أَلْ» ialah kata «ذُوْ» yang bermakna pemilik (صَاحِبٌ) seperti dalam ayat: جَاءَنِيْ ذُوْ فَضْلٍ. Walaupun «ذُوْ» tidak boleh dimasuki «أَلْ», ia tetap dikira Nakirah kerana menggantikan tempat «صَاحِبٌ» yang menerima «أَلْ» (الصَّاحِبُ).',
          'Ma\'rifah pula ialah lawan kepada Nakirah, iaitu kata nama yang ditetapkan untuk merujuk sesuatu perkara yang tertentu, dan ia terbahagi kepada enam jenis: (1) Al-Damir (أَنَا، أَنْتَ، هِيَ), (2) Ism al-Isharah (ذَا، ذِيْ), (3) Al-\'Alam (خَالِدٌ، هِنْدٌ), (4) Al-Muhalla bi-Al (الرَّجُلُ، الجَمَلُ، الزَّهْرَةُ), (5) Al-Mawsul (الَّذِيْ، الَّتِيْ), dan (6) Al-Mudaf kepada salah satu daripada lima jenis di atas (ابْنِيْ، كِتَابُ هٰذَا الطَّالِبِ، خَادِمُ هِنْدٍ، زَهْرَةُ البَنَفْسَجِ، كِتَابُ الَّذِيْ حَضَرَ).',
          'Nota penting pengarang (m.s. 84): Ayat (jumlah fi\'liyyah atau ismiyyah) serta shibh jumlah dikira setaraf dengan hukum Nakirah; justeru jika ia terletak selepas isim Nakirah ia di-i\'rab-kan sebagai sifat (رَأَيْتُ رَجُلًا يَضْحَكُ), manakala jika selepas isim Ma\'rifah ia di-i\'rab-kan sebagai hal (رَأَيْتُ مُحَمَّدًا يَضْحَكُ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 83–84.',
      },
      {
        id: 'n5-damir-bariz',
        headingArabic: 'الضَّمِيْرُ البَارِزُ: المُتَّصِلُ وَالمُنْفَصِلُ وَأَقْسَامُهُمَا',
        headingMalay: '2. Takrif Damir serta Damir Bariz: Muttasil & Munfasil (m.s. 85–92)',
        arabicParagraphs: [
          'الضَّمِيْرُ هُوَ اللَّفْظُ المَوْضُوْعُ لِيَدُلَّ عَلَى مُتَكَلِّمٍ (أَنَا، نَحْنُ، التَّاءُ وَاليَاءُ فِيْ أَكْرَمْتُ أُسْتَاذِيْ)، أَوْ مُخَاطَبٍ (أَنْتَ، أَنْتُمَا، الكَافُ فِيْ أَكْرَمَكَ اللهُ)، أَوْ غَائِبٍ (هُوَ، هِيَ، الهَاءُ فِيْ مُحَمَّدٌ عَرَفْتُهُ مُنْصِفًا). وَسَمَّى ابْنُ مَالِكٍ المُتَكَلِّمَ وَالمُخَاطَبَ «حُضُوْرًا» لِأَنَّ صَاحِبَهُ لَا بُدَّ أَنْ يَكُوْنَ حَاضِرًا وَقْتَ التَّكَلُّمِ بِهِ. وَيَنْقَسِمُ الضَّمِيْرُ بِحَسَبِ ظُهُوْرِهِ فِيْ الكَلَامِ إِلَى بَارِزٍ (مَا لَهُ صُوْرَةٌ ظَاهِرَةٌ فِيْ اللَّفْظِ) وَمُسْتَتِرٍ (مَا كَانَ خَفِيًّا لَيْسَ لَهُ صُوْرَةٌ فِيْ اللَّفْظِ). وَالمُضْمَرَاتُ كُلُّهَا مَبْنِيَّةٌ لِشَبَهِهَا بِالحُرُوْفِ فِيْ الوَضْعِ وَالجُمُوْدِ.',
          '١– الضَّمِيْرُ المُتَّصِلُ: هُوَ الَّذِيْ لَا يُبْتَدَأُ بِهِ الكَلَامُ، وَلَا يَقَعُ بَعْدَ «إِلَّا» فِيْ الاِخْتِيَارِ، كَالتَّاءِ وَالكَافِ فِيْ «احْتَرَمْتُكَ» (وَقَدْ وَقَعَ بَعْدَ إِلَّا شُذُوْذًا فِيْ الشِّعْرِ لِلضَّرُوْرَةِ كَـ«فَمَا لِيَ عَوْضُ إِلَّاهُ نَاصِرُ» وَ«أَلَّا يُجَاوِرَنَا إِلَّاكِ دَيَّارُ»). وَيَنْقَسِمُ المُتَّصِلُ بِحَسَبِ مَوْقِعِهِ إِلَى ثَلَاثَةِ أَقْسَامٍ: (أ) مَا يَشْتَرِكُ فِيْهِ الجَرُّ وَالنَّصْبُ، وَهُوَ ثَلَاثَةٌ: كَافُ الخِطَابِ، وَهَاءُ الغَائِبِ، وَيَاءُ المُتَكَلِّمِ (أَكْرَمَكَ وَالِدُكَ، قَابَلْتُهُ وَسَلَّمْتُ عَلَيْهِ، أَكْرَمَنِيْ صَدِيْقِيْ).',
          '(ب) مَا يَشْتَرِكُ فِيْهِ الرَّفْعُ وَالنَّصْبُ وَالجَرُّ: وَهُوَ ضَمِيْرُ «نَا» نَحْوُ: ﴿رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِيْنَا أَوْ أَخْطَأْنَا﴾ و«الحَقْ بِنَا فَإِنَّنَا نِلْنَا الأَمَلَ». وَأَمَّا «اليَاءُ» فَتَكُوْنُ فِيْ الرَّفْعِ لِلْمُخَاطَبَةِ (انْصُرِيْ المَظْلُوْمَ) وَفِيْ النَّصْبِ وَالجَرِّ لِلْمُتَكَلِّمِ (أَكْرَمَنِيْ أَبِيْ) فَلَمْ تَتَّحِدْ مَعْنًى، وَأَمَّا «هُمْ» فَتَكُوْنُ مُنْفَصِلَةً فِيْ الرَّفْعِ (هُمْ قَائِمُوْنَ) وَمُتَّصِلَةً فِيْ النَّصْبِ وَالجَرِّ (يَسُرُّهُمْ حِرْصُهُمْ)، وَلِذٰلِكَ اقْتَصَرَ ابْنُ مَالِكٍ عَلَى «نَا». (ج) مَا يَخْتَصُّ بِمَحَلِّ الرَّفْعِ: وَهُوَ خَمْسَةٌ: أَلِفُ الاِثْنَيْنِ (لِلْغَائِبِ وَالمُخَاطَبِ)، وَوَاوُ الجَمَاعَةِ (لَهُمَا)، وَنُوْنُ النِّسْوَةِ (لَهُمَا)، وَتَاءُ الفَاعِلِ (لِلْمُتَكَلِّمِ وَالمُخَاطَبِ)، وَيَاءُ المُخَاطَبَةِ.',
          '٢– الضَّمِيْرُ المُنْفَصِلُ: هُوَ مَا يَصِحُّ أَنْ يُبْدَأَ بِهِ الكَلَامُ، كَمَا يَصِحُّ أَنْ يَقَعَ بَعْدَ «إِلَّا» مِثْلُ: «أَنْتَ مُسَافِرٌ» و«مَا نَجَحَ إِلَّا أَنْتَ». وَيَنْقَسِمُ إِلَى قِسْمَيْنِ فَقَطْ (لِأَنَّهُ لَا يُوْجَدُ ضَمِيْرُ جَرٍّ مُنْفَصِلٌ): (أ) ضَمَائِرُ الرَّفْعِ المُنْفَصِلَةُ وَعَدَدُهَا اثْنَا عَشَرَ: اثْنَانِ لِلْمُتَكَلِّمِ (أَنَا، نَحْنُ)، وَخَمْسَةٌ لِلْمُخَاطَبِ (أَنْتَ، أَنْتِ، أَنْتُمَا، أَنْتُمْ، أَنْتُنَّ)، وَخَمْسَةٌ لِلْغَائِبِ (هُوَ، هِيَ، هُمَا، هُمْ، هُنَّ). (ب) ضَمَائِرُ النَّصْبِ المُنْفَصِلَةُ وَعَدَدُهَا اثْنَا عَشَرَ مَبْدُوْءَةً بِـ«إِيَّا»: إِيَّايَ، إِيَّانَا؛ إِيَّاكَ، إِيَّاكِ، إِيَّاكُمَا، إِيَّاكُمْ، إِيَّاكُنَّ؛ إِيَّاهُ، إِيَّاهَا، إِيَّاهُمَا، إِيَّاهُمْ، إِيَّاهُنَّ.',
        ],
        malayParagraphs: [
          'Damir (kata ganti nama) ialah lafaz yang menunjukkan mutakallim (orang pertama: أَنَا، نَحْنُ), mukhatab (orang kedua: أَنْتَ، كَ), atau gha\'ib (orang ketiga: هُوَ، هـ). Ibnu Malik menyatukan mutakallim dan mukhatab sebagai «حُضُوْر» (pihak yang hadir ketika bercakap). Dari segi zahir lafaznya, damir terbahagi kepada Bariz (kelihatan pada lafaz: muttasil dan munfasil) dan Mustatir (tersembunyi). Semua damir hukumnya Mabni kerana menyerupai harf dari sudut susunan huruf (wad\') dan sifat jumud (tidak ditasghir, muthanna, atau jamak).',
          'Pertama, Damir Muttasil: damir yang tidak boleh dimulakan di awal ayat dan tidak terletak selepas «إِلَّا» dalam keadaan biasa (ia pernah berlaku secara shadh dalam syair kerana darurah seperti إِلَّاهُ dan إِلَّاكِ). Dari sudut kedudukan I\'rabnya ia terbahagi tiga: (a) Kongsi Nasab & Jarr: Kaf mukhatab, Ha\' gha\'ib, dan Ya\' mutakallim (أَكْرَمَكَ وَالِدُكَ).',
          '(b) Kongsi Rafa\', Nasab & Jarr: iaitu «نَا» (رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِيْنَا). Mengapakah Ibnu Malik hanya menyebut «نَا» tanpa menyebut «اليَاءُ» dan «هُمْ»? Kerana «نَا» kekal muttasil dan kekal satu makna (mutakallim) dalam ketiga-tiga keadaan; sedangkan «اليَاءُ» berbeza makna (mukhatabah ketika rafa\' seperti انْصُرِيْ berbanding mutakallim ketika nasab/jarr seperti أَكْرَمَنِيْ), dan «هُمْ» terpisah (munfasil) ketika rafa\'. (c) Khusus Rafa\': 5 damir — Alif Ithnayn, Waw Jama\'ah, Nun Niswah (ketiganya hanya untuk gha\'ib & mukhatab), Ta\' Fa\'il, dan Ya\' Mukhatabah.',
          'Kedua, Damir Munfasil: damir yang sah memulakan ayat dan sah terletak selepas «إِلَّا» (أَنْتَ مُسَافِرٌ؛ مَا نَجَحَ إِلَّا أَنْتَ). Ia hanya terbahagi kepada dua bahagian (kerana tiada damir jarr munfasil): (a) 12 Damir Rafa\' Munfasil (أَنَا، نَحْنُ؛ أَنْتَ...؛ هُوَ...) dan (b) 12 Damir Nasab Munfasil yang kesemuanya dimulakan dengan «إِيَّا» (إِيَّايَ، إِيَّانَا؛ إِيَّاكَ...؛ إِيَّاهُ...).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 85–92.',
      },
      {
        id: 'n5-damir-mustatir',
        headingArabic: 'الضَّمِيْرُ المُسْتَتِرُ: الوَاجِبُ الاِسْتِتَارِ وَالجَائِزُ الاِسْتِتَارِ',
        headingMalay: '3. Damir Mustatir: Wajib al-Istitar & Ja\'iz al-Istitar (m.s. 93–96)',
        arabicParagraphs: [
          'الضَّمِيْرُ المُسْتَتِرُ هُوَ مَا لَيْسَ لَهُ صُوْرَةٌ فِيْ اللَّفْظِ (وَلَا يَكُوْنُ المُسْتَتِرُ إِلَّا مَرْفُوْعًا)، وَيَنْقَسِمُ إِلَى قِسْمَيْنِ: ١– وَاجِبُ الاِسْتِتَارِ، ٢– جَائِزُ الاِسْتِتَارِ.',
          'فَالمُسْتَتِرُ وُجُوْبًا هُوَ الَّذِيْ لَا يَحِلُّ مَحَلَّهُ الاِسْمُ الظَّاهِرُ وَلَا الضَّمِيْرُ المُنْفَصِلُ، مِثْلُ: «أَفْرَحُ بِقُدُوْمِكَ» (تَقْدِيْرُهُ: أَنَا، وَلَا يَصِحُّ: أَفْرَحُ مُحَمَّدٌ وَلَا مَا أَفْرَحُ إِلَّا أَنَا). وَمِنْ مَوَاضِعِ وُجُوْبِ الاِسْتِتَارِ الأَرْبَعَةِ الأَسَاسِيَّةِ: ١– فِعْلُ الأَمْرِ لِلْوَاحِدِ المُخَاطَبِ (اجْتَهِدْ، قُمْ؛ وَإِنْ قُلْتَ: اجْتَهِدْ أَنْتَ، فَـ«أَنْتَ» تَوْكِيْدٌ لِلْمُسْتَتِرِ وَلَيْسَ بِفَاعِلٍ. أَمَّا الأَمْرُ لِلْوَاحِدَةِ أَوِ الاِثْنَيْنِ أَوِ الجَمَاعَةِ فَيَبْرُزُ الضَّمِيْرُ: حَافِظِيْ، دَافِعَا، دَافِعُوْا، دَافِعْنَ). ٢– الفِعْلُ المُضَارِعُ المَبْدُوْءُ بِالهَمْزَةِ (أُحِبُّ الفُقَرَاءَ — تَقْدِيْرُهُ: أَنَا). ٣– المُضَارِعُ المَبْدُوْءُ بِالنُّوْنِ (نُكْرِمُ الضَّيْفَ — تَقْدِيْرُهُ: نَحْنُ). ٤– المُضَارِعُ المَبْدُوْءُ بِتَاءِ الخِطَابِ لِلْوَاحِدِ (هَلْ تَعْرِفُ مَتَى تَتَكَلَّمُ — تَقْدِيْرُهُ: أَنْتَ). وَيُضَافُ إِلَيْهَا اسْمُ الفِعْلِ المُضَارِعُ وَالأَمْرُ (أُفٍّ، صَهْ)، وَفِعْلُ التَّعَجُّبِ (مَا أَحْسَنَ الوَفَاءَ)، وَأَفْعَلُ التَّفْضِيْلِ، وَأَفْعَالُ الاِسْتِثْنَاءِ (خَلَا، عَدَا، حَاشَا، لَا يَكُوْنُ)، وَالمَصْدَرُ النَّائِبُ عَنْ فِعْلِهِ (إِكْرَامًا الضَّيْفَ).',
          'أَمَّا المُسْتَتِرُ جَوَازًا فَهُوَ مَا يَصِحُّ أَنْ يَحِلَّ مَحَلَّهُ الظَّاهِرُ، وَمَوَاضِعُهُ ثَلَاثَةٌ: ١– الفِعْلُ المُضَارِعُ المَبْدُوْءُ بِاليَاءِ لِلْغَائِبِ، مِثْلُ: «مُحَمَّدٌ يَحْضُرُ» (يَصِحُّ: مُحَمَّدٌ يَحْضُرُ أَبُوْهُ). ٢– كُلُّ فِعْلٍ أُسْنِدَ إِلَى ضَمِيْرِ الغَائِبِ أَوِ الغَائِبَةِ، مِثْلُ: «عَلِيٌّ أَقَامَ حَفْلًا» وَ«هِنْدٌ تَحْضُرُهُ» (يَصِحُّ: عَلِيٌّ أَقَامَ أَصْدِقَاؤُهُ، وَهِنْدٌ تَحْضُرُ زَمِيْلَتُهَا). ٣– مَا كَانَ بِمَعْنَى الفِعْلِ مِنَ الصِّفَاتِ المَحْضَةِ (التِيْ لَمْ تَغْلِبْ عَلَيْهَا الاِسْمِيَّةُ) وَهِيَ: اسْمُ الفَاعِلِ، وَاسْمُ المَفْعُوْلِ، وَالصِّفَةُ المُشَبَّهَةُ، وَأَمْثِلَةُ المُبَالَغَةِ، مِثْلُ: «عَلِيٌّ فَاهِمٌ الدَّرْسَ» وَ«النَّحْوُ مَفْهُوْمٌ» وَ«هٰذَا المَنْظَرُ حَسَنٌ» وَ«خَالِدٌ قَتَّالٌ الأَعْدَاءَ».',
        ],
        malayParagraphs: [
          'Damir Mustatir ialah damir yang tidak mempunyai rupa lafaz yang nyata (dan sentiasa berada pada kedudukan rafa\'). Ia terbahagi kepada Wajib al-Istitar dan Ja\'iz al-Istitar.',
          'Wajib al-Istitar bermaksud tempatnya tidak boleh digantikan oleh isim zahir mahupun damir munfasil. Apabila ada damir munfasil disebut selepasnya seperti «اجْتَهِدْ أَنْتَ» atau «أُحِبُّ أَنَا», damir munfasil itu hanya berfungsi sebagai Taukid (penguat), bukan fa\'il. Empat tempat asas Wajib al-Istitar ialah: (1) Fiil Amar bagi seorang mukhatab lelaki (اجْتَهِدْ — taqdir: أَنْتَ; berbeza bagi mukhatabah/muthanna/jamak yang menzahirkan damirnya), (2) Mudari\' bermula Hamzah (أُحِبُّ — أَنَا), (3) Mudari\' bermula Nun (نُكْرِمُ — نَحْنُ), dan (4) Mudari\' bermula Ta\' mukhatab tunggal (تَعْرِفُ — أَنْتَ). Nota kitab menambah ism fi\'l mudari\'/amr (أُفٍّ، صَهْ), fiil ta\'ajjub, af\'al tafdil, fiil istithna\' (خَلَا، عَدَا، حَاشَا، لَا يَكُوْنُ), dan masdar pengganti fiil.',
          'Ja\'iz al-Istitar pula bermaksud tempatnya sah diisi oleh isim zahir. Ia merangkumi tiga tempat: (1) Mudari\' bermula Ya\' gha\'ib (مُحَمَّدٌ يَحْضُرُ / يَحْضُرُ أَبُوْهُ); (2) Setiap fiil (madi atau mudari\') yang disandarkan kepada damir gha\'ib atau gha\'ibah (عَلِيٌّ أَقَامَ حَفْلًا / أَقَامَ أَصْدِقَاؤُهُ); dan (3) Kata sifat tulen (sifat mahdah) yang bermakna fiil, iaitu isim fa\'il (فَاهِمٌ), isim maf\'ul (مَفْهُوْمٌ), sifah mushabbahah (حَسَنٌ), dan sighah mubalaghah (قَتَّالٌ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 93–96.',
      },
      {
        id: 'n5-ittisal-tartib',
        headingArabic: 'اتِّصَالُ الضَّمِيْرِ بِعَامِلِهِ وَانْفِصَالُهُ وَالتَّرْتِيْبُ بَيْنَ الضَّمِيْرَيْنِ',
        headingMalay: '4. Hukum Ittisal, Infisal & Tertib Antara Dua Damir (m.s. 96–106)',
        arabicParagraphs: [
          'القَاعِدَةُ العَامَّةُ: كُلُّ مَوْضِعٍ أَمْكَنَ أَنْ يُؤْتَى فِيْهِ بِالضَّمِيْرِ مُتَّصِلًا، وَجَبَ اتِّصَالُهُ وَلَا يَجُوْزُ العُدُوْلُ عَنْهُ إِلَى المُنْفَصِلِ (لَا تَقُوْلُ: أَكْرَمْتُ إِيَّاكَ، بَلْ: أَكْرَمْتُكَ) إِلَّا فِيْ ضَرُوْرَةِ الشِّعْرِ (كَقَوْلِ الفَرَزْدَقِ: قَدْ ضَمِنَتْ إِيَّاهُمُ الأَرْضُ) أَوْ مَوَاضِعِ الجَوَازِ الثَّلَاثَةِ الآتِيَةِ.',
          'وَيَجِبُ انْفِصَالُ الضَّمِيْرِ فِيْ أَرْبَعَةِ مَوَاضِعَ: ١– أَنْ يَكُوْنَ عَامِلُ الضَّمِيْرِ مُتَأَخِّرًا (﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ﴾). ٢– أَنْ يَكُوْنَ الضَّمِيْرُ مَحْصُوْرًا بِـ«إِلَّا» أَوْ «إِنَّمَا» (﴿أَلَّا تَعْبُدُوْا إِلَّا إِيَّاهُ﴾، «إِنَّمَا يُدَافِعُ عَنْ أَحْسَابِهِمْ أَنَا أَوْ مِثْلِيْ»). ٣– أَنْ يَجْتَمِعَ ضَمِيْرَانِ مَنْصُوْبَانِ مُتَّحِدَانِ فِيْ الرُّتْبَةِ لِمُتَكَلِّمٍ أَوْ مُخَاطَبٍ أَوْ غَائِبٍ مُتَّفِقِ اللَّفْظِ (أَعْطَيْتَنِيْ إِيَّايَ، أَعْطَيْتُكَ إِيَّاكَ، أَعْطَيْتُهُ إِيَّاهُ) — وَإِنِ اخْتَلَفَ لَفْظُ الغَائِبَيْنِ فِيْ التَّذْكِيْرِ وَالتَّأْنِيْثِ أَوِ العَدَدِ جَازَ الوَصْلُ وَالفَصْلُ (أَعْطَيْتُهُمَاهُ / أَعْطَيْتُهُمَا إِيَّاهُ). ٤– أَنْ يَجْتَمِعَ ضَمِيْرَانِ مَنْصُوْبَانِ وَالثَّانِيْ مِنْهُمَا أَعْرَفُ مِنَ الأَوَّلِ (الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ، المَالُ أَعْطَيْتُهُ إِيَّايَ).',
          'وَيَجُوْزُ الاِتِّصَالُ وَالاِنْفِصَالُ فِيْ ثَلَاثَةِ مَوَاضِعَ: ١– كُلُّ فِعْلٍ تَعَدَّى إِلَى مَفْعُوْلَيْنِ ضَمِيْرَيْنِ لَيْسَ أَصْلُهُمَا المُبْتَدَأَ وَالخَبَرَ وَالأَوَّلُ أَعْرَفُ مِنَ الثَّانِيْ (سَأَلْتَنِيْهِ / سَأَلْتَنِيْ إِيَّاهُ، كَسَوْتُكَهُ / كَسَوْتُكَ إِيَّاهُ). ٢– إِذَا كَانَ الضَّمِيْرُ خَبَرًا لِـ«كَانَ» أَوْ إِحْدَى أَخَوَاتِهَا (الصَّدِيْقُ كُنْتُهُ / كُنْتَ إِيَّاهُ). ٣– كُلُّ فِعْلٍ تَعَدَّى إِلَى مَفْعُوْلَيْنِ ضَمِيْرَيْنِ أَصْلُهُمَا المُبْتَدَأُ وَالخَبَرُ وَأَوَّلُهُمَا أَعْرَفُ (ظَنَنْتُكَهُ / ظَنَنْتُكَ إِيَّاهُ، خِلْتَنِيْهِ / خِلْتَنِيْ إِيَّاهُ). وَاخْتَارَ ابْنُ مَالِكٍ الاِتِّصَالَ فِيْ المَسْأَلَتَيْنِ الثَّانِيَةِ وَالثَّالِثَةِ (لِوُرُوْدِهِ فِيْ القُرْآنِ نَحْوُ: ﴿فَسَيَكْفِيْكَهُمُ اللهُ﴾ و﴿إِذْ يُرِيْكَهُمُ اللهُ﴾) وَاخْتَارَ سِيْبَوَيْهِ الاِنْفِصَالَ.',
          'التَّرْتِيْبُ بَيْنَ الضَّمِيْرَيْنِ: ضَمِيْرُ المُتَكَلِّمِ أَخَصُّ (أَعْرَفُ) مِنْ ضَمِيْرِ المُخَاطَبِ، وَالمُخَاطَبُ أَخَصُّ مِنَ الغَائِبِ. فَإِنِ اجْتَمَعَ ضَمِيْرَانِ مَنْصُوْبَانِ وَأَحَدُهُمَا أَعْرَفُ: (أ) إِنْ كَانَا مُتَّصِلَيْنِ وَجَبَ تَقْدِيْمُ الأَخَصِّ (الكِتَابُ أَعْطَيْتُكَهُ، الدِّرْهَمُ أَعْطَيْتَنِيْهِ؛ وَشَذَّ فِيْ الحَدِيْثِ: أَرَاهُمُنِي البَاطِلُ شَيْطَانًا). (ب) وَإِنْ كَانَ أَحَدُهُمَا مُنْفَصِلًا جَازَ تَقْدِيْمُ الأَخَصِّ (أَعْطَيْتُكَ إِيَّاهُ) أَوْ تَقْدِيْمُ غَيْرِ الأَخَصِّ (أَعْطَيْتُهُ إِيَّاكَ) بِشَرْطِ أَمْنِ اللَّبْسِ؛ فَإِنْ خِيْفَ اللَّبْسُ وَجَبَ تَقْدِيْمُ الأَخَصِّ (الأَخُ أَعْطَيْتُكَ إِيَّاهُ، وَلَا يُقَالُ: أَعْطَيْتُهُ إِيَّاكَ). وَإِذَا اجْتَمَعَ مَرْفُوْعٌ وَمَنْصُوْبٌ: إِنْ تَقَدَّمَ المَرْفُوْعُ وَجَبَ اتِّصَالُهُمَا (أَكْرَمْتُهُ)، وَإِنْ تَأَخَّرَ المَرْفُوْعُ وَجَبَ انْفِصَالُهُ (مَا أَكْرَمَهُ إِلَّا أَنَا).',
        ],
        malayParagraphs: [
          'Kaedah asas: Pada setiap tempat yang membolehkan damir datang secara muttasil, wajiblah ia bersambung dan tidak boleh diubah kepada munfasil (tidak boleh kata أَكْرَمْتُ إِيَّاكَ, sebaliknya أَكْرَمْتُكَ), kecuali kerana darurah syair (seperti syair al-Farazdaq: ضَمِنَتْ إِيَّاهُمُ الأَرْضُ) atau pada tiga keadaan harus (jawaz).',
          'Wajib Infisal berlaku dalam 4 keadaan: (1) Amil terletak selepas damir (إِيَّاكَ نَعْبُدُ); (2) Damir dibatasi oleh «إِلَّا» atau «إِنَّمَا» (أَلَّا تَعْبُدُوْا إِلَّا إِيَّاهُ); (3) Berhimpun 2 damir mansub yang sama martabat (sama-sama mutakallim, mukhatab, atau gha\'ib yang sama lafaz: أَعْطَيْتُكَ إِيَّاكَ، أَعْطَيْتُهُ إِيَّاهُ; tetapi jika dua gha\'ib itu berbeza jantina atau bilangan, harus bersambung dan terpisah seperti أَعْطَيْتُهُمَاهُ / أَعْطَيْتُهُمَا إِيَّاهُ); dan (4) Berhimpun 2 damir mansub sedangkan damir kedua lebih ma\'rifah daripada yang pertama (الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ).',
          'Harus Ittisal dan Infisal pada 3 keadaan: (1) Dua damir mansub bagi fiil yang bukan asalnya mubtada\' & khabar dengan damir pertama lebih ma\'rifah (سَأَلْتَنِيْهِ / سَأَلْتَنِيْ إِيَّاهُ); (2) Damir menjadi khabar «كَانَ» atau saudara-saudaranya (كُنْتُهُ / كُنْتَ إِيَّاهُ); dan (3) Dua damir mansub bagi fiil yang asalnya mubtada\' & khabar dengan damir pertama lebih ma\'rifah (ظَنَنْتُكَهُ / ظَنَنْتُكَ إِيَّاهُ). Ibnu Malik memilih Ittisal dalam isu (2) dan (3) kerana ia sabit dalam al-Quran (فَسَيَكْفِيْكَهُمُ اللهُ، إِذْ يُرِيْكَهُمُ اللهُ), sedangkan Sibawayh memilih Infisal.',
          'Tertib Antara Dua Damir: Mutakallim lebih khusus/ma\'rifah (أَخَصّ) daripada Mukhatab, dan Mukhatab lebih khusus daripada Gha\'ib. Jika kedua-duanya muttasil, wajib mendahulukan yang lebih ma\'rifah (أَعْطَيْتُكَهُ، أَعْطَيْتَنِيْهِ; mendahulukan bukan akhas dalam hadis أَرَاهُمُنِي adalah jarang/shadh). Jika terpisah, harus mendahulukan mana-mana (أَعْطَيْتُكَ إِيَّاهُ atau أَعْطَيْتُهُ إِيَّاكَ) selagi tiada kekeliruan makna (أَمْنُ اللَّبْسِ); jika dikhuatiri keliru siapa penerima dan siapa objek seperti «الأَخُ أَعْطَيْتُكَ إِيَّاهُ», wajib mendahulukan yang lebih ma\'rifah. Apabila berhimpun marfu\' dan mansub, jika marfu\' dahulu wajib bersambung (أَكْرَمْتُهُ), jika marfu\' terkemudian wajib terpisah (مَا أَكْرَمَهُ إِلَّا أَنَا).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 96–106.',
      },
      {
        id: 'n5-nun-wiqayah',
        headingArabic: 'نُوْنُ الوِقَايَةِ قَبْلَ يَاءِ المُتَكَلِّمِ مَعَ الفِعْلِ وَالحَرْفِ وَالاِسْمِ',
        headingMalay: '5. Nun al-Wiqayah Sebelum Ya\' al-Mutakallim Bersama Fiil, Harf & Isim (m.s. 106–113)',
        arabicParagraphs: [
          'يَاءُ المُتَكَلِّمِ (وَتُسَمَّى يَاءَ النَّفْسِ) مِنَ الضَّمَائِرِ المُتَّصِلَةِ المُشْتَرَكَةِ بَيْنَ مَحَلِّ النَّصْبِ وَالجَرِّ (زَارَنِيْ صَدِيْقِيْ فِيْ بَيْتِيْ). وَقَدْ تَأْتِيْ قَبْلَهَا نُوْنٌ مَكْسُوْرَةٌ تُسَمَّى «نُوْنَ الوِقَايَةِ» لِأَنَّهَا تَقِيْ آخِرَ الفِعْلِ مِنَ الكَسْرِ الَّذِيْ هُوَ أَخُوْ الجَرِّ (أَوْ تَقِيْ آخِرَ الكَلِمَةِ مِنَ الاِخْتِلَالِ). وَلَهَا أَحْكَامٌ بِحَسَبِ العَامِلِ قَبْلَهَا:',
          '١– مَعَ الفِعْلِ وَاسْمِ الفِعْلِ: إِذَا اتَّصَلَتْ يَاءُ المُتَكَلِّمِ بِالفِعْلِ (مَاضِيًا أَوْ مُضَارِعًا أَوْ أَمْرًا) أَوْ بِاسْمِ الفِعْلِ، وَجَبَ إِلْحَاقُ نُوْنِ الوِقَايَةِ: «أَكْرَمَنِيْ أَخِيْ»، «يُسَاعِدُنِيْ»، «سَاعِدْنِيْ»، «دَرَاكِنِيْ»، «تَرَاكِنِيْ»، «عَلَيْكَنِيْ». وَكَذَا الفِعْلُ «لَيْسَ» تَلْزَمُهُ النُّوْنُ (لَيْسَنِيْ)، وَتَرْكُهَا فِيْ قَوْلِ الشَّاعِرِ «إِذْ ذَهَبَ القَوْمُ الكِرَامُ لَيْسِيْ» شَاذٌّ لِضَرُوْرَةِ الشِّعْرِ. وَفِيْ أَفْعَلِ التَّعَجُّبِ خِلَافٌ: قَالَ البَصْرِيُّوْنَ تَلْزَمُهُ النُّوْنُ لِأَنَّهُ فِعْلٌ (مَا أَفْقَرَنِيْ إِلَى عَفْوِ اللهِ)، وَقَالَ الكُوْفِيُّوْنَ لَا تَلْزَمُهُ لِأَنَّهُ اسْمٌ (مَا أَفْقَرِيْ)، وَالصَّحِيْحُ رَأْيُ البَصْرِيِّيْنَ.',
          '٢– مَعَ الحُرُوْفِ (النَّاصِبَةِ وَالجَارَّةِ): (أ) الحُرُوْفُ النَّاصِبَةُ ثَلَاثَةُ أَقْسَامٍ: مَعَ «لَيْتَ» الكَثِيْرُ الشَّائِعُ ثُبُوْتُ النُّوْنِ (﴿يَا لَيْتَنِيْ كُنْتُ مَعَهُمْ﴾، ﴿يَا لَيْتَنِيْ قَدَّمْتُ لِحَيَاتِيْ﴾) وَحَذْفُهَا قَلِيْلٌ نَادِرٌ (كَمُنْيَةِ جَابِرٍ إِذْ قَالَ لَيْتِيْ). وَمَعَ «لَعَلَّ» بِالعَكْسِ: الكَثِيْرُ الفَصِيْحُ تَجْرِيْدُهَا مِنَ النُّوْنِ (﴿لَعَلِّيْ أَبْلُغُ الأَسْبَابَ﴾، ﴿لَعَلِّيْ أَعْمَلُ صَالِحًا﴾) وَيَقِلُّ ثُبُوْتُهَا (لَعَلَّنِيْ أَخُطُّ بِهَا قَبْرًا). أَمَّا بَقِيَّةُ الأَخَوَاتِ المَخْتُوْمَةِ بِالنُّوْنِ (إِنَّ، أَنَّ، لٰكِنَّ، كَأَنَّ) فَيَسْتَوِيْ فِيْهَا الثُّبُوْتُ وَالحَذْفُ (إِنِّيْ / إِنَّنِيْ، أَنِّيْ / أَنَّنِيْ، لٰكِنِّيْ / لٰكِنَّنِيْ، كَأَنِّيْ / كَأَنَّنِيْ). (ب) الحُرُوْفُ الجَارَّةُ: تَلْزَمُ النُّوْنُ «مِنْ» وَ«عَنْ» بِالتَّشْدِيْدِ (مِنِّيْ، عَنِّيْ) مُحَافَظَةً عَلَى سُكُوْنِهِمَا، وَحَذْفُهَا شَاذٌّ (لَسْتُ مِنْ قَيْسٍ وَلَا قَيْسُ مِنِيْ). وَتَمْتَنِعُ النُّوْنُ مَعَ غَيْرِهِمَا مِنْ حُرُوْفِ الجَرِّ (لِيْ، بِيْ، فِيَّ).',
          '٣– مَعَ الأَسْمَاءِ: تَأْتِيْ نُوْنُ الوِقَايَةِ مَعَ الأَسْمَاءِ المُضَافَةِ إِلَى يَاءِ المُتَكَلِّمِ فِيْ ثَلَاثِ كَلِمَاتٍ فَقَطْ هِيَ: «لَدُنْ» (بِمَعْنَى عِنْدَ)، وَ«قَدْ» وَ«قَطْ» (بِمَعْنَى حَسْبُ). فَالكَثِيْرُ الفَصِيْحُ فِيْ الثَّلَاثَةِ ثُبُوْتُ النُّوْنِ: ﴿قَدْ بَلَغْتَ مِنْ لَدُنِّيْ عُذْرًا﴾، «قَدْنِيْ هٰذَا الحَدِيْثُ»، «قَطْنِيْ». وَيَقِلُّ حَذْفُهَا نَحْوُ قِرَاءَةِ نَافِعٍ «مِنْ لَدُنِيْ» وَقَوْلِ الشَّاعِرِ «قَدْنِيْ مِنْ نَصْرِ الحُبَيْبَيْنِ قَدِيْ». وَتَمْتَنِعُ النُّوْنُ مَعَ مَا سِوَاهَا مِنَ الأَسْمَاءِ (كِتَابِيْ، بَيْتِيْ).',
        ],
        malayParagraphs: [
          'Ya\' al-Mutakallim (juga dinamakan Ya\' al-Nafs) ialah damir muttasil yang berkongsi kedudukan nasab dan jarr (زَارَنِيْ صَدِيْقِيْ فِيْ بَيْتِيْ). Sebelumnya kadangkala hadir Nun berbaris kasrah yang digelar «Nun al-Wiqayah» (Nun pemelihara) kerana ia memelihara akhir fiil daripada baris kasrah (saudara jarr) atau menjaga akhir kata daripada kerosakan bunyi. Hukumnya berbeza mengikut amil sebelumnya:',
          '1. Bersama Fiil & Ism Fi\'l: Apabila Ya\' al-Mutakallim bersambung dengan fiil (madi, mudari\', amr) atau ism fi\'l, wajib menyertakan Nun al-Wiqayah: أَكْرَمَنِيْ، يُسَاعِدُنِيْ، سَاعِدْنِيْ، دَرَاكِنِيْ، عَلَيْكَنِيْ. Begitu juga fiil «لَيْسَ» wajib ber-Nun (لَيْسَنِيْ); menggugurkannya dalam syair «لَيْسِيْ» adalah shadh. Bagi Af\'al al-Ta\'ajjub terdapat khilaf: ulama Basrah mewajibkan Nun kerana ia fiil (مَا أَفْقَرَنِيْ — pendapat sahih), sedangkan ulama Kufah tidak mewajibkannya kerana mengiranya isim (مَا أَفْقَرِيْ).',
          '2. Bersama Huruf: (a) Huruf Nasikh (Inna & saudara-saudaranya) terbahagi tiga: dengan «لَيْتَ», kebiasaan yang masyhur ialah mengekalkan Nun (يَا لَيْتَنِيْ — seperti dalam al-Quran) dan jarang menggugurkannya (لَيْتِيْ); dengan «لَعَلَّ» pula sebaliknya — kebiasaan yang fasih ialah menggugurkan Nun (لَعَلِّيْ أَبْلُغُ الأَسْبَابَ) dan jarang mengekalkannya (لَعَلَّنِيْ); manakala empat huruf lain (إِنَّ، أَنَّ، لٰكِنَّ، كَأَنَّ) sama rata harus kekal atau buang (إِنِّيْ / إِنَّنِيْ). (b) Huruf Jarr: wajib Nun (dengan tashdid) pada «مِنْ» dan «عَنْ» (مِنِّيْ، عَنِّيْ) demi menjaga sukunnya (menggugurkannya menjadi مِنِيْ/عَنِيْ adalah shadh); dan tertegah Nun pada huruf jarr lain (لِيْ، بِيْ، فِيَّ).',
          '3. Bersama Isim: Nun al-Wiqayah hanya datang pada tiga kata nama apabila disandarkan kepada Ya\' al-Mutakallim, iaitu «لَدُنْ» (di sisi), «قَدْ», dan «قَطْ» (cukuplah). Kebanyakan dan yang fasih ialah mengekalkan Nun (مِنْ لَدُنِّيْ، قَدْنِيْ، قَطْنِيْ), manakala menggugurkannya adalah sedikit (qira\'ah Nafi\' «لَدُنِيْ» dan syair «قَدِيْ»). Selain tiga isim ini, Nun al-Wiqayah ditegah sama sekali (صَدِيْقِيْ، بَيْتِيْ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 106–113.',
      },
    ],
    evidences: [
      {
        id: 'n5-alf-1',
        type: 'alfiyah',
        arabicText:
          'نَكِرَةٌ قَابِلُ «أَلْ» مُؤَثِّرَا * أَوْ وَاقِعٌ مَوْقِعَ مَا قَدْ ذُكِرَا\nوَغَيْرُهُ مَعْرِفَةٌ كَهُمْ وَذِيْ * وَهِنْدَ وَابْنِيْ وَالغُلَامِ وَالَّذِيْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٨٣ وَ ٨٤',
        sourceMalay: 'Alfiyah Ibnu Malik · Nakirah & 6 Jenis Ma\'rifah (m.s. 83–84)',
        malayTranslation:
          'Nakirah ialah kata yang menerima «أَلْ» secara memberi kesan (ta\'rif), atau kata yang menempati tempat apa yang telah disebut itu. Selainnya adalah Ma\'rifah, seperti هُمْ (damir), ذِيْ (isharah), هِنْدُ (\'alam), ابْنِيْ (mudaf kepada ma\'rifah), الغُلَامُ (ber-Al), dan الَّذِيْ (mawsul).',
        takeawayMalay:
          'Dua bait teras Unit 3 yang merumuskan takrif Nakirah dan menyenaraikan kesemua enam kategori Ma\'rifah melalui contoh.',
      },
      {
        id: 'n5-alf-2',
        type: 'alfiyah',
        arabicText:
          'فَمَا لِذِيْ غَيْبَةٍ أَوْ حُضُوْرِ * كَأَنْتَ وَهُوَ سَمِّ بِالضَّمِيْرِ\nوَذُوْ اتِّصَالٍ مِنْهُ مَا لَا يُبْتَدَا * وَلَا يَلِيْ إِلَّا اخْتِيَارًا أَبَدَا\nكَاليَاءِ وَالكَافِ مِنِ «ابْنِيْ أَكْرَمَكْ» * وَاليَاءِ وَالهَا مِنْ «سَلِيْهِ مَا مَلَكْ»',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٨٥ وَ ٨٧',
        sourceMalay: 'Alfiyah Ibnu Malik · Takrif Damir & Damir Muttasil (m.s. 85 & 87)',
        malayTranslation:
          'Lafaz yang menunjuk kepada gha\'ib atau hudur (mutakallim & mukhatab) seperti أَنْتَ dan هُوَ namakanlah sebagai Damir. Damir Muttasil ialah yang tidak dimulakan dengannya dan tidak terletak selepas «إِلَّا» dalam keadaan pilihan selama-lamanya, seperti Ya\' dan Kaf pada «ابْنِيْ أَكْرَمَكْ», serta Ya\' dan Ha\' pada «سَلِيْهِ مَا مَلَكْ».',
        takeawayMalay:
          'Menjelaskan kriteria Damir Muttasil dan contohnya bagi kedudukan jarr (ابْنِيْ), nasab (أَكْرَمَكْ، سَلِيْهِ), dan rafa\' (يَاءُ المُخَاطَبَةِ dalam سَلِيْهِ).',
      },
      {
        id: 'n5-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَكُلُّ مُضْمَرٍ لَهُ البِنَا يَجِبْ * وَلَفْظُ مَا جُرَّ كَلَفْظِ مَا نُصِبْ\nلِلرَّفْعِ وَالنَّصْبِ وَجَرٍّ «نَا» صَلَحْ * كَاعْرِفْ بِنَا فَإِنَّنَا نِلْنَا المِنَحْ\nوَأَلِفٌ وَالوَاوُ وَالنُّوْنُ لِمَا * غَابَ وَغَيْرِهِ كَقَامَا وَاعْلَمَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٨٨–٩٠',
        sourceMalay: 'Alfiyah Ibnu Malik · Bina\' & Jenis Damir Muttasil (m.s. 88–90)',
        malayTranslation:
          'Semua damir wajib mabni, dan lafaz damir jarr sama dengan lafaz damir nasab. Untuk rafa\', nasab, dan jarr, kata «نَا» layak kesemuanya seperti «اعْرِفْ بِنَا فَإِنَّنَا نِلْنَا المِنَحْ». Alif, Waw, dan Nun adalah untuk gha\'ib dan selainnya (mukhatab) seperti «قَامَا» dan «اعْلَمَا».',
        takeawayMalay:
          'Satu bait «اعْرِفْ بِنَا فَإِنَّنَا نِلْنَا المِنَحْ» menghimpunkan ketiga-tiga tempat «نَا»: jarr (بِنَا), nasab (فَإِنَّنَا), dan rafa\' (نِلْنَا).',
      },
      {
        id: 'n5-alf-4',
        type: 'alfiyah',
        arabicText:
          'وَذُو ارْتِفَاعٍ وَانْفِصَالٍ: أَنَا هُوْ * وَأَنْتَ، وَالفُرُوْعُ لَا تَشْتَبِهُ\nوَذُو انْتِصَابٍ فِي انْفِصَالٍ جُعِلَا * إِيَّايَ، وَالتَّفْرِيْعُ لَيْسَ مُشْكِلَا\nوَمِنْ ضَمِيْرِ الرَّفْعِ مَا يَسْتَتِرُ * كَافْعَلْ أُوَافِقْ نَغْتَبِطْ إِذْ تُشْكَرُ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٩١، ٩٢ وَ ٩٥',
        sourceMalay: 'Alfiyah Ibnu Malik · Damir Munfasil & 4 Tempat Wajib Mustatir (m.s. 91–95)',
        malayTranslation:
          'Damir rafa\' munfasil ialah أَنَا, هُوَ, أَنْتَ beserta cabang-cabangnya yang jelas. Damir nasab munfasil dijadikan pada إِيَّايَ beserta cabang-cabangnya. Sebahagian damir rafa\' tersembunyi secara wajib seperti افْعَلْ (أَنْتَ), أُوَافِقْ (أَنَا), نَغْتَبِطْ (نَحْنُ), dan تَشْكُرُ/تُشْكَرُ (أَنْتَ).',
        takeawayMalay:
          'Merangkum kesemua 24 damir munfasil melalui usulnya serta kesemua 4 tempat wajib istitar dalam satu syatar contoh.',
      },
      {
        id: 'n5-alf-5',
        type: 'alfiyah',
        arabicText:
          'وَفِي اخْتِيَارٍ لَا يَجِيْءُ المُنْفَصِلْ * إِذَا تَأَتَّى أَنْ يَجِيْءَ المُتَّصِلْ\nوَصِلْ أَوِ افْصِلْ هَاءَ سَلْنِيْهِ، وَمَا * أَشْبَهَهُ فِيْ كُنْتُهُ الخُلْفُ انْتَمَى\nكَذَاكَ خِلْتَنِيْهِ، وَاتِّصَالَا * أَخْتَارُ، غَيْرِي اخْتَارَ الاِنْفِصَالَا\nوَقَدِّمِ الأَخَصَّ فِي اتِّصَالِ * وَقَدِّمَنْ مَا شِئْتَ فِي انْفِصَالِ\nوَفِي اتِّحَادِ الرُّتْبَةِ الْزَمْ فَصْلَا * وَقَدْ يُبِيْحُ الغَيْبُ فِيْهِ وَصْلَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٩٧، ١٠١، ١٠٣ وَ ١٠٤',
        sourceMalay: 'Alfiyah Ibnu Malik · Hukum Ittisal, Infisal & Tertib Damir (m.s. 97–104)',
        malayTranslation:
          'Dalam keadaan pilihan, tidak datang munfasil selagi boleh datang muttasil. Sambung atau pisahkanlah Ha\' pada سَلْنِيْهِ; pada seumpama كُنْتُهُ dan خِلْتَنِيْهِ terdapat khilaf (aku memilih sambung, selainku memilih pisah). Dahulukanlah yang lebih khusus ketika bersambung, dan dahulukan mana-mana ketika berpisah. Apabila sama martabat, wajibkan berpisah, kecuali pada dua gha\'ib (berbeza lafaz) kadang-kadang harus disambung.',
        takeawayMalay:
          'Rujukan utama bagi membezakan isu wajib sambung, wajib pisah, 3 isu harus kedua-duanya, serta tertib antara dua damir.',
      },
      {
        id: 'n5-alf-6',
        type: 'alfiyah',
        arabicText:
          'وَقَبْلَ يَا النَّفْسِ مَعَ الفِعْلِ الْتُزِمْ * نُوْنُ وِقَايَةٍ وَ«لَيْسِيْ» قَدْ نُظِمْ\nوَ«لَيْتَنِيْ» فَشَا وَ«لَيْتِيْ» نَدَرَا * وَمَعَ «لَعَلَّ» اعْكِسْ وَكُنْ مُخَيَّرَا\nفِي البَاقِيَاتِ، وَاضْطِرَارًا خَفَّفَا * مِنِّيْ وَعَنِّيْ بَعْضُ مَنْ قَدْ سَلَفَا\nوَفِيْ لَدُنِّيْ لَدُنِيْ قَلَّ وَفِيْ * قَدْنِيْ وَقَطْنِي الحَذْفُ أَيْضًا قَدْ يَفِيْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٠٨، ١١١ وَ ١١٣',
        sourceMalay: 'Alfiyah Ibnu Malik · Hukum Lengkap Nun al-Wiqayah (m.s. 108–113)',
        malayTranslation:
          'Sebelum Ya\' al-Nafs bersama fiil wajib disertakan Nun al-Wiqayah, dan «لَيْسِيْ» pernah dinazamkan (secara shadh). «لَيْتَنِيْ» tersebar luas manakala «لَيْتِيْ» jarang; bersama «لَعَلَّ» balikkanlah hukumnya, dan pilihlah mana-mana pada baki (إِنَّ، أَنَّ، لٰكِنَّ، كَأَنَّ). Kerana darurah, sebahagian penyair meringankan مِنِّيْ dan عَنِّيْ. Pada لَدُنِّيْ, bentuk لَدُنِيْ sedikit; dan pada قَدْنِيْ serta قَطْنِيْ, pembuangannya (قَدِيْ، قَطِيْ) juga kadang berlaku.',
        takeawayMalay:
          'Empat bait emas yang menyimpulkan seluruh hukum Nun al-Wiqayah bersama fiil, huruf nasikh, huruf jarr, dan tiga isim.',
      },
      {
        id: 'n5-syahid-1',
        type: 'syahid',
        arabicText:
          'بِالبَاعِثِ الوَارِثِ الأَمْوَاتِ قَدْ ضَمِنَتْ * إِيَّاهُمُ الأَرْضُ فِيْ دَهْرِ الدَّهَارِيْرِ',
        sourceArabic: 'الفَرَزْدَقُ — م.س. ٩٧ وَ ١٠٤',
        sourceMalay: 'Syahid al-Farazdaq · Infisal Damir Kerana Darurah Syair (m.s. 97 & 104)',
        malayTranslation:
          'Demi Tuhan yang membangkitkan serta mewarisi orang-orang mati — sesungguhnya bumi telah mengandungi mereka pada zaman silam yang penuh cubaan.',
        takeawayMalay:
          'Syahid «ضَمِنَتْ إِيَّاهُمُ» yang memisahkan damir mansub walaupun secara qiyas sepatutnya bersambung («ضَمِنَتْهُمْ»); dibenarkan khusus kerana darurah syair.',
      },
      {
        id: 'n5-syahid-2',
        type: 'syahid',
        arabicText:
          'عَدَدْتُ قَوْمِيْ كَعَدِيْدِ الطَّيْسِ * إِذْ ذَهَبَ القَوْمُ الكِرَامُ لَيْسِيْ\nكَمُنْيَةِ جَابِرٍ إِذْ قَالَ لَيْتِيْ * أُصَادِفُهُ وَأُتْلِفُ جُلَّ مَالِيْ\nأَيُّهَا السَّائِلُ عَنْهُمْ وَعَنِيْ * لَسْتُ مِنْ قَيْسٍ وَلَا قَيْسُ مِنِيْ',
        sourceArabic: 'شَوَاهِدُ نُوْنِ الوِقَايَةِ — م.س. ١٠٧–١١٠',
        sourceMalay: 'Himpunan Syahid Nun al-Wiqayah: لَيْسِيْ, لَيْتِيْ, عَنِيْ & مِنِيْ (m.s. 107–110)',
        malayTranslation:
          'Aku membilang kaumku sebanyak pasir yang melimpah tatkala golongan mulia pergi melainkan aku (لَيْسِيْ). Seperti harapan Jabir tatkala berkata: Alangkah baiknya aku menemuinya (لَيْتِيْ) walaupun habis sebahagian besar hartaku. Wahai penanya tentang mereka dan tentangku (وَعَنِيْ), aku bukan daripada Qays dan Qays bukan daripadaku (مِنِيْ).',
        takeawayMalay:
          'Tiga syahid klasik yang menunjukkan pengguguran Nun al-Wiqayah secara shadh dengan «لَيْسَ» dan «مِنْ/عَنْ», serta secara jarang/sedikit dengan «لَيْتَ».',
      },
      {
        id: 'n5-quran-1',
        type: 'quran',
        arabicText:
          '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ﴾ ۞ ﴿وَقَضَى رَبُّكَ أَلَّا تَعْبُدُوْا إِلَّا إِيَّاهُ﴾ ۞ ﴿فَسَيَكْفِيْكَهُمُ اللهُ﴾ ۞ ﴿يَا لَيْتَنِيْ كُنْتُ مَعَهُمْ﴾ ۞ ﴿لَعَلِّيْ أَبْلُغُ الأَسْبَابَ﴾ ۞ ﴿قَدْ بَلَغْتَ مِنْ لَدُنِّيْ عُذْرًا﴾',
        sourceArabic: 'الفاتحة: ٥ · الإسراء: ٢٣ · البقرة: ١٣٧ · النساء: ٧٣ · غافر: ٣٦ · الكهف: ٧٦',
        sourceMalay: 'Himpunan Dalil al-Quran Bab 05 (m.s. 96–111)',
        malayTranslation:
          'Hanya Engkau yang kami sembah dan kepada Engkau kami memohon pertolongan; Tuhanmu memerintahkan supaya kamu tidak menyembah selain Dia; maka Allah akan memeliharamu daripada mereka; alangkah baiknya jika aku bersama mereka; semoga aku dapat mencapai pintu-pintu langit; sesungguhnya engkau telah mendapat alasan (keuzuran) daripadaku.',
        takeawayMalay:
          'Dalil al-Quran bagi wajib infisal (إِيَّاكَ نَعْبُدُ, إِلَّا إِيَّاهُ), hujah Ibnu Malik dalam ittisal dua damir (فَسَيَكْفِيْكَهُمُ), kekalnya Nun pada لَيْتَنِيْ dan لَدُنِّيْ, serta gugurnya Nun pada لَعَلِّيْ.',
      },
    ],
    irabModels: [
      {
        id: 'n5-irab-1',
        titleMalay: 'Model I\'rab Wajib Infisal & Af\'al al-Khamsah/Niswah (m.s. 116–117)',
        sentenceArabic: '﴿إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِيْنُ﴾ ۞ ﴿وَالوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ﴾',
        contextMalay:
          'Model I\'rab rasmi kitab (m.s. 116–117) bagi damir nasab munfasil yang mendahului fiilnya serta fiil mudari\' yang bersambung dengan Nun al-Niswah.',
        breakdown: [
          {
            wordArabic: 'إِيَّاكَ',
            analysisArabic: 'إِيَّا: ضَمِيْرُ نَصْبٍ مُنْفَصِلٌ مَفْعُوْلٌ بِهِ مُقَدَّمٌ لِـ«نَعْبُدُ» مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ نَصْبٍ، وَالكَافُ حَرْفُ خِطَابٍ (لَا مَحَلَّ لَهُ) — وَهُنَا انْفَصَلَ الضَّمِيْرُ لِتَقَدُّمِهِ عَلَى عَامِلِهِ.',
            analysisMalay: 'Damir nasab munfasil mabni atas sukun pada kedudukan nasab (maf\'ul bih muqaddam); Kaf adalah huruf khitab. Terpisah kerana amilnya terkemudian.',
          },
          {
            wordArabic: 'نَعْبُدُ',
            analysisArabic: 'فِعْلٌ مُضَارِعٌ مَرْفُوْعٌ بِالضَّمَّةِ الظَّاهِرَةِ، وَفَاعِلُهُ ضَمِيْرٌ مُسْتَتِرٌ وُجُوْبًا تَقْدِيْرُهُ: نَحْنُ.',
            analysisMalay: 'Fiil mudari\' marfu\' dengan dammah; fa\'ilnya damir mustatir wajib taqdir «نَحْنُ».',
          },
          {
            wordArabic: 'يُرْضِعْنَ أَوْلَادَهُنَّ',
            analysisArabic: 'يُرْضِعْنَ: فِعْلٌ مُضَارِعٌ مَبْنِيٌّ عَلَى السُّكُوْنِ لِاتِّصَالِهِ بِنُوْنِ النِّسْوَةِ، وَنُوْنُ النِّسْوَةِ فَاعِلٌ مَبْنِيٌّ عَلَى الفَتْحِ فِيْ مَحَلِّ رَفْعٍ، وَ«أَوْلَادَ»: مَفْعُوْلٌ بِهِ مَنْصُوْبٌ، وَ«هُنَّ» مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Mudari\' mabni atas sukun kerana Nun al-Niswah; Nun mabni atas fathah sebagai fa\'il; أَوْلَادَ maf\'ul bih dan هُنَّ mudaf ilayh.',
          },
        ],
      },
      {
        id: 'n5-irab-2',
        titleMalay: 'Model I\'rab Pertemuan Dua Damir Mansub (m.s. 116–117)',
        sentenceArabic: '﴿فَأَسْقَيْنَاكُمُوْهُ﴾ ۞ بَلَغْتَ صُنْعَ امْرِئٍ بَرٍّ إِخَالُكَهُ',
        contextMalay:
          'Model I\'rab kitab (m.s. 116–117) menunjukkan perhimpunan dua damir mansub yang damir pertamanya lebih ma\'rifah daripada yang kedua.',
        breakdown: [
          {
            wordArabic: 'فَأَسْقَيْنَاكُمُوْهُ',
            analysisArabic: 'أَسْقَى: فِعْلٌ مَاضٍ مَبْنِيٌّ عَلَى السُّكُوْنِ، وَ«نَا»: فَاعِلٌ، وَالكَافُ مَفْعُوْلٌ أَوَّلُ، وَالمِيْمُ عَلَامَةُ الجَمْعِ (أُشْبِعَتْ ضَمَّتُهَا وَاوًا)، وَالهَاءُ مَفْعُوْلٌ ثَانٍ. وَالشَّاهِدُ: اجْتِمَاعُ ضَمِيْرَيْنِ مَنْصُوْبَيْنِ وَالأَوَّلُ أَعْرَفُ، فَيَجُوْزُ فِيْ غَيْرِ القُرْآنِ انْفِصَالُ الثَّانِيْ (أَسْقَيْنَاكُمْ إِيَّاهُ).',
            analysisMalay: 'Fiil madi + نَا (fa\'il) + ك (maf\'ul 1) + م (tanda jamak) + هـ (maf\'ul 2). Damir pertama lebih ma\'rifah daripada kedua, maka harus berpisah di luar al-Quran.',
          },
          {
            wordArabic: 'إِخَالُكَهُ',
            analysisArabic: 'فِعْلٌ مُضَارِعٌ وَفَاعِلُهُ مُسْتَتِرٌ وُجُوْبًا تَقْدِيْرُهُ: أَنَا، وَالكَافُ مَفْعُوْلُهُ الأَوَّلُ، وَالهَاءُ مَفْعُوْلُهُ الثَّانِيْ، وَالجُمْلَةُ فِيْ مَحَلِّ جَرٍّ صِفَةٌ لِـ«امْرِئٍ». وَيَجُوْزُ فِيْ الضَّمِيْرِ الثَّانِيْ الفَصْلُ (إِخَالُكَ إِيَّاهُ).',
            analysisMalay: 'Fiil mudari\' (fa\'il mustatir wajib أَنَا) + ك (maf\'ul 1) + هـ (maf\'ul 2); jumlah menjadi sifat kepada امْرِئٍ. Boleh juga berpisah (إِخَالُكَ إِيَّاهُ).',
          },
        ],
      },
      {
        id: 'n5-irab-3',
        titleMalay: 'Model I\'rab Syair «حُبِّيْكَ» & Ayat «مِنْ لَدُنِّيْ» (m.s. 116–117)',
        sentenceArabic: 'لَقَدْ حُبِّيْكَ حَقًّا يَقِيْنَا ۞ ﴿قَدْ بَلَغْتَ مِنْ لَدُنِّيْ عُذْرًا﴾',
        contextMalay:
          'Model I\'rab kitab (m.s. 116–117) bagi masdar yang di-idafah-kan kepada damir fa\'il bersama maf\'ulnya (حُبِّيْكَ) serta Nun al-Wiqayah pada «مِنْ لَدُنِّيْ».',
        breakdown: [
          {
            wordArabic: 'حُبِّيْكَ',
            analysisArabic: 'حُبِّيْ: اسْمُ «كَانَ» مَرْفُوْعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى مَا قَبْلَ يَاءِ المُتَكَلِّمِ، وَاليَاءُ مُضَافٌ إِلَيْهِ (مِنْ إِضَافَةِ المَصْدَرِ لِفَاعِلِهِ)، وَالكَافُ ضَمِيْرُ المُخَاطَبِ مَفْعُوْلُهُ المَنْصُوْبُ مَحَلًّا. وَالشَّاهِدُ: يَجُوْزُ فِيْ الضَّمِيْرِ الثَّانِيْ الاِنْفِصَالُ (حُبِّيْ إِيَّاكَ).',
            analysisMalay: 'حُبِّيْ ism kana marfu\' dengan dammah muqaddarah sebelum Ya\'; Ya\' mudaf ilayh (masdar kepada fa\'il); Kaf damir mukhatab maf\'ul bih dan boleh dipisah (حُبِّيْ إِيَّاكَ).',
          },
          {
            wordArabic: 'مِنْ لَدُنِّيْ عُذْرًا',
            analysisArabic: 'مِنْ: حَرْفُ جَرٍّ. لَدُنْ: اسْمٌ بِمَعْنَى عِنْدَ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ جَرٍّ، وَالنُّوْنُ الثَّانِيَةُ لِلْوِقَايَةِ، وَاليَاءُ مُضَافٌ إِلَيْهِ، وَالجَارُّ وَالمَجْرُوْرُ مُتَعَلِّقٌ بِـ«بَلَغْتَ»، وَ«عُذْرًا» مَفْعُوْلٌ بِهِ.',
            analysisMalay: 'لَدُنْ isim mabni atas sukun pada kedudukan jarr oleh مِنْ; Nun kedua ialah Nun al-Wiqayah (fasih dikekalkan); Ya\' mudaf ilayh; عُذْرًا maf\'ul bih.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'النَّكِرَةُ',
        transliteration: 'al-Nakirah',
        meaningMalay: 'Isim yang menerima «أَلْ» dan memberi kesan ta\'rif kepadanya, atau menempati tempat kata yang menerima «أَلْ»',
        note: 'Contoh: رَجُلٌ (الرَّجُلُ) dan ذُوْ bermakna صَاحِبٌ.',
      },
      {
        termArabic: 'المَعْرِفَةُ',
        transliteration: 'al-Ma\'rifah',
        meaningMalay: 'Isim yang ditetapkan untuk menunjukkan sesuatu benda yang tertentu',
        note: 'Enam jenis: Damir, Isharah, \'Alam, Ber-Al, Mawsul, dan Mudaf kepada lima ini.',
      },
      {
        termArabic: 'الضَّمِيْرُ المُتَّصِلُ',
        transliteration: 'al-Damir al-Muttasil',
        meaningMalay: 'Damir yang tidak boleh memulakan ayat dan tidak terletak selepas «إِلَّا» secara pilihan biasa',
        note: 'Terbahagi 3: khusus rafa\' (5), kongsi nasab/jarr (3), dan kongsi ketiga-tiganya (نَا).',
      },
      {
        termArabic: 'الضَّمِيْرُ المُنْفَصِلُ',
        transliteration: 'al-Damir al-Munfasil',
        meaningMalay: 'Damir yang sah memulakan ayat dan terletak selepas «إِلَّا»',
        note: '12 rafa\' (أَنَا...) dan 12 nasab (إِيَّايَ...); tiada damir jarr munfasil.',
      },
      {
        termArabic: 'وَاجِبُ الاِسْتِتَارِ',
        transliteration: 'Wajib al-Istitar',
        meaningMalay: 'Damir tersembunyi yang tempatnya tidak boleh diganti oleh isim zahir mahupun damir munfasil',
        note: '4 tempat utama: Amar mufrad, dan Mudari\' bermula Hamzah, Nun, atau Ta\' tunggal.',
      },
      {
        termArabic: 'جَائِزُ الاِسْتِتَارِ',
        transliteration: 'Ja\'iz al-Istitar',
        meaningMalay: 'Damir tersembunyi yang tempatnya boleh diganti oleh isim zahir',
        note: 'Pada Mudari\' Ya\' gha\'ib, fiil ber-damir gha\'ib/gha\'ibah, dan sifat mahdah.',
      },
      {
        termArabic: 'أَعْرَفُ الضَّمَائِرِ (الأَخَصُّ)',
        transliteration: 'A\'raf al-Dama\'ir / al-Akhass',
        meaningMalay: 'Tahap kekhususan damir mengikut tertib ma\'rifah',
        note: 'Mutakallim paling khusus > Mukhatab > Gha\'ib.',
      },
      {
        termArabic: 'أَمْنُ اللَّبْسِ',
        transliteration: 'Amn al-Labs',
        meaningMalay: 'Terjamin daripada kekeliruan menentukan siapakah penerima (maf\'ul 1) dan objek (maf\'ul 2)',
        note: 'Syarat untuk mendahulukan damir gha\'ib ketika berpisah (الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ).',
      },
      {
        termArabic: 'نُوْنُ الوِقَايَةِ',
        transliteration: 'Nun al-Wiqayah',
        meaningMalay: 'Nun berbaris kasrah sebelum Ya\' al-Mutakallim untuk memelihara akhir fiil daripada kasrah atau perubahan',
        note: 'Wajib pada fiil, ism fi\'l, مِنْ/عَنْ; kebiasaan pada لَيْتَ, لَدُنْ, قَدْ, قَطْ.',
      },
      {
        termArabic: 'لَدُنْ وَقَدْ وَقَطْ',
        transliteration: 'Ladun, Qad & Qat',
        meaningMalay: 'Tiga kata nama khas yang menerima Nun al-Wiqayah apabila disandarkan kepada Ya\' al-Mutakallim',
        note: 'Fasih kekal Nun (لَدُنِّيْ، قَدْنِيْ، قَطْنِيْ), sedikit dibuang (لَدُنِيْ، قَدِيْ، قَطِيْ).',
      },
    ],
    practicalReflection: {
      titleMalay: 'Rumusan Peta Pintar Damir & Nun al-Wiqayah (Bab 05)',
      pointsMalay: [
        'Kenali perbezaan Damir Mustatir Wajib (اِجْتَهِدْ، أُحِبُّ، نُكْرِمُ، تَعْرِفُ) dengan Ja\'iz (مُحَمَّدٌ يَحْضُرُ، فَاهِمٌ): jika anda boleh meletakkan nama zahir menggantikan fa\'ilnya, maka ia Ja\'iz.',
        'Ingat kaedah emas sambung-pisah: sentiasa sambungkan damir selagi boleh, melainkan pada 4 tempat wajib pisah (seperti إِيَّاكَ نَعْبُدُ dan dua damir sama martabat) atau 3 tempat jawaz (سَلْنِيْهِ، كُنْتُهُ، ظَنَنْتُكَهُ).',
        'Bezakan kekerapan Nun al-Wiqayah: wajib pada fiil & مِنْ/عَنْ; kebiasaan kekal pada لَيْتَنِيْ, لَدُنِّيْ, قَدْنِيْ, قَطْنِيْ; kebiasaan gugur pada لَعَلِّيْ; sama rata pada إِنَّ/أَنَّ/لٰكِنَّ/كَأَنَّ.',
      ],
      actionPromptMalay:
        'Bina tiga ayat lengkap: satu mengandungi dua damir muttasil (أَعْطَيْتُكَهُ), satu mengandungi wajib infisal (إِيَّاكَ نَعْبُدُ atau أَعْطَيْتُكَ إِيَّاكَ), dan satu membandingkan لَيْتَنِيْ dengan لَعَلِّيْ.',
    },
    tutorPrompts: [
      'Mengapakah kata «ذُوْ» bermakna صَاحِبٌ dikira Nakirah sedangkan kata «عَبَّاسٌ» tidak dikira Nakirah?',
      'Terangkan mengapa Ibnu Malik hanya menyenaraikan «نَا» bagi damir yang berkongsi rafa\', nasab, dan jarr tanpa memasukkan «اليَاءُ» dan «هُمْ».',
      'Bezakan pandangan Ibnu Malik dan Sibawayh dalam isu «كُنْتُهُ» dan «خِلْتَنِيْهِ», serta nyatakan hukum Nun al-Wiqayah bersama لَيْتَ, لَعَلَّ, مِنْ, عَنْ, لَدُنْ, قَدْ, dan قَطْ.',
    ],
  },
  {
    id: 6,
    subjectId: 'nahu',
    numberLabel: '06',
    arabicTitle: 'العَلَمُ وَتَقْسِيْمَاتُهُ',
    malayTitle: 'Al-\'Alam (Kata Nama Khas) & Pembahagiannya',
    category: 'maarif',
    pageRange: 'm.s. 118–132',
    pdfPages: 'hlm. 109–123 (PDF songsang)',
    startBookPage: 118,
    summaryMalay:
      'Menghuraikan takrif al-\'Alam (kata nama khas tanpa qarinah), pembahagiannya kepada Isim, Kunyah dan Laqab beserta hukum susunan dan 4 gambaran I\'rab antara keduanya; perbezaan Murtajal dan Manqul; Mufrad dan tiga jenis Murakkab (Isnadi, Mazji, Idafi); serta perbezaan \'Alam Shakhs dan \'Alam Jins dari sudut lafaz dan makna.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 3 Kitab Taudhih al-Nahwi (m.s. 118–132): perbahasan terperinci al-\'Alam dan segala pembahagiannya menurut Syarah Ibnu Aqil.',
    subtopics: [
      {
        titleArabic: 'العَلَمُ وَتَعْرِيْفُهُ وَتَقْسِيْمُهُ إِلَى اسْمٍ وَكُنْيَةٍ وَلَقَبٍ',
        titleMalay: 'Takrif al-\'Alam: Isim, Kunyah & Laqab',
        bookPage: 118,
      },
      {
        titleArabic: 'التَّرْتِيْبُ بَيْنَ الاِسْمِ وَالكُنْيَةِ وَاللَّقَبِ وَإِعْرَابُهَا',
        titleMalay: 'Susunan & I\'rab Isim, Kunyah dan Laqab',
        bookPage: 121,
      },
      {
        titleArabic: 'المُرْتَجَلُ وَالمَنْقُوْلُ وَالمُفْرَدُ وَالمُرَكَّبُ',
        titleMalay: 'Murtajal & Manqul; Mufrad & 3 Murakkab',
        bookPage: 124,
      },
      {
        titleArabic: 'عَلَمُ الشَّخْصِ وَعَلَمُ الجِنْسِ وَأَحْكَامُهُمَا + تَطْبِيْقٌ وَإِعْرَابٌ',
        titleMalay: '\'Alam Shakhs, \'Alam Jins & I\'rab',
        bookPage: 128,
      },
    ],
    sections: [
      {
        id: 'n6-alam-taqsim',
        headingArabic: 'العَلَمُ وَتَعْرِيْفُهُ وَأَقْسَامُهُ (الاِسْمُ، الكُنْيَةُ، اللَّقَبُ)',
        headingMalay: '1. Takrif Al-\'Alam & Pembahagian Isim, Kunyah dan Laqab (m.s. 118–121)',
        arabicParagraphs: [
          'العَلَمُ هُوَ الاِسْمُ الَّذِيْ يُعَيِّنُ مُسَمَّاهُ تَعْيِيْنًا مُطْلَقًا، أَيْ بِلَا قَيْدٍ وَلَا قَرِيْنَةٍ. فَـ«الاِسْمُ» يَشْمَلُ النَّكِرَةَ وَالمَعْرِفَةَ، وَخَرَجَتِ النَّكِرَةُ بِـ«يُعَيِّنُ مُسَمَّاهُ»، وَخَرَجَتْ بَقِيَّةُ المَعَارِفِ بِـ«مُطْلَقًا (بِلَا قَرِيْنَةٍ)»؛ إِذِ الضَّمِيْرُ يُعَيِّنُ بِقَرِيْنَةِ التَّكَلُّمِ أَوِ الخِطَابِ أَوِ الغَيْبَةِ، وَالمَوْصُوْلُ بِقَرِيْنَةِ الصِّلَةِ، وَالإِشَارَةُ بِقَرِيْنَةِ الإِشَارَةِ الحِسِّيَّةِ، وَالمُعَرَّفُ بِأَلْ بِقَرِيْنَةِ «أَلْ» — أَمَّا العَلَمُ فَيُعَيِّنُ مُسَمَّاهُ بِوَضْعِهِ وَحْدَهُ.',
          'وَيُسَمَّى بِالعَلَمِ العُقَلَاءُ كَمُحَمَّدٍ وَجَعْفَرٍ وَسُعَادَ وَخِرْنِقَ (أُخْتِ طَرَفَةَ بْنِ العَبْدِ)، وَمَا يُؤْلَفُ مِنَ الحَيَوَانَاتِ كَـ«لَاحِقٍ» (فَرَسٍ) وَ«شَدْقَمٍ» (جَمَلٍ) وَ«هَيْلَةَ» (شَاةٍ) وَ«وَاشِقٍ» (كَلْبٍ)، وَأَسْمَاءُ البِلَادِ كَـ«مَكَّةَ» وَ«عَدَنٍ»، وَالقَبَائِلُ كَـ«قَرَنٍ» وَ«مُضَرَ».',
          'وَيَنْقَسِمُ العَلَمُ بِاعْتِبَارِ مَعْنَاهُ إِلَى ثَلَاثَةِ أَقْسَامٍ: ١– الاِسْمُ: مَا وُضِعَ لِيَدُلَّ عَلَى الذَّاتِ ابْتِدَاءً، وَلَيْسَ بِكُنْيَةٍ وَلَا لَقَبٍ (مُحَمَّدٌ، عَمْرٌو، حَسَنٌ، سُعَادُ). ٢– الكُنْيَةُ: مَا صُدِّرَ مِنْ الأَعْلَامِ بِأَبٍ، أَوْ أُمٍّ، أَوِ ابْنٍ، أَوْ بِنْتٍ، أَوْ أَخٍ، أَوْ أُخْتٍ، أَوْ عَمٍّ، أَوْ عَمَّةٍ (أَبُوْ عَبْدِ اللهِ، أُمُّ الخَيْرِ، ابْنُ مَسْعُوْدٍ). ٣– اللَّقَبُ: مَا أَشْعَرَ بِحَسَبِ وَضْعِهِ الأَصْلِيِّ بِرِفْعَةِ المُسَمَّى (زَيْنُ العَابِدِيْنَ، تَاجُ الدِّيْنِ، الرَّشِيْدُ) أَوْ ضِعَتِهِ (أَنْفُ النَّاقَةِ، كَلْبٌ، السَّفَّاحُ، الحُطَيْئَةُ).',
        ],
        malayParagraphs: [
          'Al-\'Alam (kata nama khas) ialah isim yang menetapkan perkara yang dinamakannya secara mutlak, iaitu tanpa sebarang ikatan atau petunjuk luar (qarinah). Perkataan «الاِسْمُ» merangkumi nakirah dan ma\'rifah; kata «يُعَيِّنُ مُسَمَّاهُ» mengeluarkan nakirah (kerana tidak menetapkan), dan «مُطْلَقًا / بِلَا قَرِيْنَةٍ» mengeluarkan jenis ma\'rifah yang lain kerana kesemuanya memerlukan qarinah (damir dengan qarinah mutakallim/mukhatab/gha\'ib, mawsul dengan silah, isharah dengan isyarat pancaindera, dan ber-Al dengan «أَلْ»). Al-\'Alam menetapkan bendanya dengan peletakan lafaz itu sendiri.',
          'Al-\'Alam digunakan untuk golongan berakal (مُحَمَّدٌ، جَعْفَرٌ، سُعَادُ، خِرْنِقُ), haiwan peliharaan/jinak yang dekat dengan manusia (لَاحِقٌ nama kuda, شَدْقَمٌ nama unta, هَيْلَةُ nama kambing, وَاشِقٌ nama anjing), nama negeri/tempat (مَكَّةُ، عَدَنٌ), dan nama kabilah (قَرَنٌ، مُضَرُ).',
          'Berdasarkan maknanya, al-\'Alam terbahagi kepada tiga: (1) Isim: nama asal yang diletakkan terus untuk menunjukkan zat bukan kunyah dan bukan gelaran (مُحَمَّدٌ، عَمْرٌو، حَسَنٌ، سُعَادُ); (2) Kunyah: nama yang dimulakan dengan kata أَبٌ, أُمٌّ, ابْنٌ, بِنْتٌ, أَخٌ, أُخْتٌ, عَمٌّ, atau عَمَّةٌ (أَبُوْ عَبْدِ اللهِ، أُمُّ الخَيْرِ، ابْنُ مَسْعُوْدٍ); dan (3) Laqab (gelaran): nama yang menurut makna asalnya memberi bayangan kemuliaan/kehebatan (زَيْنُ العَابِدِيْنَ، تَاجُ الدِّيْنِ، الرَّشِيْدُ) atau kerendahan/kecelaan (أَنْفُ النَّاقَةِ، كَلْبٌ، السَّفَّاحُ، الحُطَيْئَةُ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 118–121.',
      },
      {
        id: 'n6-tartib-irab',
        headingArabic: 'التَّرْتِيْبُ بَيْنَ الاِسْمِ وَالكُنْيَةِ وَاللَّقَبِ وَإِعْرَابُ اللَّقَبِ مَعَ الاِسْمِ',
        headingMalay: '2. Susunan & I\'rab Isim, Kunyah dan Laqab (m.s. 121–124)',
        arabicParagraphs: [
          'التَّرْتِيْبُ: إِذَا اجْتَمَعَ الاِسْمُ وَاللَّقَبُ وَجَبَ تَأْخِيْرُ اللَّقَبِ عَنِ الاِسْمِ (عَلِيٌّ زَيْنُ العَابِدِيْنَ، مُحَمَّدٌ نَجْمُ الدِّيْنِ) لِأَنَّهُ شَبِيْهٌ بِالنَّعْتِ، وَلَا يَجُوْزُ تَقْدِيْمُهُ إِلَّا قَلِيْلًا كَقَوْلِ الشَّاعِرِ: «بِأَنَّ ذَا الكَلْبِ عَمْرًا خَيْرُهُمْ حَسَبًا»، أَوْ إِذَا كَانَ اللَّقَبُ أَشْهَرَ مِنَ الاِسْمِ (﴿إِنَّمَا المَسِيْحُ عِيْسَى ابْنُ مَرْيَمَ﴾، المُتَنَبِّي أَحْمَدُ). أَمَّا الكُنْيَةُ فَلَا تَرْتِيْبَ بَيْنَهَا وَبَيْنَ غَيْرِهَا؛ فَيَجُوْزُ التَّقْدِيْمُ وَالتَّأْخِيْرُ مَعَ اللَّقَبِ (أَبُوْ عَلِيٍّ زَيْنُ العَابِدِيْنَ / زَيْنُ العَابِدِيْنَ أَبُوْ عَلِيٍّ) وَمَعَ الاِسْمِ (أَبُوْ حَفْصٍ عُمَرُ / عُمَرُ أَبُوْ حَفْصٍ). وَنَبَّهَ الشُّرَّاحُ عَلَى أَنَّ قَوْلَ ابْنِ مَالِكٍ «وَأَخِّرَنْ ذَا إِنْ سِوَاهُ صَحِبَا» يُوْهِمُ تَأْخِيْرَ اللَّقَبِ عَنِ الكُنْيَةِ أَيْضًا، وَالأَوْلَى رِوَايَةُ «إِنِ اسْمٌ صَحِبَا» أَوْ «سِوَاهَا».',
          'إِعْرَابُ اللَّقَبِ مَعَ الاِسْمِ: لِاجْتِمَاعِ الاِسْمِ وَاللَّقَبِ أَرْبَعُ صُوَرٍ فِيْ حُكْمَيْنِ: ١– إِنْ كَانَا مُفْرَدَيْنِ (سَعِيْدُ كُرْزٍ، مُحَمَّدُ شَرِيْفٍ): وَجَبَ عِنْدَ البَصْرِيِّيْنَ إِضَافَةُ الاِسْمِ إِلَى اللَّقَبِ (حَضَرَ سَعِيْدُ كُرْزٍ، رَأَيْتُ سَعِيْدَ كُرْزٍ، أُعْجِبْتُ بِسَعِيْدِ كُرْزٍ)، وَأَجَازَ الكُوْفِيُّوْنَ الإِتْبَاعَ عَلَى البَدَلِ أَوْ عَطْفِ البَيَانِ (سَعِيْدٌ كُرْزٌ، سَعِيْدًا كُرْزًا).',
          '٢– إِنْ لَمْ يَكُوْنَا مُفْرَدَيْنِ (أَنْ يَكُوْنَا مُرَكَّبَيْنِ مِثْلُ: عَبْدُ اللهِ شِهَابُ الدِّيْنِ، أَوِ الاِسْمُ مُفْرَدًا وَاللَّقَبُ مُرَكَّبًا مِثْلُ: سَعِيْدٌ أَنْفُ النَّاقَةِ، أَوِ الاِسْمُ مُرَكَّبًا وَاللَّقَبُ مُفْرَدًا مِثْلُ: عَبْدُ اللهِ شَرِيْفٌ): امْتَنَعَتِ الإِضَافَةُ وَجَازَ فِيْ اللَّقَبِ وَجْهَانِ: (أ) الإِتْبَاعُ بَدَلًا أَوْ عَطْفَ بَيَانٍ (جَاءَ سَعِيْدٌ أَنْفُ النَّاقَةِ، رَأَيْتُ سَعِيْدًا أَنْفَ النَّاقَةِ، مَرَرْتُ بِسَعِيْدٍ أَنْفِ النَّاقَةِ). (ب) القَطْعُ إِلَى الرَّفْعِ (عَلَى أَنَّهُ خَبَرٌ لِمُبْتَدَأٍ مَحْذُوْفٍ: هُوَ...) أَوْ إِلَى النَّصْبِ (عَلَى أَنَّهُ مَفْعُوْلٌ بِهِ لِفِعْلٍ مَحْذُوْفٍ: أَعْنِيْ...). وَقَاعِدَةُ القَطْعِ: مَعَ المَرْفُوْعِ يُقْطَعُ إِلَى النَّصْبِ (هٰذَا مُحَمَّدٌ زَيْنَ العَابِدِيْنَ)، وَمَعَ المَنْصُوْبِ إِلَى الرَّفْعِ (رَأَيْتُ مُحَمَّدًا زَيْنُ العَابِدِيْنَ)، وَمَعَ المَجْرُوْرِ إِلَى الرَّفْعِ أَوِ النَّصْبِ (مَرَرْتُ بِمُحَمَّدٍ زَيْنُ / زَيْنَ العَابِدِيْنَ).',
        ],
        malayParagraphs: [
          'Susunan: Apabila Isim dan Laqab berkumpul, wajib meletakkan Laqab selepas Isim (عَلِيٌّ زَيْنُ العَابِدِيْنَ، مُحَمَّدٌ نَجْمُ الدِّيْنِ) kerana Laqab menyerupai sifat (na\'at) yang sentiasa mengikut man\'utnya. Mendahulukan Laqab adalah sedikit/jarang seperti syair «بِأَنَّ ذَا الكَلْبِ عَمْرًا...», melainkan apabila Laqab jauh lebih masyhur daripada nama asal (المَسِيْحُ عِيْسَى ابْنُ مَرْيَمَ، المُتَنَبِّي أَحْمَدُ). Sebaliknya, Kunyah tidak terikat susunan wajib — boleh didahulukan atau dikemudiankan sama ada bersama Laqab (أَبُوْ عَلِيٍّ زَيْنُ العَابِدِيْنَ / زَيْنُ العَابِدِيْنَ أَبُوْ عَلِيٍّ) mahupun bersama Isim (أَبُوْ حَفْصٍ عُمَرُ / عُمَرُ أَبُوْ حَفْصٍ).',
          'I\'rab Isim dan Laqab terangkum dalam empat gabungan struktur di bawah dua hukum: (1) Jika kedua-duanya Mufrad (satu kata: سَعِيْدُ كُرْزٍ، مُحَمَّدُ شَرِيْفٍ), ulama Basrah mewajibkan Idafah (Isim menjadi mudaf, Laqab menjadi mudaf ilayh majrur), manakala ulama Kufah mengharuskan Itba\' (mengikut baris Isim sebagai badal atau \'atf bayan).',
          '(2) Jika salah satu atau kedua-duanya bukan Mufrad — iaitu kedua-duanya Murakkab (عَبْدُ اللهِ شِهَابُ الدِّيْنِ), Isim mufrad + Laqab murakkab (سَعِيْدٌ أَنْفُ النَّاقَةِ), atau Isim murakkab + Laqab mufrad (عَبْدُ اللهِ شَرِيْفٌ) — maka Idafah tertegah dan harus dua cara I\'rab pada Laqab: (a) Itba\' sebagai badal atau \'atf bayan; atau (b) Qat\' (memutuskan baris), iaitu menjadi marfu\' sebagai khabar kepada mubtada\' mahdhuf («هُوَ...»), atau mansub sebagai maf\'ul bih kepada fiil mahdhuf («أَعْنِيْ...»). Jika Isim marfu\' kita qat\' kepada nasab; jika Isim mansub kita qat\' kepada rafa\'; dan jika Isim majrur boleh qat\' kepada rafa\' atau nasab.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 121–124.',
      },
      {
        id: 'n6-murtajal-murakkab',
        headingArabic: 'المُرْتَجَلُ وَالمَنْقُوْلُ وَالمُفْرَدُ وَأَنْوَاعُ المُرَكَّبِ الثَّلَاثَةُ',
        headingMalay: '3. Murtajal & Manqul serta Mufrad & Tiga Jenis Murakkab (m.s. 124–128)',
        arabicParagraphs: [
          'يَنْقَسِمُ العَلَمُ بِحَسَبِ أَصْلِهِ وَوَضْعِهِ إِلَى: (١) مُرْتَجَلٍ: مَا لَمْ يَسْبِقْ لَهُ اسْتِعْمَالٌ قَبْلَ العَلَمِيَّةِ فِيْ غَيْرِهَا (سُعَادُ، إِسْمَاعِيْلُ، بَيْرُوْتُ، طَنْطَا، أُدَدٌ). (٢) مَنْقُوْلٍ: مَا سَبَقَ اسْتِعْمَالُهُ فِيْ شَيْءٍ آخَرَ ثُمَّ نُقِلَ إِلَى العَلَمِيَّةِ، وَالنَّقْلُ يَكُوْنُ مِنْ: مَصْدَرٍ (سَعْدٌ، فَضْلٌ)، أَوِ اسْمِ جِنْسٍ (أَسَدٌ، غَزَالٌ)، أَوْ وَصْفٍ — كَاسْمِ فَاعِلٍ (حَارِثٌ، مُؤْمِنٌ)، أَوِ اسْمِ مَفْعُوْلٍ (مَحْمُوْدٌ، مُصْطَفَى)، أَوْ صِفَةٍ مُشَبَّهَةٍ (سَعِيْدٌ، جَمِيْلَةُ)، أَوِ اسْمِ تَفْضِيْلٍ (أَكْرَمُ، أَشْرَفُ)، أَوِ اسْمِ آلَةٍ (مِفْتَاحٌ) — وَهٰذِهِ مُعْرَبَةٌ؛ أَوْ مِنْ فِعْلٍ وَحْدَهُ (جَادَ، يَزِيْدُ، سَامَحَ)؛ أَوْ مِنْ جُمْلَةٍ (فَتَحَ اللهُ، تَأَبَّطَ شَرًّا، شَابَ قَرْنَاهَا، زَيْدٌ قَائِمٌ، مَا شَاءَ اللهُ) وَتُعْرَبُ عَلَى الحِكَايَةِ.',
          'وَيَنْقَسِمُ العَلَمُ بِحَسَبِ لَفْظِهِ إِلَى مُفْرَدٍ (فَاطِمَةُ، مُحَمَّدٌ، مَكَّةُ — وَهُوَ مُعْرَبٌ) وَمُرَكَّبٍ، وَالمُرَكَّبُ ثَلَاثَةُ أَنْوَاعٍ: ١– المُرَكَّبُ الإِسْنَادِيُّ: مَا تَرَكَّبَ مِنْ جُمْلَةٍ اسْمِيَّةٍ أَوْ فِعْلِيَّةٍ (فَتَحَ اللهُ، جَادَ الرَّبُّ، زَيْدٌ قَائِمٌ، تَأَبَّطَ شَرًّا)، وَحُكْمُهُ أَنْ يُحْكَى (تُبْقَى حَرَكَةُ الكَلِمَتَيْنِ وَيُعْرَبُ بِحَرَكَاتٍ مُقَدَّرَةٍ مَنَعَ مِنْ ظُهُوْرِهَا الحِكَايَةُ: جَاءَ زَيْدٌ قَائِمٌ، رَأَيْتُ زَيْدٌ قَائِمٌ).',
          '٢– المُرَكَّبُ المَزْجِيُّ: كُلُّ كَلِمَتَيْنِ امْتَزَجَتَا وَجُعِلَتَا اسْمًا وَاحِدًا. فَإِنْ كَانَ مَخْتُوْمًا بِـ«وَيْهِ» (سِيْبَوَيْهِ، نِفْطَوَيْهِ): المَشْهُوْرُ بِنَاؤُهُ عَلَى الكَسْرِ فِيْ مَحَلِّ رَفْعٍ أَوْ نَصْبٍ أَوْ جَرٍّ، وَأَجَازَ بَعْضُهُمْ إِعْرَابَهُ مَمْنُوْعًا مِنَ الصَّرْفِ (جَاءَ سِيْبَوَيْهُ، رَأَيْتُ سِيْبَوَيْهَ). وَإِنْ لَمْ يَكُنْ مَخْتُوْمًا بِوَيْهِ (بَعْلَبَكُّ، حَضْرَمَوْتُ، مَعْدِيْكَرِبُ، بُوْرْسَعِيْدُ، طَبَرَسْتَانُ، نْيُوْيُوْرْكُ): فَفِيْهِ ثَلَاثَةُ أَوْجُهٍ: الأَشْهَرُ إِعْرَابُهُ إِعْرَابَ المَمْنُوْعِ مِنَ الصَّرْفِ (هٰذِهِ بَعْلَبَكُّ، شَاهَدْتُ بَعْلَبَكَّ، سَكَنْتُ فِيْ بَعْلَبَكَّ)، وَيَجُوْزُ البِنَاءُ عَلَى فَتْحِ الجُزْأَيْنِ (بَعْلَبَكَّ كَخَمْسَةَ عَشَرَ)، وَيَجُوْزُ إِعْرَابُهُ إِعْرَابَ المُتَضَايِفَيْنِ (هٰذِهِ بَعْلُ بَكٍّ، شَاهَدْتُ بَعْلَ بَكٍّ، بِبَعْلِ بَكٍّ).',
          '٣– المُرَكَّبُ الإِضَافِيُّ: مَا تَرَكَّبَ مِنْ مُضَافٍ وَمُضَافٍ إِلَيْهِ (عَبْدُ اللهِ، عَبْدُ الشَّمْسِ، أَبُوْ بَكْرٍ، أَبُوْ قُحَافَةَ، أُمُّ كُلْثُوْمٍ، سِتُّ الدَّارِ)؛ وَحُكْمُهُ أَنَّ جُزْءَهُ الأَوَّلَ (المُضَافَ) يُعْرَبُ حَسَبَ العَوَامِلِ (بِالحَرَكَاتِ أَوِ الحُرُوْفِ)، وَجُزْءَهُ الثَّانِيَ (المُضَافَ إِلَيْهِ) مَجْرُوْرٌ دَائِمًا (بِالكَسْرَةِ أَوْ بِالفَتْحَةِ إِذَا كَانَ مَمْنُوْعًا مِنَ الصَّرْفِ كَـ«أَبُوْ قُحَافَةَ»).',
        ],
        malayParagraphs: [
          'Dari segi asal peletakannya, al-\'Alam terbahagi dua: (1) Murtajal — kata yang direka terus sebagai nama khas tanpa pernah dipakai untuk makna lain sebelumnya (سُعَادُ، إِسْمَاعِيْلُ، بَيْرُوْتُ، طَنْطَا، أُدَدٌ); dan (2) Manqul — kata yang telah dipakai untuk makna lain sebelum dipindahkan menjadi nama khas, iaitu daripada masdar (سَعْدٌ، فَضْلٌ), isim jins (أَسَدٌ، غَزَالٌ), kata sifat (حَارِثٌ، مَحْمُوْدٌ، سَعِيْدٌ، أَكْرَمُ، مِفْتَاحٌ — semuanya mu\'rab), fiil tunggal (جَادَ، يَزِيْدُ — mu\'rab atau mamnu\' min al-sarf), atau ayat lengkap (فَتَحَ اللهُ، تَأَبَّطَ شَرًّا، شَابَ قَرْنَاهَا، زَيْدٌ قَائِمٌ — di-i\'rab secara Hikayah).',
          'Dari segi binaan lafaznya pula, al-\'Alam terbahagi kepada Mufrad (فَاطِمَةُ، مُحَمَّدٌ — mu\'rab) dan Murakkab (kata majmuk) dalam tiga bentuk: Pertama, Murakkab Isnadi (berbentuk ayat subjek-predikat seperti تَأَبَّطَ شَرًّا dan زَيْدٌ قَائِمٌ): ia di-i\'rab secara Hikayah (mengekalkan baris asal kedua-dua perkataan dan menggunakan baris muqaddarah).',
          'Kedua, Murakkab Mazji (dua perkataan sebati menjadi satu nama). Jika diakhiri «وَيْهِ» (سِيْبَوَيْهِ، نِفْطَوَيْهِ), pendapat mashhur ialah Mabni atas Kasrah dalam semua kedudukan (dan ada yang mengharuskan Mamnu\' min al-Sarf). Jika tidak berakhir dengan «وَيْهِ» (بَعْلَبَكُّ، حَضْرَمَوْتُ، بُوْرْسَعِيْدُ), ia ada tiga wajah: paling mashhur ialah Mamnu\' min al-Sarf (rafa\' dammah, nasab & jarr fathah); boleh juga Mabni atas fathah kedua-dua bahagian seperti خَمْسَةَ عَشَرَ; atau di-i\'rab secara Idafah (mudaf + mudaf ilayh: بَعْلُ بَكٍّ / حَضْرَمَوْتٍ).',
          'Ketiga, Murakkab Idafi (rangkaian mudaf dan mudaf ilayh seperti عَبْدُ اللهِ، عَبْدُ الشَّمْسِ، أَبُوْ بَكْرٍ، أَبُوْ قُحَافَةَ). Bahagian pertama (mudaf) di-i\'rab mengikut faktor ayat (dengan baris atau huruf), manakala bahagian kedua (mudaf ilayh) sentiasa majrur (dengan kasrah atau fathah jika mamnu\' min al-sarf).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 124–128.',
      },
      {
        id: 'n6-shakhs-jins',
        headingArabic: 'عَلَمُ الشَّخْصِ وَعَلَمُ الجِنْسِ وَأَحْكَامُهُمَا اللَّفْظِيَّةُ وَالمَعْنَوِيَّةُ',
        headingMalay: '4. \'Alam Shakhs & \'Alam Jins serta Hukum Lafzi & Maknawinya (m.s. 128–132)',
        arabicParagraphs: [
          'يَنْقَسِمُ العَلَمُ بِاعْتِبَارِ تَشْخِيْصِ مَعْنَاهُ إِلَى قِسْمَيْنِ: ١– عَلَمُ الشَّخْصِ: مَا يَدُلُّ عَلَى تَشْخِيْصِ مُسَمَّاهُ وَتَعْيِيْنِهِ تَعْيِيْنًا مُطْلَقًا، مِثْلُ: خَالِدٌ، أَحْمَدُ، سُعَادُ، بَيْرُوْتُ. ٢– عَلَمُ الجِنْسِ: مَا وُضِعَ لِلْأَجْنَاسِ الَّتِيْ لَا تُؤْلَفُ غَالِبًا كَالسِّبَاعِ وَالوُحُوْشِ (أُسَامَةُ لِلْأَسَدِ، ثُعَالَةُ لِلثَّعْلَبِ، أُمُّ عِرْيَطٍ لِلْعَقْرَبِ)، وَقَدْ يَكُوْنُ لِمَا يُؤْلَفُ (أَبُوْ الأَثْقَالِ لِلْبَغْلِ، أَبُوْ أَيُّوْبَ لِلْجَمَلِ، أَبُوْ صَابِرٍ لِلْحِمَارِ)، أَوْ لِبَعْضِ المَعَانِيْ (بَرَّةُ لِلْمَبَرَّةِ، فَجَارِ لِلْفَجْرَةِ مَبْنِيًّا عَلَى الكَسْرِ، يَسَارِ لِلْيُسْرِ، غُدْوَةُ وَبُكْرَةُ لِلْوَقْتَيْنِ المَعْرُوْفَيْنِ).',
          'وَحُكْمُ عَلَمِ الجِنْسِ كَعَلَمِ الشَّخْصِ فِيْ أَحْكَامِهِ اللَّفْظِيَّةِ؛ فَكِلَاهُمَا: (١) لَا يُضَافُ (لَا يُقَالُ: مُحَمَّدُنَا، وَلَا أُسَامَةُ الحَدِيْقَةِ)، (٢) وَلَا تَدْخُلُ عَلَيْهِ «أَلْ» المُعَرِّفَةُ (لَا يُقَالُ: العَمْرُوْ، وَلَا الأُسَامَةُ؛ لِئَلَّا يَجْتَمِعَ مُعَرِّفَانِ)، (٣) وَيُبْتَدَأُ بِهِ بِلَا مُسَوِّغٍ (مُحَمَّدٌ كَرِيْمٌ، أُسَامَةُ مُتَوَحِّشٌ)، (٤) وَيَصِحُّ مَجِيْءُ الحَالِ مُتَأَخِّرَةً عَنْهُ (جَاءَ عَلِيٌّ مُبْتَسِمًا، هٰذَا أُسَامَةُ مُكَشِّرًا)، (٥) وَيُمْنَعُ مِنَ الصَّرْفِ إِذَا وُجِدَ سَبَبٌ آخَرُ غَيْرُ العَلَمِيَّةِ كَالتَّأْنِيْثِ أَوْ وَزْنِ الفِعْلِ (جَاءَ أَحْمَدُ وَحَمْزَةُ، وَأُسَامَةُ وَثُعَالَةُ).',
          'أَمَّا حُكْمُ عَلَمِ الجِنْسِ المَعْنَوِيُّ: فَهُوَ كَالنَّكِرَةِ فِيْ المَعْنَى مِنْ جِهَةِ أَنَّهُ لَا يَخُصُّ وَاحِدًا بِعَيْنِهِ، فَكُلُّ أَسَدٍ يَصْدُقُ عَلَيْهِ «أُسَامَةُ» وَكُلُّ ثَعْلَبٍ «ثُعَالَةُ»؛ بِخِلَافِ عَلَمِ الشَّخْصِ الَّذِيْ يُرَادُ بِهِ فَرْدٌ مُعَيَّنٌ مُشَخَّصٌ. وَالفَرْقُ بَيْنَهُ وَبَيْنَ اسْمِ الجِنْسِ وَالنَّكِرَةِ: أَنَّ عَلَمَ الجِنْسِ مَوْضُوْعٌ لِلْحَقِيْقَةِ مُمَثَّلَةً فِيْ فَرْدٍ، وَاسْمَ الجِنْسِ لِلْحَقِيْقَةِ غَيْرَ مُمَثَّلَةٍ فِيْ فَرْدٍ، وَالنَّكِرَةَ لِفَرْدٍ وَاحِدٍ غَيْرِ مُعَيَّنٍ.',
        ],
        malayParagraphs: [
          'Dari segi penentuan individunya, al-\'Alam terbahagi kepada dua: (1) \'Alam Shakhs — menunjukkan individu tertentu yang dikenal pasti secara mutlak (خَالِدٌ، أَحْمَدُ، سُعَادُ، بَيْرُوْتُ); dan (2) \'Alam Jins — nama khas yang diletakkan untuk jenis/spesies haiwan yang biasanya tidak dijinakkan seperti binatang buas (أُسَامَةُ untuk singa, ثُعَالَةُ musang, أُمُّ عِرْيَطٍ kala jengking), kadang-kadang untuk haiwan jinak (أَبُوْ الأَثْقَالِ baghal, أَبُوْ أَيُّوْبَ unta, أَبُوْ صَابِرٍ keldai), atau untuk konsep makna abstrak (بَرَّةُ kebaikan, فَجَارِ kefasikan yang mabni atas kasrah, يَسَارِ kelapangan, غُدْوَةُ & بُكْرَةُ dua waktu pagi).',
          'Dari segi hukum lafaz (nahu), \'Alam Jins menyamai \'Alam Shakhs dalam lima perkara: (1) tidak boleh di-idafah-kan (tidak kata أُسَامَةُ الحَدِيْقَةِ); (2) tidak menerima «أَلْ» ta\'rif agar tidak berhimpun dua penentu (tidak kata الأُسَامَةُ); (3) sah menjadi mubtada\' tanpa syarat tambahan (أُسَامَةُ مُتَوَحِّشٌ); (4) sah didatangi oleh Hal selepasnya (هٰذَا أُسَامَةُ مُكَشِّرًا); dan (5) tegah tanwin (Mamnu\' min al-Sarf) jika disertai sebab kedua selain \'alamiyyah seperti ta\'nith atau wazan fiil (أَحْمَدُ، حَمْزَةُ، أُسَامَةُ، ثُعَالَةُ).',
          'Namun dari segi makna, \'Alam Jins sama seperti Nakirah kerana ia tidak merujuk seekor/satu individu tertentu sahaja — setiap singa layak dipanggil أُسَامَةُ — berbeza dengan \'Alam Shakhs yang khusus bagi satu individu tertentu. Pengarang membezakan antara \'Alam Jins (hakikat diwakili dalam individu), Ism Jins (hakikat mutlak tanpa gambaran individu), dan Nakirah (satu individu yang tidak ditentukan).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 128–132.',
      },
    ],
    evidences: [
      {
        id: 'n6-alf-1',
        type: 'alfiyah',
        arabicText:
          'اِسْمٌ يُعَيِّنُ المُسَمَّى مُطْلَقَا * عَلَمُهُ كَجَعْفَرٍ وَخِرْنِقَا\nوَقَرَنٍ وَعَدَنٍ وَلَاحِقِ * وَشَدْقَمٍ وَهَيْلَةٍ وَوَاشِقِ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٢٠',
        sourceMalay: 'Alfiyah Ibnu Malik · Takrif & Contoh Al-\'Alam (m.s. 120)',
        malayTranslation:
          'Kata nama yang menentukan perkara yang dinamainya secara mutlak ialah \'Alam-nya, seperti Ja\'far (lelaki), Khirniq (perempuan), Qaran (kabilah), \'Adan (negeri), Lahiq (kuda), Shadqam (unta), Haylah (kambing), dan Washiq (anjing).',
        takeawayMalay:
          'Dua bait asas yang merangkumkan takrif \'Alam serta tujuh golongan yang biasa diberi nama khas (\'Alam Shakhs).',
      },
      {
        id: 'n6-alf-2',
        type: 'alfiyah',
        arabicText:
          'وَاسْمًا أَتَى وَكُنْيَةً وَلَقَبَا * وَأَخِّرَنْ ذَا إِنْ سِوَاهُ صَحِبَا\nوَإِنْ يَكُوْنَا مُفْرَدَيْنِ فَأَضِفْ * حَتْمًا، وَإِلَّا أَتْبِعِ الَّذِيْ رَدِفْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٢٢ وَ ١٢٣',
        sourceMalay: 'Alfiyah Ibnu Malik · Isim, Kunyah, Laqab & Hukum I\'rabnya (m.s. 122–123)',
        malayTranslation:
          '\'Alam itu datang sebagai Isim, Kunyah, dan Laqab; dan akhirkanlah ini (Laqab) jika ditemani selainnya (Isim). Jika kedua-duanya mufrad maka wajibkanlah idafah (di sisi Basrah), dan jika tidak mufrad maka ikutkanlah (itba\' atau qat\') yang datang kemudian (Laqab).',
        takeawayMalay:
          'Menetapkan tertib wajib mengakhirkan Laqab selepas Isim serta perbezaan I\'rab ketika kedua-duanya mufrad (idafah) berbanding apabila salah satunya murakkab (itba\' atau qat\').',
      },
      {
        id: 'n6-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَمِنْهُ مَنْقُوْلٌ كَفَضْلٍ وَأَسَدْ * وَذُوْ ارْتِجَالٍ كَسُعَادَ وَأُدَدْ\nوَجُمْلَةٌ، وَمَا بِمَزْجٍ رُكِّبَا * ذَا إِنْ بِغَيْرِ «وَيْهِ» تَمَّ أُعْرِبَا\nوَشَاعَ فِيْ الأَعْلَامِ ذُوْ الإِضَافَةِ * كَعَبْدِ شَمْسٍ وَأَبِيْ قُحَافَةْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٢٧',
        sourceMalay: 'Alfiyah Ibnu Malik · Murtajal, Manqul & 3 Jenis Murakkab (m.s. 127)',
        malayTranslation:
          'Sebahagian \'Alam adalah Manqul seperti Fadl dan Asad, dan ada yang Murtajal seperti Su\'ad dan Udad. Ada juga berbentuk Jumlah (Isnadi), dan Murakkab Mazji — jenis ini jika tidak berakhir dengan «وَيْهِ» di-i\'rab-kan (sebagai Mamnu\' min al-Sarf). Dan tersebar luas pada \'Alam jenis Idafi seperti \'Abdu Shams dan Abu Quhafah.',
        takeawayMalay:
          'Contoh Ibnu Malik «عَبْدُ شَمْسٍ» dan «أَبُوْ قُحَافَةَ» memberi isyarat bahawa mudaf di-i\'rab-kan sama ada dengan baris atau huruf, manakala mudaf ilayh sentiasa majrur sama ada munsarif atau mamnu\' min al-sarf.',
      },
      {
        id: 'n6-alf-4',
        type: 'alfiyah',
        arabicText:
          'وَوَضَعُوْا لِبَعْضِ الأَجْنَاسِ عَلَمْ * كَعَلَمِ الأَشْخَاصِ لَفْظًا، وَهُوَ عَمْ\nمِنْ ذَاكَ أُمُّ عِرْيَطٍ لِلْعَقْرَبِ * وَهٰكَذَا ثُعَالَةٌ لِلثَّعْلَبِ\nوَمِثْلُهُ بَرَّةُ لِلْمَبَرَّةْ * كَذَا فَجَارِ عَلَمٌ لِلْفَجْرَةْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٣٠',
        sourceMalay: 'Alfiyah Ibnu Malik · \'Alam al-Jins Bagi Benda & Makna (m.s. 130)',
        malayTranslation:
          'Mereka (orang Arab) meletakkan bagi sebahagian jenis kata nama khas (\'Alam Jins) yang menyamai \'Alam Shakhs dari sudut hukum lafaz, sedangkan maknanya umum. Antaranya أُمُّ عِرْيَطٍ untuk kala jengking, ثُعَالَةُ untuk musang, dan seumpamanya بَرَّةُ untuk kebaikan serta فَجَارِ sebagai \'alam bagi kefasikan.',
        takeawayMalay:
          'Menegaskan kesamaan hukum lafaz antara \'Alam Jins dan \'Alam Shakhs di samping keluasan maknanya bagi semua individu dalam spesies tersebut.',
      },
      {
        id: 'n6-syahid-1',
        type: 'syahid',
        arabicText:
          'بِأَنَّ ذَا الكَلْبِ عَمْرًا خَيْرُهُمْ حَسَبًا * بِبَطْنِ شَرْيَانَ يَعْوِيْ حَوْلَهُ الذِّيْبُ',
        sourceArabic: 'جَنُوْبُ أُخْتُ عَمْرٍو ذِيْ الكَلْبِ — م.س. ١٢١',
        sourceMalay: 'Syahid Syair Arab · Mendahulukan Laqab Atas Isim Secara Jarang (m.s. 121)',
        malayTranslation:
          'Bahawa Dha al-Kalb iaitu \'Amr adalah sebaik-baik mereka dari segi keturunan mulia; (jasadnya) di lembah Sharyan sedang serigala melolong di sekelilingnya.',
        takeawayMalay:
          'Syahid yang menunjukkan pendahuluan Laqab («ذَا الكَلْبِ») ke atas Isim («عَمْرًا») sebagai pengecualian yang jarang (qalil) dalam syair.',
      },
      {
        id: 'n6-syahid-2',
        type: 'syahid',
        arabicText:
          'وَمَا اهْتَزَّ عَرْشُ اللهِ مِنْ أَجْلِ هَالِكٍ * سَمِعْنَا بِهِ إِلَّا لِسَعْدِ أَبِيْ عَمْرٍو',
        sourceArabic: 'شَاهِدُ نَمُوْذَجِ الإِعْرَابِ — م.س. ١٣٢',
        sourceMalay: 'Syahid Syair · Badal Kunyah Murakkab Selepas Isim (m.s. 132)',
        malayTranslation:
          'Tidak pernah bergegar \'Arasy Allah kerana kematian seorang yang kami dengar beritanya melainkan kerana Sa\'d Abi \'Amr (Sa\'d bin Mu\'adh r.a.).',
        takeawayMalay:
          'Contoh I\'rab rasmi kitab bagi gabungan Isim dan Kunyah Murakkab: «أَبِيْ» di-i\'rab sebagai badal atau \'atf bayan yang majrur dengan Ya\' (Asma\' Sittah).',
      },
    ],
    irabModels: [
      {
        id: 'n6-irab-1',
        titleMalay: 'Model I\'rab Gabungan Kunyah & Isim: أَقْسَمَ بِاللهِ أَبُوْ حَفْصٍ عُمَرُ (m.s. 132)',
        sentenceArabic: 'أَقْسَمَ بِاللهِ أَبُوْ حَفْصٍ عُمَرُ ۞ عَلِيٌّ زَيْنُ العَابِدِيْنَ سَيِّدُ الزُّهَّادِ',
        contextMalay:
          'Model I\'rab kitab (m.s. 132) bagi Kunyah Murakkab yang mendahului Isim serta Isim yang diikuti oleh Laqab Murakkab.',
        breakdown: [
          {
            wordArabic: 'أَبُوْ حَفْصٍ عُمَرُ',
            analysisArabic: 'أَبُوْ: فَاعِلُ «أَقْسَمَ» مَرْفُوْعٌ بِالوَاوِ نِيَابَةً عَنِ الضَّمَّةِ لِأَنَّهُ مِنَ الأَسْمَاءِ الخَمْسَةِ، وَ«حَفْصٍ» مُضَافٌ إِلَيْهِ مَجْرُوْرٌ. وَ«عُمَرُ»: بَدَلٌ أَوْ عَطْفُ بَيَانٍ مَرْفُوْعٌ بِالضَّمَّةِ بِلَا تَنْوِيْنٍ (وَلَا تَأْتِيْ الإِضَافَةُ لِأَنَّ الكُنْيَةَ مُرَكَّبَةٌ).',
            analysisMalay: 'أَبُوْ fa\'il marfu\' dengan Waw (Asma\' Sittah), حَفْصٍ mudaf ilayh; عُمَرُ badal atau \'atf bayan (tidak boleh idafah kerana kunyah adalah murakkab).',
          },
          {
            wordArabic: 'عَلِيٌّ زَيْنُ العَابِدِيْنَ',
            analysisArabic: 'عَلِيٌّ: مُبْتَدَأٌ مَرْفُوْعٌ بِالضَّمَّةِ. «زَيْنُ»: بَدَلٌ أَوْ عَطْفُ بَيَانٍ مَرْفُوْعٌ بِالضَّمَّةِ (لِأَنَّ اللَّقَبَ مُرَكَّبٌ فَتَمْتَنِعُ الإِضَافَةُ، وَيَجُوْزُ قَطْعُهُ بِالنَّصْبِ: زَيْنَ العَابِدِيْنَ). وَ«العَابِدِيْنَ»: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِاليَاءِ.',
            analysisMalay: 'عَلِيٌّ mubtada\'; زَيْنُ badal atau \'atf bayan marfu\' (tidak boleh idafah kerana laqab berbentuk murakkab idafi); العَابِدِيْنَ mudaf ilayh majrur dengan Ya\'.',
          },
        ],
      },
      {
        id: 'n6-irab-2',
        titleMalay: 'Model I\'rab Isim & Laqab Mufrad: جَاءَ مُحَمَّدُ شَرِيْفٍ (m.s. 132)',
        sentenceArabic: 'جَاءَ مُحَمَّدُ شَرِيْفٍ',
        contextMalay:
          'Model I\'rab kitab (m.s. 132) apabila Isim dan Laqab kedua-duanya berbentuk Mufrad.',
        breakdown: [
          {
            wordArabic: 'جَاءَ',
            analysisArabic: 'فِعْلٌ مَاضٍ مَبْنِيٌّ عَلَى الفَتْحِ لَا مَحَلَّ لَهُ مِنَ الإِعْرَابِ.',
            analysisMalay: 'Fiil madi mabni atas fathah.',
          },
          {
            wordArabic: 'مُحَمَّدُ شَرِيْفٍ',
            analysisArabic: 'مُحَمَّدُ: فَاعِلٌ مَرْفُوْعٌ بِالضَّمَّةِ (بِلَا تَنْوِيْنٍ لِلْإِضَافَةِ). شَرِيْفٍ: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِالكَسْرَةِ، وَصَحَّتِ الإِضَافَةُ لِأَنَّهُمَا مُفْرَدَانِ (مَذْهَبُ البَصْرِيِّيْنَ)، وَيَجُوْزُ عِنْدَ الكُوْفِيِّيْنَ أَنْ يَكُوْنَ «شَرِيْفٌ» بَدَلًا أَوْ عَطْفَ بَيَانٍ.',
            analysisMalay: 'مُحَمَّدُ fa\'il (tanpa tanwin kerana menjadi mudaf); شَرِيْفٍ mudaf ilayh majrur (wajib idafah di sisi Basrah kerana kedua-duanya mufrad; harus Itba\' di sisi Kufah).',
          },
        ],
      },
      {
        id: 'n6-irab-3',
        titleMalay: 'Model I\'rab Syahid Badal Kunyah: إِلَّا لِسَعْدِ أَبِيْ عَمْرٍو (m.s. 132)',
        sentenceArabic: 'وَمَا اهْتَزَّ عَرْشُ اللهِ مِنْ أَجْلِ هَالِكٍ * سَمِعْنَا بِهِ إِلَّا لِسَعْدِ أَبِيْ عَمْرٍو',
        contextMalay:
          'Model I\'rab kitab (m.s. 132) bagi Isim diikuti Kunyah Murakkab dalam kedudukan Jarr.',
        breakdown: [
          {
            wordArabic: 'إِلَّا لِسَعْدِ',
            analysisArabic: 'إِلَّا: أَدَاةُ اسْتِثْنَاءٍ مُلْغَاةٌ (لِأَنَّ الاِسْتِثْنَاءَ نَاقِصٌ مَنْفِيٌّ). لِسَعْدِ: جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِـ«اهْتَزَّ».',
            analysisMalay: 'إِلَّا kata pengecualian yang mulghah; لِسَعْدِ jarr majrur bertakluk kepada اهْتَزَّ.',
          },
          {
            wordArabic: 'أَبِيْ عَمْرٍو',
            analysisArabic: 'أَبِيْ: بَدَلٌ مِنْ «سَعْدٍ» أَوْ عَطْفُ بَيَانٍ مَجْرُوْرٌ وَعَلَامَةُ جَرِّهِ اليَاءُ لِأَنَّهُ مِنَ الأَسْمَاءِ السِّتَّةِ، وَ«عَمْرٍو» مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِالكَسْرَةِ.',
            analysisMalay: 'أَبِيْ badal atau \'atf bayan kepada سَعْدِ, majrur dengan Ya\' kerana termasuk Asma\' Sittah; عَمْرٍو mudaf ilayh.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'العَلَمُ',
        transliteration: 'al-\'Alam',
        meaningMalay: 'Isim yang menetapkan perkara yang dinamainya secara mutlak tanpa perlu qarinah luar',
        note: 'Menetapkan zatnya terus melalui lafaznya sendiri (خَالِدٌ، مَكَّةُ).',
      },
      {
        termArabic: 'الكُنْيَةُ وَاللَّقَبُ',
        transliteration: 'al-Kunyah wal-Laqab',
        meaningMalay: 'Kunyah bermula أَب/أُمّ/ابْن dsb.; Laqab gelaran pujian atau celaan',
        note: 'Laqab wajib di belakang Isim; Kunyah bebas susunannya.',
      },
      {
        termArabic: 'الإِتْبَاعُ وَالقَطْعُ',
        transliteration: 'al-Itba\' wal-Qat\'',
        meaningMalay: 'Dua cara I\'rab apabila Isim atau Laqab berbentuk Murakkab (tidak boleh idafah)',
        note: 'Itba\' ikut baris asal; Qat\' rafa\' (khabar هُوَ) atau nasab (maf\'ul أَعْنِيْ).',
      },
      {
        termArabic: 'العَلَمُ المُرْتَجَلُ',
        transliteration: 'al-\'Alam al-Murtajal',
        meaningMalay: 'Nama khas yang dicipta terus untuk nama tanpa makna terdahulu sebelumnya',
        note: 'Contoh: سُعَادُ، إِسْمَاعِيْلُ، بَيْرُوْتُ، طَنْطَا.',
      },
      {
        termArabic: 'العَلَمُ المَنْقُوْلُ',
        transliteration: 'al-\'Alam al-Manqul',
        meaningMalay: 'Nama khas yang dipindahkan daripada masdar, isim jins, sifat, fiil, atau ayat',
        note: 'Contoh: فَضْلٌ (masdar), أَسَدٌ (jins), مَحْمُوْدٌ (sifat), فَتَحَ اللهُ (jumlah).',
      },
      {
        termArabic: 'المُرَكَّبُ الإِسْنَادِيُّ',
        transliteration: 'al-Murakkab al-Isnadi',
        meaningMalay: 'Nama khas yang berasal daripada satu ayat lengkap (jumlah ismiyyah/fi\'liyyah)',
        note: 'Hukum I\'rabnya secara Hikayah (baris asal dikekalkan): تَأَبَّطَ شَرًّا، زَيْدٌ قَائِمٌ.',
      },
      {
        termArabic: 'المُرَكَّبُ المَزْجِيُّ',
        transliteration: 'al-Murakkab al-Mazji',
        meaningMalay: 'Dua perkataan digabungkan sebati menjadi satu nama khas',
        note: 'Berakhir وَيْهِ mabni kasrah (سِيْبَوَيْهِ); selainnya mashhur Mamnu\' min al-Sarf (بَعْلَبَكُّ).',
      },
      {
        termArabic: 'المُرَكَّبُ الإِضَافِيُّ',
        transliteration: 'al-Murakkab al-Idafi',
        meaningMalay: 'Nama khas yang terbina daripada rangkaian mudaf dan mudaf ilayh',
        note: 'Mudaf di-i\'rab ikut amil (عَبْدُ، أَبُوْ); mudaf ilayh sentiasa majrur.',
      },
      {
        termArabic: 'عَلَمُ الشَّخْصِ',
        transliteration: '\'Alam al-Shakhs',
        meaningMalay: 'Kata nama khas yang merujuk satu individu atau tempat tertentu',
        note: 'Tidak menerima tanwin jika ada sebab kedua, tidak boleh idafah atau ber-أَلْ.',
      },
      {
        termArabic: 'عَلَمُ الجِنْسِ',
        transliteration: '\'Alam al-Jins',
        meaningMalay: 'Kata nama khas bagi mewakili sesuatu jenis (haiwan atau makna) secara menyeluruh',
        note: 'Hukum lafaz seperti \'Alam Shakhs (أُسَامَةُ); hukum makna umum seperti Nakirah.',
      },
    ],
    practicalReflection: {
      titleMalay: 'Panduan Pantas Mengenal & Meng-I\'rab al-\'Alam (Bab 06)',
      pointsMalay: [
        'Apabila menyusun nama penuh (Isim + Kunyah + Laqab), letakkan Laqab selepas Isim (kecuali Laqab lebih terkenal seperti المَسِيْحُ عِيْسَى), manakala Kunyah boleh diletakkan di hadapan, tengah, atau belakang.',
        'Periksa bilangan perkataan sebelum meng-i\'rab-kan Isim & Laqab: Mufrad + Mufrad → wajib Idafah (سَعِيْدُ كُرْزٍ); jika salah satu Murakkab → haram Idafah, gunakan Itba\' atau Qat\'.',
        'Ingat hukum tiga jenis Murakkab: Isnadi → Hikayah (زَيْدٌ قَائِمٌ); Mazji berakhir وَيْهِ → Mabni Kasrah (سِيْبَوَيْهِ); Mazji biasa → Mamnu\' min al-Sarf (بَعْلَبَكُّ); Idafi → Mudaf ikut amil & Mudaf Ilayh majrur (أَبُوْ قُحَافَةَ).',
      ],
      actionPromptMalay:
        'Senaraikan semua bentuk susunan yang sah bagi tiga serangkai nama «أَبُوْ عُثْمَانَ · عَمْرٌو · الجَاحِظُ» dan i\'rabkan «جَاءَ عَبْدُ اللهِ شِهَابُ الدِّيْنِ» mengikut wajah Itba\' dan Qat\'.',
    },
    tutorPrompts: [
      'Bagaimanakah takrif al-\'Alam mengeluarkan kesemua lima jenis Ma\'rifah yang lain?',
      'Terangkan empat gambaran pertemuan Isim dan Laqab beserta perbezaan antara wajah Itba\' dan Qat\'.',
      'Apakah persamaan dan perbezaan antara \'Alam Shakhs, \'Alam Jins, Ism Jins, dan Nakirah?',
    ],
  },
  {
    id: 7,
    subjectId: 'nahu',
    numberLabel: '07',
    arabicTitle: 'اسْمُ الإِشَارَةِ',
    malayTitle: 'Ism al-Isharah (Kata Tunjuk Benda & Tempat)',
    category: 'maarif',
    pageRange: 'm.s. 133–139',
    pdfPages: 'hlm. 102–108 (PDF songsang)',
    startBookPage: 133,
    summaryMalay:
      'Menghuraikan takrif Ism al-Isharah (kata tunjuk), pembahagian lafaz bagi mufrad, muthanna dan jamak (muzakkar dan muannath), perbezaan martabat dekat/sederhana/jauh antara Ibnu Malik dan Jumhur (berserta hukum Kaf al-Khitab, Lam al-Bu\'d, dan Ha\' al-Tanbih), serta kata tunjuk khusus bagi tempat beserta latihan dan model I\'rab.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 3 Kitab Taudhih al-Nahwi (m.s. 133–139): perbahasan Ism al-Isharah bagi benda dan tempat menurut Syarah Ibnu Aqil.',
    subtopics: [
      {
        titleArabic: 'اسْمُ الإِشَارَةِ لِلْمُفْرَدِ وَالمُثَنَّى وَالجَمْعِ',
        titleMalay: 'Ism Isharah Mufrad, Muthanna & Jamak',
        bookPage: 133,
      },
      {
        titleArabic: 'مَرَاتِبُ المُشَارِ إِلَيْهِ (القُرْبُ وَالبُعْدُ وَالوُسْطَى)',
        titleMalay: 'Martabat Dekat, Sederhana & Jauh',
        bookPage: 135,
      },
      {
        titleArabic: 'الإِشَارَةُ إِلَى المَكَانِ (هُنَا، هُنَاكَ، ثَمَّ)',
        titleMalay: 'Kata Tunjuk Khusus Tempat',
        bookPage: 137,
      },
      {
        titleArabic: 'أَسْئِلَةٌ وَتَطْبِيْقٌ وَنَمُوْذَجٌ لِلْإِعْرَابِ',
        titleMalay: 'Latihan & Contoh I\'rab Isharah',
        bookPage: 138,
      },
    ],
    sections: [
      {
        id: 'n7-mufrad',
        headingArabic: 'تَعْرِيْفُ اسْمِ الإِشَارَةِ وَأَلْفَاظُ المُفْرَدِ (المُذَكَّرِ وَالمُؤَنَّثِ)',
        headingMalay: '1. Takrif Ism al-Isharah & Lafaz Mufrad Muzakkar / Muannath (m.s. 133)',
        arabicParagraphs: [
          'اسْمُ الإِشَارَةِ هُوَ اسْمٌ يُعَيِّنُ مُسَمَّاهُ بِوَاسِطَةِ إِشَارَةٍ حِسِّيَّةٍ، كَأَنْ تَرَى غَزَالًا فَتَقُوْلَ: «ذَا غَزَالٌ». وَالغَالِبُ أَنْ يَكُوْنَ المُشَارُ إِلَيْهِ مَحْسُوْسًا (هٰذَا كِتَابٌ، هٰذَا غَزَالٌ)، وَقَدْ يَكُوْنُ شَيْئًا مَعْنَوِيًّا إِذَا نُزِّلَ مَنْزِلَةَ المَحْسُوْسِ (هٰذَا رَأْيٌ يَحْتَاجُ إِلَى أَدِلَّةٍ). وَالمُشَارُ إِلَيْهِ يَكُوْنُ مُفْرَدًا أَوْ مُثَنًّى أَوْ جَمْعًا، وَكُلٌّ مِنْهَا إِمَّا مُذَكَّرٌ أَوْ مُؤَنَّثٌ.',
          '١– المُفْرَدُ المُذَكَّرُ: يُشَارُ إِلَيْهِ بِلَفْظٍ وَاحِدٍ هُوَ «ذَا»، سَوَاءٌ أَكَانَ المُفْرَدُ مُذَكَّرًا حَقِيْقَةً (ذَا كِتَابٌ، هٰذَا مُحَمَّدٌ) أَمْ حُكْمًا بِتَنْزِيْلِ المُؤَنَّثِ مَنْزِلَةَ المُذَكَّرِ كَقَوْلِهِ تَعَالَى: ﴿فَلَمَّا رَأَى الشَّمْسَ بَازِغَةً قَالَ هٰذَا رَبِّيْ﴾. وَقَدِ اخْتُلِفَ فِيْ أَلِفِ «ذَا»: يَرَى البَصْرِيُّوْنَ أَنَّهَا مِنْ نَفْسِ الكَلِمَةِ (ثُنَائِيَّةُ الوَضْعِ كَمَا يَرَى السِّيْرَافِيُّ، أَوْ ثُلَاثِيَّةٌ أَصْلُهَا «ذَيَيَ» حُذِفَتْ لَامُهُ تَخْفِيْفًا ثُمَّ قُلِبَتْ عَيْنُهُ أَلِفًا)، وَيَرَى الكُوْفِيُّوْنَ أَنَّهَا مَوْضُوْعَةٌ عَلَى حَرْفٍ وَاحِدٍ وَزِيْدَتِ الأَلِفُ لِبَيَانِ حَرَكَةِ الذَّالِ.',
          '٢– المُفْرَدَةُ المُؤَنَّثَةُ: يُشَارُ إِلَيْهَا بِعَشَرَةِ أَلْفَاظٍ هِيَ: «ذِيْ»، وَ«ذِهْ» (بِسُكُوْنِ الهَاءِ)، وَ«ذِهِ» (بِكَسْرِ الهَاءِ بِاخْتِلَاسٍ — أَيِ النُّطْقِ بِالحَرَكَةِ بِسُرْعَةٍ وَخَطْفٍ — أَوْ بِإِشْبَاعٍ يَنْشَأُ عَنْهُ يَاءٌ)، وَ«تِيْ»، وَ«تَا»، وَ«تِهْ» (بِسُكُوْنِ الهَاءِ)، وَ«تِهِ» (بِكَسْرِ الهَاءِ بِاخْتِلَاسٍ أَوْ بِإِشْبَاعٍ)، وَ«ذَاتُ». فَاخْتَصَرَ ابْنُ مَالِكٍ مِنْهَا أَرْبَعَةً مَشْهُوْرَةً فِيْ قَوْلِهِ: «بِذِيْ، وَذِهْ تِيْ، تَا عَلَى الأُنْثَى اقْتَصِرْ».',
        ],
        malayParagraphs: [
          'Ism al-Isharah ialah kata nama yang menetapkan perkara yang dinamainya dengan perantaraan isyarat pancaindera, seperti apabila anda melihat seekor kijang lalu berkata «ذَا غَزَالٌ». Kebiasaannya benda yang ditunjuk (Mushar Ilayh) bersifat maujud yang dapat dilihat («هٰذَا كِتَابٌ»), dan kadang-kadang bersifat abstrak/maknawi apabila dianggap seakan benda nyata («هٰذَا رَأْيٌ يَحْتَاجُ إِلَى أَدِلَّةٍ»). Perkara yang ditunjuk terbahagi kepada mufrad, muthanna, dan jamak — setiap satunya sama ada muzakkar atau muannath.',
          'Pertama, Mufrad Muzakkar: ditunjuk dengan satu lafaz iaitu «ذَا» sama ada muzakkar secara hakiki («هٰذَا مُحَمَّدٌ») atau secara hukum apabila sesuatu muannath diturunkan taraf seperti muzakkar dalam firman Allah: ﴿فَلَمَّا رَأَى الشَّمْسَ بَازِغَةً قَالَ هٰذَا رَبِّيْ﴾. Ulama berselisih tentang alif pada «ذَا»: mazhab Basrah berpendapat alif itu sebahagian asal kalimah (sama ada binaan dua huruf menurut al-Sirafi, atau tiga huruf asalnya «ذَيَيَ» yang digugurkan lam lalu ditukar \'ain kepada alif); manakala mazhab Kufah menyatakan ia terbina atas satu huruf («ذ») dan ditambah alif bagi memperjelas baris dhal.',
          'Kedua, Mufrad Muannath: ditunjuk dengan sepuluh lafaz: (1) ذِيْ, (2) ذِهْ (sukun ha\'), (3–4) ذِهِ (kasrah ha\' secara Ikhtilas — menyebut baris dengan cepat — atau secara Ishba\' sehingga melahirkan bunyi ya\'), (5) تِيْ, (6) تَا, (7) تِهْ (sukun ha\'), (8–9) تِهِ (kasrah ha\' secara Ikhtilas atau Ishba\'), dan (10) ذَاتُ. Dalam Alfiyah, Ibnu Malik meringkaskan empat lafaz utama sahaja: ذِيْ, ذِهْ, تِيْ, dan تَا.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 133–134.',
      },
      {
        id: 'n7-muthanna-jamak',
        headingArabic: 'أَسْمَاءُ الإِشَارَةِ لِلْمُثَنَّى وَالجَمْعِ',
        headingMalay: '2. Kata Tunjuk Muthanna & Jamak (m.s. 134)',
        arabicParagraphs: [
          '٣– المُثَنَّى: يُشَارُ إِلَى المُثَنَّى المُذَكَّرِ بِـ«ذَانِ» فِيْ حَالَةِ الرَّفْعِ، وَ«ذَيْنِ» فِيْ حَالَتَيِ النَّصْبِ وَالجَرِّ (ذَانِ طَالِبَانِ، رَأَيْتُ ذَيْنِ الطَّالِبَيْنِ، مَرَرْتُ بِذَيْنِ الطَّالِبَيْنِ). وَيُشَارُ إِلَى المُثَنَّى المُؤَنَّثِ بِـ«تَانِ» فِيْ حَالَةِ الرَّفْعِ، وَ«تَيْنِ» فِيْ حَالَتَيِ النَّصْبِ وَالجَرِّ (تَانِ طَالِبَتَانِ، أَكْرَمْتُ تَيْنِ الطَّالِبَتَيْنِ).',
          '٤– الجَمْعُ: يُشَارُ إِلَى الجَمْعِ مُطْلَقًا — أَيْ مُذَكَّرًا أَوْ مُؤَنَّثًا، عَاقِلًا أَوْ غَيْرَ عَاقِلٍ — بِلَفْظِ «أُوْلَاءِ» بِالمَدِّ (وَهِيَ لُغَةُ أَهْلِ الحِجَازِ وَبِهَا وَرَدَ القُرْآنُ الكَرِيْمُ، وَهِيَ الأَوْلَى وَالأَفْصَحُ)، أَوْ «أُوْلَى» بِالقَصْرِ (وَهِيَ لُغَةُ تَمِيْمٍ). وَقَدْ تَلْحَقُ «أُوْلَاءِ» هَاءُ التَّنْبِيْهِ فَيُقَالُ: «هٰؤُلَاءِ»، أَوْ كَافُ الخِطَابِ فَيُقَالُ: «أُوْلٰئِكَ».',
          'وَأَكْثَرُ اسْتِعْمَالِ «أُوْلَاءِ» وَ«أُوْلَى» يَكُوْنُ لِلْعُقَلَاءِ، وَقَدْ يُشَارُ بِهَا قَلِيْلًا لِغَيْرِ العَاقِلِ كَقَوْلِهِ تَعَالَى: ﴿إِنَّ السَّمْعَ وَالبَصَرَ وَالفُؤَادَ كُلُّ أُوْلٰئِكَ كَانَ عَنْهُ مَسْئُوْلًا﴾ وَقَوْلِ الشَّاعِرِ: «ذُمَّ المَنَازِلَ بَعْدَ مَنْزِلَةِ اللِّوَى * وَالعَيْشَ بَعْدَ أُوْلٰئِكَ الأَيَّامِ» حَيْثُ أَشَارَ بِـ«أُوْلٰئِكَ» إِلَى الأَيَّامِ وَهِيَ غَيْرُ عَاقِلَةٍ.',
        ],
        malayParagraphs: [
          'Ketiga, Muthanna (kata ganda dua): bagi muzakkar digunakan «ذَانِ» ketika rafa\' dan «ذَيْنِ» ketika nasab serta jarr; manakala bagi muannath digunakan «تَانِ» ketika rafa\' dan «تَيْنِ» ketika nasab serta jarr.',
          'Keempat, Jamak: digunakan secara mutlak untuk muzakkar dan muannath, berakal mahupun tidak berakal dengan dua dialek: «أُوْلَاءِ» dengan mad (dialek ahli Hijaz, inilah bacaan al-Quran yang paling utama dan fasih) dan «أُوْلَى» dengan qasr (dialek kabilah Tamim). Lafaz «أُوْلَاءِ» boleh dimasuki Ha\' al-Tanbih menjadi «هٰؤُلَاءِ» atau Kaf al-Khitab menjadi «أُوْلٰئِكَ».',
          'Kebiasaan penggunaan «أُوْلَاءِ» dan «أُوْلَى» adalah untuk golongan berakal, namun kadang-kadang digunakan juga untuk benda tidak berakal seperti firman Allah ﴿إِنَّ السَّمْعَ وَالبَصَرَ وَالفُؤَادَ كُلُّ أُوْلٰئِكَ كَانَ عَنْهُ مَسْئُوْلًا﴾ dan syair «...وَالعَيْشَ بَعْدَ أُوْلٰئِكَ الأَيَّامِ» (menunjuk kepada hari-hari yang tidak berakal).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 134.',
      },
      {
        id: 'n7-maratib',
        headingArabic: 'مَرَاتِبُ المُشَارِ إِلَيْهِ وَأَحْكَامُ الهَاءِ وَالكَافِ وَاللَّامِ',
        headingMalay: '3. Martabat Mushar Ilayh & Hukum Ha\' al-Tanbih, Kaf al-Khitab dan Lam al-Bu\'d (m.s. 135–137)',
        arabicParagraphs: [
          'اخْتَلَفَ النُّحَاةُ فِيْ مَرَاتِبِ المُشَارِ إِلَيْهِ: ١– مَذْهَبُ ابْنِ مَالِكٍ وَمَنْ مَعَهُ: أَنَّ لِلْمُشَارِ إِلَيْهِ رُتْبَتَيْنِ فَقَطْ: القُرْبَ وَالبُعْدَ. فَإِذَا كَانَ قَرِيْبًا اسْتُعْمِلَ اسْمُ الإِشَارَةِ مُجَرَّدًا مِنَ الكَافِ وَاللَّامِ (ذَا كِتَابٌ) أَوْ مَعَ زِيَادَةِ هَاءِ التَّنْبِيْهِ (هٰذَا كِتَابٌ). وَإِذَا كَانَ بَعِيْدًا أُتِيَ بِالكَافِ وَحْدَهَا (ذَاكَ كِتَابٌ) أَوْ بِالكَافِ وَاللَّامِ مَعًا (ذٰلِكَ كِتَابٌ). ٢– مَذْهَبُ الجُمْهُوْرِ: أَنَّ لَهُ ثَلَاثَ مَرَاتِبَ: قُرْبَى (مُجَرَّدٌ كَـ«ذَا» وَ«هٰذَا»)، وَوُسْطَى (مَقْرُوْنٌ بِالكَافِ وَحْدَهَا كَـ«ذَاكَ»)، وَبُعْدَى (مَقْرُوْنٌ بِالكَافِ وَاللَّامِ كَـ«ذٰلِكَ» وَ«تِلْكَ»).',
          'وَالحُرُوْفُ الَّتِيْ تُزَادُ عَلَى اسْمِ الإِشَارَةِ ثَلَاثَةٌ: ١– هَاءُ التَّنْبِيْهِ (لِتَقْرِيْبِ المُشَارِ إِلَيْهِ أَوْ تَنْبِيْهِ السَّامِعِ، وَقَدْ يُفْصَلُ بَيْنَهَا وَبَيْنَ اسْمِ الإِشَارَةِ بِضَمِيْرِ المُشَارِ إِلَيْهِ: هَا أَنَا ذَا، هَا أَنْتُمْ أُوْلَاءِ). ٢– كَافُ الخِطَابِ: وَهِيَ حَرْفٌ بِالإِجْمَاعِ لَا مَوْضِعَ لَهَا مِنَ الإِعْرَابِ، وَلٰكِنَّهَا تَتَصَرَّفُ تَصَرُّفَ الأَسْمَاءِ بِحَسَبِ المُخَاطَبِ تَذْكِيْرًا وَتَأْنِيْثًا وَإِفْرَادًا وَتَثْنِيَةً وَجَمْعًا (ذَاكَ، ذَاكِ، ذَاكُمَا، ذَاكُمْ، ذَاكُنَّ). وَلَا تَدْخُلُ الكَافُ فِيْ إِشَارَاتِ المُفْرَدِ المُؤَنَّثِ إِلَّا فِيْ «تِيْ» وَ«تَا» وَ«ذِيْ» (تِيْكَ، تَاكَ / تِلْكَ، ذِيْكَ) وَلَا تُسْتَعْمَلُ فِيْ السَّبْعَةِ الأُخْرَى عَلَى الصَّحِيْحِ.',
          '٣– لَامُ البُعْدِ: تَأْتِيْ مَعَ الكَافِ لِلْبُعْدِ (ذٰلِكَ، تِلْكَ)، وَتَتَعَيَّنُ الكَافُ وَحْدَهَا وَتَمْتَنِعُ اللَّامُ فِيْ ثَلَاثَةِ مَوَاضِعَ: (أ) إِذَا تَقَدَّمَ عَلَى اسْمِ الإِشَارَةِ حَرْفُ التَّنْبِيْهِ «هَا» كَـ«هٰذَاكَ» (لِأَنَّ «هَا» تَدُلُّ عَلَى القُرْبِ وَاللَّامُ عَلَى البُعْدِ فَلَا يَجْتَمِعَانِ، كَمَا فِيْ قَوْلِ طَرَفَةَ: «وَلَا أَهْلُ هٰذَاكَ الطِّرَافِ المُمَدَّدِ»)، (ب) فِيْ اسْمِ الإِشَارَةِ لِلْمُثَنَّى (ذَانِكَ، تَانِكَ)، (ج) فِيْ اسْمِ الإِشَارَةِ لِلْجَمْعِ المَمْدُوْدِ (أُوْلٰئِكَ).',
        ],
        malayParagraphs: [
          'Ulama Nahu berbeza pandangan mengenai martabat benda yang ditunjuk: Pertama, Mazhab Ibnu Malik hanya mengiktiraf dua martabat — Dekat (Qurb: tanpa Kaf dan Lam seperti «ذَا» atau dengan Ha\' Tanbih «هٰذَا») dan Jauh (Bu\'d: disertai Kaf sahaja seperti «ذَاكَ», atau Kaf dan Lam seperti «ذٰلِكَ»). Kedua, Mazhab Jumhur mengiktiraf tiga martabat — Dekat («ذَا / هٰذَا»), Sederhana («ذَاكَ» dengan Kaf sahaja), dan Jauh («ذٰلِكَ / تِلْكَ» dengan Kaf dan Lam).',
          'Terdapat tiga huruf tambahan pada Ism al-Isharah: (1) Ha\' al-Tanbih untuk memberi peringatan/menunjukkan dekat, yang kadang-kadang dipisahkan daripada ism isharah oleh damir munfasil («هَا أَنَا ذَا» — damir jadi mubtada\', ism isharah jadi khabar); (2) Kaf al-Khitab — ia adalah huruf secara ijma\' (tiada kedudukan I\'rab), tetapi berubah bentuk mengikut pihak yang diajak bercakap («ذَاكَ، ذَاكِ، ذَاكُمَا، ذَاكُمْ، ذَاكُنَّ»); pada mufrad muannath ia hanya masuk pada «تِيْ»، «تَا»، dan «ذِيْ» sahaja menurut pendapat sahih.',
          '(3) Lam al-Bu\'d (tanda jauh): hadir bersama Kaf pada kata tunjuk jauh («ذٰلِكَ، تِلْكَ»), namun Kaf mesti bersendirian dan tertegah Lam al-Bu\'d pada tiga tempat: (a) apabila didahului oleh Ha\' al-Tanbih seperti «هٰذَاكَ» kerana Ha\' menandakan dekat manakala Lam menandakan jauh (tidak boleh kata «هٰذَالِكَ»); (b) pada kata tunjuk muthanna («ذَانِكَ، تَانِكَ»); dan (c) pada kata tunjuk jamak yang mamdud («أُوْلٰئِكَ»).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 135–137.',
      },
      {
        id: 'n7-makan',
        headingArabic: 'الأَسْمَاءُ الخَاصَّةُ بِالإِشَارَةِ إِلَى المَكَانِ',
        headingMalay: '4. Kata Tunjuk Khusus Bagi Tempat (m.s. 137–138)',
        arabicParagraphs: [
          'الأَسْمَاءُ الخَاصَّةُ بِالإِشَارَةِ إِلَى المَكَانِ سَبْعَةٌ: ١– اثْنَانِ لِلْمَكَانِ القَرِيْبِ وَهُمَا: «هُنَا» (بِدُوْنِ الهَاءِ: هُنَا العِلْمُ وَالأَدَبُ)، وَ«هٰهُنَا» (بِتَقَدُّمِ هَاءِ التَّنْبِيْهِ: ﴿إِنَّا هٰهُنَا قَاعِدُوْنَ﴾). وَقَدْ سُمِعَ أَيْضًا «هُنَّا» بِضَمِّ الهَاءِ وَتَشْدِيْدِ النُّوْنِ لِلْمَكَانِ القَرِيْبِ فَتَزِيْدُ الأَلْفَاظُ عَنْ سَبْعَةٍ.',
          '٢– وَخَمْسَةٌ لِلْمَكَانِ البَعِيْدِ عَلَى رَأْيِ ابْنِ مَالِكٍ: «هُنَاكَ» (وَيَجُوْزُ إِدْخَالُ هَاءِ التَّنْبِيْهِ عَلَيْهَا: هَاهُنَاكَ)، وَ«هُنَالِكَ» (هُنَالِكَ فِيْ مَكَّةَ الأَمَاكِنُ المُقَدَّسَةُ)، وَ«هَنَّا / هِنَّا» (بِفَتْحِ الهَاءِ أَوْ كَسْرِهَا مَعَ تَشْدِيْدِ النُّوْنِ)، وَ«ثَمَّ» (بِفَتْحِ الثَّاءِ، نَحْوُ: ﴿وَأَزْلَفْنَا ثَمَّ الآخَرِيْنَ﴾، وَيَجُوْزُ إِلْحَاقُ التَّاءِ بِهَا سَاكِنَةً أَوْ مَفْتُوْحَةً: ثَمَّتْ مَقَرُّ السَّمَاحَةِ)، وَ«هَنَّتْ / هِنْتُ». أَمَّا الجُمْهُوْرُ فَيَرَوْنَ أَنَّ «هُنَاكَ» بِالكَافِ وَحْدَهَا لِلْمَكَانِ المُتَوَسِّطِ وَمَا بَعْدَهَا لِلْبَعِيْدِ.',
          'إِعْرَابُهَا: «هُنَا» اسْمُ إِشَارَةٍ وَظَرْفُ مَكَانٍ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ نَصْبٍ (أَوْ فِيْ مَحَلِّ رَفْعٍ خَبَرٌ مُقَدَّمٌ)، وَ«ثَمَّ» اسْمُ إِشَارَةٍ وَظَرْفُ مَكَانٍ مَبْنِيٌّ عَلَى الفَتْحِ فِيْ مَحَلِّ نَصْبٍ.',
        ],
        malayParagraphs: [
          'Terdapat tujuh lafaz asas yang dikhususkan untuk menunjuk tempat: Pertama, dua lafaz bagi tempat dekat iaitu «هُنَا» (tanpa Ha\' Tanbih: «هُنَا العِلْمُ وَالأَدَبُ») dan «هٰهُنَا» (dengan Ha\' Tanbih: ﴿إِنَّا هٰهُنَا قَاعِدُوْنَ﴾). Turut diriwayatkan lafaz «هُنَّا» (dammah Ha\' dan tashdid Nun) bagi tempat dekat menjadikan keseluruhannya lebih daripada tujuh.',
          'Kedua, lima lafaz bagi tempat jauh menurut pendapat Ibnu Malik (manakala menurut Jumhur, «هُنَاكَ» dengan Kaf sahaja adalah untuk tempat sederhana, dan baki empat lagi untuk tempat jauh): (1) «هُنَاكَ» (juga harus dimasuki Ha\' Tanbih menjadi «هَاهُنَاكَ»); (2) «هُنَالِكَ»; (3) «هَنَّا / هِنَّا» (fathah atau kasrah Ha\' dengan tashdid Nun); (4) «ثَمَّ» dengan fathah Tha\' (﴿وَأَزْلَفْنَا ثَمَّ الآخَرِيْنَ﴾ — boleh ditambah Ta\' sukun/fathah menjadi «ثَمَّتْ»); dan (5) «هَنَّتْ / هِنْتُ».',
          'Dari segi I\'rab: «هُنَا» ialah ism isharah dan zaraf makan mabni atas sukun pada kedudukan nasab (atau khabar muqaddam); manakala «ثَمَّ» ialah ism isharah dan zaraf makan mabni atas fathah pada kedudukan nasab.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 137–138.',
      },
    ],
    evidences: [
      {
        id: 'n7-alf-1',
        type: 'alfiyah',
        arabicText:
          'بِذَا لِمُفْرَدٍ مُذَكَّرٍ أَشِرْ * بِذِيْ، وَذِهْ تِيْ، تَا عَلَى الأُنْثَى اقْتَصِرْ\nوَذَانِ تَانِ، لِلْمُثَنَّى المُرْتَفِعْ * وَفِيْ سِوَاهُ ذَيْنِ تَيْنِ اذْكُرْ تُطِعْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٣٤',
        sourceMalay: 'Alfiyah Ibnu Malik · Kata Tunjuk Mufrad & Muthanna (m.s. 134)',
        malayTranslation:
          'Dengan «ذَا» tujukkanlah kepada mufrad muzakkar; dengan «ذِيْ», «ذِهْ», «تِيْ», «تَا» berpada-padalah untuk mufrad muannath. Manakala «ذَانِ» dan «تَانِ» bagi muthanna yang marfu\', dan dalam kedudukan selainnya (nasab/jarr) sebutlah «ذَيْنِ» dan «تَيْنِ» nescaya engkau menepati kaedah.',
        takeawayMalay:
          'Merangkumkan kata tunjuk mufrad muzakkar («ذَا»), empat lafaz terpilih bagi mufrad muannath (daripada keseluruhan 10), serta kata tunjuk muthanna mu\'rab/mulhaq muthanna.',
      },
      {
        id: 'n7-alf-2',
        type: 'alfiyah',
        arabicText:
          'وَبِأُوْلَى أَشِرْ لِجَمْعٍ مُطْلَقَا * وَالمَدُّ أَوْلَى، وَلَدَى البُعْدِ انْطِقَا\nبِالكَافِ حَرْفًا دُوْنَ لَامٍ أَوْ مَعَهْ * وَاللَّامُ إِنْ قَدَّمْتَ «هَا» مُمْتَنِعَةْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.s. ١٣٦',
        sourceMalay: 'Alfiyah Ibnu Malik · Jamak, Martabat Jauh & Larangan Lam Selepas «هَا» (m.s. 136)',
        malayTranslation:
          'Dengan «أُوْلَى» tujukkanlah kepada jamak secara mutlak dan memanjangkannya («أُوْلَاءِ») lebih utama. Pada jarak jauh ucapkanlah Kaf sebagai huruf tanpa Lam («ذَاكَ») atau bersamanya («ذٰلِكَ»); dan Lam tertegah jika engkau mendahulukan «هَا» («هٰذَاكَ»).',
        takeawayMalay:
          'Menjelaskan keutamaan dialek Hijaz («أُوْلَاءِ» dengan mad), pilihan Ibnu Malik (2 martabat: dekat & jauh), sifat huruf pada Kaf al-Khitab, serta larangan menggabungkan «هَا» dengan Lam al-Bu\'d.',
      },
      {
        id: 'n7-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَبِهُنَا أَوْ هٰهُنَا أَشِرْ إِلَى * دَانِيْ المَكَانِ، وَبِهِ الكَافَ صِلَا\nفِيْ البُعْدِ أَوْ بِثَمَّ فُهْ، أَوْ هَنَّا * أَوْ بِهُنَالِكَ انْطِقَنْ، أَوْ هِنَّا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٣٧–١٣٨',
        sourceMalay: 'Alfiyah Ibnu Malik · Kata Tunjuk Tempat Dekat & Jauh (m.s. 137–138)',
        malayTranslation:
          'Dengan «هُنَا» atau «هٰهُنَا» tujukkanlah kepada tempat yang dekat; dan sambungkan dengannya Kaf untuk tempat jauh («هُنَاكَ»), atau sebutlah «ثَمَّ», atau «هَنَّا», atau ucapkan «هُنَالِكَ», atau «هِنَّا».',
        takeawayMalay:
          'Menghimpunkan kata tunjuk khusus bagi tempat dekat («هُنَا»، «هٰهُنَا») dan tempat jauh («هُنَاكَ»، «ثَمَّ»، «هَنَّا»، «هُنَالِكَ»، «هِنَّا»).',
      },
      {
        id: 'n7-quran-1',
        type: 'quran',
        arabicText:
          '﴿إِنَّ السَّمْعَ وَالبَصَرَ وَالفُؤَادَ كُلُّ أُوْلٰئِكَ كَانَ عَنْهُ مَسْئُوْلًا﴾ ۞ ﴿إِنَّا هٰهُنَا قَاعِدُوْنَ﴾ ۞ ﴿وَأَزْلَفْنَا ثَمَّ الآخَرِيْنَ﴾',
        sourceArabic: 'القُرْآنُ الكَرِيْمُ — م.س. ١٣٤ وَ ١٣٧',
        sourceMalay: 'Dalil Al-Quran · Penggunaan «أُوْلٰئِكَ» Untuk Tidak Berakal & Isharah Tempat (m.s. 134 & 137)',
        malayTranslation:
          'Sesungguhnya pendengaran, penglihatan, dan hati semuanya itu akan ditanya (Surah al-Isra\' 17:36); Sesungguhnya kami tetap duduk di sini sahaja (al-Ma\'idah 5:24); Dan Kami dekatkan di sana golongan yang lain (al-Shu\'ara\' 26:64).',
        takeawayMalay:
          'Membuktikan «أُوْلَاءِ / أُوْلٰئِكَ» (dialek Hijaz dengan mad) boleh merujuk perkara tidak berakal (pendengaran, penglihatan, hati), serta penggunaan «هٰهُنَا» bagi tempat dekat dan «ثَمَّ» bagi tempat jauh.',
      },
      {
        id: 'n7-syahid-1',
        type: 'syahid',
        arabicText:
          'ذُمَّ المَنَازِلَ بَعْدَ مَنْزِلَةِ اللِّوَى * وَالعَيْشَ بَعْدَ أُوْلٰئِكَ الأَيَّامِ',
        sourceArabic: 'شَاهِدُ الجَمْعِ لِغَيْرِ العَاقِلِ — م.س. ١٣٤',
        sourceMalay: 'Syahid Syair · «أُوْلٰئِكَ» Menunjuk Jamak Tidak Berakal (m.s. 134)',
        malayTranslation:
          'Celalah semua tempat persinggahan selepas tempat tinggal al-Liwa, dan (celalah) kehidupan selepas berlalunya hari-hari itu.',
        takeawayMalay:
          'Syahid yang membuktikan penggunaan «أُوْلٰئِكَ» untuk jamak tidak berakal («الأَيَّامِ» sebagai badal atau \'atf bayan kepada ism isharah), dan ia adalah sedikit (qalil).',
      },
      {
        id: 'n7-syahid-2',
        type: 'syahid',
        arabicText:
          'رَأَيْتُ بَنِيْ غَبْرَاءَ لَا يُنْكِرُوْنَنِيْ * وَلَا أَهْلُ هٰذَاكَ الطِّرَافِ المُمَدَّدِ',
        sourceArabic: 'طَرَفَةُ بْنُ العَبْدِ — م.س. ١٣٥',
        sourceMalay: 'Syahid Syair Tarafah bin al-\'Abd · «هٰذَاكَ» Dengan Kaf Sahaja Tanpa Lam (m.s. 135)',
        malayTranslation:
          'Aku melihat orang-orang fakir (yang melarat di bumi) mengenalku, dan (juga mengenaliku) penghuni khemah kulit yang luas terbentang itu (golongan kaya).',
        takeawayMalay:
          'Syahid pada «هٰذَاكَ»: didatangkan Ha\' al-Tanbih bersama Kaf al-Khitab sahaja tanpa Lam al-Bu\'d kerana Ha\' dan Lam berlawanan makna (dekat vs jauh).',
      },
    ],
    irabModels: [
      {
        id: 'n7-irab-1',
        titleMalay: 'Model I\'rab Mufrad & Muthanna: ذَا رَجُلٌ · ذِيْ غُرْفَةٌ · ذَانِ رَجُلَانِ (m.s. 139)',
        sentenceArabic: 'ذَا رَجُلٌ ۞ ذِيْ غُرْفَةٌ ۞ ذَانِ رَجُلَانِ',
        contextMalay:
          'Tiga model I\'rab rasmi kitab (m.s. 139) bagi kata tunjuk mufrad (mabni) berbanding kata tunjuk muthanna (mu\'rab dengan Alif).',
        breakdown: [
          {
            wordArabic: 'ذَا رَجُلٌ / ذِيْ غُرْفَةٌ',
            analysisArabic: 'ذَا / ذِيْ: اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ. رَجُلٌ / غُرْفَةٌ: خَبَرُ المُبْتَدَأِ مَرْفُوْعٌ بِالضَّمَّةِ.',
            analysisMalay: 'ذَا dan ذِيْ: ism isharah mabni atas sukun pada kedudukan rafa\' sebagai mubtada\'; رَجُلٌ dan غُرْفَةٌ: khabar marfu\' dengan dammah.',
          },
          {
            wordArabic: 'ذَانِ رَجُلَانِ',
            analysisArabic: 'ذَانِ: اسْمُ إِشَارَةٍ مُبْتَدَأٌ مَرْفُوْعٌ وَعَلَامَةُ رَفْعِهِ الأَلِفُ لِأَنَّهُ مُثَنًّى (أَوْ مُلْحَقٌ بِالمُثَنَّى). رَجُلَانِ: خَبَرٌ مَرْفُوْعٌ بِالأَلِفِ.',
            analysisMalay: 'ذَانِ: ism isharah mubtada\' marfu\' dengan Alif kerana berbentuk muthanna; رَجُلَانِ: khabar marfu\' dengan Alif.',
          },
        ],
      },
      {
        id: 'n7-irab-2',
        titleMalay: 'Model I\'rab Jamak & Badal: أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ · ذٰلِكُمُ اللهُ رَبُّكُمْ (m.s. 139)',
        sentenceArabic: 'أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ ۞ ذٰلِكُمُ اللهُ رَبُّكُمْ',
        contextMalay:
          'Model I\'rab kitab (m.s. 139) bagi kata tunjuk jamak («أُوْلَاءِ» mabni kasrah) dan kata tunjuk dengan Lam al-Bu\'d serta Kaf al-Khitab yang bertasrif («ذٰلِكُمْ»).',
        breakdown: [
          {
            wordArabic: 'أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ',
            analysisArabic: 'أُوْلَاءِ: اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى الكَسْرِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ. الطُّلَّابُ: بَدَلٌ مِنِ اسْمِ الإِشَارَةِ مَرْفُوْعٌ بِالضَّمَّةِ. نَابِهُوْنَ: خَبَرُ المُبْتَدَأِ مَرْفُوْعٌ بِالوَاوِ.',
            analysisMalay: 'أُوْلَاءِ: mabni atas kasrah pada kedudukan rafa\' mubtada\'; الطُّلَّابُ: badal marfu\'; نَابِهُوْنَ: khabar marfu\' dengan Waw.',
          },
          {
            wordArabic: 'ذٰلِكُمُ اللهُ رَبُّكُمْ',
            analysisArabic: 'ذَا: اسْمُ إِشَارَةٍ مَبْنِيٌّ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ، وَاللَّامُ لِلْبُعْدِ، وَالكَافُ حَرْفُ خِطَابٍ، وَالمِيْمُ عَلَامَةُ الجَمْعِ (حُرِّكَتْ بِالضَّمِّ لِالْتِقَاءِ السَّاكِنَيْنِ). «اللهُ»: خَبَرٌ، و«رَبُّكُمْ»: خَبَرٌ ثَانٍ أَوْ بَدَلٌ.',
            analysisMalay: 'ذَا mubtada\', Lam tanda jauh, Kaf harf khitab, Mim tanda jamak (didammahkan kerana bertemu dua sukun); «اللهُ» khabar dan «رَبُّكُمْ» badal/khabar kedua.',
          },
        ],
      },
      {
        id: 'n7-irab-3',
        titleMalay: 'Model I\'rab Syahid Tempat & Huruf: كَذٰلِكَ قَالَ رَبُّكَ · هَا أَنْتُمْ أُوْلَاءِ (m.s. 135 & 139)',
        sentenceArabic: 'كَذٰلِكَ قَالَ رَبُّكَ ۞ هَا أَنْتُمْ أُوْلَاءِ',
        contextMalay:
          'Model I\'rab kitab (m.s. 135 & 139) bagi «ذٰلِكَ» didahului Kaf al-Tashbih serta pemisahan «هَا» dengan damir munfasil.',
        breakdown: [
          {
            wordArabic: 'كَذٰلِكَ قَالَ رَبُّكَ',
            analysisArabic: 'الكَافُ: حَرْفُ تَشْبِيْهٍ وَجَرٍّ، و«ذَا»: اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ جَرٍّ، وَالجَارُّ وَالمَجْرُوْرُ مُتَعَلِّقٌ بِمَحْذُوْفٍ خَبَرٍ لِمُبْتَدَأٍ مَحْذُوْفٍ وَالتَّقْدِيْرُ: الأَمْرُ كَذٰلِكَ (أَوْ مَفْعُوْلٌ مُطْلَقٌ مُقَدَّمٌ).',
            analysisMalay: 'Kaf huruf tashbih & jarr, ذَا mabni atas sukun dalam mahall jarr; jarr majrur bertakluk pada khabar mahdhuf («الأَمْرُ كَذٰلِكَ»).',
          },
          {
            wordArabic: 'هَا أَنْتُمْ أُوْلَاءِ',
            analysisArabic: '«هَا»: حَرْفُ تَنْبِيْهٍ مَبْنِيٌّ عَلَى السُّكُوْنِ. «أَنْتُمْ»: ضَمِيْرٌ مُنْفَصِلٌ مَبْنِيٌّ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ. «أُوْلَاءِ»: اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى الكَسْرِ فِيْ مَحَلِّ رَفْعٍ خَبَرٌ.',
            analysisMalay: '«هَا» harf tanbih dipisahkan oleh damir munfasil «أَنْتُمْ» (mubtada\') daripada «أُوْلَاءِ» (khabar).',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'اسْمُ الإِشَارَةِ',
        transliteration: 'Ism al-Isharah',
        meaningMalay: 'Kata nama ma\'rifah yang menentukan bendanya melalui isyarat pancaindera',
        note: 'Mushar ilayh umumnya benda maujud (ذَا غَزَالٌ), kadang-kadang abstrak (هٰذَا رَأْيٌ).',
      },
      {
        termArabic: 'الاِخْتِلَاسُ وَالإِشْبَاعُ',
        transliteration: 'al-Ikhtilas wal-Ishba\'',
        meaningMalay: 'Ikhtilas ialah menyebut baris dengan cepat tanpa mad; Ishba\' ialah memanjangkan baris sehingga lahir huruf mad (Ya\'/Waw)',
        note: 'Berlaku pada harakah Ha\' dalam lafaz ذِهِ dan تِهِ.',
      },
      {
        termArabic: 'كَافُ الخِطَابِ',
        transliteration: 'Kaf al-Khitab',
        meaningMalay: 'Huruf yang ditambah pada ism isharah untuk merujuk pihak yang diajak berbicara',
        note: 'Hukumnya huruf (tiada mahall i\'rab) secara ijma\', namun berubah ikut mukhatab (ذَاكَ، ذَاكِ، ذَاكُمْ، ذَاكُنَّ).',
      },
      {
        termArabic: 'لَامُ البُعْدِ',
        transliteration: 'Lam al-Bu\'d',
        meaningMalay: 'Huruf Lam yang ditambah bersama Kaf untuk menunjukkan jarak jauh (ذٰلِكَ، تِلْكَ)',
        note: 'Tertegah pada 3 tempat: apabila didahului هَا (هٰذَاكَ), muthanna (ذَانِكَ), dan jamak mamdud (أُوْلٰئِكَ).',
      },
      {
        termArabic: 'أُوْلَاءِ وَأُوْلَى',
        transliteration: 'Ula\'i & Ula',
        meaningMalay: 'Kata tunjuk jamak mutlak: dialek Hijaz dengan mad (أُوْلَاءِ) dan dialek Tamim dengan qasr (أُوْلَى)',
        note: 'Kebiasaan untuk berakal; kadangkala untuk tidak berakal (كُلُّ أُوْلٰئِكَ).',
      },
      {
        termArabic: 'إِشَارَةُ المَكَانِ',
        transliteration: 'Isharah al-Makan',
        meaningMalay: 'Kata tunjuk khusus bagi tempat: هُنَا/هٰهُنَا (dekat) dan هُنَاكَ/هُنَالِكَ/هَنَّا/ثَمَّ/هَنَّتْ (jauh)',
        note: 'Di-i\'rab sebagai ism isharah dan zaraf makan dalam mahall nasab.',
      },
    ],
    practicalReflection: {
      titleMalay: 'Panduan Pantas Menguasai Ism al-Isharah (Bab 07)',
      pointsMalay: [
        'Asingkan dua kategori dengan jelas: Ism Isharah (ذَا، ذِيْ، ذَانِ، أُوْلَاءِ) yang mabni/mu\'rab mengikut tempat dalam ayat berbanding huruf tambahan yang melekat padanya — Ha\' al-Tanbih (penarik perhatian), Kaf al-Khitab (mengikut jantina & bilangan pendengar, tiada mahall i\'rab), dan Lam al-Bu\'d.',
        'Ingat tiga larangan Lam al-Bu\'d: jangan masukkan Lam apabila ada Ha\' al-Tanbih («هٰذَاكَ» bukan «هٰذَالِكَ»), pada muthanna («ذَانِكَ» bukan «ذَانِلِكَ»), dan pada jamak mamdud («أُوْلٰئِكَ»).',
        'Dalam ayat Quran & teks Arab, bezakan «ثَمَّ» (fathah Tha\' = kata tunjuk tempat jauh "di sana", zaraf makan) daripada «ثُمَّ» (dammah Tha\' = huruf \'atf bermakna "kemudian").',
      ],
      actionPromptMalay:
        'Tukar ayat «هٰذَا المُوَاطِنُ يُحِبُّ بَلَدَهُ وَيُخْلِصُ لَهَا» kepada dua lelaki sambil berucap kepada ramai lelaki, dan kepada ramai perempuan sambil berucap kepada dua orang — perhatikan perubahan pada Ism Isharah dan Kaf al-Khitab.',
    },
    tutorPrompts: [
      'Apakah perbezaan antara pendapat Ibnu Malik dengan Jumhur mengenai martabat Mushar Ilayh?',
      'Mengapakah Lam al-Bu\'d tertegah apabila Ism al-Isharah didahului oleh Ha\' al-Tanbih seperti «هٰذَاكَ»?',
      'Jelaskan perubahan Kaf al-Khitab berbanding perubahan Ism al-Isharah dalam ayat «فَذَالِكُنَّ» dan «ذَالِكُمُ».',
    ],
  },
  {
    id: 8,
    subjectId: 'nahu',
    numberLabel: '08',
    arabicTitle: 'المَوْصُوْلُ وَأَحْكَامُ صِلَتِهِ وَحَذْفُ العَائِدِ',
    malayTitle: 'Al-Mawsul (Kata Hubung), Silah & Hadhf al-\'A\'id',
    category: 'maarif',
    pageRange: 'm.s. 140–175',
    pdfPages: 'hlm. 66–101 (PDF songsang)',
    startBookPage: 140,
    summaryMalay:
      'Membahaskan Mawsul Harfi (5 huruf masdar: أَنْ، أَنَّ، كَيْ، مَا، لَوْ), Mawsul Ismi Khas (8 lafaz), Mawsul Ismi Mushtarak (مَنْ، مَا، أَلْ، ذُوْ، ذَا، أَيٌّ), syarat Silah al-Mawsul dan Damir \'A\'id, serta kaedah lengkap menggugurkan \'A\'id yang marfu\', mansub dan majrur beserta Tatbiq dan model I\'rab.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 3 Kitab Taudhih al-Nahwi (m.s. 140–175): perbahasan al-Mawsul al-Harfi dan al-Ismi, syarat Silah serta hukum Hadhf al-\'A\'id menurut Syarah Ibnu Aqil.',
    subtopics: [
      {
        titleArabic: 'المَوْصُوْلُ الحَرْفِيُّ (أَنْ، أَنَّ، كَيْ، مَا، لَوْ)',
        titleMalay: 'Al-Mawsul al-Harfi (5 Huruf Masdar)',
        bookPage: 140,
      },
      {
        titleArabic: 'المَوْصُوْلُ الاِسْمِيُّ الخَاصُّ وَالمُشْتَرَكُ',
        titleMalay: 'Mawsul Ismi Khas (8) & Mushtarak (6)',
        bookPage: 145,
      },
      {
        titleArabic: 'صِلَةُ المَوْصُوْلِ وَشُرُوْطُهَا وَمُطَابَقَةُ العَائِدِ',
        titleMalay: 'Syarat Silah al-Mawsul & \'A\'id',
        bookPage: 160,
      },
      {
        titleArabic: 'حَذْفُ العَائِدِ المَرْفُوْعِ وَالمَنْصُوْبِ وَالمَجْرُوْرِ + إِعْرَابٌ',
        titleMalay: 'Hadhf al-\'A\'id, Tatbiq & Model I\'rab',
        bookPage: 165,
      },
    ],
    sections: [
      {
        id: 'n8-harfi',
        headingArabic: '١ – المَوْصُوْلُ الحَرْفِيُّ (أَنْ، أَنَّ، كَيْ، مَا، لَوْ)',
        headingMalay: '1. Al-Mawsul al-Harfi: Lima Huruf Masdariyyah (m.s. 140–144)',
        arabicParagraphs: [
          'المَوْصُوْلُ نَوْعَانِ: مَوْصُوْلٌ حَرْفِيٌّ، وَمَوْصُوْلٌ اسْمِيٌّ. فَالْمَوْصُوْلُ الحَرْفِيُّ هُوَ كُلُّ حَرْفٍ يُؤَوَّلُ (يُسْبَكُ) مَعَ صِلَتِهِ بِمَصْدَرٍ؛ فَلَا بُدَّ لَهُ مِنْ صِلَةٍ، وَلٰكِنَّهُ لَا يَحْتَاجُ إِلَى عَائِدٍ. وَعَلَامَتُهُ صِحَّةُ وُقُوْعِ المَصْدَرِ مَوْقِعَهُ، وَأَحْرُفُهُ خَمْسَةٌ:',
          '١– «أَنْ» المَصْدَرِيَّةُ: تُوْصَلُ بِالفِعْلِ المُتَصَرِّفِ مَاضِيًا (سَرَّنِيْ أَنِ انْتَصَرَ الجَيْشُ) أَوْ مُضَارِعًا (يُعْجِبُنِيْ أَنْ تَعْطِفَ عَلَى الفُقَرَاءِ) أَوْ أَمْرًا (أَشَرْتُ إِلَيْكَ بِأَنْ قُمْ)، وَلَا تَنْصِبُ إِلَّا المُضَارِعَ. فَإِنْ وَقَعَ بَعْدَهَا فِعْلٌ غَيْرُ مُتَصَرِّفٍ (جَامِدٌ) كَـ«لَيْسَ» وَ«عَسَى» ﴿وَأَنْ لَيْسَ لِلْإِنْسَانِ إِلَّا مَا سَعَى﴾ أَوْ جُمْلَةٌ اسْمِيَّةٌ (عَلِمْتُ أَنْ مُحَمَّدٌ مُسَافِرٌ) كَانَتْ مُخَفَّفَةً مِنَ الثَّقِيْلَةِ وَاسْمُهَا ضَمِيْرُ شَأْنٍ مَحْذُوْفٌ. ٢– «أَنَّ» المَشَدَّدَةُ النَّاسِخَةُ: تُوْصَلُ بِاسْمِهَا وَخَبَرِهَا (سَرَّنِيْ أَنَّ مُحَمَّدًا نَاجِحٌ، ﴿أَوَلَمْ يَكْفِهِمْ أَنَّا أَنْزَلْنَا﴾) وَاسْمُهَا مَذْكُوْرٌ بِخِلَافِ المُخَفَّفَةِ. ٣– «كَيْ»: تُوْصَلُ بِالفِعْلِ المُضَارِعِ فَقَطْ وَتَنْصِبُهُ (جِئْتُ لِكَيْ أَتَعَلَّمَ، التَّقْدِيْرُ: لِلتَّعَلُّمِ).',
          '٤– «مَا» المَصْدَرِيَّةُ: تَكُوْنُ ظَرْفِيَّةً تُؤَوَّلُ بِمَصْدَرٍ مُضَافٍ إِلَى زَمَنٍ (سَأُصَاحِبُكَ مَا دُمْتَ مُخْلِصًا = مُدَّةَ دَوَامِكَ) وَغَيْرَ ظَرْفِيَّةٍ تُؤَوَّلُ بِمَصْدَرٍ فَقَطْ (﴿بِمَا نَسُوْا يَوْمَ الحِسَابِ﴾ = بِنِسْيَانِهِمْ). وَكُلٌّ مِنْهُمَا تُوْصَلُ بِالمَاضِيْ، وَالمُضَارِعِ، وَالجُمْلَةِ الاِسْمِيَّةِ قَلِيْلًا (يُرْضِيْنِيْ مَا مُحَمَّدٌ مُخْلِصٌ)؛ وَالأَكْثَرُ فِيْ الظَّرْفِيَّةِ وَصْلُهَا بِالمَاضِيْ أَوْ بِالمُضَارِعِ المَنْفِيِّ بِـ«لَمْ» (لَا أَجْلِسُ مَا لَمْ تَجْلِسْ)، وَيَقِلُّ وَصْلُهَا بِالمُضَارِعِ غَيْرِ المَنْفِيِّ بِـ«لَمْ» كَقَوْلِ الحُطَيْئَةِ: «أَطُوْفُ مَا أَطُوْفُ ثُمَّ آوِيْ * إِلَى بَيْتٍ قَعِيْدَتُهُ لَكَاعِ». ٥– «لَوْ»: تُوْصَلُ بِالمَاضِيْ وَالمُضَارِعِ، وَالغَالِبُ وُقُوْعُهَا بَعْدَ مَا يُفِيْدُ التَّمَنِّيْ كَـ«وَدَّ» وَ«أَحَبَّ» (وَدِدْتُ لَوْ فَازَ المُجِدُّ = فَوْزَهُ، أُحِبُّ لَوْ أَلْتَقِيْ بِكَ = الاِلْتِقَاءَ).',
        ],
        malayParagraphs: [
          'Al-Mawsul terbahagi kepada dua jenis: Mawsul Harfi (kata hubung huruf) dan Mawsul Ismi (kata hubung nama). Mawsul Harfi ialah huruf yang ditakwilkan bersama silahnya (ayat selepasnya) menjadi satu kata terbitan (masdar); maka ia wajib mempunyai silah tetapi TIDAK memerlukan damir \'A\'id. Tandanya ialah sah digantikan dengan masdar. Terdapat lima huruf Mawsul Harfi:',
          '(1) «أَنْ» Masdariyyah: bersambung dengan fiil mutasarrif (madi, mudari\', atau amar — dan hanya menasabkan mudari\'). Jika selepasnya fiil jamid seperti «لَيْسَ»/«عَسَى» atau jumlah ismiyyah, maka ia adalah «أَنْ» mukhaffafah daripada «أَنَّ» dan isimnya ialah damir sha\'n yang digugurkan. (2) «أَنَّ» Nasikhah Mushaddadah: bersambung dengan isim dan khabarnya yang disebut secara nyata (﴿أَوَلَمْ يَكْفِهِمْ أَنَّا أَنْزَلْنَا﴾ = إنزالنا). (3) «كَيْ»: bersambung dengan fiil mudari\' sahaja dan menasabkannya («جِئْتُ لِكَيْ أَتَعَلَّمَ»).',
          '(4) «مَا» Masdariyyah: terbahagi kepada Zarfiyyah (ditakwil dengan masdar yang didahului kata masa seperti «مَا دُمْتَ مُخْلِصًا» = selama masa engkau ikhlas) dan Ghayr Zarfiyyah (ditakwil masdar mutlak seperti ﴿بِمَا نَسُوْا﴾ = kerana kelupaan mereka). Kedua-duanya bersambung dengan fiil madi, mudari\', dan jarang dengan jumlah ismiyyah; namun bagi Zarfiyyah, yang paling banyak ialah madi atau mudari\' manfi dengan «لَمْ», dan jarang dengan mudari\' tanpa «لَمْ» (seperti syair al-Hutay\'ah «أَطُوْفُ مَا أَطُوْفُ...»). (5) «لَوْ»: bersambung dengan fiil madi dan mudari\', kebiasaannya selepas kata yang bermakna harapan seperti «وَدِدْتُ لَوْ فَازَ» (bermaksud «فَوْزَهُ»).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 140–144.',
      },
      {
        id: 'n8-ismi-khas',
        headingArabic: '٢ – المَوْصُوْلُ الاِسْمِيُّ الخَاصُّ (الأَلْفَاظُ الثَّمَانِيَةُ)',
        headingMalay: '2. Al-Mawsul al-Ismi al-Khas (8 Lafaz Khusus) (m.s. 145–150)',
        arabicParagraphs: [
          'المَوْصُوْلُ الاِسْمِيُّ هُوَ مَا افْتَقَرَ إِلَى صِلَةٍ وَعَائِدٍ (ضَمِيْرٍ يَرْبِطُ الصِّلَةَ بِالمَوْصُوْلِ)، وَهُوَ قِسْمَانِ: مُخْتَصٌّ (خَاصٌّ) وَمُشْتَرَكٌ (عَامٌّ). فَالْمُخْتَصُّ مَا يَخْتَصُّ بِنَوْعٍ مُعَيَّنٍ وَلَهُ ثَمَانِيَةُ أَلْفَاظٍ: ١– «الَّذِيْ» لِلْمُفْرَدِ المُذَكَّرِ عَاقِلًا أَوْ غَيْرَ عَاقِلٍ، حَقِيْقَةً أَوْ حُكْمًا (جَاءَ الفَرِيْقُ الَّذِيْ اشْتَرَكَ، وَ«أَلْ» فِيْهِ زَائِدَةٌ لَازِمَةٌ). ٢– «الَّتِيْ» لِلْمُفْرَدَةِ المُؤَنَّثَةِ عَاقِلَةً أَوْ غَيْرَ عَاقِلَةٍ، حَقِيْقَةً أَوْ حُكْمًا (رَأَيْتُ الفِرْقَةَ الَّتِيْ عَادَتْ).',
          '٣، ٤– «اللَّذَانِ» وَ«اللَّتَانِ» لِلْمُثَنَّى المُذَكَّرِ وَالمُؤَنَّثِ (عَاقِلًا أَوْ غَيْرَ عَاقِلٍ): تُحْذَفُ يَاءُ «الَّذِيْ» وَ«الَّتِيْ» وَتُوْضَعُ عَلَامَةُ التَّثْنِيَةِ مَكَانَهَا، فَيُعْرَبَانِ بِالأَلِفِ رَفْعًا (اللَّذَانِ، اللَّتَانِ) وَبِاليَاءِ نَصْبًا وَجَرًّا (اللَّذَيْنِ، اللَّتَيْنِ). وَيَجُوْزُ تَشْدِيْدُ النُّوْنِ عِوَضًا عَنِ اليَاءِ المَحْذُوْفَةِ فِيْ الرَّفْعِ عِنْدَ الجَمِيْعِ ﴿وَاللَّذَانِّ يَأْتِيَانِهَا مِنْكُمْ﴾، وَمَعَ اليَاءِ عِنْدَ الكُوْفِيِّيْنَ ﴿رَبَّنَا أَرِنَا اللَّذَيْنِّ﴾؛ وَكَذٰلِكَ يَجُوْزُ تَشْدِيْدُ النُّوْنِ فِيْ مُثَنَّى اسْمِ الإِشَارَةِ «ذَانِّ، تَانِّ» (وَ«ذَيْنِّ، تَيْنِّ» عِنْدَ الكُوْفِيِّيْنَ) عِوَضًا عَنِ الأَلِفِ المَحْذُوْفَةِ.',
          '٥– «الأُلَى»: لِجَمْعِ المُذَكَّرِ مُطْلَقًا (عَاقِلًا أَوْ غَيْرَ عَاقِلٍ)، وَقَدْ يُسْتَعْمَلُ لِجَمْعِ المُؤَنَّثِ تَبَعًا أَوْ نَادِرًا كَقَوْلِهِ: «فَأَمَّا الأُلَى يَسْكُنَّ غَوْرَ تِهَامَةٍ» وَاجْتَمَعَا فِيْ بَيْتِ أَبِيْ ذُؤَيْبٍ الهُذَلِيِّ: «وَتُبْلَى الأُلَى يَسْتَلْئِمُوْنَ عَلَى الأُلَى * تَرَاهُنَّ يَوْمَ الرَّوْعِ كَالحِدَإِ القُبْلِ». ٦– «الَّذِيْنَ»: لِجَمْعِ المُذَكَّرِ العَاقِلِ بِاليَاءِ مَبْنِيًّا عَلَى الفَتْحِ فِيْ الأَحْوَالِ الثَّلَاثَةِ، وَبَعْضُ العَرَبِ (هُذَيْلٌ وَعُقَيْلٌ) يَنْطِقُوْنَهُ بِالوَاوِ رَفْعًا «اللَّذُوْنَ» كَقَوْلِ الشَّاعِرِ: «نَحْنُ اللَّذُوْنَ صَبَّحُوا الصَّبَاحَا». ٧، ٨– «اللَّاتِ / اللَّاتِيْ» وَ«اللَّاءِ / اللَّائِيْ»: لِجَمْعِ المُؤَنَّثِ بِحَذْفِ اليَاءِ أَوْ إِثْبَاتِهَا، وَقَدْ تَرِدُ «اللَّاءِ» لِجَمْعِ المُذَكَّرِ قَلِيْلًا: «فَمَا آبَاؤُنَا بِأَمَنَّ مِنْهُ * عَلَيْنَا اللَّاءِ قَدْ مَهَدُوا الحُجُوْرَا».',
        ],
        malayParagraphs: [
          'Mawsul Ismi ialah kata nama yang berhajat kepada silah dan damir \'A\'id untuk mengikat silah dengannya. Jenis Khas (Mukhtas) khusus bagi jantina/bilangan tertentu dan mempunyai lapan lafaz: (1) «الَّذِيْ» untuk mufrad muzakkar berakal/tidak berakal, hakiki/hukmi; (2) «الَّتِيْ» untuk mufrad muannath berakal/tidak berakal («أَلْ» pada kedua-duanya adalah zaidah lazimah, bukan alat ta\'rif kerana ta\'rif mawsul datang daripada silahnya).',
          '(3–4) «اللَّذَانِ» dan «اللَّتَانِ» untuk muthanna muzakkar dan muannath: Ya\' asal digugurkan lalu diganti tanda muthanna — marfu\' dengan Alif dan mansub/majrur dengan Ya\'. Boleh mentasydidkan Nun sebagai ganti Ya\' yang digugurkan pada keadaan rafa\' menurut semua ulama (﴿وَاللَّذَانِّ يَأْتِيَانِهَا﴾) dan pada keadaan Ya\' menurut Kufah (﴿رَبَّنَا أَرِنَا اللَّذَيْنِّ﴾); hukum tasydid Nun ini juga berlaku pada muthanna ism isharah («ذَانِّ، تَانِّ» dan «ذَيْنِّ، تَيْنِّ») sebagai ganti Alif yang digugurkan.',
          '(5) «الأُلَى»: untuk jamak muzakkar mutlak, dan kadang-kadang dipakai untuk jamak muannath secara jarang (syair «فَأَمَّا الأُلَى يَسْكُنَّ...» dan bait Abu Dhu\'ayb menghimpunkan kedua-duanya). (6) «الَّذِيْنَ»: untuk jamak muzakkar berakal, tetap dengan Ya\' (mabni fathah) dalam semua keadaan; kecuali dialek Bani Hudhayl dan \'Uqayl menyebut «اللَّذُوْنَ» dengan Waw ketika rafa\'. (7–8) «اللَّاتِ / اللَّاتِيْ» dan «اللَّاءِ / اللَّائِيْ»: untuk jamak muannath dengan membuang atau mengekalkan Ya\'; kadang-kadang «اللَّاءِ» digunakan secara jarang untuk jamak muzakkar («عَلَيْنَا اللَّاءِ قَدْ مَهَدُوا الحُجُوْرَا»).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 145–150.',
      },
      {
        id: 'n8-ismi-mushtarak',
        headingArabic: '٣ – المَوْصُوْلُ الاِسْمِيُّ المُشْتَرَكُ (مَنْ، مَا، أَلْ، ذُوْ، ذَا، أَيٌّ)',
        headingMalay: '3. Al-Mawsul al-Ismi al-Mushtarak (Enam Lafaz Umum) (m.s. 151–159)',
        arabicParagraphs: [
          'المُشْتَرَكُ مَا يُسْتَعْمَلُ بِلَفْظٍ وَاحِدٍ لِلْمُذَكَّرِ وَالمُؤَنَّثِ وَالمُفْرَدِ وَالمُثَنَّى وَالجَمْعِ، وَهُوَ سِتَّةٌ: ١– «مَنْ»: أَكْثَرُهُ لِلْعَاقِلِ، وَيُسْتَعْمَلُ لِغَيْرِهِ فِيْ ثَلَاثَةِ أَحْوَالٍ: (أ) أَنْ يَقْتَرِنَ العَاقِلُ بِغَيْرِهِ فِيْ عُمُوْمٍ مُفَصَّلٍ بـ«مِنْ» الجَارَّةِ ﴿فَمِنْهُمْ مَنْ يَمْشِيْ عَلَى بَطْنِهِ﴾، (ب) تَنْزِيْلُ غَيْرِ العَاقِلِ مَنْزِلَةَ العَاقِلِ (أَسِرْبَ القَطَا هَلْ مَنْ يُعِيْرُ جَنَاحَهُ)، (ج) اخْتِلَاطُ غَيْرِ العَاقِلِ بِالعَاقِلِ ﴿مَنْ فِي السَّمٰوَاتِ وَمَنْ فِي الأَرْضِ﴾. ٢– «مَا»: عَكْسُ «مَنْ» أَكْثَرُهُ لِغَيْرِ العَاقِلِ، وَيُسْتَعْمَلُ لِلْعَاقِلِ فِيْ ثَلَاثَةٍ: (أ) اخْتِلَاطُ العَاقِلِ بِغَيْرِهِ ﴿يُسَبِّحُ للهِ مَا فِي السَّمٰوَاتِ وَمَا فِي الأَرْضِ﴾، (ب) إِرَادَةُ صِفَاتِ مَنْ يَعْقِلُ ﴿فَانْكِحُوْا مَا طَابَ لَكُمْ مِنَ النِّسَاءِ﴾ و«سُبْحَانَ مَا سَخَّرَكُنَّ لَنَا»، (ج) إِبْهَامُ الشَّخْصِ مِنْ بَعِيْدٍ (أَنْظُرُ مَا ظَهَرَ لِيْ).',
          '٣– «أَلْ» المَوْصُوْلَةُ: تَدْخُلُ لِلْعَاقِلِ وَغَيْرِهِ بِشَرْطِ أَنْ تَكُوْنَ صِلَتُهَا صِفَةً صَرِيْحَةً (اسْمَ فَاعِلٍ كَـ«الفَائِزُ»، أَوِ اسْمَ مَفْعُوْلٍ كَـ«المَرْكُوْبُ»، وَاخْتُلِفَ فِيْ الصِّفَةِ المُشَبَّهَةِ كَـ«الحَسَنُ الوَجْهِ»؛ لَا أَفْعَلَ التَّفْضِيْلِ وَلَا المَنْسُوْبَ فَهِيَ فِيْهِمَا لِلتَّعْرِيْفِ). وَالصَّحِيْحُ أَنَّهَا اسْمُ مَوْصُوْلٍ لِعَوْدِ الضَّمِيْرِ عَلَيْهَا وَدُخُوْلِهَا شُذُوْذًا عَلَى المُضَارِعِ («مَا أَنْتَ بِالحَكَمِ التُّرْضَى حُكُوْمَتُهُ»)، وَأَشَذُّ مِنْهُ دُخُوْلُهَا عَلَى الجُمْلَةِ الاِسْمِيَّةِ («الرَّسُوْلُ اللهِ مِنْهُمْ») أَوِ الظَّرْفِ («عَلَى المَعَهُ»). ٤– «ذُوْ» الطَّائِيَّةُ: لِلْعَاقِلِ وَغَيْرِهِ عِنْدَ قَبِيْلَةِ طَيِّئٍ فِيْ ثَلَاثِ لُغَاتٍ: أَشْهَرُهَا لَفْظٌ وَاحِدٌ «ذُوْ» لِلْجَمِيْعِ مَبْنِيًّا عَلَى السُّكُوْنِ؛ وَثَانِيْهَا تَخْصِيْصُ «ذَاتُ» لِلْمُفْرَدَةِ وَ«ذَوَاتُ» لِجَمْعِ الإِنَاثِ مَبْنِيَّتَيْنِ عَلَى الضَّمِّ؛ وَثَالِثُهَا تَصَرُّفُهَا تَثْنِيَةً وَجَمْعًا وَإِعْرَابُهَا (وَقَدْ تُعْرَبُ «ذُوْ» إِعْرَابَ صَاحِبٍ: «فَحَسْبِيْ مِنْ ذِيْ عِنْدَهُمْ مَا كَفَانِيَا»).',
          '٥– «ذَا»: تَخْتَصُّ مِنْ أَسْمَاءِ الإِشَارَةِ بِاسْتِعْمَالِهَا مَوْصُوْلَةً بِثَلَاثَةِ شُرُوْطٍ: (١) أَنْ تَسْبِقَهَا «مَا» أَوْ «مَنْ» الاِسْتِفْهَامِيَّتَانِ (مَاذَا رَأَيْتَهُ؟ مَنْ ذَا لَقِيْتَهُ؟)، (٢) أَلَّا تَكُوْنَ مُلْغَاةً بِتَرْكِيْبِهَا مَعَ مَا قَبْلَهَا اسْمًا وَاحِدًا (مَاذَا عِنْدَكَ؟ بِمَعْنَى: أَيُّ شَيْءٍ عِنْدَكَ؟)، (٣) أَلَّا تَكُوْنَ اسْمَ إِشَارَةٍ (مَنْ ذَا الشَّاعِرُ؟ مَاذَا الكِتَابُ؟). ٦– «أَيٌّ» المَوْصُوْلَةُ: لَهَا أَرْبَعَةُ أَحْوَالٍ: تُعْرَبُ بِالحَرَكَاتِ الثَّلَاثِ فِيْ ثَلَاثَةٍ (مُضَافَةٌ وَذُكِرَ صَدْرُ صِلَتِهَا: يُعْجِبُنِيْ أَيُّهُمْ هُوَ مُنْتَصِرٌ؛ غَيْرُ مُضَافَةٍ وَحُذِفَ صَدْرُ صِلَتِهَا: يُعْجِبُنِيْ أَيٌّ مُنْتَصِرٌ؛ غَيْرُ مُضَافَةٍ وَذُكِرَ صَدْرُ صِلَتِهَا: يُعْجِبُنِيْ أَيٌّ هُوَ مُنْتَصِرٌ)، وَتُبْنَى عَلَى الضَّمِّ فِيْ حَالَةٍ وَاحِدَةٍ: إِذَا أُضِيْفَتْ وَحُذِفَ صَدْرُ صِلَتِهَا ﴿ثُمَّ لَنَنْزِعَنَّ مِنْ كُلِّ شِيْعَةٍ أَيُّهُمْ أَشَدُّ﴾ وَ«فَسَلِّمْ عَلَى أَيُّهُمْ أَفْضَلُ»، وَأَجَازَ بَعْضُ العَرَبِ وَالخَلِيْلُ إِعْرَابَهَا مُطْلَقًا.',
        ],
        malayParagraphs: [
          'Mawsul Mushtarak memakai satu bentuk lafaz untuk muzakkar, muannath, mufrad, muthanna dan jamak, merangkumi enam perkataan: (1) «مَنْ» asalnya untuk berakal, dipakai untuk tidak berakal apabila digabungkan dalam perincian dengan «مِنْ» (﴿فَمِنْهُمْ مَنْ يَمْشِيْ عَلَى بَطْنِهِ﴾), dianggap berakal (seruan kepada burung al-Qata), atau bercampur dengan berakal (﴿مَنْ فِي السَّمٰوَاتِ وَمَنْ فِي الأَرْضِ﴾). (2) «مَا» asalnya untuk tidak berakal, dipakai untuk berakal apabila bercampur (﴿يُسَبِّحُ للهِ مَا فِي السَّمٰوَاتِ﴾), merujuk sifat pihak berakal (﴿فَانْكِحُوْا مَا طَابَ لَكُمْ﴾ / «سُبْحَانَ مَا سَخَّرَكُنَّ لَنَا»), atau sosoknya kabur dari jauh.',
          '(3) «أَلْ» Mawsulah: mesti masuk pada sifat sarihah (ism fa\'il atau ism maf\'ul — serta khilaf pada sifah mushabbahah — tidak pada af\'al tafdil atau mansub). Pendapat sahih ialah ia ism mawsul kerana damir kembali kepadanya; pemakaiannya pada fiil mudari\' («التُّرْضَى حُكُوْمَتُهُ») adalah shadh/khusus syair menurut Basrah (harus menurut Ibnu Malik), manakala pada jumlah ismiyyah dan zaraf lebih shadh lagi. (4) «ذُوْ» dialek kabilah Tayyi\': paling mashhur satu lafaz «ذُوْ» mabni sukun Waw; dialek kedua guna «ذَاتُ» (mufrad muannath) dan «ذَوَاتُ» (jamak muannath) mabni dammah; dialek ketiga mutasarrif dan mu\'rab.',
          '(5) «ذَا» menjadi ism mawsul dengan 3 syarat: didahului «مَا» atau «مَنْ» istifhamiyyah; tidak *mulghah* (tidak digabungkan menjadi satu kata tanya seperti «مَاذَا عِنْدَكَ؟»); dan bukan ism isharah («مَنْ ذَا الشَّاعِرُ؟»). (6) «أَيٌّ» mempunyai 4 keadaan: mu\'rab dengan dammah/fathah/kasrah dalam 3 keadaan (mudaf + disebut sadr silah; tidak mudaf + gugur sadr silah; tidak mudaf + disebut sadr silah), dan **Mabni atas Dammah** dalam 1 keadaan sahaja iaitu apabila **di-idafahkan dan digugurkan sadr silahnya** (﴿أَيُّهُمْ أَشَدُّ﴾ — meskipun al-Khalil & sebahagian Arab meng-i\'rab-kannya juga).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 151–159.',
      },
      {
        id: 'n8-silah',
        headingArabic: '٤ – صِلَةُ المَوْصُوْلِ وَشُرُوْطُهَا وَمُطَابَقَةُ العَائِدِ',
        headingMalay: '4. Silah al-Mawsul, Tiga Jenisnya & Kesesuaian Damir \'A\'id (m.s. 160–165)',
        arabicParagraphs: [
          'يَلْزَمُ بَعْدَ كُلِّ مَوْصُوْلٍ اسْمِيٍّ صِلَةٌ مُشْتَمِلَةٌ عَلَى عَائِدٍ (ضَمِيْرٍ) لَائِقٍ بِالمَوْصُوْلِ. فَإِنْ كَانَ المَوْصُوْلُ مُخْتَصًّا وَجَبَتْ مُطَابَقَةُ العَائِدِ لِلْمَوْصُوْلِ تَذْكِيْرًا وَتَأْنِيْثًا وَإِفْرَادًا وَتَثْنِيَةً وَجَمْعًا (جَاءَ الَّذِيْ أَكْرَمْتُهُ، وَاللَّذَانِ أَكْرَمْتُهُمَا). وَإِنْ كَانَ مُشْتَرَكًا جَازَ فِيْ العَائِدِ مُرَاعَاةُ اللَّفْظِ بِالإِفْرَادِ وَالتَّذْكِيْرِ (حَضَرَ مَنْ أَخْلَصَ — لِلْجَمِيْعِ) أَوْ مُرَاعَاةُ المَعْنَى (حَضَرَ مَنْ أَخْلَصُوْا / أَخْلَصْنَ)، وَتَجِبُ مُرَاعَاةُ المَعْنَى عِنْدَ خَوْفِ اللَّبْسِ (أَعْطِ مَنْ سَأَلَكَ لَا مَنْ سَأَلَتْكَ)، وَفِيْ «أَلْ» المَوْصُوْلَةِ لَا يُرَاعَى إِلَّا المَعْنَى.',
          'أَنْوَاعُ الصِّلَةِ ثَلَاثَةٌ: ١– الجُمْلَةُ (الِاسْمِيَّةُ: أُحِبُّ الَّذِيْ أَخْلَاقُهُ عَالِيَةٌ، أَوِ الفِعْلِيَّةُ: فَازَ الَّذِيْ اجْتَهَدَ) بِأَرْبَعَةِ شُرُوْطٍ: (أ) اشْتِمَالُهَا عَلَى عَائِدٍ، (ب) أَنْ تَكُوْنَ خَبَرِيَّةً مُحْتَمِلَةً لِلصِّدْقِ وَالكَذِبِ لَا طَلَبِيَّةً («اقْرَأِ الكِتَابَ الَّذِيْ حَافِظْ عَلَيْهِ» خِلَافًا لِلْكِسَائِيِّ) وَلَا إِنْشَائِيَّةً («جَاءَ الَّذِيْ لَيْتَهُ مُسَافِرٌ» خِلَافًا لِابْنِ هِشَامٍ)، (ج) خُلُوُّهَا مِنْ مَعْنَى التَّعَجُّبِ (لَا يُقَالُ: جَاءَ الَّذِيْ مَا أَحْسَنَهُ)، (د) عَدَمُ افْتِقَارِهَا إِلَى كَلَامٍ قَبْلَهَا (لَا يُقَالُ: جَاءَ الَّذِيْ لٰكِنَّهُ بَخِيْلٌ).',
          '٢– شِبْهُ الجُمْلَةِ (الظَّرْفُ وَالجَارُّ وَالمَجْرُوْرُ) بِشَرْطِ أَنْ يَكُوْنَا تَامَّيْنِ أَيْ فِيْ الوَصْلِ بِهِمَا فَائِدَةٌ (جَاءَ الَّذِيْ عِنْدَكَ، رَأَيْتُ الَّذِيْ فِيْ الدَّارِ؛ وَالعَامِلُ فِيْهِمَا فِعْلٌ مَحْذُوْفٌ وُجُوْبًا تَقْدِيْرُهُ: اسْتَقَرَّ). وَيَمْتَنِعُ الوَصْلُ بِالنَّاقِصِ مِنْهُمَا (لَا يُقَالُ: جَاءَ الَّذِيْ بِكَ، وَلَا جَاءَ الَّذِيْ اليَوْمَ). ٣– الصِّفَةُ الصَّرِيْحَةُ: وَهِيَ خَاصَّةٌ بِصِلَةِ «أَلْ»، وَالصِّلَةُ لَا مَحَلَّ لَهَا مِنَ الإِعْرَابِ إِلَّا صِلَةَ «أَلْ» فَلَهَا مَحَلٌّ بِاعْتِبَارِ العَوَامِلِ قَبْلَهَا.',
        ],
        malayParagraphs: [
          'Setiap Mawsul Ismi wajib diikuti Silah yang mengandungi damir \'A\'id yang sepadan dengannya. Pada mawsul khas, \'A\'id wajib selaras dengan mawsul dari segi jantina dan bilangan. Pada mawsul mushtarak («مَنْ، مَا» dsb.), harus mengikut lafaz (mufrad muzakkar) atau mengikut makna sebenar; namun jika ditakuti berlaku kekeliruan makna, wajib ikut makna, manakala pada «أَلْ» wajib ikut makna sahaja.',
          'Silah terbahagi kepada tiga jenis: Pertama, Jumlah (Ismiyyah atau Fi\'liyyah) dengan empat syarat: (1) mengandungi \'A\'id; (2) berupa ayat penyata/khabariyyah, bukan ayat perintah/talab atau harapan/insha\'; (3) bebas daripada makna ta\'ajjub (tidak sah «جَاءَ الَّذِيْ مَا أَحْسَنَهُ»); dan (4) tidak bergantung pada ayat terdahulu (tidak sah «جَاءَ الَّذِيْ لٰكِنَّهُ بَخِيْلٌ»).',
          'Kedua, Shibh Jumlah (Zaraf atau Jarr Majrur) dengan syarat mesti *tam* iaitu memberi makna lengkap apabila bertakluk kepada fiil mahdhuf wajib «اسْتَقَرَّ» («جَاءَ الَّذِيْ عِنْدَكَ» — bukan yang naqis seperti «الَّذِيْ اليَوْمَ»). Ketiga, Sifah Sarihah khusus sebagai silah kepada «أَلْ». Keseluruhan Silah tidak mempunyai kedudukan I\'rab, melainkan silah «أَلْ» yang menerima I\'rab mengikut amil sebelum «أَلْ».',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 160–165.',
      },
      {
        id: 'n8-hadhf',
        headingArabic: '٥ – أَحْكَامُ حَذْفِ العَائِدِ (المَرْفُوْعِ وَالمَنْصُوْبِ وَالمَجْرُوْرِ)',
        headingMalay: '5. Hukum Menggugurkan Damir \'A\'id (Marfu\', Mansub & Majrur) (m.s. 165–173)',
        arabicParagraphs: [
          'الضَّابِطُ العَامُّ فِيْ حَذْفِ العَائِدِ مُطْلَقًا: أَنَّهُ مَتَى احْتَمَلَ الكَلَامُ بَعْدَ الحَذْفِ الحَذْفَ وَعَدَمَهُ — بِأَنْ صَلَحَ البَاقِيْ لِيَكُوْنَ صِلَةً لِوُجُوْدِ ضَمِيْرٍ آخَرَ — لَمْ يَجُزْ حَذْفُ العَائِدِ (لَا يُحْذَفُ فِيْ: جَاءَ الَّذِيْ هُوَ أَخْلَاقُهُ عَالِيَةٌ، وَلَا أَكْرَمْتُهُ فِيْ دَارِهِ، وَلَا مَرَرْتُ بِهِ فِيْ دَارِهِ).',
          '١– حَذْفُ العَائِدِ المَرْفُوْعِ: يَمْتَنِعُ إِذَا كَانَ فَاعِلًا أَوْ نَائِبَ فَاعِلٍ (جَاءَ اللَّذَانِ نَجَحَا، الَّذِيْنَ أُكْرِمُوْا)، وَلَا يُحْذَفُ إِلَّا إِذَا كَانَ مُبْتَدَأً (صَدْرَ الصِّلَةِ) وَخَبَرُهُ مُفْرَدٌ. فَيَجُوْزُ مَعَ «أَيٌّ» طَالَتِ الصِّلَةُ أَمْ قَصُرَتْ (يُعْجِبُنِيْ أَيُّهُمْ أَشْجَعُ)؛ وَمَعَ غَيْرِ «أَيٌّ» يَشْتَرِطُ البَصْرِيُّوْنَ لِكَثْرَتِهِ إِطَالَةَ الصِّلَةِ (مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا)، وَقَلَّ مَعَ قِصَرِهَا خِلَافًا لِلْكُوْفِيِّيْنَ ﴿تَمَامًا عَلَى الَّذِيْ أَحْسَنُ﴾؛ وَيَجِبُ قِيَاسًا بَعْدَ «لَا سِيَّمَا» إِذَا رُفِعَ مَا بَعْدَهَا وَكانت «مَا» مَوْصُوْلَةً (لَا سِيَّمَا زَيْدٌ)؛ وَيَمْتَنِعُ إِذَا كَانَ خَبَرُهُ جُمْلَةً أَوْ شِبْهَ جُمْلَةٍ (جَاءَ الَّذِيْ هُوَ عِنْدَكَ).',
          '٢– حَذْفُ العَائِدِ المَنْصُوْبِ: يَجُوْزُ إِذَا كَانَ ضَمِيْرًا مُتَّصِلًا مَنْصُوْبًا بِفِعْلٍ تَامٍّ ﴿ذَرْنِيْ وَمَنْ خَلَقْتُ وَحِيْدًا﴾ أَوْ بِوَصْفٍ تَامٍّ («مَا اللهُ مُوْلِيْكَ فَضْلٌ» أَيْ مُوْلِيْكَهُ — كَثِيْرٌ فِيْهِمَا عِنْدَ ابْنِ مَالِكٍ، قَلِيْلٌ فِيْ الوَصْفِ عِنْدَ غَيْرِهِ)، وَيَمْتَنِعُ إِنْ كَانَ مُنْفَصِلًا (الَّذِيْ إِيَّاهُ أَكْرَمْتُ)، أَوْ مَنْصُوْبًا بِحَرْفٍ نَاسِخٍ (الَّذِيْ إِنَّهُ كَرِيْمٌ)، أَوْ بِفِعْلٍ أَوْ وَصْفٍ نَاقِصٍ (الَّذِيْ كَانَهُ زَيْدٌ، أَنَا كَائِنُهُ). ٣– حَذْفُ العَائِدِ المَجْرُوْرِ: (أ) بِالإِضَافَةِ: يَجُوْزُ إِذَا كَانَ المُضَافُ وَصْفًا عَامِلًا كَاسْمِ الفَاعِلِ بِمَعْنَى الحَالِ أَوِ الاِسْتِقْبَالِ ﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾، أَوِ اسْمِ المَفْعُوْلِ لِاثْنَيْنِ (أَنَا مُعْطَاهُ ← مُعْطًى)، وَيَمْتَنِعُ مَعَ غَيْرِ الوَصْفِ (أَبُوْهُ) أَوِ الوَصْفِ غَيْرِ العَامِلِ (ضَارِبُهُ أَمْسِ، مَضْرُوْبُهُ). (ب) بِحَرْفِ الجَرِّ: يَجُوْزُ بِشَرْطِ أَنْ يُجَرَّ المَوْصُوْلُ (أَوْ مَوْصُوْفُهُ) بِحَرْفٍ مُتَّفِقٍ مَعَ حَرْفِ العَائِدِ فِيْ اللَّفْظِ وَالمَعْنَى وَالمُتَعَلَّقِ ﴿وَيَشْرَبُ مِمَّا تَشْرَبُوْنَ﴾ و«فَبُحْ لَانَ مِنْهَا بِالَّذِيْ أَنْتَ بَائِحُ»، وَيَمْتَنِعُ عِنْدَ عَدَمِ الجَرِّ أَوِ اخْتِلَافِ الحَرْفِ لَفْظًا (مَرَرْتُ بِالَّذِيْ غَضِبْتُ عَلَيْهِ) أَوْ مَعْنًى (مَرَرْتُ بِالَّذِيْ مَرَّ بِهِ عَلَى زَيْدٍ) أَوْ مُتَعَلَّقًا (مَرَرْتُ بِالَّذِيْ فَرِحْتُ بِهِ).',
        ],
        malayParagraphs: [
          'Prinsip umum pengguguran semua jenis \'A\'id: sekiranya baki silah selepas digugurkan \'A\'id masih sah menjadi silah (kerana wujud damir lain di dalamnya), maka HARAM digugurkan \'A\'id supaya pendengar tahu ada sesuatu yang dibuang (seperti «الَّذِيْ هُوَ أَخْلَاقُهُ عَالِيَةٌ» atau «أَكْرَمْتُهُ فِيْ دَارِهِ»).',
          'Pertama, \'A\'id Marfu\': haram digugurkan jika ia fa\'il atau na\'ib fa\'il; hanya boleh digugurkan jika menjadi mubtada\' (*sadr al-silah*) dan khabarnya mufrad. Hukumnya: (a) harus bersama «أَيٌّ» sama ada silah panjang atau pendek; (b) bersama selain «أَيٌّ», banyak berlaku di sisi Basrah jika silah panjang (contoh «مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا»), dan jarang jika pendek (Kufah mengharuskan secara qiyas pada ﴿تَمَامًا عَلَى الَّذِيْ أَحْسَنُ﴾); (c) wajib gugur secara qiyasi selepas «لَا سِيَّمَا» jika kata selepasnya marfu\' dan «مَا» ialah mawsulah («لَا سِيَّمَا زَيْدٌ»); dan (d) haram jika khabarnya jumlah atau shibh jumlah.',
          'Kedua, \'A\'id Mansub: harus digugurkan jika berupa damir muttasil yang dinasabkan oleh fiil tam (﴿ذَرْنِيْ وَمَنْ خَلَقْتُ وَحِيْدًا﴾) atau sifat tam («مَا اللهُ مُوْلِيْكَ فَضْلٌ»); dan haram jika munfasil («إِيَّاهُ»), dinasab oleh huruf nasikh («إِنَّهُ»), atau fiil/sifat naqis («كَانَهُ»). Ketiga, \'A\'id Majrur: (a) dengan Idafah — harus jika mudaf ialah sifat beramal seperti ism fa\'il bermakna sekarang/akan datang (﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾) atau ism maf\'ul muta\'addi dua maf\'ul, dan haram jika bukan sifat atau sifat tidak beramal; (b) dengan Huruf Jarr — harus jika mawsul (atau benda disifatinya) dijarrkan oleh huruf jarr yang SAMA lafaz, makna, dan amil muta\'allaqnya (﴿وَيَشْرَبُ مِمَّا تَشْرَبُوْنَ﴾), dan haram jika berbeza mana-mana satu daripadanya.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 165–173.',
      },
    ],
    evidences: [
      {
        id: 'n8-alf-1',
        type: 'alfiyah',
        arabicText:
          'مَوْصُوْلُ الأَسْمَاءِ الَّذِيْ الأُنْثَى الَّتِيْ * وَاليَا إِذَا مَا ثُنِّيَا لَا تُثْبِتِ\nبَلْ مَا تَلِيْهِ أَوْلِهِ العَلَامَةْ * وَالنُّوْنُ إِنْ تُشْدَدْ فَلَا مَلَامَةْ\nوَالنُّوْنُ مِنْ ذَيْنِ وَتَيْنِ شُدِّدَا * أَيْضًا، وَتَعْوِيْضٌ بِذَاكَ قُصِدَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٤٧–١٤٨',
        sourceMalay: 'Alfiyah Ibnu Malik · Mawsul Ismi, Pembentukan Muthanna & Tasydid Nun (m.s. 147–148)',
        malayTranslation:
          'Mawsul bagi isim ialah الَّذِيْ dan muannathnya الَّتِيْ; apabila kedua-duanya dimuthannakan jangan tetapkan huruf Ya\', bahkan ikutilah huruf selepasnya dengan tanda muthanna, dan jika Nun ditasydidkan tiada celaan. Nun pada ذَيْنِ dan تَيْنِ juga ditasydidkan sebagai ganti (huruf yang dibuang).',
        takeawayMalay:
          'Menjelaskan cara membentuk muthanna «اللَّذَانِ» dan «اللَّتَانِ» serta keharusan mentasydidkan Nun pada muthanna mawsul dan isharah.',
      },
      {
        id: 'n8-alf-2',
        type: 'alfiyah',
        arabicText:
          'جَمْعُ الَّذِيْ الأُلَى الَّذِيْنَ مُطْلَقَا * وَبَعْضُهُمْ بِالوَاوِ رَفْعًا نَطَقَا\nبِاللَّاتِ وَاللَّاءِ — الَّتِيْ قَدْ جُمِعَا * وَاللَّاءِ كَالَّذِيْنَ نَزْرًا وَقَعَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٥٠',
        sourceMalay: 'Alfiyah Ibnu Malik · Mawsul Jamak Muzakkar & Muannath (m.s. 150)',
        malayTranslation:
          'Jamak bagi الَّذِيْ ialah الأُلَى dan الَّذِيْنَ secara mutlak (dalam rafa\', nasab, jarr), manakala sebahagian Arab (Hudhayl/\'Uqayl) melafazkan dengan Waw ketika rafa\' («اللَّذُوْنَ»). Dengan اللَّاتِ dan اللَّاءِ pula الَّتِيْ dijamakkan; dan pemakaian اللَّاءِ seperti الَّذِيْنَ (untuk muzakkar) berlaku secara jarang.',
        takeawayMalay:
          'Merangkumkan mawsul jamak khas beserta dialek «اللَّذُوْنَ» dan pemakaian «اللَّاءِ» untuk muzakkar secara jarang.',
      },
      {
        id: 'n8-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَمَنْ، وَمَا وَأَلْ، تُسَاوِيْ مَا ذُكِرْ * وَهٰكَذَا «ذُوْ» عِنْدَ طَيِّئٍ شُهِرْ\nوَكَالَّتِيْ — أَيْضًا — لَدَيْهِمْ ذَاتُ * وَمَوْضِعَ (اللَّاتِيْ) أَتَى (ذَوَاتُ)\nوَمِثْلُ «مَا» «ذَا» بَعْدَ «مَا» اسْتِفْهَامِ * أَوْ «مَنْ»، إِذَا لَمْ تُلْغَ فِيْ الكَلَامِ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٥٥ وَ ١٥٧',
        sourceMalay: 'Alfiyah Ibnu Malik · Mawsul Mushtarak: Man, Ma, Al, Dhu Tayyi\' & Dha (m.s. 155 & 157)',
        malayTranslation:
          'مَنْ, مَا, dan أَلْ menyamai apa yang telah disebut (merangkumi semua jenis dan bilangan), dan begitu juga «ذُوْ» terkenal di sisi kabilah Tayyi\' (bersama «ذَاتُ» bagi mufrad perempuan dan «ذَوَاتُ» bagi jamak perempuan). Seperti «مَا» ialah «ذَا» selepas «مَا» atau «مَنْ» istifham apabila ia tidak dibatalkan maknanya (mulghah).',
        takeawayMalay:
          'Menegaskan enam mawsul mushtarak serta syarat khusus «ذُوْ» Tayyi\' dan «ذَا» selepas kata tanya.',
      },
      {
        id: 'n8-alf-4',
        type: 'alfiyah',
        arabicText:
          'أَيٌّ، كَمَا، وَأُعْرِبَتْ مَا لَمْ تُضَفْ * وَصَدْرُ صِلَتِهَا ضَمِيْرٌ انْحَذَفْ\nوَكُلُّهَا يَلْزَمُ بَعْدَهُ صِلَةْ * عَلَى ضَمِيْرٍ لَائِقٍ مُشْتَمِلَةْ\nوَصِفَةٌ، صَرِيْحَةٌ صِلَةُ «أَلْ» * وَكَوْنُهَا بِمُعْرَبِ الأَفْعَالِ قَلْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٥٩، ١٦١ وَ ١٦٥',
        sourceMalay: 'Alfiyah Ibnu Malik · Hukum Ayy, Kewajipan Silah & Silah Al (m.s. 159–165)',
        malayTranslation:
          'أَيٌّ seperti مَا (satu lafaz untuk semua) dan ia mu\'rab selagi tidak di-idafahkan dan digugurkan sadr silahnya (damir permulaan). Setiap mawsul ismi wajib diikuti silah yang mengandungi damir sesuai. Sifah sarihah ialah silah kepada «أَلْ», dan keterjadiannya dengan fiil mu\'rab (mudari\') adalah sedikit.',
        takeawayMalay:
          'Tiga kaedah teras: syarat mabni «أَيٌّ» atas dammah, kewajipan silah & \'a\'id pada semua mawsul ismi, dan kekhususan sifat sarihah bagi «أَلْ».',
      },
      {
        id: 'n8-alf-5',
        type: 'alfiyah',
        arabicText:
          'وَالحَذْفُ عِنْدَهُمْ كَثِيْرٌ مُنْجَلِيْ * فِيْ عَائِدٍ مُتَّصِلٍ إِنِ انْتَصَبْ\nبِفِعْلٍ أَوْ وَصْفٍ كَمَنْ نَرْجُوْ يَهَبْ\nكَذَاكَ حَذْفُ مَا بِوَصْفٍ خُفِضَا * كَأَنْتَ قَاضٍ بَعْدَ أَمْرٍ مِنْ قَضَى\nكَذَا الَّذِيْ جُرَّ بِمَا المَوْصُوْلُ جُرْ * كَمُرَّ بِالَّذِيْ مَرَرْتُ فَهُوَ بَرْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٧٠ وَ ١٧٣',
        sourceMalay: 'Alfiyah Ibnu Malik · Hadhf al-\'A\'id al-Mansub & al-Majrur (m.s. 170 & 173)',
        malayTranslation:
          'Pengguguran amat banyak dan jelas pada \'A\'id muttasil jika dinasabkan oleh fiil atau wasf (seperti: مَنْ نَرْجُوْ يَهَبْ). Begitu juga harus membuang \'A\'id yang dijarrkan oleh wasf (seperti أَنْتَ قَاضٍ dalam ﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾) dan yang dijarrkan dengan huruf yang sama menjarrkan mawsulnya (كَمُرَّ بِالَّذِيْ مَرَرْتُ فَهُوَ بَرٌّ).',
        takeawayMalay:
          'Merangkumkan seluruh syarat menggugurkan \'A\'id mansub (muttasil + fiil/wasf tam) dan \'A\'id majrur (wasf beramal / keserupaan huruf jarr dan muta\'allaqnya).',
      },
      {
        id: 'n8-quran-1',
        type: 'quran',
        arabicText:
          '﴿ثُمَّ لَنَنْزِعَنَّ مِنْ كُلِّ شِيْعَةٍ أَيُّهُمْ أَشَدُّ﴾ ۞ ﴿ذَرْنِيْ وَمَنْ خَلَقْتُ وَحِيْدًا﴾ ۞ ﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾ ۞ ﴿وَيَشْرَبُ مِمَّا تَشْرَبُوْنَ﴾',
        sourceArabic: 'القُرْآنُ الكَرِيْمُ — م.س. ١٥٨، ١٦٩، ١٧١ وَ ١٧٢',
        sourceMalay: 'Dalil Al-Quran · Bina\' «أَيُّهُمْ» & 3 Bentuk Hadhf al-\'A\'id (m.s. 158–172)',
        malayTranslation:
          'Kemudian pasti Kami tarik daripada tiap-tiap golongan siapakah yang paling derhaka (Maryam 19:69); Biarkanlah Aku terhadap orang yang Aku ciptakan seorang diri (al-Muddaththir 74:11); Putuskanlah apa yang hendak engkau putuskan (Taha 20:72); Dan dia minum daripada apa yang kamu minum (al-Mu\'minun 23:33).',
        takeawayMalay:
          'Empat dalil al-Quran yang memaparkan: (1) «أَيُّهُمْ أَشَدُّ» mabni dammah (hadhf \'a\'id marfu\'), (2) «مَنْ خَلَقْتُ» (hadhf \'a\'id mansub oleh fiil tam), (3) «مَا أَنْتَ قَاضٍ» (hadhf majrur bil-idafah pada wasf \'amil), dan (4) «مِمَّا تَشْرَبُوْنَ» (hadhf majrur bil-harf yang sama lafaz, makna & amil).',
      },
      {
        id: 'n8-syahid-1',
        type: 'syahid',
        arabicText:
          'نَحْنُ اللَّذُوْنَ صَبَّحُوا الصَّبَاحَا * يَوْمَ النُّخَيْلِ غَارَةً مِلْحَاحَا\nمَا أَنْتَ بِالحَكَمِ التُّرْضَى حُكُوْمَتُهُ * وَلَا الأَصِيْلِ وَلَا ذِيْ الرَّأْيِ وَالجَدَلِ\nمَا اللهُ مُوْلِيْكَ فَضْلٌ فَاحْمَدَنَّهُ بِهِ * فَمَا لَدَى غَيْرِهِ نَفْعٌ وَلَا ضَرَرُ',
        sourceArabic: 'شَوَاهِدُ الكِتَابِ — م.س. ١٤٩، ١٦٣ وَ ١٦٩',
        sourceMalay: 'Tiga Syahid Utama · «اللَّذُوْنَ», «التُّرْضَى», & «مُوْلِيْكَ» (m.s. 149, 163 & 169)',
        malayTranslation:
          '(1) Kamilah orang-orang yang menyerang waktu pagi pada hari al-Nukhayl; (2) Engkau bukanlah hakim yang diredai keputusannya (al-Farazdaq); (3) Apa yang Allah kurniakan kepadamu ialah kelebihan maka pujilah Dia.',
        takeawayMalay:
          'Tiga syahid masyhur dalam kitab: (1) «اللَّذُوْنَ» dengan Waw ketika rafa\' pada dialek Hudhayl/\'Uqayl; (2) «التُّرْضَى» masuknya أَلْ mawsulah ke atas fiil mudari\' secara shadh/darurat syair; dan (3) «مُوْلِيْكَ» (asal: مُوْلِيْكَهُ) menggugurkan \'A\'id mansub oleh sifat (ism fa\'il).',
      },
    ],
    irabModels: [
      {
        id: 'n8-irab-1',
        titleMalay: 'Model I\'rab Mawsul Harfi: يَسُرُّ المَرْءَ مَا ذَهَبَ اللَّيَالِيْ · أَنَّكَ نَاجِحٌ · وَأَنْ تَصُوْمُوْا خَيْرٌ لَكُمْ (m.s. 175)',
        sentenceArabic: 'يَسُرُّ المَرْءَ مَا ذَهَبَ اللَّيَالِيْ ۞ يَسُرُّنِيْ أَنَّكَ نَاجِحٌ ۞ ﴿وَأَنْ تَصُوْمُوْا خَيْرٌ لَكُمْ﴾',
        contextMalay:
          'Tiga model I\'rab rasmi kitab (m.s. 175) bagi takwilan masdar (al-Masdar al-Mu\'awwal) pada Mawsul Harfi.',
        breakdown: [
          {
            wordArabic: 'مَا ذَهَبَ اللَّيَالِيْ',
            analysisArabic: '«مَا»: حَرْفٌ مَصْدَرِيٌّ. «ذَهَبَ»: فِعْلٌ مَاضٍ. «اللَّيَالِيْ»: فَاعِلٌ مَرْفُوْعٌ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى اليَاءِ؛ وَ«مَا» وَمَا دَخَلَتْ عَلَيْهِ فِيْ تَأْوِيْلِ مَصْدَرٍ فَاعِلٌ لِـ«يَسُرُّ» وَالتَّقْدِيْرُ: يَسُرُّ المَرْءَ ذَهَابُ اللَّيَالِيْ.',
            analysisMalay: 'مَا harf masdari; مَا dan fiilnya dalam takwilan masdar sebagai fa\'il kepada يَسُرُّ (takdir: ذَهَابُ اللَّيَالِيْ).',
          },
          {
            wordArabic: 'أَنَّكَ نَاجِحٌ',
            analysisArabic: '«أَنَّ»: حَرْفُ تَوْكِيْدٍ وَنَصْبٍ (مَوْصُوْلٌ حَرْفِيٌّ)، وَالكَافُ اسْمُهَا، وَ«نَاجِحٌ» خَبَرُهَا؛ وَ«أَنَّ» وَمَا دَخَلَتْ عَلَيْهِ فِيْ تَأْوِيْلِ مَصْدَرٍ فَاعِلُ «يَسُرُّ» (التَّقْدِيْرُ: يَسُرُّنِيْ نَجَاحُكَ).',
            analysisMalay: 'أَنَّ dan isim serta khabarnya dalam takwilan masdar sebagai fa\'il kepada يَسُرُّ (takdir: نَجَاحُكَ).',
          },
          {
            wordArabic: 'أَنْ تَصُوْمُوْا خَيْرٌ لَكُمْ',
            analysisArabic: '«أَنْ»: حَرْفٌ مَصْدَرِيٌّ وَنَصْبٍ. «تَصُوْمُوْا»: فِعْلٌ مُضَارِعٌ مَنْصُوْبٌ بِحَذْفِ النُّوْنِ وَالوَاوُ فَاعِلٌ؛ وَالمَصْدَرُ المُؤَوَّلُ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ، وَ«خَيْرٌ» خَبَرُهُ (التَّقْدِيْرُ: صِيَامُكُمْ خَيْرٌ لَكُمْ).',
            analysisMalay: 'أَنْ تَصُوْمُوْا ialah masdar mu\'awwal pada kedudukan rafa\' mubtada\', dan خَيْرٌ khabarnya (takdir: صِيَامُكُمْ خَيْرٌ لَكُمْ).',
          },
        ],
      },
      {
        id: 'n8-irab-2',
        titleMalay: 'Model I\'rab Bina\' Ayy & Hadhf Sadr al-Silah: أَيُّهُمْ أَشَدُّ · مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا (m.s. 175)',
        sentenceArabic: '﴿ثُمَّ لَنَنْزِعَنَّ مِنْ كُلِّ شِيْعَةٍ أَيُّهُمْ أَشَدُّ﴾ ۞ مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا',
        contextMalay:
          'Dua model I\'rab rasmi kitab (m.s. 175) bagi «أَيٌّ» mabni dammah dan pengguguran sadr al-silah bersama «الَّذِيْ» apabila silah panjang.',
        breakdown: [
          {
            wordArabic: 'أَيُّهُمْ أَشَدُّ',
            analysisArabic: '«أَيُّ»: اسْمٌ مَوْصُوْلٌ مَبْنِيٌّ عَلَى الضَّمِّ فِيْ مَحَلِّ نَصْبٍ مَفْعُوْلُ «نَنْزِعَنَّ» (لِأَنَّهَا أُضِيْفَتْ وَحُذِفَ صَدْرُ صِلَتِهَا)، وَ«هُمْ» مُضَافٌ إِلَيْهِ. «أَشَدُّ»: خَبَرٌ لِمُبْتَدَأٍ مَحْذُوْفٍ، وَالتَّقْدِيْرُ: هُوَ أَشَدُّ، وَالمُبْتَدَأُ المَحْذُوْفُ هُوَ العَائِدُ.',
            analysisMalay: 'أَيُّ mabni atas dammah fi mahall nasab maf\'ul bih; هُمْ mudaf ilayh; أَشَدُّ khabar bagi mubtada\' mahdhuf («هُوَ» — iaitu \'A\'id yang dibuang).',
          },
          {
            wordArabic: 'مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا',
            analysisArabic: '«مَا»: نَافِيَةٌ حِجَازِيَّةٌ، «أَنَا»: اسْمُهَا، «بِالَّذِيْ»: البَاءُ زَائِدَةٌ، و«الَّذِيْ»: خَبَرُ مَا فِيْ مَحَلِّ نَصْبٍ. «قَائِلٌ»: خَبَرٌ لِمُبْتَدَأٍ مَحْذُوْفٍ تَقْدِيْرُهُ: هُوَ، وَالجُمْلَةُ صِلَةُ المَوْصُوْلِ؛ وَجَازَ حَذْفُ صَدْرِ الصِّلَةِ لِأَنَّ خَبَرَهُ مُفْرَدٌ وَالصِّلَةَ طَوِيْلَةٌ.',
            analysisMalay: 'قَائِلٌ marfu\' sebagai khabar kepada mubtada\' mahdhuf («هُوَ»); harus dibuang sadr al-silah kerana khabarnya mufrad dan silahnya panjang (لَكَ سُوْءًا).',
          },
        ],
      },
      {
        id: 'n8-irab-3',
        titleMalay: 'Model I\'rab Perbezaan Dha Mawsulah vs Murakkab: مَنْ ذَا الَّذِيْ يَشْفَعُ · مَنْ ذَا قَالَهَا (m.s. 175)',
        sentenceArabic: '﴿مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ﴾ ۞ مَنْ ذَا قَالَهَا؟',
        contextMalay:
          'Model I\'rab rasmi kitab (m.s. 175) yang membezakan «مَنْ ذَا» apabila bergabung menjadi satu kata tanya daripada «ذَا» sebagai ism mawsul tersendiri.',
        breakdown: [
          {
            wordArabic: 'مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ',
            analysisArabic: '«مَنْ ذَا»: اسْمُ اسْتِفْهَامٍ مُرَكَّبٌ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ (لِئَلَّا يَأْتِيَ مَوْصُوْلَانِ بِلَا عَطْفٍ). «الَّذِيْ»: اسْمٌ مَوْصُوْلٌ خَبَرٌ، وَجُمْلَةُ «يَشْفَعُ» صِلَةُ المَوْصُوْلِ لَا مَحَلَّ لَهَا.',
            analysisMalay: 'مَنْ ذَا digabungkan sebagai satu kata istifham (mubtada\'); الَّذِيْ ism mawsul sebagai khabar, dan يَشْفَعُ silahnya.',
          },
          {
            wordArabic: 'مَنْ ذَا قَالَهَا؟',
            analysisArabic: '«مَنْ»: اسْمُ اسْتِفْهَامٍ مُبْتَدَأٌ. «ذَا»: اسْمٌ مَوْصُوْلٌ بِمَعْنَى الَّذِيْ خَبَرُ المُبْتَدَأِ (تَوَفَّرَتْ فِيْهِ الشُّرُوْطُ الثَّلَاثَةُ). «قَالَهَا»: فِعْلٌ مَاضٍ وَفَاعِلُهُ مُسْتَتِرٌ (العَائِدُ) وَ«هَا» مَفْعُوْلٌ بِهِ، وَالجُمْلَةُ صِلَةٌ لَا مَحَلَّ لَهَا.',
            analysisMalay: 'مَنْ kata tanya (mubtada\'); ذَا ism mawsul bermakna «الَّذِيْ» sebagai khabar; ayat «قَالَهَا» ialah silah dengan damir mustatir sebagai \'A\'id.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'المَوْصُوْلُ الحَرْفِيُّ',
        transliteration: 'al-Mawsul al-Harfi',
        meaningMalay: 'Huruf yang ditakwil bersama ayat selepasnya (silah) menjadi masdar dan tidak perlukan \'A\'id',
        note: 'Lima huruf: أَنْ، أَنَّ، كَيْ، مَا، لَوْ.',
      },
      {
        termArabic: 'المَوْصُوْلُ الخَاصُّ وَالمُشْتَرَكُ',
        transliteration: 'al-Mawsul al-Khas wal-Mushtarak',
        meaningMalay: 'Khas (8 lafaz) mengikut jantina/bilangan; Mushtarak (6 lafaz) satu bentuk untuk semua',
        note: 'Mushtarak: مَنْ، مَا، أَلْ، ذُوْ، ذَا، أَيٌّ.',
      },
      {
        termArabic: 'الصِّلَةُ وَالعَائِدُ',
        transliteration: 'al-Silah wal-\'A\'id',
        meaningMalay: 'Silah ialah ayat/shibh jumlah selepas mawsul; \'A\'id ialah damir pengikat yang kembali ke mawsul',
        note: 'Semua silah tiada mahall i\'rab kecuali silah أَلْ.',
      },
      {
        termArabic: 'صَدْرُ الصِّلَةِ',
        transliteration: 'Sadr al-Silah',
        meaningMalay: 'Permulaan silah apabila ia berbentuk jumlah ismiyyah yang dimulakan dengan damir \'A\'id (mubtada\')',
        note: 'Hanya boleh dibuang jika khabarnya mufrad (أَيُّهُمْ أَشَدُّ).',
      },
      {
        termArabic: 'ذُوْ الطَّائِيَّةُ',
        transliteration: 'Dhu al-Ta\'iyyah',
        meaningMalay: 'Kata hubung khusus dialek kabilah Tayyi\' bermakna «الَّذِيْ»',
        note: 'Paling masyhur mabni sukun Waw untuk semua, berbeza dgn ذُوْ pemilik yang mu\'rab.',
      },
      {
        termArabic: 'ضَابِطُ حَذْفِ العَائِدِ',
        transliteration: 'Dabit Hadhf al-\'A\'id',
        meaningMalay: 'Syarat asas membuang \'A\'id: baki ayat selepas dibuang tidak boleh masih kelihatan lengkap layak jadi silah',
        note: 'Jika ada damir lain yang mengelirukan pendengar, \'A\'id haram dibuang.',
      },
    ],
    practicalReflection: {
      titleMalay: 'Panduan Pantas Menguasai Al-Mawsul & Hadhf al-\'A\'id (Bab 08)',
      pointsMalay: [
        'Uji Mawsul Harfi dengan menggantikannya bersama ayat selepasnya kepada satu kata nama terbitan (masdar): jika sesuai dan tiada damir merujuk padanya, ia Mawsul Harfi (contoh: ﴿وَأَنْ تَصُوْمُوْا﴾ = صِيَامُكُمْ).',
        'Apabila melihat «أَيٌّ» mawsulah dalam al-Quran atau syair, semak dua tanda untuk menentukan I\'rabnya: Adakah ia di-idafahkan (مُضَافَةٌ)? Dan adakah damir mubtada\' selepasnya dibuang (حُذِفَ صَدْرُ صِلَتِهَا)? Hanya apabila kedua-duanya berlaku serentak («أَيُّهُمْ أَشَدُّ»), ia mabni atas dammah; 3 keadaan lain sentiasa mu\'rab!',
        'Untuk menyemak keharusan membuang \'A\'id: (1) jika marfu\', pastikan ia mubtada\' berkhabar mufrad (dan silah panjang selain pada أَيٌّ); (2) jika mansub, pastikan muttasil + fiil/wasf tam; (3) jika majrur, pastikan mudaf ialah sifat beramal atau huruf jarrnya sepadan lafaz, makna & amil.',
      ],
      actionPromptMalay:
        'Keluarkan kesemua Mawsul Harfi, Mawsul Ismi, Silah dan \'A\'id (yang zahir atau digugurkan) daripada ayat «يَسُرُّنِيْ أَنَّكَ نَاجِحٌ»، «فَاقْضِ مَا أَنْتَ قَاضٍ»، dan «مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا».',
    },
    tutorPrompts: [
      'Apakah perbezaan antara «أَنْ» Masdariyyah dengan «أَنْ» Mukhaffafah min al-Thaqilah berserta contoh masing-masing?',
      'Terangkan empat keadaan «أَيٌّ» Mawsulah dan mengapakah ia hanya mabni atas dammah dalam satu keadaan sahaja.',
      'Bilakah damir \'A\'id yang marfu\', mansub, dan majrur HARUS digugurkan dan bilakah ia HARAM digugurkan?',
    ],
  },
  {
    id: 9,
    subjectId: 'nahu',
    numberLabel: '09',
    arabicTitle: 'المُعَرَّفُ بِأَدَاةِ التَّعْرِيْفِ وَالعَلَمُ بِالغَلَبَةِ',
    malayTitle: 'Al-Mu\'arraf bi-Al (Kata Sandang Al) & \'Alam bil-Ghalabah',
    category: 'maarif',
    pageRange: 'm.s. 176–185',
    pdfPages: 'hlm. 56–65 (PDF songsang)',
    startBookPage: 176,
    summaryMalay:
      'Membahaskan khilaf alat ta\'rif antara Al-Khalil dan Sibawayh, bahagian «أَلْ» al-Mu\'arrifah (\'Ahdiyyah tiga jenis & Jinsiyyah dua jenis), «أَلْ» al-Zaidah (lazimah & ghayr lazimah kerana darurat syair), «أَلْ» li-Lamh al-Asl pada \'Alam Manqul, serta \'Alam bil-Ghalabah (yang disertai «أَلْ» dan yang di-idafahkan) beserta hukum penggugurannya, model I\'rab, dan Tatbiqat.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 3 Kitab Taudhih al-Nahwi (m.s. 176–185): perbahasan lengkap al-Mu\'arraf bi-Adat al-Ta\'rif dan al-\'Alam bil-Ghalabah menurut Syarah Ibnu Aqil.',
    subtopics: [
      {
        titleArabic: 'أَلْ المُعَرِّفَةُ: العَهْدِيَّةُ وَالجِنْسِيَّةُ وَخِلَافُ النُّحَاةِ',
        titleMalay: 'Khilaf Alat Ta\'rif & «أَلْ» al-Mu\'arrifah (\'Ahdiyyah & Jinsiyyah)',
        bookPage: 176,
      },
      {
        titleArabic: 'أَلْ الزَّائِدَةُ: اللَّازِمَةُ وَغَيْرُ اللَّازِمَةِ (الِاضْطِرَارِيَّةُ)',
        titleMalay: '«أَلْ» al-Zaidah Lazimah & Ghayr Lazimah',
        bookPage: 177,
      },
      {
        titleArabic: 'أَلْ لِلَمْحِ الأَصْلِ (الصِّفَةِ) فِيْ الأَعْلَامِ المَنْقُوْلَةِ',
        titleMalay: '«أَلْ» li-Lamh al-Asl pada \'Alam Manqul',
        bookPage: 180,
      },
      {
        titleArabic: 'العَلَمُ بِالغَلَبَةِ (المُقْتَرِنُ بِـ«أَلْ» وَالمُضَافُ) + تَطْبِيْقَاتٌ',
        titleMalay: '\'Alam bil-Ghalabah, Hukumnya & Tatbiqat',
        bookPage: 182,
      },
    ],
    sections: [
      {
        id: 'n9-tarif-khilaf',
        headingArabic: '١ – خِلَافُ أَدَاةِ التَّعْرِيْفِ وَأَقْسَامُ «أَلْ» المُعَرِّفَةِ',
        headingMalay: '1. Khilaf Alat Ta\'rif & Bahagian «أَلْ» al-Mu\'arrifah (m.s. 176–177)',
        arabicParagraphs: [
          'المُعَرَّفُ بِأَدَاةِ التَّعْرِيْفِ هُوَ كُلُّ اسْمٍ دَخَلَتْ عَلَيْهِ «أَلْ» فَأَكْسَبَتْهُ التَّعْرِيْفَ، نَحْوُ: الطَّالِبُ، الكِتَابُ، الزَّهْرَةُ، الرَّجُلُ، المَرْأَةُ. وَقَدِ اخْتَلَفَ النُّحَاةُ فِيْ حَرْفِ التَّعْرِيْفِ إِلَى مَذْهَبَيْنِ: فَذَهَبَ الخَلِيْلُ بْنُ أَحْمَدَ إِلَى أَنَّ المُعَرِّفَ هُوَ «أَلْ» بِجُمْلَتِهَا، وَهَمْزَتُهَا هَمْزَةُ قَطْعٍ وَإِنَّمَا وُصِلَتْ فِيْ الدَّرْجِ لِكَثْرَةِ الاِسْتِعْمَالِ. وَذَهَبَ سِيْبَوَيْهِ إِلَى أَنَّ حَرْفَ التَّعْرِيْفِ هُوَ «اللَّامُ» وَحْدَهَا، وَالهَمْزَةُ هَمْزَةُ وَصْلٍ جِيْءَ بِهَا لِلتَّوَسُّلِ إِلَى النُّطْقِ بِالسَّاكِنِ. وَتَسْتَعْمِلُ «أَلْ» عَلَى ثَلَاثَةِ أَنْحَاءٍ: مُعَرِّفَةٍ، وَزَائِدَةٍ، وَلِلَمْحِ الأَصْلِ.',
          'أَوَّلًا — «أَلْ» المُعَرِّفَةُ: قِسْمَانِ، العَهْدِيَّةُ وَالجِنْسِيَّةُ. فَالْعَهْدِيَّةُ مَا تَدُلُّ عَلَى مَعْهُوْدٍ مُعَيَّنٍ عِنْدَ المُخَاطَبِ، وَتَنْقَسِمُ ثَلَاثَةَ أَقْسَامٍ: ١– العَهْدُ الذِّكْرِيُّ: أَنْ يَتَقَدَّمَ ذِكْرُ المَصْحُوْبِ فِيْ الكَلَامِ نَكِرَةً ثُمَّ يُعَادُ مَعْرِفَةً بِـ«أَلْ»، نَحْوُ: «زَارَنِيْ رَجُلٌ فَأَكْرَمْتُ الرَّجُلَ»، وَقَوْلُهُ تَعَالَى: ﴿كَمَا أَرْسَلْنَا إِلَى فِرْعَوْنَ رَسُوْلًا فَعَصَى فِرْعَوْنُ الرَّسُوْلَ﴾ (وَلَمْ يَذْكُرِ ابْنُ عَقِيْلٍ غَيْرَ هٰذَا النَّوْعِ). ٢– العَهْدُ الذِّهْنِيُّ (العِلْمِيُّ): أَنْ يَكُوْنَ مَعْلُوْمًا فِيْ ذِهْنِ المُتَكَلِّمِ وَالسَّامِعِ، كَقَوْلِكَ: «شُكْرًا فَقَدْ وَصَلَتْنِيْ الرِّسَالَةُ». ٣– العَهْدُ الحُضُوْرِيُّ: أَنْ يَكُوْنَ مَشْهُوْدًا حَاضِرًا وَقْتَ الكَلَامِ، كَقَوْلِكَ: «خُذْ هٰذَا الكِتَابَ» وَ«اليَوْمَ بَرْدٌ» أَيِ الحَاضِرُ.',
          'وَالجِنْسِيَّةُ قِسْمَانِ: ١– لِاسْتِغْرَاقِ أَفْرَادِ الجِنْسِ كُلِّهَا، وَعَلَامَتُهَا صِحَّةُ وُقُوْعِ «كُلّ» مَوْقِعَهَا، نَحْوُ: «النَّهْرُ عَذْبٌ» وَقَوْلُهُ تَعَالَى: ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾ أَيْ كُلَّ إِنْسَانٍ. ٢– لِتَعْرِيْفِ الحَقِيْقَةِ (المَاهِيَّةِ) فِيْ ذَاتِهَا مِنْ غَيْرِ نَظَرٍ إِلَى الأَفْرَادِ وَلَا يَصِحُّ وَضْعُ «كُلّ» مَوْضِعَهَا، نَحْوُ: «الحَدِيْدُ أَصْلَبُ مِنَ الذَّهَبِ» وَ«الرَّجُلُ خَيْرٌ مِنَ المَرْأَةِ» أَيْ حَقِيْقَةُ الرَّجُلِ أَشْرَفُ مِنْ حَقِيْقَةِ المَرْأَةِ، لَا أَنَّ كُلَّ رَجُلٍ أَفْضَلُ مِنْ كُلِّ امْرَأَةٍ.',
        ],
        malayParagraphs: [
          'Al-Mu\'arraf bi-Adat al-Ta\'rif ialah setiap kata nama nakirah yang dimasuki «أَلْ» lalu menjadikannya ma\'rifah (seperti الطَّالِبُ، الكِتَابُ، الزَّهْرَةُ، الرَّجُلُ، المَرْأَةُ). Para ahli nahu berkhilaf tentang hakikat huruf ta\'rif: Al-Khalil bin Ahmad berpendapat huruf ta\'rif ialah kesemua «أَلْ» dan hamzahnya adalah hamzah qat\' (diwasalkan dalam bacaan sambung kerana kerap digunakan); manakala Sibawayh berpendapat huruf ta\'rif hanyalah huruf «اللَّامُ» sahaja dan hamzahnya ialah hamzah wasl yang didatangkan untuk membolehkan sebutan huruf mati. Secara keseluruhannya, «أَلْ» berfungsi dalam tiga keadaan: Mu\'arrifah (memakrifahkan), Zaidah (tambahan), dan untuk Lamh al-Asl (mengingati asal sifat).',
          'Pertama — «أَلْ» al-Mu\'arrifah, terbahagi kepada \'Ahdiyyah dan Jinsiyyah. Al-\'Ahdiyyah menunjukkan sesuatu yang tertentu dan diketahui oleh pendengar melalui tiga cara: (1) \'Ahd Dhikri — telah disebut terlebih dahulu dalam bentuk nakirah kemudian diulang dengan «أَلْ» («زَارَنِيْ رَجُلٌ فَأَكْرَمْتُ الرَّجُلَ» dan firman Allah ﴿رَسُوْلًا فَعَصَى فِرْعَوْنُ الرَّسُوْلَ﴾ — Ibnu Aqil hanya menyebut jenis ini); (2) \'Ahd Dhihni (\'Ilmi) — sedia maklum dalam minda penutur dan pendengar («فَقَدْ وَصَلَتْنِيْ الرِّسَالَةُ»); dan (3) \'Ahd Huduri — hadir atau disaksikan pada waktu pertuturan («خُذْ هٰذَا الكِتَابَ», «اليَوْمَ بَرْدٌ» iaitu hari ini).',
          'Kedua ialah Jinsiyyah yang terbahagi kepada dua: (1) Istighraq Afrad al-Jins — merangkumi setiap individu dalam jenis tersebut dan tandanya sah digantikan dengan perkataan «كُلّ» (seperti «النَّهْرُ عَذْبٌ» dan ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾ = setiap manusia); dan (2) Ta\'rif al-Haqiqah / al-Mahiyyah — menerangkan hakikat jenis itu semata-mata tanpa merujuk individu serta TIDAK sah digantikan dengan «كُلّ» (seperti «الحَدِيْدُ أَصْلَبُ مِنَ الذَّهَبِ» dan «الرَّجُلُ خَيْرٌ مِنَ المَرْأَةِ» iaitu hakikat jantina lelaki, bukan bermakna setiap individu lelaki lebih baik daripada setiap wanita).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 176–177.',
      },
      {
        id: 'n9-zaidah',
        headingArabic: '٢ – «أَلْ» الزَّائِدَةُ: اللَّازِمَةُ وَغَيْرُ اللَّازِمَةِ (لِلِاضْطِرَارِ)',
        headingMalay: '2. «أَلْ» al-Zaidah: Lazimah & Ghayr Lazimah (Darurat Syair) (m.s. 177–180)',
        arabicParagraphs: [
          'ثَانِيًا — «أَلْ» الزَّائِدَةُ: هِيَ الَّتِيْ لَا تُفِيْدُ الكَلِمَةَ تَعْرِيْفًا لِكَوْنِهَا مَعْرِفَةً قَبْلَهَا أَوْ بَقَائِهَا نَكِرَةً بَعْدَهَا، وَهِيَ نَوْعَانِ: زَائِدَةٌ لَازِمَةٌ، وَزَائِدَةٌ غَيْرُ لَازِمَةٍ.',
          'أَمَّا الزَّائِدَةُ اللَّازِمَةُ فَهِيَ الَّتِيْ لَا تُفَارِقُ الكَلِمَةَ، وَتَقَعُ فِيْ ثَلَاثَةِ مَوَاضِعَ: ١– فِيْ بَعْضِ الأَعْلَامِ الَّتِيْ وُضِعَتْ مَقْرُوْنَةً بِهَا مُنْذُ نَشْأَتِهَا، نَحْوُ: «اللَّاتُ» وَ«العُزَّى» (صَنَمَانِ فِيْ الجَاهِلِيَّةِ)، وَ«السَّمَوْأَلُ» (اسْمُ شَاعِرٍ جَاهِلِيٍّ). ٢– فِيْ كَلِمَةِ «الآنَ» (ظَرْفُ زَمَانٍ لِلْحَاضِرِ مَبْنِيٌّ عَلَى الفَتْحِ)؛ وَفِيْهِ خِلَافٌ: قَالَ قَوْمٌ إِنَّ «أَلْ» فِيْهِ لِتَعْرِيْفِ الحُضُوْرِ بِمَعْنَى هٰذَا الوَقْتِ، وَذَهَبَ ابْنُ مَالِكٍ وَآخَرُوْنَ إِلَى أَنَّهَا زَائِدَةٌ لِأَنَّ «الآنَ» مَعْرِفَةٌ بِتَضَمُّنِهِ مَعْنَى الإِشَارَةِ. ٣– فِيْ بَعْضِ الأَسْمَاءِ المَوْصُوْلَةِ الخَاصَّةِ كَـ«الَّذِيْ» وَ«الَّتِيْ» وَ«الَّذِيْنَ» وَ«اللَّاتِ»؛ وَفِيْهِ خِلَافٌ أَيْضًا: فَمَذْهَبُ ابْنِ مَالِكٍ أَنَّهَا زَائِدَةٌ لِأَنَّ تَعْرِيْفَ المَوْصُوْلِ إِنَّمَا هُوَ بِالصِّلَةِ، وَذَهَبَ قَوْمٌ إِلَى أَنَّهَا لِلتَّعْرِيْفِ، وَعَدُّوْا قِرَاءَةَ «صِرَاطَ ذِيْنَ أَنْعَمْتَ عَلَيْهِمْ» شَاذَّةً بِحَذْفِ «أَلْ».',
          'وَأَمَّا الزَّائِدَةُ غَيْرُ اللَّازِمَةِ فَهِيَ الَّتِيْ تَدْخُلُ لِلِاضْطِرَارِ الشِّعْرِيِّ فِيْ مَوْضِعَيْنِ: ١– عَلَى العَلَمِ كَقَوْلِهِ فِيْ «بَنَاتِ الأَوْبَرِ»: «وَلَقَدْ جَنَيْتُكَ أَكْمُؤًا وَعَسَاقِلًا * وَلَقَدْ نَهَيْتُكَ عَنْ بَنَاتِ الأَوْبَرِ»، وَأَصْلُهُ «بَنَاتُ أَوْبَرَ» عَلَمٌ لِنَوْعٍ رَدِيْءٍ مِنَ الكَمْأَةِ فَزِيْدَتْ «أَلْ» لِلضَّرُوْرَةِ (وَذَهَبَ المُبَرِّدُ إِلَى أَنَّهُ لَيْسَ بِعَلَمٍ بَلْ جَمْعُ «ابْنِ أَوْبَرَ» فَـ«أَلْ» فِيْهِ لِلتَّعْرِيْفِ). ٢– عَلَى التَّمْيِيْزِ كَقَوْلِ الشَّاعِرِ: «رَأَيْتُكَ لَمَّا أَنْ عَرَفْتَ وُجُوْهَنَا * صَدَدْتَ وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو»، وَأَصْلُهُ «طِبْتَ نَفْسًا» لِأَنَّ التَّمْيِيْزَ وَاجِبُ التَّنْكِيْرِ عِنْدَ البَصْرِيِّيْنَ فَزِيْدَتْ «أَلْ» لِلضَّرُوْرَةِ (بَيْنَمَا أَجَازَ الكُوْفِيُّوْنَ تَعْرِيْفَ التَّمْيِيْزِ فَـ«أَلْ» عِنْدَهُمْ مُعَرِّفَةٌ).',
        ],
        malayParagraphs: [
          'Kedua — «أَلْ» al-Zaidah (tambahan) ialah «أَلْ» yang tidak memberi faedah ta\'rif sama ada kerana kata tersebut sudah ma\'rifah sebelumnya atau kekal nakirah selepasnya. Ia terbahagi kepada Lazimah (tetap) dan Ghayr Lazimah (tidak tetap).',
          '«أَلْ» Zaidah Lazimah tidak pernah berpisah daripada perkataan tersebut dan berlaku pada tiga tempat: (1) Sebahagian \'Alam yang memang dicipta bersama «أَلْ» seperti «اللَّاتُ» dan «العُزَّى» (dua berhala zaman jahiliyyah) serta «السَّمَوْأَلُ» (nama penyair jahiliyyah); (2) Kata «الآنَ» (zaraf zaman masa kini, mabni fathah) — berlaku khilaf: sebahagian ulama menyatakan «أَلْ» padanya untuk ta\'rif huduri (bermakna waktu ini), sedangkan Ibnu Malik dan lainnya menegaskan ia zaidah kerana «الآنَ» sudah ma\'rifah dengan mengandungi makna isyarat; dan (3) Sebahagian Ism al-Mawsul khas seperti «الَّذِيْ، الَّتِيْ، الَّذِيْنَ، اللَّاتِ» — Ibnu Malik berpendapat ia zaidah kerana ta\'rif mawsul terhasil melalui silahnya, manakala pihak lain kata ia ta\'rif dan qira\'ah «صِرَاطَ ذِيْنَ أَنْعَمْتَ» dianggap shadh kerana gugur «أَلْ».',
          '«أَلْ» Zaidah Ghayr Lazimah masuk semata-mata kerana darurat syair pada dua tempat: (1) Ke atas \'Alam, contoh syair «عَنْ بَنَاتِ الأَوْبَرِ» (asalnya «بَنَاتُ أَوْبَرَ», nama sejenis cendawan/kulat yang tidak elok; namun al-Mubarrad berpendapat ia bukan \'alam tetapi jamak bagi «ابْنُ أَوْبَرَ» maka «أَلْ» padanya ialah ta\'rif); dan (2) Ke atas Tamyiz, contoh syair «وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو» (asalnya «طِبْتَ نَفْسًا» kerana tamyiz wajib nakirah menurut mazhab Basrah; sedangkan mazhab Kufah mengharuskan tamyiz ma\'rifah lalu menjadikan «أَلْ» padanya ta\'rif bukan zaidah).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 177–180.',
      },
      {
        id: 'n9-lamh-asl',
        headingArabic: '٣ – «أَلْ» الَّتِيْ لِلَمْحِ الأَصْلِ (الصِّفَةِ) فِيْ الأَعْلَامِ المَنْقُوْلَةِ',
        headingMalay: '3. «أَلْ» li-Lamh al-Asl (Mengingati Makna Asal) pada \'Alam Manqul (m.s. 180–182)',
        arabicParagraphs: [
          'ثَالِثًا — «أَلْ» الَّتِيْ لِلَمْحِ الأَصْلِ (وَتُسَمَّى أَيْضًا لِلَمْحِ الصِّفَةِ): هِيَ الَّتِيْ تَدْخُلُ عَلَى بَعْضِ الأَعْلَامِ المَنْقُوْلَةِ لِلْإِشَارَةِ إِلَى المَعْنَى الَّذِيْ نُقِلَ عَنْهُ العَلَمُ تَفَاؤُلًا أَوِ اسْتِحْسَانًا، مَعَ كَوْنِ العَلَمِ مَعْرِفَةً بِالعَلَمِيَّةِ قَبْلَ دُخُوْلِهَا.',
          'وَتَدْخُلُ عَلَى ثَلَاثَةِ أَنْوَاعٍ مِنَ الأَعْلَامِ المَنْقُوْلَةِ: ١– المَنْقُوْلِ مِنْ صِفَةٍ (وَهُوَ الأَكْثَرُ)، نَحْوُ: حَارِثٍ ← الحَارِثِ، مَنْصُوْرٍ ← المَنْصُوْرِ، حَسَنٍ ← الحَسَنِ، عَادِلٍ ← العَادِلِ، رَشِيْدٍ ← الرَّشِيْدِ. ٢– المَنْقُوْلِ مِنْ مَصْدَرٍ، نَحْوُ: فَضْلٍ ← الفَضْلِ، سَعْدٍ ← السَّعْدِ. ٣– المَنْقُوْلِ مِنِ اسْمِ جِنْسٍ عَيْنٍ، نَحْوُ: نُعْمَانَ ← النُّعْمَانِ (مَنْقُوْلٌ مِنَ النُّعْمَانِ الَّذِيْ هُوَ اسْمٌ لِلدَّمِ).',
          'وَحُكْمُهَا أَنَّكَ إِذَا أَرَدْتَ مُلَاحَظَةَ المَعْنَى الأَصْلِيِّ (الصِّفَةِ) أَتَيْتَ بِـ«أَلْ» فَقُلْتَ: الفَضْلُ وَالحَارِثُ وَالنُّعْمَانُ؛ وَإِذَا نَظَرْتَ إِلَى كَوْنِهِ عَلَمًا مَحْضًا حَذَفْتَهَا فَقُلْتَ: فَضْلٌ وَحَارِثٌ وَنُعْمَانُ. وَبِهٰذَا يَتَبَيَّنُ أَنَّ ذِكْرَهَا وَحَذْفَهَا لَيْسَا سِيَّانِ عَلَى الإِطْلَاقِ (خِلَافًا لِظَاهِرِ قَوْلِ ابْنِ مَالِكٍ: «فَذِكْرُ ذَا وَحَذْفُهُ سِيَّانِ»)، وَأَنَّهَا لَيْسَتْ زَائِدَةً مَحْضَةً لِأَنَّهَا تُفِيْدُ مَعْنَى لَمْحِ الأَصْلِ.',
        ],
        malayParagraphs: [
          'Ketiga — «أَلْ» li-Lamh al-Asl (turut dinamakan *li-Lamh al-Sifah*) ialah «أَلْ» yang masuk ke atas sebahagian \'Alam Manqul (nama khas yang dipindahkan daripada kata lain) untuk menoleh serta mengingati makna asal kata tersebut sebagai tanda optimis (tafa\'ul) atau memuji sifat mulia, walaupun kata nama itu sudah pun ma\'rifah kerana taraf ke\'alamannya.',
          'Ia masuk kepada tiga kategori \'Alam Manqul: (1) Dipindahkan daripada kata sifat (paling banyak berlaku), seperti حَارِثٌ → الحَارِثُ, مَنْصُوْرٌ → المَنْصُوْرُ, حَسَنٌ → الحَسَنُ, عَادِلٌ → العَادِلُ, رَشِيْدٌ → الرَّشِيْدُ; (2) Dipindahkan daripada masdar, seperti فَضْلٌ → الفَضْلُ dan سَعْدٌ → السَّعْدُ; serta (3) Dipindahkan daripada kata nama benda (ism jins), seperti نُعْمَانُ → النُّعْمَانُ (asalnya nama bagi darah).',
          'Hukum penggunaannya: sekiranya penutur berhasrat menonjolkan makna asal kata tersebut (seperti sifat kelebihan, keberuntungan atau kebaikan), datangkan «أَلْ» (الفَضْلُ، الحَارِثُ، النُّعْمَانُ). Sebaliknya jika memandang ia sekadar nama panggilan khas semata-mata, gugurkan «أَلْ» (فَضْلٌ، حَارِثٌ، نُعْمَانُ). Ini menjelaskan bahawa mengekalkan atau membuang «أَلْ» jenis ini sebenarnya berbeza dari segi maksud (membetulkan tafsiran zahir bait Ibnu Malik «سِيَّانِ»), dan ia bukanlah zaidah semata-mata kerana tetap membawa faedah makna *lamh al-asl*.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 180–182.',
      },
      {
        id: 'n9-ghalabah',
        headingArabic: '٤ – العَلَمُ بِالغَلَبَةِ (المُقْتَرِنُ بِـ«أَلْ» وَالمُضَافُ) وَحُكْمُ حَذْفِهِمَا',
        headingMalay: '4. Al-\'Alam bil-Ghalabah (Disertai «أَلْ» & Mudaf) serta Hukum Penggugurannya (m.s. 182–185)',
        arabicParagraphs: [
          'العَلَمُ بِالغَلَبَةِ هُوَ اسْمٌ كَانَ يَصْلُحُ فِيْ الأَصْلِ لِأَفْرَادٍ كَثِيْرِيْنَ، ثُمَّ غَلَبَ اسْتِعْمَالُهُ عَلَى وَاحِدٍ مِنْهُمْ فَتَبَادَرَ إِلَى الذِّهْنِ عِنْدَ الإِطْلَاقِ وَصَارَ عَلَمًا عَلَيْهِ؛ وَيَكُوْنُ بِطَرِيْقَيْنِ:',
          'الأَوَّلُ — العَلَمُ بِالغَلَبَةِ المُقْتَرِنُ بِـ«أَلْ»: نَحْوُ «المَدِيْنَةِ» (غَلَبَ عَلَى مَدِيْنَةِ الرَّسُوْلِ ﷺ)، «البَيْتِ» (الكَعْبَةِ المُشَرَّفَةِ)، «الكِتَابِ» (كِتَابِ سِيْبَوَيْهِ)، «الإِثْنَيْنِ» (يَوْمِ الإِثْنَيْنِ)، «الصَّعِقِ» (خُوَيْلِدِ بْنِ نُفَيْلٍ لِأَنَّ صَاعِقَةً أَصَابَتْهُ)، «النَّابِغَةِ»، «الأَخْطَلِ»، «الأَعْشَى»، «الهَرَمِ»، «العَقَبَةِ»، و«العَيُّوْقِ» (اسْمُ نَجْمٍ). وَحُكْمُ «أَلْ» هٰذِهِ أَنَّهَا لَا تُحْذَفُ إِلَّا فِيْ مَوْضِعَيْنِ: ١– النِّدَاءِ: «يَا صَعِقُ»، «يَا نَابِغَةُ أَسْمِعْنَا شِعْرَكَ». ٢– الإِضَافَةِ: «زُرْتُ مَدِيْنَةَ رَسُوْلِ اللهِ ﷺ»، «قَرَأْتُ كِتَابَ سِيْبَوَيْهِ». وَأَمَّا حَذْفُهَا فِيْ غَيْرِ النِّدَاءِ وَالإِضَافَةِ فَشَاذٌّ قَلِيْلٌ، كَقَوْلِهِمْ: «هٰذَا عَيُّوْقُ طَالِعًا» (أَصْلُهُ: العَيُّوْقُ) وَ«هٰذَا يَوْمُ إِثْنَيْنِ مُبَارَكًا» (أَصْلُهُ: الإِثْنَيْنِ).',
          'الثَّانِيْ — العَلَمُ بِالغَلَبَةِ بِالإِضَافَةِ (المُضَافُ): نَحْوُ: «ابْنُ عُمَرَ» (غَلَبَ عَلَى عَبْدِ اللهِ بْنِ عُمَرَ)، «ابْنُ عَبَّاسٍ» (عَبْدِ اللهِ بْنِ عَبَّاسٍ)، «ابْنُ مَسْعُوْدٍ» (عَبْدِ اللهِ بْنِ مَسْعُوْدٍ)، «إِمَامُ النُّحَاةِ» (سِيْبَوَيْهِ)، وَفِيْ العَصْرِ الحَدِيْثِ «مَجْلِسُ الأَمْنِ» وَ«مَجْلِسُ الأُمَّةِ». وَحُكْمُ هٰذِهِ الإِضَافَةِ أَنَّهَا لَا تُفَارِقُ العَلَمَ أَبَدًا، لَا فِيْ النِّدَاءِ (يَا ابْنَ عُمَرَ) وَلَا فِيْ غَيْرِهِ، بِخِلَافِ «أَلْ» الغَلَبَةِ الَّتِيْ يَجِبُ حَذْفُهَا عِنْدَ النِّدَاءِ أَوِ الإِضَافَةِ.',
        ],
        malayParagraphs: [
          'Al-\'Alam bil-Ghalabah ialah kata nama yang asalnya umum dan layak merangkumi ramai individu, tetapi penggunaannya mendominasi satu tokoh atau benda tertentu sehingga apabila disebut secara mutlak terus terlintas kepada yang satu itu sahaja. Ia terbina melalui dua cara:',
          'Pertama — \'Alam bil-Ghalabah yang disertai «أَلْ», seperti «المَدِيْنَةُ» (khusus untuk Madinah al-Munawwarah), «البَيْتُ» (Baitullah al-Haram), «الكِتَابُ» (Kitab Sibawayh), «الإِثْنَيْنِ» (hari Isnin), «الصَّعِقُ» (gelaran Khuwaylid bin Nufayl yang disambar petir), «النَّابِغَةُ»، «الأَخْطَلُ»، «الأَعْشَى»، «الهَرَمُ»، «العَقَبَةُ»، dan «العَيُّوْقُ» (nama sejenis bintang). Hukum «أَلْ» ghalabah ini ialah TIDAK BOLEH digugurkan kecuali pada dua keadaan wajib: (1) ketika Nida\'/seruan («يَا صَعِقُ», «يَا نَابِغَةُ»); dan (2) ketika Idafah («زُرْتُ مَدِيْنَةَ رَسُوْلِ اللهِ ﷺ»). Menggugurkannya tanpa nida\' atau idafah adalah shadh dan jarang berlaku (seperti «هٰذَا عَيُّوْقُ طَالِعًا» dan «يَوْمُ إِثْنَيْنِ مُبَارَكًا»).',
          'Kedua — \'Alam bil-Ghalabah dalam bentuk Mudaf (sandaran), seperti «ابْنُ عُمَرَ» (khusus bagi Abdullah bin Umar r.a. walaupun Umar mempunyai ramai anak), «ابْنُ عَبَّاسٍ»، «ابْنُ مَسْعُوْدٍ»، «إِمَامُ النُّحَاةِ» (Sibawayh), serta istilah moden seperti «مَجْلِسُ الأَمْنِ» dan «مَجْلِسُ الأُمَّةِ». Hukum idafah ini TIDAK PERNAH terpisah daripada nama tersebut sama sekali, sama ada ketika nida\' («يَا ابْنَ عُمَرَ») mahupun selainnya — berbeza daripada «أَلْ» ghalabah yang wajib dibuang semasa nida\' atau idafah.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 182–185.',
      },
    ],
    evidences: [
      {
        id: 'n9-alf-1',
        type: 'alfiyah',
        arabicText: '«أَلْ» حَرْفُ تَعْرِيْفٍ، أَوِ «اللَّامُ» فَقَطْ * فَنَمَطٌ عَرَّفْتَ قُلْ فِيْهِ: النَّمَطْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٧٦',
        sourceMalay: 'Alfiyah Ibnu Malik · Khilaf Alat Ta\'rif Al-Khalil vs Sibawayh (m.s. 176)',
        malayTranslation:
          '«أَلْ» ialah huruf ta\'rif (menurut al-Khalil), atau huruf «اللَّامُ» sahaja (menurut Sibawayh); maka perkataan «نَمَطٌ» apabila engkau hendak makrifahkannya, sebutlah padanya: «النَّمَطْ».',
        takeawayMalay:
          'Merangkumkan khilaf asal antara mazhab al-Khalil (kesemua «أَلْ» dengan hamzah qat\') dengan Sibawayh (huruf «اللاَّم» sahaja dengan hamzah wasl).',
      },
      {
        id: 'n9-alf-2',
        type: 'alfiyah',
        arabicText:
          'وَقَدْ تُزَادُ لَازِمًا كَاللَّاتِ * وَالآنَ، وَالَّذِيْنَ، ثُمَّ اللَّاتِ\nوَلِاضْطِرَارٍ كَبَنَاتِ الأَوْبَرِ * كَذَا: وَطِبْتَ النَّفْسَ يَا قَيْسُ السَّرِيْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٨٠',
        sourceMalay: 'Alfiyah Ibnu Malik · «أَلْ» al-Zaidah Lazimah & Ghayr Lazimah (m.s. 180)',
        malayTranslation:
          'Kadang-kadang «أَلْ» ditambah secara tetap seperti pada «اللَّاتُ», «الآنَ», «الَّذِيْنَ», dan «اللَّاتِ». Dan kadang-kadang ditambah kerana darurat syair seperti «بَنَاتِ الأَوْبَرِ», begitu juga pada bait «وَطِبْتَ النَّفْسَ يَا قَيْسُ السَّرِيْ».',
        takeawayMalay:
          'Menyenaraikan kedua-dua jenis «أَلْ» zaidah: tiga kategori lazimah (\'Alam tertentu, الآنَ, dan Mawsul khas) serta dua tempat darurat syair (\'Alam manqul dan Tamyiz).',
      },
      {
        id: 'n9-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَبَعْضُ الأَعْلَامِ عَلَيْهِ دَخَلَا * لِلَمْحِ مَا قَدْ كَانَ عَنْهُ نُقِلَا\nكَالفَضْلِ، وَالحَارِثِ، وَالنُّعْمَانِ * فَذِكْرُ ذَا وَحَذْفُهُ سِيَّانِ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٨٢',
        sourceMalay: 'Alfiyah Ibnu Malik · «أَلْ» li-Lamh al-Asl pada \'Alam Manqul (m.s. 182)',
        malayTranslation:
          'Ke atas sebahagian \'Alam pula «أَلْ» masuk untuk menoleh kepada makna asal kata yang dipindahkan daripadanya, seperti «الفَضْلِ», «الحَارِثِ», dan «النُّعْمَانِ»; maka menyebut «أَلْ» atau menggugurkannya adalah sama sahaja.',
        takeawayMalay:
          'Menjelaskan tiga contoh wakil bagi \'Alam manqul (masdar, sifat, dan ism jins) berserta teguran pensyarah bahawa wujudnya membawa makna tafa\'ul berbanding ketiadaannya.',
      },
      {
        id: 'n9-alf-4',
        type: 'alfiyah',
        arabicText:
          'وَقَدْ يَصِيْرُ عَلَمًا بِالغَلَبَةْ * مُضَافٌ أَوْ مَصْحُوْبُ «أَلْ» كَالعَقَبَةْ\nوَحَذْفَ «أَلْ» ذِيْ إِنْ تُنَادِ أَوْ تُضِفْ * أَوْجِبْ، وَفِيْ غَيْرِهِمَا قَدْ تَنْحَذِفْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ١٨٤',
        sourceMalay: 'Alfiyah Ibnu Malik · Al-\'Alam bil-Ghalabah & Hukum Hazafnya (m.s. 184)',
        malayTranslation:
          'Kadang-kadang sesuatu isim menjadi \'alam dengan ghalabah sama ada berbentuk mudaf atau yang disertai «أَلْ» seperti «العَقَبَةْ». Dan wajibkanlah membuang «أَلْ» ini apabila engkau menyeru (nida\') atau meng-idafahkannya; dan selain kedua-duanya ia kadang-kadang terbuang (secara shadh).',
        takeawayMalay:
          'Meringkaskan dua jenis \'Alam bil-Ghalabah beserta hukum wajib membuang «أَلْ» semasa nida\' dan idafah.',
      },
      {
        id: 'n9-quran-1',
        type: 'quran',
        arabicText:
          '﴿كَمَا أَرْسَلْنَا إِلَى فِرْعَوْنَ رَسُوْلًا فَعَصَى فِرْعَوْنُ الرَّسُوْلَ﴾ ۞ ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾ ۞ ﴿أَفَرَأَيْتُمُ اللَّاتَ وَالعُزَّى﴾',
        sourceArabic: 'القُرْآنُ الكَرِيْمُ — م.س. ١٧٦، ١٧٧ وَ ١٨٥',
        sourceMalay: 'Dalil Al-Quran · \'Ahd Dhikri, Istighraq al-Jins & Zaidah Lazimah (m.s. 176–185)',
        malayTranslation:
          'Sebagaimana Kami mengutuskan kepada Firaun seorang rasul, lalu Firaun menderhakai rasul itu (al-Muzzammil 73:15–16); Sesungguhnya manusia itu benar-benar dalam kerugian (al-\'Asr 103:2); Maka adakah kamu melihat al-Lat dan al-\'Uzza (al-Najm 53:19).',
        takeawayMalay:
          'Tiga dalil al-Quran daripada kitab yang membezakan «الرَّسُوْلَ» (\'Ahdiyyah Dhikriyyah), «الإِنْسَانَ» (Jinsiyyah Istighraqiyyah), dan «اللَّاتَ وَالعُزَّى» (Zaidah Lazimah pada \'Alam).',
      },
      {
        id: 'n9-syahid-1',
        type: 'syahid',
        arabicText:
          'وَلَقَدْ جَنَيْتُكَ أَكْمُؤًا وَعَسَاقِلًا * وَلَقَدْ نَهَيْتُكَ عَنْ بَنَاتِ الأَوْبَرِ\nرَأَيْتُكَ لَمَّا أَنْ عَرَفْتَ وُجُوْهَنَا * صَدَدْتَ وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو\nهٰذَا عَيُّوْقُ طَالِعًا',
        sourceArabic: 'شَوَاهِدُ الكِتَابِ — م.س. ١٧٩، ١٨٠ وَ ١٨٣',
        sourceMalay: 'Tiga Syahid Utama · «بَنَاتِ الأَوْبَرِ», «طِبْتَ النَّفْسَ» & «عَيُّوْقُ» (m.s. 179–183)',
        malayTranslation:
          '(1) Sesungguhnya aku memetikkan untukmu kulat yang baik dan aku telah melarangmu daripada banat awbar (kulat yang buruk); (2) Aku melihatmu tatkala mengenal wajah-wajah kami engkau berpaling dan berlapang jiwa wahai Qays daripada \'Amr; (3) Inilah bintang \'Ayyuq sedang terbit.',
        takeawayMalay:
          'Dua syahid «أَلْ» Zaidah Ghayr Lazimah kerana darurat syair pada \'Alam («الأَوْبَرِ») dan Tamyiz («النَّفْسَ») beserta contoh shadh membuang «أَلْ» Ghalabah tanpa nida\'/idafah («عَيُّوْقُ»).',
      },
    ],
    irabModels: [
      {
        id: 'n9-irab-1',
        titleMalay: 'Model I\'rab Syahid Zaidah pada \'Alam: وَلَقَدْ نَهَيْتُكَ عَنْ بَنَاتِ الأَوْبَرِ (m.s. 179)',
        sentenceArabic: 'وَلَقَدْ جَنَيْتُكَ أَكْمُؤًا وَعَسَاقِلًا * وَلَقَدْ نَهَيْتُكَ عَنْ بَنَاتِ الأَوْبَرِ',
        contextMalay:
          'I\'rab rasmi syahid kitab (m.s. 179) bagi penambahan «أَلْ» Zaidah Ghayr Lazimah ke atas \'Alam «أَوْبَرَ» kerana darurat syair.',
        breakdown: [
          {
            wordArabic: 'جَنَيْتُكَ أَكْمُؤًا وَعَسَاقِلًا',
            analysisArabic: 'الوَاوُ: عَاطِفَةٌ أَوْ حَسَبَ مَا قَبْلَهَا. «لَقَدْ»: اللَّامُ مُوَطِّئَةٌ لِلْقَسَمِ، و«قَدْ» حَرْفُ تَحْقِيْقٍ. «جَنَيْتُكَ»: فِعْلٌ وَفَاعِلٌ (التَّاءُ) وَمَفْعُوْلٌ بِهِ أَوَّلُ (الكَافُ — أَيْ جَنَيْتُ لَكَ). «أَكْمُؤًا»: مَفْعُوْلٌ بِهِ ثَانٍ مَنْصُوْبٌ، «وَعَسَاقِلًا» مَعْطُوْفٌ عَلَيْهِ مَنْصُوْبٌ (وَنُوِّنَ لِلضَّرُوْرَةِ مَعَ أَنَّهُ صِيْغَةُ مُنْتَهَى الجُمُوْعِ).',
            analysisMalay: 'جَنَيْتُكَ fiil + fa\'il + maf\'ul bih pertama (taqdir: جَنَيْتُ لَكَ); أَكْمُؤًا maf\'ul bih kedua dan عَسَاقِلًا di\'atafkan dan ditanwinkan kerana darurat syair.',
          },
          {
            wordArabic: 'عَنْ بَنَاتِ الأَوْبَرِ',
            analysisArabic: '«نَهَيْتُكَ»: فِعْلٌ وَفَاعِلٌ وَمَفْعُوْلٌ بِهِ. «عَنْ بَنَاتِ»: جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِـ«نَهَى» وَهُوَ مُضَافٌ. «الأَوْبَرِ»: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِالكَسْرَةِ، وَ«أَلْ» فِيْهِ زَائِدَةٌ لِاضْطِرَارِ الشِّعْرِ لِأَنَّ الأَصْلَ «بَنَاتِ أَوْبَرَ» عَلَمًا عَلَى نَوْعٍ رَدِيْءٍ مِنَ الكَمْأَةِ.',
            analysisMalay: 'بَنَاتِ majrur dengan عَنْ; الأَوْبَرِ mudaf ilayh majrur dengan kasrah kerana masuknya «أَلْ» zaidah darurat syair (asalnya «أَوْبَرَ» mamnu\' min al-sarf).',
          },
        ],
      },
      {
        id: 'n9-irab-2',
        titleMalay: 'Model I\'rab Syahid Zaidah pada Tamyiz: وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو (m.s. 180)',
        sentenceArabic: 'رَأَيْتُكَ لَمَّا أَنْ عَرَفْتَ وُجُوْهَنَا * صَدَدْتَ وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو',
        contextMalay:
          'I\'rab rasmi syahid kitab (m.s. 180) tentang «النَّفْسَ» sebagai tamyiz muhawwal daripada fa\'il dengan «أَلْ» zaidah menurut mazhab Basrah.',
        breakdown: [
          {
            wordArabic: 'رَأَيْتُكَ لَمَّا أَنْ عَرَفْتَ وُجُوْهَنَا',
            analysisArabic: '«رَأَيْتُكَ»: فِعْلٌ وَفَاعِلٌ وَمَفْعُوْلٌ بِهِ. «لَمَّا»: ظَرْفُ زَمَانٍ شَرْطِيٌّ مَبْنِيٌّ عَلَى السُّكُوْنِ، و«أَنْ» زَائِدَةٌ بَعْدَ «لَمَّا». «عَرَفْتَ»: فِعْلٌ وَفَاعِلٌ، و«وُجُوْهَنَا» مَفْعُوْلٌ بِهِ وَمُضَافٌ إِلَيْهِ.',
            analysisMalay: 'لَمَّا zaraf syarat; أَنْ huruf tambahan selepas لَمَّا; عَرَفْتَ وُجُوْهَنَا fiil, fa\'il dan maf\'ul bih (ayat syarat).',
          },
          {
            wordArabic: 'صَدَدْتَ وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو',
            analysisArabic: '«صَدَدْتَ»: فِعْلٌ وَفَاعِلٌ جَوَابُ «لَمَّا». «طِبْتَ»: فِعْلٌ وَفَاعِلٌ. «النَّفْسَ»: تَمْيِيْزٌ مَنْصُوْبٌ مُحَوَّلٌ عَنِ الفَاعِلِ (أَصْلُهُ: طَابَتْ نَفْسُكَ) وَ«أَلْ» فِيْهِ زَائِدَةٌ لِلضَّرُوْرَةِ عِنْدَ البَصْرِيِّيْنَ. «يَا قَيْسُ»: مُنَادًى مَبْنِيٌّ عَلَى الضَّمِّ. «عَنْ عَمْرٍو»: مُتَعَلِّقٌ بِـ«صَدَدْتَ».',
            analysisMalay: 'صَدَدْتَ jawap لَمَّا; النَّفْسَ tamyiz mansub yang asal maknanya fa\'il («طَابَتْ نَفْسُكَ») dengan penambahan «أَلْ» zaidah kerana darurat syair menurut Basrah.',
          },
        ],
      },
      {
        id: 'n9-irab-3',
        titleMalay: 'Model I\'rab \'Alam bil-Ghalabah: زُرْتُ مَدِيْنَةَ رَسُوْلِ اللهِ · يَا صَعِقُ · يَا ابْنَ عُمَرَ (m.s. 183–185)',
        sentenceArabic: 'زُرْتُ مَدِيْنَةَ رَسُوْلِ اللهِ ﷺ ۞ يَا صَعِقُ ۞ يَا ابْنَ عُمَرَ',
        contextMalay:
          'Perbandingan hukum I\'rab antara \'Alam bil-Ghalabah yang disertai «أَلْ» (gugur ketika Idafah & Nida\') berbanding \'Alam bil-Ghalabah Mudaf (kekal idafah ketika Nida\').',
        breakdown: [
          {
            wordArabic: 'زُرْتُ مَدِيْنَةَ رَسُوْلِ اللهِ ﷺ',
            analysisArabic: '«زُرْتُ»: فِعْلٌ مَاضٍ وَالتَّاءُ فَاعِلٌ. «مَدِيْنَةَ»: مَفْعُوْلٌ بِهِ مَنْصُوْبٌ بِالفَتْحَةِ وَهُوَ عَلَمٌ بِالغَلَبَةِ أَصْلُهُ «المَدِيْنَةُ»، وَجَبَ حَذْفُ «أَلْ» مِنْهُ لِإِضَافَتِهِ إِلَى «رَسُوْلِ». «رَسُوْلِ اللهِ»: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ وَمُضَافٌ وَاسْمُ الجَلَالَةِ مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'مَدِيْنَةَ maf\'ul bih mansub; wajib dibuang «أَلْ» ghalabah daripadanya kerana telah di-idafahkan kepada رَسُوْلِ.',
          },
          {
            wordArabic: 'يَا صَعِقُ ۞ يَا ابْنَ عُمَرَ',
            analysisArabic: '«يَا صَعِقُ»: حَرْفُ نِدَاءٍ، وَ«صَعِقُ» مُنَادًى مَبْنِيٌّ عَلَى الضَّمِّ فِيْ مَحَلِّ نَصْبٍ لِأَنَّهُ مُفْرَدٌ عَلَمٌ (وَجَبَ حَذْفُ «أَلْ» مِنْ «الصَّعِقُ» عِنْدَ النِّدَاءِ). «يَا ابْنَ عُمَرَ»: «ابْنَ» مُنَادًى مُضَافٌ مَنْصُوْبٌ بِالفَتْحَةِ وَ«عُمَرَ» مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِالفَتْحَةِ لِلْعَلَمِيَّةِ وَالعَدْلِ، وَلَمْ تُحْذَفِ الإِضَافَةُ.',
            analysisMalay: 'يَا صَعِقُ: wajib dibuang «أَلْ» ketika Nida\' dan dibina atas dammah; يَا ابْنَ عُمَرَ: kekal idafahnya (mansub dengan fathah) kerana idafah ghalabah tidak pernah gugur.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'أَلْ العَهْدِيَّةُ (ذِكْرِيٌّ · ذِهْنِيٌّ · حُضُوْرِيٌّ)',
        transliteration: 'Al al-\'Ahdiyyah',
        meaningMalay: 'Al yang merujuk benda tertentu: sama ada telah disebut (Dhikri), sedia difahami minda (Dhihni), atau hadir ketika berbicara (Huduri)',
        note: 'Ibnu Aqil dalam syarahnya hanya menyebut jenis al-\'Ahd al-Dhikri.',
      },
      {
        termArabic: 'أَلْ الجِنْسِيَّةُ (اِسْتِغْرَاقٌ · حَقِيْقَةٌ)',
        transliteration: 'Al al-Jinsiyyah',
        meaningMalay: 'Istighraq (merangkumi semua individu; sah diganti «كُلّ») vs Ta\'rif al-Haqiqah (merujuk hakikat jenis semata-mata)',
        note: 'Contoh Istighraq: ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾; contoh Haqiqah: «الرَّجُلُ خَيْرٌ مِنَ المَرْأَةِ».',
      },
      {
        termArabic: 'أَلْ الزَّائِدَةُ اللَّازِمَةُ',
        transliteration: 'Al al-Zaidah al-Lazimah',
        meaningMalay: 'Al tambahan yang tidak berpisah dari kata dan tidak memberi makna ta\'rif baru',
        note: 'Pada \'Alam asal (اللَّاتُ، العُزَّى، السَّمَوْأَلُ), kata الآنَ, dan Mawsul khas (الَّذِيْ).',
      },
      {
        termArabic: 'أَلْ الزَّائِدَةُ الاِضْطِرَارِيَّةُ',
        transliteration: 'Al al-Zaidah al-Idtirariyyah',
        meaningMalay: 'Al tambahan tidak kekal yang masuk semata-mata kerana darurat timbangan syair',
        note: 'Masuk pada \'Alam («بَنَاتِ الأَوْبَرِ») dan Tamyiz («طِبْتَ النَّفْسَ»).',
      },
      {
        termArabic: 'أَلْ لِلَمْحِ الأَصْلِ / الصِّفَةِ',
        transliteration: 'Al li-Lamh al-Asl',
        meaningMalay: 'Al yang masuk pada \'Alam Manqul (sifat/masdar/jins) untuk menoleh kepada makna asalnya secara tafa\'ul',
        note: 'Contoh: الحَارِثُ، المَنْصُوْرُ، الفَضْلُ، النُّعْمَانُ.',
      },
      {
        termArabic: 'العَلَمُ بِالغَلَبَةِ',
        transliteration: 'Al-\'Alam bil-Ghalabah',
        meaningMalay: 'Kata umum yang penggunaannya menguasai satu benda/tokoh tertentu melalui «أَلْ» atau Idafah',
        note: '«أَلْ» Ghalabah wajib gugur dalam Nida\' & Idafah («يَا صَعِقُ», «مَدِيْنَةَ رَسُوْلِ اللهِ»); Mudaf ghalabah kekal sentiasa («يَا ابْنَ عُمَرَ»).',
      },
    ],
    practicalReflection: {
      titleMalay: 'Panduan Pantas Mengenal Pasti Jenis «أَلْ» (Bab 09)',
      pointsMalay: [
        'Ujian pantas membezakan Al Jinsiyyah: cuba gantikan perkataan selepas «أَلْ» dengan «كُلّ» — jika betul maknanya (﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾ = setiap manusia), ia Istighraq al-Jins; jika tidak boleh («الحَدِيْدُ أَصْلَبُ مِنَ الذَّهَبِ»), ia Ta\'rif al-Haqiqah.',
        'Bezakan dua «أَلْ» pada nama khas (\'Alam): jika kata itu nama asal daripada sifat/masdar/jins yang boleh disebut dengan atau tanpa «أَلْ» kerana tafa\'ul (الحَارِثُ / حَارِثٌ), ia «أَلْ» Lamh al-Asl; jika ia asalnya kata umum yang dikhususkan oleh kebiasaan (المَدِيْنَةُ، الكِتَابُ، الإِثْنَيْنِ), ia «أَلْ» lil-Ghalabah.',
        'Ingat hukum kontras \'Alam bil-Ghalabah: «أَلْ» ghalabah WAJIB gugur apabila diseru (يَا نَابِغَةُ) atau di-idafahkan (مَدِيْنَةُ النَّبِيِّ), sedangkan idafah ghalabah (ابْنُ عُمَرَ) TIDAK pernah gugur walau dalam seruan (يَا ابْنَ عُمَرَ).',
      ],
      actionPromptMalay:
        'Kategorikan setiap «أَلْ» dalam ungkapan: ﴿فَعَصَى فِرْعَوْنُ الرَّسُوْلَ﴾, ﴿وَلَيْسَ الذَّكَرُ كَالأُنْثَى﴾, «الحَسَنُ وَالحُسَيْنُ», «المُصْحَفُ», «الكِتَابُ», dan «الَّذِيْ» kepada jenis masing-masing.',
    },
    tutorPrompts: [
      'Apakah perbezaan antara pendapat Al-Khalil bin Ahmad dengan Sibawayh mengenai huruf ta\'rif pada «أَلْ»?',
      'Bagaimanakah cara membezakan antara «أَلْ» al-Zaidah al-Lazimah, al-Zaidah al-Idtirariyyah, dan «أَلْ» li-Lamh al-Asl?',
      'Terangkan hukum menggugurkan «أَلْ» pada \'Alam bil-Ghalabah berbanding keadaannya pada \'Alam bil-Ghalabah berbentuk Mudaf.',
    ],
  },
];

export const NAHU_UNIT3_EXERCISES: TextbookExercise[] = [
  {
    id: 'nahu-ex-5-1',
    subjectId: 'nahu',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 1 & 2 (m.s. 114)',
    arabicQuestion:
      'عَرِّفْ كُلًّا مِنَ المَعْرِفَةِ وَالنَّكِرَةِ، ثُمَّ اذْكُرْ أَنْوَاعَ المَعْرِفَةِ الَّتِيْ مَثَّلَ لَهَا ابْنُ مَالِكٍ؛ وَلِمَاذَا تَكُوْنُ «ذُوْ» بِمَعْنَى صَاحِبٍ نَكِرَةً مَعَ أَنَّهَا لَا تَقْبَلُ «أَلْ»؟',
    malayQuestion:
      'Takrifkan Ma\'rifah dan Nakirah, senaraikan enam jenis Ma\'rifah yang dicontohkan Ibnu Malik, serta terangkan mengapakah kata «ذُوْ» bermakna pemilik dikira Nakirah walaupun ia tidak menerima «أَلْ».',
    modelAnswerArabic:
      'النَّكِرَةُ هِيَ كُلُّ اسْمٍ يَقْبَلُ «أَلْ» وَتُؤَثِّرُ فِيْهِ التَّعْرِيْفَ (كَـ«رَجُلٍ»)، أَوْ يَقَعُ مَوْقِعَ مَا يَقْبَلُ «أَلْ». وَالمَعْرِفَةُ هِيَ الاِسْمُ المَوْضُوْعُ لِيُسْتَعْمَلَ فِيْ شَيْءٍ بِعَيْنِهِ، وَأَقْسَامُهَا السِّتَّةُ عِنْدَ ابْنِ مَالِكٍ: الضَّمِيْرُ (هُمْ)، وَاسْمُ الإِشَارَةِ (ذِيْ)، وَالعَلَمُ (هِنْدُ)، وَالمُضَافُ إِلَى مَعْرِفَةٍ (ابْنِيْ)، وَالمُحَلَّى بِأَلْ (الغُلَامُ)، وَالمَوْصُوْلُ (الَّذِيْ). وَتَكُوْنُ «ذُوْ» بِمَعْنَى صَاحِبٍ نَكِرَةً لِأَنَّهَا وَقَعَتْ مَوْقِعَ «صَاحِبٍ»، وَ«صَاحِبٌ» يَقْبَلُ «أَلْ» وَتُؤَثِّرُ فِيْهِ التَّعْرِيْفَ.',
    modelAnswerMalay:
      'Nakirah ialah isim yang menerima «أَلْ» secara memberi kesan ta\'rif (seperti رَجُلٌ → الرَّجُلُ) atau menempati tempat kata yang menerima «أَلْ». Ma\'rifah ialah isim yang ditetapkan untuk perkara tertentu dalam 6 jenis: Damir (هُمْ), Isharah (ذِيْ), \'Alam (هِنْدُ), Mudaf kepada ma\'rifah (ابْنِيْ), Ber-Al (الغُلَامُ), dan Mawsul (الَّذِيْ). Kata «ذُوْ» bermakna pemilik dikira Nakirah kerana ia menempati tempat lafaz «صَاحِبٌ», sedangkan «صَاحِبٌ» boleh menerima «أَلْ» (الصَّاحِبُ).',
    keyPoints: [
      'Takrif Nakirah mesti memasukkan syarat «أَلْ» memberi kesan ta\'rif',
      'Menyenaraikan keenam-enam jenis Ma\'rifah berdasarkan bait Ibnu Malik (كَهُمْ وَذِيْ وَهِنْدَ وَابْنِيْ وَالغُلَامِ وَالَّذِيْ)',
      'Sebab «ذُوْ» dikira Nakirah ialah kerana ia menggantikan tempat «صَاحِبٌ»',
    ],
  },
  {
    id: 'nahu-ex-5-2',
    subjectId: 'nahu',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 4 & 5 (m.s. 114)',
    arabicQuestion:
      'اذْكُرْ سَبَبَ بِنَاءِ الضَّمَائِرِ، ثُمَّ اذْكُرِ الضَّمَائِرَ المُتَّصِلَةَ المُشْتَرَكَةَ بَيْنَ النَّصْبِ وَالجَرِّ وَالمُخْتَصَّةَ بِالرَّفْعِ؛ وَلِمَاذَا لَمْ يَذْكُرِ ابْنُ مَالِكٍ الضَّمِيْرَيْنِ «هُمْ» وَ«اليَاءَ» مَعَ «نَا» فِيْ المُشْتَرَكِ بَيْنَ الثَّلَاثَةِ؟',
    malayQuestion:
      'Nyatakan sebab semua damir hukumnya Mabni, senaraikan damir muttasil yang berkongsi nasab/jarr serta yang khusus rafa\', dan jelaskan mengapakah Ibnu Malik tidak menyenaraikan «هُمْ» dan «اليَاءُ» bersama «نَا» bagi kategori kongsi ketiga-tiga keadaan.',
    modelAnswerArabic:
      'بُنِيَتِ الضَّمَائِرُ لِشَبَهِهَا بِالحُرُوْفِ فِيْ الوَضْعِ وَالجُمُوْدِ (لَا تَتَصَرَّفُ وَلَا تُثَنَّى وَلَا تُجْمَعُ). وَالمُشْتَرَكَةُ بَيْنَ النَّصْبِ وَالجَرِّ: الكَافُ، وَالهَاءُ، وَيَاءُ المُتَكَلِّمِ. وَالمُخْتَصَّةُ بِالرَّفْعِ خَمْسَةٌ: أَلِفُ الاِثْنَيْنِ، وَوَاوُ الجَمَاعَةِ، وَنُوْنُ النِّسْوَةِ، وَتَاءُ الفَاعِلِ، وَيَاءُ المُخَاطَبَةِ. وَلَمْ يَذْكُرِ ابْنُ مَالِكٍ «اليَاءَ» وَ«هُمْ» مَعَ «نَا» لِأَنَّ «نَا» ضَمِيْرٌ مُتَّصِلٌ بِمَعْنًى وَاحِدٍ (لِلْمُتَكَلِّمِ) فِيْ الأَحْوَالِ الثَّلَاثَةِ، أَمَّا «اليَاءُ» فَتَخْتَلِفُ مَعْنًى (لِلْمُخَاطَبَةِ رَفْعًا وَلِلْمُتَكَلِّمِ نَصْبًا وَجَرًّا)، وَأَمَّا «هُمْ» فَتَكُوْنُ مُنْفَصِلَةً فِيْ الرَّفْعِ وَمُتَّصِلَةً فِيْ النَّصْبِ وَالجَرِّ.',
    modelAnswerMalay:
      'Damir dibinakan kerana menyerupai harf dari sudut susunan huruf (wad\') dan jumud (tidak ditasrif, muthanna, atau jamak). Damir kongsi nasab & jarr ialah Kaf, Ha\', dan Ya\' mutakallim; manakala khusus rafa\' ialah Alif Ithnayn, Waw Jama\'ah, Nun Niswah, Ta\' Fa\'il, dan Ya\' Mukhatabah. Ibnu Malik tidak menyertakan Ya\' dan Hum bersama Na kerana «نَا» kekal muttasil dan bermakna satu (mutakallim) dalam ketiga-tiga keadaan; sedangkan «اليَاءُ» berbeza makna antara rafa\' (mukhatabah) dengan nasab/jarr (mutakallim), manakala «هُمْ» berbentuk munfasil ketika rafa\'.',
    keyPoints: [
      'Sebab bina\': shabah wad\'i (susunan huruf sedikit) dan jumud seperti harf',
      'Senarai 3 damir nasab/jarr dan 5 damir khusus rafa\'',
      'Perbezaan tepat antara «نَا» dengan «اليَاءُ» (perbezaan makna) dan «هُمْ» (infisal ketika rafa\')',
    ],
  },
  {
    id: 'nahu-ex-5-3',
    subjectId: 'nahu',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 6 & 8 (m.s. 114)',
    arabicQuestion:
      'مَا الفَرْقُ بَيْنَ الضَّمِيْرِ المُسْتَتِرِ وُجُوْبًا وَالمُسْتَتِرِ جَوَازًا وَمَا مَوَاضِعُ كُلٍّ مِنْهُمَا؟ ثُمَّ بَيِّنِ الفَرْقَ بَيْنَ بَابِ «سَلْنِيْهِ» وَ«كُنْتُهُ» وَ«خِلْتَنِيْهِ» مَعَ التَّمْثِيْلِ.',
    malayQuestion:
      'Apakah perbezaan antara Damir Mustatir Wajib dengan Ja\'iz beserta tempat masing-masing? Kemudian terangkan perbezaan hukum antara bab «سَلْنِيْهِ», «كُنْتُهُ», dan «خِلْتَنِيْهِ».',
    modelAnswerArabic:
      'المُسْتَتِرُ وُجُوْبًا لَا يَحِلُّ مَحَلَّهُ الاِسْمُ الظَّاهِرُ وَلَا المُنْفَصِلُ، وَمَوَاضِعُهُ الأَرْبَعَةُ: الأَمْرُ لِلْوَاحِدِ (افْعَلْ)، وَالمُضَارِعُ بِالهَمْزَةِ (أُوَافِقُ)، وَبِالنُّوْنِ (نَغْتَبِطُ)، وَبِتَاءِ المُخَاطَبِ (تَشْكُرُ). وَالمُسْتَتِرُ جَوَازًا يَصِحُّ إِحْلَالُ الظَّاهِرِ مَحَلَّهُ، فِيْ المُضَارِعِ بِاليَاءِ، وَالفِعْلِ المُسْنَدِ لِلْغَائِبِ وَالغَائِبَةِ، وَالصِّفَاتِ المَحْضَةِ. أَمَّا بَابُ «سَلْنِيْهِ» فَمَا تَعَدَّى لِمَفْعُوْلَيْنِ لَيْسَ أَصْلُهُمَا المُبْتَدَأَ وَالخَبَرَ وَيَجُوْزُ فِيْهِ الاِتِّصَالُ وَالاِنْفِصَالُ؛ وَ«كُنْتُهُ» خَبَرُ كَانَ؛ وَ«خِلْتَنِيْهِ» مَا تَعَدَّى لِمَفْعُوْلَيْنِ أَصْلُهُمَا المُبْتَدَأُ وَالخَبَرُ — وَفِيْ هٰذَيْنِ الأَخِيْرَيْنِ خِلَافٌ: اخْتَارَ ابْنُ مَالِكٍ الاِتِّصَالَ وَاخْتَارَ سِيْبَوَيْهِ الاِنْفِصَالَ.',
    modelAnswerMalay:
      'Mustatir Wajib tidak boleh diganti oleh isim zahir atau munfasil (4 tempat: Amar tunggal, Mudari\' Hamzah, Nun, Ta\' tunggal). Mustatir Ja\'iz boleh diganti isim zahir (Mudari\' Ya\', fiil gha\'ib/gha\'ibah, dan sifat mahdah). Bagi bab «سَلْنِيْهِ» (2 maf\'ul bukan asal mubtada\'-khabar), harus sambung dan pisah; manakala pada khabar kana («كُنْتُهُ») dan 2 maf\'ul asal mubtada\'-khabar («خِلْتَنِيْهِ»), Ibnu Malik memilih sambung (Ittisal) manakala Sibawayh memilih pisah (Infisal).',
    keyPoints: [
      'Definisi tepat Wajib vs Ja\'iz al-Istitar beserta contoh',
      '4 tempat Wajib al-Istitar (كَافْعَلْ أُوَافِقْ نَغْتَبِطْ إِذْ تُشْكَرُ) dan 3 tempat Ja\'iz',
      'Perbezaan 3 bab jawaz: سَلْنِيْهِ berbanding khilaf Ibnu Malik/Sibawayh dalam كُنْتُهُ dan خِلْتَنِيْهِ',
    ],
  },
  {
    id: 'nahu-ex-5-4',
    subjectId: 'nahu',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 9 & Tatbiq 2 (m.s. 114–115)',
    arabicQuestion:
      'بَيِّنْ حُكْمَ اتِّصَالِ الضَّمِيْرِ الثَّانِيْ أَوِ انْفِصَالِهِ مَعَ السَّبَبِ فِيْ الأَمْثِلَةِ الآتِيَةِ: «عَرَفْتُكَ»، «الصَّدِيْقُ كُنْتُهُ»، «المَالُ أَعْطَاكَهُ اللهُ»، «الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ»، «أَعْطَيْتَنِيْ إِيَّايَ».',
    malayQuestion:
      'Nyatakan hukum bersambung atau terpisah bagi damir kedua (atau damir dalam ayat) berserta sebabnya: «عَرَفْتُكَ»، «الصَّدِيْقُ كُنْتُهُ»، «المَالُ أَعْطَاكَهُ اللهُ»، «الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ», dan «أَعْطَيْتَنِيْ إِيَّايَ».',
    modelAnswerArabic:
      '١– «عَرَفْتُكَ»: يَجِبُ الاِتِّصَالُ لِأَمْكَنِيَّتِهِ (قَاعِدَةُ: فِي اخْتِيَارٍ لَا يَجِيْءُ المُنْفَصِلُ إِذَا تَأَتَّى أَنْ يَجِيْءَ المُتَّصِلُ). ٢– «الصَّدِيْقُ كُنْتُهُ»: يَجُوْزُ الاِتِّصَالُ وَالاِنْفِصَالُ (كُنْتَ إِيَّاهُ) لِأَنَّهُ خَبَرُ كَانَ، وَالمُخْتَارُ عِنْدَ ابْنِ مَالِكٍ الاِتِّصَالُ. ٣– «المَالُ أَعْطَاكَهُ اللهُ»: يَجُوْزُ الاِتِّصَالُ وَالاِنْفِصَالُ (أَعْطَاكَ إِيَّاهُ) لِأَنَّ الفِعْلَ نَصَبَ ضَمِيْرَيْنِ لَيْسَ أَصْلُهُمَا المُبْتَدَأَ وَالخَبَرَ وَالأَوَّلُ أَعْرَفُ. ٤– «الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ»: يَجِبُ الاِنْفِصَالُ لِأَنَّ الضَّمِيْرَ الثَّانِيَ أَعْرَفُ مِنَ الأَوَّلِ (وَأُمِنَ اللَّبْسُ). ٥– «أَعْطَيْتَنِيْ إِيَّايَ»: يَجِبُ الاِنْفِصَالُ لِاتِّحَادِ الضَّمِيْرَيْنِ فِيْ الرُّتْبَةِ (لِلْمُتَكَلِّمِ).',
    modelAnswerMalay:
      '(1) عَرَفْتُكَ: Wajib Ittisal kerana boleh bersambung. (2) الصَّدِيْقُ كُنْتُهُ: Harus Ittisal dan Infisal kerana khabar Kana (Ibnu Malik pilih Ittisal). (3) المَالُ أَعْطَاكَهُ اللهُ: Harus Ittisal dan Infisal kerana 2 damir mansub bukan asal mubtada\'-khabar dan yang pertama lebih ma\'rifah. (4) الكِتَابُ أَعْطَيْتُهُ إِيَّاكَ: Wajib Infisal kerana damir kedua (mukhatab) lebih ma\'rifah daripada pertama (gha\'ib), dan harus mendahulukan gha\'ib kerana aman daripada kekeliruan. (5) أَعْطَيْتَنِيْ إِيَّايَ: Wajib Infisal kerana kedua-duanya sama martabat (mutakallim).',
    keyPoints: [
      'عَرَفْتُكَ wajib sambung; كُنْتُهُ dan أَعْطَاكَهُ harus sambung/pisah',
      'أَعْطَيْتُهُ إِيَّاكَ wajib pisah kerana yang kedua lebih ma\'rifah',
      'أَعْطَيْتَنِيْ إِيَّايَ wajib pisah kerana ittihad al-rutbah',
    ],
  },
  {
    id: 'nahu-ex-5-5',
    subjectId: 'nahu',
    lessonId: 5,
    questionNumber: 'Bab 05 · Soalan 11 & Tatbiq 4 (m.s. 115–116)',
    arabicQuestion:
      'بَيِّنْ حُكْمَ نُوْنِ الوِقَايَةِ فِيْ الإِثْبَاتِ وَالحَذْفِ مَعَ السَّبَبِ فِيْمَا يَأْتِيْ: ﴿أَنِّيْ مَعَكُمْ﴾، ﴿إِنَّنِيْ مِنَ المُسْلِمِيْنَ﴾، ﴿لٰكِنِّيْ رَسُوْلٌ﴾، ﴿لَعَلِّيْ أَعْمَلُ صَالِحًا﴾، ﴿مِنْ لَدُنِّيْ عُذْرًا﴾، «أَكْرَمَنِيْ وَالِدِيْ»، «لَعَلَّنِيْ أُفِيْدُ غِنًى».',
    malayQuestion:
      'Nyatakan hukum mengekalkan atau membuang Nun al-Wiqayah beserta sebabnya dalam ungkapan: ﴿أَنِّيْ﴾, ﴿إِنَّنِيْ﴾, ﴿لٰكِنِّيْ﴾, ﴿لَعَلِّيْ﴾, ﴿مِنْ لَدُنِّيْ﴾, «أَكْرَمَنِيْ وَالِدِيْ», dan «لَعَلَّنِيْ».',
    modelAnswerArabic:
      '١– ﴿أَنِّيْ﴾ وَ﴿إِنَّنِيْ﴾ وَ﴿لٰكِنِّيْ﴾: يَجُوْزُ فِيْهَا الإِثْبَاتُ وَالحَذْفُ عَلَى السَّوَاءِ لِأَنَّهَا مِنَ الحُرُوْفِ النَّاصِبَةِ المَخْتُوْمَةِ بِالنُّوْنِ غَيْرِ «لَيْتَ» وَ«لَعَلَّ». ٢– ﴿لَعَلِّيْ﴾: الكَثِيْرُ الفَصِيْحُ حَذْفُ النُّوْنِ، أَمَّا «لَعَلَّنِيْ» فَإِثْبَاتُهَا قَلِيْلٌ. ٣– ﴿مِنْ لَدُنِّيْ﴾: الكَثِيْرُ ثُبُوْتُ النُّوْنِ لِلْمُحَافَظَةِ عَلَى سُكُوْنِ «لَدُنْ» (وَالحَذْفُ قَلِيْلٌ كَـ«لَدُنِيْ»). ٤– «أَكْرَمَنِيْ»: تَجِبُ نُوْنُ الوِقَايَةِ مَعَ الفِعْلِ لِتَقِيَهُ مِنَ الكَسْرِ، أَمَّا «وَالِدِيْ» فَتَمْتَنِعُ النُّوْنُ لِأَنَّهُ اسْمٌ غَيْرُ «لَدُنْ» وَ«قَدْ» وَ«قَطْ».',
    modelAnswerMalay:
      '(1) أَنِّيْ, إِنَّنِيْ, لٰكِنِّيْ: sama rata harus dikekalkan atau dibuang kerana huruf nasikh berakhir dengan Nun. (2) لَعَلِّيْ: kebiasaan fasih menggugurkan Nun, sedangkan لَعَلَّنِيْ sedikit penggunaannya. (3) مِنْ لَدُنِّيْ: kebiasaan fasih mengekalkan Nun bagi menjaga sukun «لَدُنْ» (gugur: لَدُنِيْ adalah jarang). (4) أَكْرَمَنِيْ: wajib Nun al-Wiqayah kerana ia fiil, sedangkan pada وَالِدِيْ tertegah Nun kerana isim selain لَدُنْ, قَدْ, dan قَطْ.',
    keyPoints: [
      'أَنَّ، إِنَّ، لٰكِنَّ، كَأَنَّ: sama rata kekal atau buang',
      'لَعَلِّيْ kebiasaan gugur (لَعَلَّنِيْ sedikit); kebalikan kepada لَيْتَنِيْ',
      'لَدُنِّيْ kebiasaan kekal; أَكْرَمَنِيْ wajib (fiil); وَالِدِيْ tertegah (isim biasa)',
    ],
  },
  {
    id: 'nahu-ex-5-6',
    subjectId: 'nahu',
    lessonId: 5,
    questionNumber: 'Bab 05 · Latihan I\'rab Kitab (m.s. 116–117)',
    arabicQuestion:
      'أَعْرِبْ مَا تَحْتَهُ خَطٌّ مُبَيِّنًا الشَّاهِدَ فِيْهِ: ﴿إِيَّاكَ نَعْبُدُ﴾، ﴿فَأَسْقَيْنَاكُمُوْهُ﴾، «فَكُنْهُ يَكُنْ مِنْكَ مَا يُعْجِبُهُ».',
    malayQuestion:
      'I\'rabkan perkataan berikut beserta tempat syahid nahunya: ﴿إِيَّاكَ نَعْبُدُ﴾, ﴿فَأَسْقَيْنَاكُمُوْهُ﴾, dan «فَكُنْهُ يَكُنْ مِنْكَ مَا يُعْجِبُهُ».',
    modelAnswerArabic:
      '١– ﴿إِيَّاكَ نَعْبُدُ﴾: «إِيَّا» ضَمِيْرُ نَصْبٍ مُنْفَصِلٌ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ نَصْبٍ مَفْعُوْلٌ بِهِ مُقَدَّمٌ لِـ«نَعْبُدُ»، وَالكَافُ حَرْفُ خِطَابٍ؛ انْفَصَلَ الضَّمِيْرُ وُجُوْبًا لِتَقَدُّمِهِ عَلَى عَامِلِهِ. ٢– ﴿فَأَسْقَيْنَاكُمُوْهُ﴾: «أَسْقَى» فِعْلٌ مَاضٍ، و«نَا» فَاعِلٌ، و«الكَافُ» مَفْعُوْلٌ أَوَّلُ، و«المِيْمُ» لِلْجَمْعِ، و«الهَاءُ» مَفْعُوْلٌ ثَانٍ؛ وَالشَّاهِدُ اتِّصَالُ الثَّانِيْ بَعْدَ الأَوَّلِ الأَعْرَفِ. ٣– «فَكُنْهُ»: «كُنْ» فِعْلُ أَمْرٍ نَاقِصٌ مَبْنِيٌّ عَلَى السُّكُوْنِ وَاسْمُهُ مُسْتَتِرٌ وُجُوْبًا تَقْدِيْرُهُ: أَنْتَ، وَالهَاءُ ضَمِيْرٌ مُتَّصِلٌ فِيْ مَحَلِّ نَصْبٍ خَبَرُ كُنْ؛ وَالشَّاهِدُ جَوَازُ اتِّصَالِ خَبَرِ كَانَ وَانْفِصَالِهِ (كُنْ إِيَّاهُ).',
    modelAnswerMalay:
      '(1) إِيَّاكَ نَعْبُدُ: إِيَّا damir nasab munfasil maf\'ul bih muqaddam dan Kaf huruf khitab; wajib terpisah kerana mendahului amil. (2) فَأَسْقَيْنَاكُمُوْهُ: نَا fa\'il, Kaf maf\'ul 1, Mim tanda jamak, Ha\' maf\'ul 2; bersambung kerana damir pertama lebih ma\'rifah. (3) فَكُنْهُ: كُنْ fiil amar naqis (isimnya mustatir wajib أَنْتَ), Ha\' khabar kun; harus bersambung atau terpisah (كُنْ إِيَّاهُ).',
    keyPoints: [
      'إِيَّاكَ terpisah wajib kerana taqaddum al-\'amil; نَعْبُدُ fa\'ilnya mustatir wajib (نَحْنُ)',
      'فَأَسْقَيْنَاكُمُوْهُ: نَا fa\'il, ك maf\'ul 1, هـ maf\'ul 2',
      'فَكُنْهُ: ism kun mustatir wajib (أَنْتَ), dan Ha\' khabar kun (jawaz ittisal/infisal)',
    ],
  },
  {
    id: 'nahu-ex-6-1',
    subjectId: 'nahu',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 1 & 2 (m.s. 131)',
    arabicQuestion:
      'عَرِّفِ العَلَمَ وَفَرِّقْ بَيْنَهُ وَبَيْنَ بَقِيَّةِ المَعَارِفِ، ثُمَّ فَرِّقْ بَيْنَ اللَّقَبِ وَالكُنْيَةِ وَبَيِّنْ حُكْمَ اجْتِمَاعِ الاِسْمِ مَعَ أَحَدِهِمَا مِنْ حَيْثُ التَّقْدِيْمُ وَالتَّأْخِيْرُ.',
    malayQuestion:
      'Takrifkan al-\'Alam dan bezakannya daripada Ma\'rifah yang lain; kemudian bezakan antara Laqab dan Kunyah serta nyatakan hukum susunan apabila Isim berhimpun dengan salah satu daripadanya.',
    modelAnswerArabic:
      'العَلَمُ هُوَ الاِسْمُ الَّذِيْ يُعَيِّنُ مُسَمَّاهُ تَعْيِيْنًا مُطْلَقًا بِلَا قَيْدٍ وَلَا قَرِيْنَةٍ؛ بِخِلَافِ بَقِيَّةِ المَعَارِفِ الَّتِيْ تُعَيِّنُ بِقَرِيْنَةٍ (كَالتَّكَلُّمِ، أَوِ الإِشَارَةِ، أَوِ الصِّلَةِ، أَوْ أَلْ). وَالكُنْيَةُ مَا صُدِّرَ بِأَبٍ أَوْ أُمٍّ أَوِ ابْنٍ وَنَحْوِهَا (أَبُوْ عَبْدِ اللهِ)، أَمَّا اللَّقَبُ فَمَا أَشْعَرَ بِرِفْعَةِ المُسَمَّى أَوْ ضِعَتِهِ (زَيْنُ العَابِدِيْنَ، أَنْفُ النَّاقَةِ). وَإِذَا اجْتَمَعَ الاِسْمُ وَاللَّقَبُ وَجَبَ تَأْخِيْرُ اللَّقَبِ (إِلَّا إِذَا كَانَ أَشْهَرَ مِنَ الاِسْمِ كَـ«المَسِيْحُ عِيْسَى»)، أَمَّا الكُنْيَةُ فَلَا تَرْتِيْبَ بَيْنَهَا وَبَيْنَ الاِسْمِ أَوِ اللَّقَبِ.',
    modelAnswerMalay:
      'Al-\'Alam ialah isim yang menetapkan bendanya secara mutlak tanpa qarinah luar, sedangkan ma\'rifah lain menetapkan dengan qarinah (mutakallim, isyarat pancaindera, silah, atau «أَلْ»). Kunyah bermula dengan أَبٌ, أُمٌّ, ابْنٌ dan sebagainya, manakala Laqab memberi gambaran kemuliaan atau kekurangan. Apabila Isim berhimpun dengan Laqab, wajib mendahulukan Isim (kecuali jika Laqab lebih terkenal); apabila berhimpun dengan Kunyah, tiada susunan wajib.',
    keyPoints: [
      'Ciri pembeza al-\'Alam ialah menetapkan tanpa qarinah',
      'Beza definisi Kunyah (dimulai أَب/أُمّ/ابْن dsb.) dan Laqab (makna pujian/celaan)',
      'Wajib mengakhirkan Laqab selepas Isim; Kunyah bebas susunannya',
    ],
  },
  {
    id: 'nahu-ex-6-2',
    subjectId: 'nahu',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 3 & 8 (m.s. 131)',
    arabicQuestion:
      'مَا إِعْرَابُ اللَّقَبِ إِذَا اجْتَمَعَ مَعَ الاِسْمِ؟ مُوَضِّحًا صُوَرَ اجْتِمَاعِهِمَا الأَرْبَعَ وَشَارِحًا قَوْلَ ابْنِ مَالِكٍ: «وَإِنْ يَكُوْنَا مُفْرَدَيْنِ فَأَضِفْ * حَتْمًا وَإِلَّا أَتْبِعِ الَّذِيْ رَدِفْ».',
    malayQuestion:
      'Bagaimanakah hukum I\'rab Laqab apabila berhimpun dengan Isim? Jelaskan keempat-empat gambaran gabungannya serta huraikan bait Alfiyah tentang hukum tersebut.',
    modelAnswerArabic:
      'صُوَرُ اجْتِمَاعِهِمَا أَرْبَعٌ: (١) أَنْ يَكُوْنَا مُفْرَدَيْنِ (سَعِيْدُ كُرْزٍ): وَجَبَ عِنْدَ البَصْرِيِّيْنَ إِضَافَةُ الاِسْمِ إِلَى اللَّقَبِ، وَأَجَازَ الكُوْفِيُّوْنَ الإِتْبَاعَ. (٢–٤) أَنْ يَكُوْنَا مُرَكَّبَيْنِ (عَبْدُ اللهِ شِهَابُ الدِّيْنِ)، أَوِ الاِسْمُ مُفْرَدًا وَاللَّقَبُ مُرَكَّبًا (سَعِيْدٌ أَنْفُ النَّاقَةِ)، أَوِ الاِسْمُ مُرَكَّبًا وَاللَّقَبُ مُفْرَدًا (عَبْدُ اللهِ شَرِيْفٌ): فَتَمْتَنِعُ الإِضَافَةُ وَيَجُوْزُ فِيْ اللَّقَبِ الإِتْبَاعُ (بَدَلًا أَوْ عَطْفَ بَيَانٍ) أَوِ القَطْعُ إِلَى الرَّفْعِ (عَلَى إِضْمَارِ مُبْتَدَأٍ: هُوَ...) أَوْ إِلَى النَّصْبِ (عَلَى إِضْمَارِ فِعْلٍ: أَعْنِيْ...).',
    modelAnswerMalay:
      'Empat gabungan: (1) Mufrad + Mufrad (سَعِيْدُ كُرْزٍ): wajib idafah mengikut Basrah (harus itba\' mengikut Kufah). (2–4) Kedua-duanya Murakkab, Isim Mufrad + Laqab Murakkab, atau Isim Murakkab + Laqab Mufrad: idafah tertegah dan Laqab boleh di-i\'rab secara Itba\' (badal / \'atf bayan) atau Qat\' kepada rafa\' (khabar mubtada\' mahdhuf) atau nasab (maf\'ul bih fiil mahdhuf).',
    keyPoints: [
      '4 gabungan: Mufrad+Mufrad, Murakkab+Murakkab, Mufrad+Murakkab, Murakkab+Mufrad',
      'Hukum Mufrad+Mufrad (wajib idafah di sisi Basrah; harus itba\' di sisi Kufah)',
      'Hukum apabila ada Murakkab: haram idafah, harus Itba\' atau Qat\'',
    ],
  },
  {
    id: 'nahu-ex-6-3',
    subjectId: 'nahu',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 4 & 5 (m.s. 131)',
    arabicQuestion:
      'عَرِّفِ العَلَمَ المُرْتَجَلَ وَالمَنْقُوْلَ مَعَ بَيَانِ أَنْوَاعِ النَّقْلِ، ثُمَّ اذْكُرْ أَنْوَاعَ العَلَمِ المُرَكَّبِ الثَّلَاثَةَ وَإِعْرَابَ كُلِّ نَوْعٍ مَعَ التَّمْثِيْلِ.',
    malayQuestion:
      'Takrifkan \'Alam Murtajal dan Manqul beserta jenis-jenis pemindahannya, kemudian sebutkan tiga jenis \'Alam Murakkab dan cara I\'rab setiap satunya berserta contoh.',
    modelAnswerArabic:
      'المُرْتَجَلُ مَا لَمْ يَسْبِقْ لَهُ اسْتِعْمَالٌ قَبْلَ العَلَمِيَّةِ (سُعَادُ، أُدَدٌ). وَالمَنْقُوْلُ مَا سَبَقَ اسْتِعْمَالُهُ فِيْ غَيْرِهَا فَنُقِلَ مِنْ مَصْدَرٍ (فَضْلٌ)، أَوِ اسْمِ جِنْسٍ (أَسَدٌ)، أَوْ وَصْفٍ (حَارِثٌ، مَحْمُوْدٌ)، أَوْ فِعْلٍ (يَزِيْدُ)، أَوْ جُمْلَةٍ (فَتَحَ اللهُ). وَأَنْوَاعُ المُرَكَّبِ ثَلَاثَةٌ: ١– الإِسْنَادِيُّ (زَيْدٌ قَائِمٌ، تَأَبَّطَ شَرًّا): يُعْرَبُ عَلَى الحِكَايَةِ بِحَرَكَاتٍ مُقَدَّرَةٍ. ٢– المَزْجِيُّ: إِنْ خُتِمَ بِـ«وَيْهِ» (سِيْبَوَيْهِ) فَالْمَشْهُوْرُ بِنَاؤُهُ عَلَى الكَسْرِ، وَإِنْ خَلَا مِنْهَا (بَعْلَبَكُّ) فَالْأَشْهَرُ إِعْرَابُهُ مَمْنُوْعًا مِنَ الصَّرْفِ (وَيَجُوْزُ البِنَاءُ عَلَى الفَتْحِ أَوِ الإِضَافَةُ). ٣– الإِضَافِيُّ (عَبْدُ اللهِ، أَبُوْ قُحَافَةَ): يُعْرَبُ الأَوَّلُ حَسَبَ العَوَامِلِ وَيُجَرُّ الثَّانِيْ دَائِمًا.',
    modelAnswerMalay:
      'Murtajal ialah nama yang belum pernah dipakai untuk makna lain sebelum menjadi nama khas (سُعَادُ). Manqul dipindahkan daripada masdar (فَضْلٌ), isim jins (أَسَدٌ), sifat (حَارِثٌ), fiil (يَزِيْدُ), atau ayat (فَتَحَ اللهُ). Tiga jenis Murakkab: (1) Isnadi (تَأَبَّطَ شَرًّا) -> Hikayah; (2) Mazji berakhir وَيْهِ (سِيْبَوَيْهِ) -> Mabni Kasrah, manakala Mazji biasa (بَعْلَبَكُّ) -> mashhur Mamnu\' min al-Sarf; (3) Idafi (عَبْدُ اللهِ) -> mudaf ikut amil, mudaf ilayh sentiasa majrur.',
    keyPoints: [
      'Beza Murtajal vs Manqul beserta 5 sumber Manqul',
      'I\'rab Murakkab Isnadi (Hikayah)',
      'I\'rab Murakkab Mazji (وَيْهِ mabni kasrah vs بَعْلَبَكُّ mamnu\' min al-sarf) & Idafi',
    ],
  },
  {
    id: 'nahu-ex-6-4',
    subjectId: 'nahu',
    lessonId: 6,
    questionNumber: 'Bab 06 · Soalan 6 & 7 (m.s. 131)',
    arabicQuestion:
      'عَرِّفْ عَلَمَ الشَّخْصِ وَعَلَمَ الجِنْسِ، ثُمَّ فَرِّقْ بَيْنَهُمَا مِنْ نَاحِيَةِ المَعْنَى، وَاذْكُرِ الأَحْكَامَ اللَّفْظِيَّةَ المُشْتَرَكَةَ بَيْنَهُمَا، مَعَ ذِكْرِ مِثَالَيْنِ لِعَلَمِ الجِنْسِ لِلْعَيْنِ وَلِلْمَعْنَى.',
    malayQuestion:
      'Takrifkan \'Alam Shakhs dan \'Alam Jins, bezakan keduanya dari sudut makna, sebutkan hukum lafaz yang dikongsi bersama, serta berikan dua contoh \'Alam Jins bagi benda maujud dan bagi makna abstrak.',
    modelAnswerArabic:
      'عَلَمُ الشَّخْصِ مَا يُعَيِّنُ فَرْدًا مُشَخَّصًا مُطْلَقًا (خَالِدٌ، بَيْرُوْتُ). وَعَلَمُ الجِنْسِ مَا وُضِعَ لِلْحَقِيْقَةِ الجِنْسِيَّةِ مُمَثَّلَةً فِيْ فَرْدٍ، فَلَا يَخُصُّ وَاحِدًا بِعَيْنِهِ بَلْ يَعُمُّ كُلَّ فَرْدٍ كَالنَّكِرَةِ مَعْنًى. وَيَشْتَرِكَانِ فِيْ الأَحْكَامِ اللَّفْظِيَّةِ الآتِيَةِ: لَا يُضَافَانِ، وَلَا تَدْخُلُ عَلَيْهِمَا «أَلْ»، وَيُبْتَدَأُ بِهِمَا بِلَا مُسَوِّغٍ، وَتَأْتِيْ الحَالُ بَعْدَهُمَا، وَيُمْنَعَانِ مِنَ الصَّرْفِ مَعَ عِلَّةٍ أُخْرَى كَالتَّأْنِيْثِ. وَمِنْ عَلَمِ الجِنْسِ لِلْعَيْنِ: أُسَامَةُ (لِلْأَسَدِ) وَثُعَالَةُ (لِلثَّعْلَبِ)؛ وَلِلْمَعْنَى: بَرَّةُ (لِلْمَبَرَّةِ) وَفَجَارِ (لِلْفَجْرَةِ).',
    modelAnswerMalay:
      '\'Alam Shakhs merujuk satu individu tertentu (خَالِدٌ), sedangkan \'Alam Jins mewakili jenis secara umum (setiap singa digelar أُسَامَةُ, justeru maknanya seperti Nakirah). Kedua-duanya berkongsi hukum lafaz: tidak boleh idafah, tidak menerima «أَلْ», sah jadi mubtada\' tanpa syarat tambahan, sah diikuti oleh Hal, dan menjadi Mamnu\' min al-Sarf jika ada sebab kedua. Contoh \'Alam Jins benda: أُسَامَةُ dan ثُعَالَةُ; contoh makna: بَرَّةُ dan فَجَارِ.',
    keyPoints: [
      '\'Alam Shakhs khusus individu vs \'Alam Jins umum seperti Nakirah pada makna',
      '5 hukum lafaz yang dikongsi bersama',
      'Contoh \'Alam Jins maujud (أُسَامَةُ، ثُعَالَةُ) dan makna (بَرَّةُ، فَجَارِ)',
    ],
  },
  {
    id: 'nahu-ex-6-5',
    subjectId: 'nahu',
    lessonId: 6,
    questionNumber: 'Bab 06 · Tatbiq & Model I\'rab (m.s. 131–132)',
    arabicQuestion:
      'عَلَى كَمْ صُوْرَةٍ يُمْكِنُ تَرْتِيْبُ الأَعْلَامِ الآتِيَةِ: «عَمْرٌو، الجَاحِظُ، أَبُوْ عُثْمَانَ»؟ ثُمَّ أَعْرِبْ: «أَقْسَمَ بِاللهِ أَبُوْ حَفْصٍ عُمَرُ» وَ«عَلِيٌّ زَيْنُ العَابِدِيْنَ».',
    malayQuestion:
      'Dalam berapakah susunan yang sah untuk menghimpunkan nama «عَمْرٌو · الجَاحِظُ · أَبُوْ عُثْمَانَ»? Kemudian i\'rabkan «أَقْسَمَ بِاللهِ أَبُوْ حَفْصٍ عُمَرُ» dan «عَلِيٌّ زَيْنُ العَابِدِيْنَ».',
    modelAnswerArabic:
      'بِمَا أَنَّ اللَّقَبَ (الجَاحِظَ) يَجِبُ تَأْخِيْرُهُ عَنِ الاِسْمِ (عَمْرٍو) وَلَا تَرْتِيْبَ بَيْنَ الكُنْيَةِ (أَبِيْ عُثْمَانَ) وَغَيْرِهَا، فَلَهَا ثَلَاثُ صُوَرٍ صَحِيْحَةٍ: ١– أَبُوْ عُثْمَانَ عَمْرٌو الجَاحِظُ، ٢– عَمْرٌو أَبُوْ عُثْمَانَ الجَاحِظُ، ٣– عَمْرٌو الجَاحِظُ أَبُوْ عُثْمَانَ. الإِعْرَابُ: «أَبُوْ حَفْصٍ عُمَرُ»: أَبُوْ فَاعِلٌ مَرْفُوْعٌ بِالوَاوِ (مِنَ الأَسْمَاءِ الخَمْسَةِ)، حَفْصٍ مُضَافٌ إِلَيْهِ، عُمَرُ بَدَلٌ أَوْ عَطْفُ بَيَانٍ مَرْفُوْعٌ بِالضَّمَّةِ. «عَلِيٌّ زَيْنُ العَابِدِيْنَ»: عَلِيٌّ مُبْتَدَأٌ، زَيْنُ بَدَلٌ أَوْ عَطْفُ بَيَانٍ (وَتَمْتَنِعُ الإِضَافَةُ لِأَنَّهُ مُرَكَّبٌ)، العَابِدِيْنَ مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِاليَاءِ.',
    modelAnswerMalay:
      'Tiga susunan yang sah (kerana Laqab الجَاحِظُ mesti selepas Isim عَمْرٌو, manakala Kunyah أَبُوْ عُثْمَانَ bebas di mana-mana): (1) أَبُوْ عُثْمَانَ عَمْرٌو الجَاحِظُ; (2) عَمْرٌو أَبُوْ عُثْمَانَ الجَاحِظُ; (3) عَمْرٌو الجَاحِظُ أَبُوْ عُثْمَانَ. I\'rab: أَبُوْ fa\'il marfu\' dengan Waw, حَفْصٍ mudaf ilayh, عُمَرُ badal/\'atf bayan; عَلِيٌّ mubtada\', زَيْنُ badal/\'atf bayan (tidak boleh idafah kerana laqab murakkab), العَابِدِيْنَ mudaf ilayh majrur dengan Ya\'.',
    keyPoints: [
      '3 susunan sah kerana kedudukan الجَاحِظُ wajib selepas عَمْرٌو',
      'أَبُوْ fa\'il marfu\' dengan Waw dan عُمَرُ badal / \'atf bayan',
      'زَيْنُ badal / \'atf bayan (haram idafah kerana murakkab)',
    ],
  },
  {
    id: 'nahu-ex-7-1',
    subjectId: 'nahu',
    lessonId: 7,
    questionNumber: 'Bab 07 · Soalan 1 & 2 (m.s. 138)',
    arabicQuestion:
      'عَرِّفِ اسْمَ الإِشَارَةِ، وَاذْكُرْ أَرْبَعَةً مِمَّا يُشَارُ بِهَا لِلْمُفْرَدَةِ المُؤَنَّثَةِ، ثُمَّ بَيِّنْ بِمَ يُشَارُ إِلَى الجَمْعِ؟ وَمَتَى تَتَعَيَّنُ الكَافُ وَحْدَهَا وَتَمْتَنِعُ لَامُ البُعْدِ؟ وَاذْكُرْ أَسْمَاءَ الإِشَارَةِ الخَاصَّةَ بِالمَكَانِ.',
    malayQuestion:
      'Takrifkan Ism al-Isharah, sebutkan empat lafaz tunjuk bagi mufrad muannath, nyatakan lafaz tunjuk jamak, bilakah Kaf wajib bersendirian serta tertegah Lam al-Bu\'d, dan senaraikan kata tunjuk khusus bagi tempat.',
    modelAnswerArabic:
      'اسْمُ الإِشَارَةِ هُوَ اسْمٌ يُعَيِّنُ مُسَمَّاهُ بِوَاسِطَةِ إِشَارَةٍ حِسِّيَّةٍ. وَمِمَّا يُشَارُ بِهِ لِلْمُفْرَدَةِ المُؤَنَّثَةِ: ذِيْ، ذِهْ، تِيْ، تَا (وَمِنَ العَشَرَةِ أَيْضًا: ذِهِ، تِهْ، تِهِ، ذَاتُ). وَيُشَارُ إِلَى الجَمْعِ مُطْلَقًا بِلَفْظِ «أُوْلَاءِ» بِالمَدِّ (لُغَةُ الحِجَازِ) وَ«أُوْلَى» بِالقَصْرِ (لُغَةُ تَمِيْمٍ). وَيُشَارُ لِلْبَعِيْدِ بِالكَافِ وَحْدَهَا (ذَاكَ) أَوْ بِالكَافِ وَاللَّامِ (ذٰلِكَ)، وَتَتَعَيَّنُ الكَافُ وَحْدَهَا وَتَمْتَنِعُ لَامُ البُعْدِ فِيْ ثَلَاثَةِ مَوَاضِعَ: إِذَا تَقَدَّمَتْ «هَا» التَّنْبِيْهُ (هٰذَاكَ)، وَفِيْ المُثَنَّى (ذَانِكَ)، وَفِيْ الجَمْعِ المَمْدُوْدِ (أُوْلٰئِكَ). وَإِشَارَاتُ المَكَانِ: هُنَا وَهٰهُنَا (لِلْقَرِيْبِ)، وَهُنَاكَ وَهُنَالِكَ وَهَنَّا وَثَمَّ وَهَنَّتْ (لِلْبَعِيْدِ).',
    modelAnswerMalay:
      'Ism al-Isharah ialah isim yang menetapkan bendanya dengan isyarat pancaindera. Empat lafaz utama mufrad muannath: ذِيْ, ذِهْ, تِيْ, تَا. Jamak mutlak: أُوْلَاءِ (Hijaz, mad) dan أُوْلَى (Tamim, qasr). Untuk jauh: Kaf sahaja (ذَاكَ) atau Kaf + Lam (ذٰلِكَ). Kaf mesti bersendirian dan Lam tertegah pada 3 tempat: apabila didahului هَا al-Tanbih (هٰذَاكَ), pada muthanna (ذَانِكَ), dan pada jamak mamdud (أُوْلٰئِكَ). Kata tunjuk tempat: هُنَا/هٰهُنَا (dekat) dan هُنَاكَ، هُنَالِكَ، هَنَّا، ثَمَّ، هَنَّتْ (jauh).',
    keyPoints: [
      'Takrif Ism al-Isharah dengan syarat isyarat hissiyyah',
      '4 lafaz mufrad muannath + 2 dialek jamak (Hijaz vs Tamim)',
      '3 tempat tertegah Lam al-Bu\'d (تقدم ها، المثنى، الجمع الممدود) + 7 kata tunjuk tempat',
    ],
  },
  {
    id: 'nahu-ex-7-2',
    subjectId: 'nahu',
    lessonId: 7,
    questionNumber: 'Bab 07 · Soalan 3 (m.s. 138–139)',
    arabicQuestion:
      'أَشِرْ بِالعِبَارَةِ الآتِيَةِ إِلَى المُفْرَدِ مُخَاطِبًا الاِثْنَيْنِ، وَإِلَى الاِثْنَيْنِ مُخَاطِبًا جَمَاعَةَ الذُّكُوْرِ، وَإِلَى جَمَاعَةِ الإِنَاثِ مُخَاطِبًا الاِثْنَيْنِ: «هٰذَا المُوَاطِنُ يُحِبُّ بَلَدَهُ وَيُخْلِصُ لَهَا».',
    malayQuestion:
      'Tukarkan kata tunjuk dalam ayat «هٰذَا المُوَاطِنُ يُحِبُّ بَلَدَهُ وَيُخْلِصُ لَهَا» supaya menunjuk kepada: (1) seorang sambil berkata kepada dua orang, (2) dua orang sambil berkata kepada ramai lelaki, dan (3) ramai perempuan sambil berkata kepada dua orang.',
    modelAnswerArabic:
      '١– إِلَى المُفْرَدِ مُخَاطِبًا الاِثْنَيْنِ: ذَاكُمَا (أَوْ ذٰلِكُمَا) المُوَاطِنُ يُحِبُّ بَلَدَهُ وَيُخْلِصُ لَهَا.\n٢– إِلَى الاِثْنَيْنِ مُخَاطِبًا جَمَاعَةَ الذُّكُوْرِ: ذَانِكُمُ المُوَاطِنَانِ يُحِبَّانِ بَلَدَهُمَا وَيُخْلِصَانِ لَهَا.\n٣– إِلَى جَمَاعَةِ الإِنَاثِ مُخَاطِبًا الاِثْنَيْنِ: أُوْلٰئِكُمَا المُوَاطِنَاتُ يُحْبِبْنَ بَلَدَهُنَّ وَيُخْلِصْنَ لَهَا.',
    modelAnswerMalay:
      '(1) Mufrad (untuk ditunjuk) + Mukhatab Muthanna (pendengar): ذَاكُمَا / ذٰلِكُمَا المُوَاطِنُ يُحِبُّ بَلَدَهُ وَيُخْلِصُ لَهَا.\n(2) Muthanna + Mukhatab Jamak Muzakkar: ذَانِكُمُ المُوَاطِنَانِ يُحِبَّانِ بَلَدَهُمَا وَيُخْلِصَانِ لَهَا (tanpa Lam pada muthanna!).\n(3) Jamak Muannath + Mukhatab Muthanna: أُوْلٰئِكُمَا المُوَاطِنَاتُ يُحْبِبْنَ بَلَدَهُنَّ وَيُخْلِصْنَ لَهَا.',
    keyPoints: [
      'Bezakan jantina/bilangan Mushar Ilayh (ذَا، ذَانِ، أُوْلَاءِ) dengan Mukhatab pada Kaf (كُمَا، كُمْ)',
      'Tidak memasukkan Lam al-Bu\'d pada muthanna (ذَانِكُمْ) dan jamak mamdud (أُوْلٰئِكُمَا)',
      'Menyesuaikan fiil dan damir ayat mengikut Mushar Ilayh',
    ],
  },
  {
    id: 'nahu-ex-7-3',
    subjectId: 'nahu',
    lessonId: 7,
    questionNumber: 'Bab 07 · Soalan 4 & 5 (m.s. 139)',
    arabicQuestion:
      'عَيِّنِ المُشَارَ إِلَيْهِ وَالمُخَاطَبَ فِيْمَا يَأْتِيْ: «فَذَالِكُنَّ الَّذِيْ لُمْتُنَّنِيْ فِيْهِ» — «وَتِلْكَ نِعْمَةٌ تَمُنُّهَا عَلَيَّ» — «ذَالِكُمُ الطَّالِبُ عُنْوَانُ الأَدَبِ». ثُمَّ عَيِّنِ المُشَارَ إِلَيْهِ فِيْ: ﴿هُنَالِكَ دَعَا زَكَرِيَّا رَبَّهُ﴾ وَ﴿وَأَزْلَفْنَا ثَمَّ الآخَرِيْنَ﴾.',
    malayQuestion:
      'Tentukan Mushar Ilayh (yang ditunjuk) dan Mukhatab (yang diajak bercakap) dalam ayat: «فَذَالِكُنَّ الَّذِيْ لُمْتُنَّنِيْ فِيْهِ», «وَتِلْكَ نِعْمَةٌ تَمُنُّهَا عَلَيَّ», «ذَالِكُمُ الطَّالِبُ عُنْوَانُ الأَدَبِ»; serta tentukan Mushar Ilayh dalam ﴿هُنَالِكَ دَعَا زَكَرِيَّا رَبَّهُ﴾ dan ﴿وَأَزْلَفْنَا ثَمَّ الآخَرِيْنَ﴾.',
    modelAnswerArabic:
      '١– ﴿فَذٰلِكُنَّ الَّذِيْ لُمْتُنَّنِيْ فِيْهِ﴾: المُشَارُ إِلَيْهِ مُفْرَدٌ مُذَكَّرٌ (سَيِّدُنَا يُوْسُفُ عَلَيْهِ السَّلَامُ)، وَالمُخَاطَبُ جَمَاعَةُ الإِنَاثِ (نِسْوَةُ المَدِيْنَةِ، بِدَلِيْلِ «كُنَّ»).\n٢– ﴿وَتِلْكَ نِعْمَةٌ تَمُنُّهَا عَلَيَّ﴾: المُشَارُ إِلَيْهِ مُفْرَدَةٌ مُؤَنَّثَةٌ (النِّعْمَةُ المَزْعُوْمَةُ)، وَالمُخَاطَبُ مُفْرَدٌ مُذَكَّرٌ (فِرْعَوْنُ، بِفَتْحِ الكَافِ فِيْ «تِلْكَ»).\n٣– «ذٰلِكُمُ الطَّالِبُ عُنْوَانُ الأَدَبِ»: المُشَارُ إِلَيْهِ مُفْرَدٌ مُذَكَّرٌ (الطَّالِبُ)، وَالمُخَاطَبُ جَمَاعَةُ الذُّكُوْرِ (بِكَافِ الخِطَابِ وَمِيْمِ الجَمْعِ «كُمْ»).\n٤– ﴿هُنَالِكَ دَعَا زَكَرِيَّا رَبَّهُ﴾ وَ﴿وَأَزْلَفْنَا ثَمَّ الآخَرِيْنَ﴾: المُشَارُ إِلَيْهِ فِيْهِمَا المَكَانُ البَعِيْدُ (مِحْرَابُ مَرْيَمَ، وَالبَحْرُ حَيْثُ غَرِقَ فِرْعَوْنُ وَقَوْمُهُ).',
    modelAnswerMalay:
      '(1) فَذٰلِكُنَّ: Yang ditunjuk mufrad muzakkar (Nabi Yusuf), yang diajak bicara jamak muannath («كُنَّ» — wanita kota). (2) تِلْكَ نِعْمَةٌ: Yang ditunjuk mufrad muannath (nikmat), yang diajak bicara mufrad muzakkar (fathah Kaf «تِلْكَ» — Firaun). (3) ذٰلِكُمُ الطَّالِبُ: Yang ditunjuk mufrad muzakkar (pelajar), yang diajak bicara jamak muzakkar («كُمْ»). (4) هُنَالِكَ dan ثَمَّ: Kedua-duanya menunjuk kepada tempat yang jauh (mihrab Maryam & laut tempat tenggelam Firaun).',
    keyPoints: [
      'Mengenal pasti ciri Mushar Ilayh pada pangkal kata tunjuk (ذَا vs تِيْ)',
      'Mengenal pasti Mukhatab melalui tasrif Kaf al-Khitab (كُنَّ، كَ، كُمْ)',
      'Mengenal pasti Ism Isharah tempat jauh pada هُنَالِكَ dan ثَمَّ',
    ],
  },
  {
    id: 'nahu-ex-7-4',
    subjectId: 'nahu',
    lessonId: 7,
    questionNumber: 'Bab 07 · Latihan I\'rab Kitab (m.s. 139)',
    arabicQuestion:
      'أَعْرِبْ مَا تَحْتَهُ خَطٌّ مِمَّا يَأْتِيْ إِعْرَابًا كَامِلًا: «ذَانِ رَجُلَانِ» — «أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ» — «ذٰلِكُمُ اللهُ رَبُّكُمْ» — «كَذٰلِكَ قَالَ رَبُّكَ».',
    malayQuestion:
      'I\'rabkan ayat-ayat rasmi kitab berikut secara lengkap: «ذَانِ رَجُلَانِ», «أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ», «ذٰلِكُمُ اللهُ رَبُّكُمْ», dan «كَذٰلِكَ قَالَ رَبُّكَ».',
    modelAnswerArabic:
      '١– «ذَانِ رَجُلَانِ»: «ذَانِ» اسْمُ إِشَارَةٍ مُبْتَدَأٌ مَرْفُوْعٌ بِالأَلِفِ لِأَنَّهُ مُثَنًّى (أَوْ مُلْحَقٌ بِالمُثَنَّى)، «رَجُلَانِ» خَبَرٌ مَرْفُوْعٌ بِالأَلِفِ.\n٢– «أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ»: «أُوْلَاءِ» اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى الكَسْرِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ، «الطُّلَّابُ» بَدَلٌ مِنِ اسْمِ الإِشَارَةِ مَرْفُوْعٌ بِالضَّمَّةِ، «نَابِهُوْنَ» خَبَرُ المُبْتَدَأِ مَرْفُوْعٌ بِالوَاوِ.\n٣– «ذٰلِكُمُ اللهُ رَبُّكُمْ»: «ذَا» اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ، وَاللَّامُ لِلْبُعْدِ، وَالكَافُ حَرْفُ خِطَابٍ، وَالمِيْمُ عَلَامَةُ الجَمْعِ، «اللهُ» خَبَرٌ مَرْفُوْعٌ، «رَبُّكُمْ» بَدَلٌ أَوْ خَبَرٌ ثَانٍ مَرْفُوْعٌ وَالكَافُ مُضَافٌ إِلَيْهِ.\n٤– «كَذٰلِكَ قَالَ رَبُّكَ»: الكَافُ حَرْفُ تَشْبِيْهٍ وَجَرٍّ، و«ذَا» اسْمُ إِشَارَةٍ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ جَرٍّ، وَالجَارُّ وَالمَجْرُوْرُ مُتَعَلِّقٌ بِمَحْذُوْفٍ خَبَرٍ لِمُبْتَدَأٍ مَحْذُوْفٍ تَقْدِيْرُهُ: الأَمْرُ كَذٰلِكَ.',
    modelAnswerMalay:
      '(1) ذَانِ رَجُلَانِ: ذَانِ mubtada\' marfu\' dengan Alif (muthanna/mulhaq); رَجُلَانِ khabar marfu\' dengan Alif.\n(2) أُوْلَاءِ الطُّلَّابُ نَابِهُوْنَ: أُوْلَاءِ mabni kasrah pada mahall rafa\' mubtada\'; الطُّلَّابُ badal; نَابِهُوْنَ khabar marfu\' dengan Waw.\n(3) ذٰلِكُمُ اللهُ رَبُّكُمْ: ذَا mabni sukun mubtada\', Lam untuk jauh, Kaf harf khitab, Mim tanda jamak; اللهُ khabar; رَبُّكُمْ khabar kedua/badal.\n(4) كَذٰلِكَ قَالَ رَبُّكَ: Kaf huruf tashbih & jarr, ذَا mabni sukun pada mahall jarr; jarr majrur bertakluk pada khabar mahdhuf (takdir: الأَمْرُ كَذٰلِكَ).',
    keyPoints: [
      'Membezakan ذَانِ (marfu\' dengan Alif) daripada ذَا/أُوْلَاءِ (mabni fi mahall rafa\')',
      'Meng-i\'rab Lam al-Bu\'d dan Kaf al-Khitab sebagai huruf tiada mahall i\'rab',
      'Meng-i\'rab الطُّلَّابُ selepas ism isharah sebagai badal',
    ],
  },
  {
    id: 'nahu-ex-8-1',
    subjectId: 'nahu',
    lessonId: 8,
    questionNumber: 'Bab 08 · Soalan 1 & 2 (m.s. 173)',
    arabicQuestion:
      'عَرِّفِ المَوْصُوْلَ وَفَرِّقْ بَيْنَ الحَرْفِيِّ وَالاِسْمِيِّ مَعَ التَّمْثِيْلِ؛ ثُمَّ اذْكُرْ بِمَاذَا تُوْصَلُ كُلٌّ مِنْ «مَا» وَ«أَنْ» وَ«كَيْ»، وَبِمَاذَا تُوْصَلُ «أَلْ» وَهَلْ هِيَ حَرْفٌ أَمِ اسْمٌ؟',
    malayQuestion:
      'Bezakan Mawsul Harfi daripada Mawsul Ismi beserta contoh; nyatakan ayat yang menyambungi «مَا»، «أَنْ» dan «كَيْ»; serta jelaskan apa yang menyambungi «أَلْ» dan sama ada ia huruf atau isim.',
    modelAnswerArabic:
      'المَوْصُوْلُ الحَرْفِيُّ هُوَ كُلُّ حَرْفٍ يُؤَوَّلُ مَعَ صِلَتِهِ بِمَصْدَرٍ وَلَا يَحْتَاجُ إِلَى عَائِدٍ (يَسُرُّنِيْ أَنَّكَ نَاجِحٌ = نَجَاحُكَ). أَمَّا المَوْصُوْلُ الاِسْمِيُّ فَمَا افْتَقَرَ إِلَى صِلَةٍ وَعَائِدٍ (جَاءَ الَّذِيْ أَكْرَمْتُهُ). وَ«مَا» المَصْدَرِيَّةُ (ظَرْفِيَّةً وَغَيْرَ ظَرْفِيَّةٍ) تُوْصَلُ بِالمَاضِيْ وَالمُضَارِعِ وَالجُمْلَةِ الاِسْمِيَّةِ قَلِيْلًا (وَالأَكْثَرُ فِيْ الظَّرْفِيَّةِ المَاضِيْ أَوِ المُضَارِعُ المَنْفِيُّ بِـ«لَمْ»). وَ«أَنْ» المَصْدَرِيَّةُ تُوْصَلُ بِالفِعْلِ المُتَصَرِّفِ (مَاضِيًا، مُضَارِعًا، أَمْرًا). وَ«كَيْ» تُوْصَلُ بِالمُضَارِعِ فَقَطْ وَتَنْصِبُهُ. أَمَّا «أَلْ» فَتُوْصَلُ بِالصِّفَةِ الصَّرِيْحَةِ (اسْمِ الفَاعِلِ وَاسْمِ المَفْعُوْلِ وَقِيْلَ الصِّفَةِ المُشَبَّهَةِ)، وَالصَّحِيْحُ أَنَّهَا اسْمُ مَوْصُوْلٍ لِعَوْدِ الضَّمِيْرِ عَلَيْهَا كَـ«جَاءَ المُتَّقِيْ رَبَّهُ».',
    modelAnswerMalay:
      'Mawsul Harfi ditakwil bersama silahnya menjadi masdar dan tidak perlukan \'A\'id (يَسُرُّنِيْ أَنَّكَ نَاجِحٌ), manakala Mawsul Ismi memerlukan silah dan \'A\'id (جَاءَ الَّذِيْ أَكْرَمْتُهُ). «مَا» disambung dengan madi, mudari\', dan jarang jumlah ismiyyah (kebiasaan zarfiyyah ialah madi atau mudari\' manfi bil-lam); «أَنْ» dengan fiil mutasarrif (madi/mudari\'/amar); «كَيْ» dengan mudari\' sahaja; dan «أَلْ» disambung dengan sifat sarihah (ism fa\'il/maf\'ul) — pendapat sahih ialah ia ism mawsul kerana damir kembali padanya.',
    keyPoints: [
      'Perbezaan teras: Mawsul Harfi (ditakwil masdar, tiada \'A\'id) vs Mawsul Ismi (wajib \'A\'id)',
      'Sambungan tepat untuk مَا, أَنْ, dan كَيْ',
      'Syarat silah أَلْ (sifat sarihah) serta hujah ia merupakan ism mawsul',
    ],
  },
  {
    id: 'nahu-ex-8-2',
    subjectId: 'nahu',
    lessonId: 8,
    questionNumber: 'Bab 08 · Soalan 3, 5 & 6 (m.s. 173–174)',
    arabicQuestion:
      'كَيْفَ تُثَنَّى «الَّذِيْ» وَ«ذَا» وَمَا اللُّغَاتُ الوَارِدَةُ فِيْ مُثَنَّاهُمَا؟ ثُمَّ بَيِّنْ مَتَى تُسْتَعْمَلُ «مَا» لِلْعَاقِلِ وَ«مَنْ» لِغَيْرِ العَاقِلِ، مَعَ التَّمْثِيْلِ لِاسْتِعْمَالِ «الأُلَى» مَكَانَ «اللَّاتِيْ» وَبِالعَكْسِ.',
    malayQuestion:
      'Bagaimanakah membentuk muthanna bagi «الَّذِيْ» dan «ذَا» beserta hukum tasydid Nun? Bilakah «مَا» dipakai untuk berakal dan «مَنْ» untuk tidak berakal? Serta datangkan contoh «الأُلَى» menggantikan «اللَّاتِيْ» dan sebaliknya.',
    modelAnswerArabic:
      'تُثَنَّى «الَّذِيْ» بِحَذْفِ اليَاءِ وَإِلْحَاقِ عَلَامَةِ التَّثْنِيَةِ (اللَّذَانِ رَفْعًا، اللَّذَيْنِ نَصْبًا وَجَرًّا)، وَكَذٰلِكَ «ذَا» بِحَذْفِ أَلِفِهِ (ذَانِ، ذَيْنِ)؛ وَيَجُوْزُ تَشْدِيْدُ النُّوْنِ فِيْ الرَّفْعِ عِنْدَ الجَمِيْعِ (اللَّذَانِّ، ذَانِّ) وَفِيْ النَّصْبِ وَالجَرِّ عِنْدَ الكُوْفِيِّيْنَ (اللَّذَيْنِّ، ذَيْنِّ) عِوَضًا عَنِ الحَرْفِ المَحْذُوْفِ. تُسْتَعْمَلُ «مَا» لِلْعَاقِلِ عِنْدَ الاِخْتِلَاطِ ﴿يُسَبِّحُ للهِ مَا فِي السَّمٰوَاتِ وَمَا فِي الأَرْضِ﴾، أَوْ إِرَادَةِ الصِّفَاتِ ﴿فَانْكِحُوْا مَا طَابَ لَكُمْ﴾، أَوِ الإِبْهَامِ (أَنْظُرُ مَا ظَهَرَ لِيْ). وَتُسْتَعْمَلُ «مَنْ» لِغَيْرِ العَاقِلِ عِنْدَ الاِقْتِرَانِ فِيْ التَّفْصِيْلِ بِـ«مِنْ» ﴿فَمِنْهُمْ مَنْ يَمْشِيْ عَلَى بَطْنِهِ﴾، أَوِ التَّنْزِيْلِ مَنْزِلَةَ العَاقِلِ («أَسِرْبَ القَطَا هَلْ مَنْ يُعِيْرُ جَنَاحَهُ»)، أَوِ الاِخْتِلَاطِ. وَمِثَالُ «الأُلَى» لِلْإِنَاثِ: «فَأَمَّا الأُلَى يَسْكُنَّ غَوْرَ تِهَامَةٍ»، وَ«اللَّاءِ» لِلذُّكُوْرِ: «عَلَيْنَا اللَّاءِ قَدْ مَهَدُوا الحُجُوْرَا».',
    modelAnswerMalay:
      'Pembentukan muthanna menggugurkan Ya\'/Alif asal lalu menambah tanda muthanna (اللَّذَانِ/اللَّذَيْنِ; ذَانِ/ذَيْنِ), dan harus mentasydidkan Nun ganti huruf yang digugurkan (pada Alif menurut semua; pada Ya\' menurut Kufah). «مَا» dipakai untuk berakal apabila bercampur, merujuk sifat, atau kabur identiti; manakala «مَنْ» untuk tidak berakal apabila bergandingan dalam perincian «مِنْ», diturunkan taraf berakal (syair al-Qata), atau bercampur. Contoh الأُلَى untuk perempuan: «يَسْكُنَّ غَوْرَ تِهَامَةٍ»; contoh اللَّاءِ untuk lelaki: «عَلَيْنَا اللَّاءِ قَدْ مَهَدُوا الحُجُوْرَا».',
    keyPoints: [
      'Gugur Ya\'/Alif pada muthanna + harus tasydid Nun ganti huruf yang dibuang',
      '3 keadaan مَا untuk berakal & 3 keadaan مَنْ untuk bukan berakal beserta dalil',
      'Syahid syair الأُلَى untuk perempuan dan اللَّاءِ untuk lelaki',
    ],
  },
  {
    id: 'nahu-ex-8-3',
    subjectId: 'nahu',
    lessonId: 8,
    questionNumber: 'Bab 08 · Soalan 7 & 9 (m.s. 174)',
    arabicQuestion:
      'مَا حُكْمُ إِعْرَابِ «ذُوْ» وَ«ذَاتُ» المَوْصُوْلَتَيْنِ مَعَ التَّمْثِيْلِ؟ ثُمَّ اذْكُرْ شُرُوْطَ اسْتِعْمَالِ «ذَا» اسْمَ مَوْصُوْلٍ مَعَ التَّمْثِيْلِ.',
    malayQuestion:
      'Nyatakan hukum I\'rab «ذُوْ» dan «ذَاتُ» mawsulah beserta contoh, serta jelaskan ketiga-tiga syarat penggunaan «ذَا» sebagai ism mawsul beserta contohnya.',
    modelAnswerArabic:
      'الأَشْهَرُ فِيْ «ذُوْ» الطَّائِيَّةِ المَوْصُوْلَةِ البِنَاءُ عَلَى سُكُوْنِ الوَاوِ فِيْ الأَحْوَالِ الثَّلَاثَةِ (جَاءَنِيْ ذُوْ نَجَحَ، رَأَيْتُ ذُوْ نَجَحَ، مَرَرْتُ بِذُوْ نَجَحَ)، وَبَعْضُهُمْ يُعْرِبُهَا إِعْرَابَ «ذُوْ» بِمَعْنَى صَاحِبٍ (فَحَسْبِيْ مِنْ ذِيْ عِنْدَهُمْ). وَالأَفْصَحُ فِيْ «ذَاتُ» وَ«ذَوَاتُ» البِنَاءُ عَلَى الضَّمِّ رَفْعًا وَنَصْبًا وَجَرًّا (جَاءَتْنِيْ ذَاتُ تَعَلَّمَتْ، رَأَيْتُ ذَوَاتُ تَعَلَّمْنَ)، وَقِيْلَ يُعْرَبَانِ إِعْرَابَ جَمْعِ المُؤَنَّثِ السَّالِمِ. أَمَّا شُرُوْطُ «ذَا» مَوْصُوْلَةً فَثَلَاثَةٌ: ١– أَنْ يَسْبِقَهَا «مَا» أَوْ «مَنْ» الاِسْتِفْهَامِيَّتَانِ (مَاذَا رَأَيْتَهُ؟)، ٢– أَلَّا تَكُوْنَ مُلْغَاةً بِتَرْكِيْبِهَا مَعَ مَا قَبْلَهَا (كَمَا فِيْ: مَاذَا عِنْدَكَ؟ بِمَعْنَى أَيُّ شَيْءٍ)، ٣– أَلَّا تَكُوْنَ اسْمَ إِشَارَةٍ (كَمَا فِيْ: مَنْ ذَا الشَّاعِرُ؟).',
    modelAnswerMalay:
      'Pendapat paling masyhur bagi «ذُوْ» Tayyi\' ialah mabni atas sukun Waw dalam rafa\', nasab dan jarr (sebahagian meng-i\'rab-kannya seperti الأسماء الخمسة); manakala bagi «ذَاتُ» dan «ذَوَاتُ» paling fasih ialah mabni atas dammah dalam semua keadaan (ada pendapat meng-i\'rab-kannya seperti jamak muannath salim). Tiga syarat «ذَا» mawsulah: (1) didahului «مَا» atau «مَنْ» istifham («مَاذَا رَأَيْتَهُ؟»); (2) tidak mulghah/tergabung menjadi satu kata tanya («مَاذَا عِنْدَكَ؟»); dan (3) bukan ism isharah («مَنْ ذَا الشَّاعِرُ؟»).',
    keyPoints: [
      'ذُوْ masyhur mabni sukun Waw; ذَاتُ dan ذَوَاتُ fasih mabni dammah',
      '3 syarat ذَا mawsulah: didahului مَا/مَنْ istifham, bukan mulghah, dan bukan isharah',
      'Contoh pembezaan ذَا mawsulah berbanding ذَا murakkab/isharah',
    ],
  },
  {
    id: 'nahu-ex-8-4',
    subjectId: 'nahu',
    lessonId: 8,
    questionNumber: 'Bab 08 · Soalan 8 & 11 (m.s. 174)',
    arabicQuestion:
      'مَا أَحْوَالُ «أَيٌّ» المَوْصُوْلَةِ، وَمَتَى تُبْنَى وَمَتَى تُعْرَبُ؟ ثُمَّ بَيِّنْ مَتَى يَجُوْزُ حَذْفُ صَدْرِ الصِّلَةِ، وَمَتَى يَجِبُ، وَمَتَى يَمْتَنِعُ مَعَ التَّمْثِيْلِ.',
    malayQuestion:
      'Huraikan keempat-empat keadaan «أَيٌّ» mawsulah — bilakah ia mabni dan bilakah mu\'rab? Kemudian nyatakan bilakah pengguguran sadr al-silah (damir mubtada\') harus, wajib, dan haram beserta contoh.',
    modelAnswerArabic:
      'لِـ«أَيٌّ» المَوْصُوْلَةِ أَرْبَعَةُ أَحْوَالٍ: تُعْرَبُ بِالحَرَكَاتِ الثَّلَاثِ فِيْ ثَلَاثَةٍ (١– مُضَافَةٌ وَذُكِرَ صَدْرُ الصِّلَةِ: يُعْجِبُنِيْ أَيُّهُمْ هُوَ مُنْتَصِرٌ؛ ٢– غَيْرُ مُضَافَةٍ وَحُذِفَ صَدْرُ الصِّلَةِ: يُعْجِبُنِيْ أَيٌّ مُنْتَصِرٌ؛ ٣– غَيْرُ مُضَافَةٍ وَذُكِرَ صَدْرُ الصِّلَةِ: يُعْجِبُنِيْ أَيٌّ هُوَ مُنْتَصِرٌ)، وَتُبْنَى عَلَى الضَّمِّ فِيْ حَالَةٍ وَاحِدَةٍ: إِذَا أُضِيْفَتْ وَحُذِفَ صَدْرُ صِلَتِهَا ﴿أَيُّهُمْ أَشَدُّ﴾. وَحُكْمُ حَذْفِ صَدْرِ الصِّلَةِ (العَائِدِ المُبْتَدَإِ): (أ) يَجُوْزُ إِذَا كَانَ خَبَرُهُ مُفْرَدًا (مَعَ «أَيٌّ» مُطْلَقًا: أَيُّهُمْ أَشْجَعُ، وَمَعَ غَيْرِهَا بِكَثْرَةٍ إِذَا طَالَتِ الصِّلَةُ: مَا أَنَا بِالَّذِيْ قَائِلٌ لَكَ سُوْءًا)، (ب) يَجِبُ قِيَاسًا بَعْدَ «لَا سِيَّمَا» المَرْفُوْعِ مَا بَعْدَهَا بِتَقْدِيْرِ «مَا» مَوْصُوْلَةً: لَا سِيَّمَا زَيْدٌ، (ج) يَمْتَنِعُ إِذَا كَانَ الخَبَرُ جُمْلَةً أَوْ شِبْهَ جُمْلَةٍ (جَاءَ الَّذِيْ هُوَ أَخْلَاقُهُ عَالِيَةٌ، أَوْ هُوَ عِنْدَكَ).',
    modelAnswerMalay:
      'Empat keadaan «أَيٌّ»: mu\'rab dalam 3 keadaan (mudaf + disebut sadr silah; tidak mudaf + gugur sadr silah; tidak mudaf + disebut sadr silah) dan Mabni atas Dammah dalam 1 keadaan (mudaf + gugur sadr silah seperti ﴿أَيُّهُمْ أَشَدُّ﴾). Hukum menggugurkan sadr al-silah (damir mubtada\'): (1) HARUS jika khabarnya mufrad (mutlak pada أَيٌّ; perlu silah panjang di sisi Basrah bagi selain أَيٌّ); (2) WAJIB selepas «لَا سِيَّمَا» apabila kata selepasnya marfu\' dan «مَا» adalah mawsulah; dan (3) HARAM jika khabarnya jumlah atau shibh jumlah.',
    keyPoints: [
      '3 keadaan mu\'rab vs 1 keadaan mabni dammah pada أَيٌّ (mudaf + gugur sadr silah)',
      'Beza syarat panjang silah antara أَيٌّ dengan mawsul lain menurut Basrah vs Kufah',
      'Wajib gugur pada لَا سِيَّمَا زَيْدٌ dan haram apabila khabar jumlah/shibh jumlah',
    ],
  },
  {
    id: 'nahu-ex-8-5',
    subjectId: 'nahu',
    lessonId: 8,
    questionNumber: 'Bab 08 · Soalan 12 (m.s. 174)',
    arabicQuestion:
      'مَا شُرُوْطُ حَذْفِ العَائِدِ المَنْصُوْبِ، وَمَا شُرُوْطُ حَذْفِ العَائِدِ المَجْرُوْرِ (بِالإِضَافَةِ وَبِحَرْفِ الجَرِّ) مَعَ التَّمْثِيْلِ لِلْجَوَازِ وَالاِمْتِنَاعِ؟',
    malayQuestion:
      'Apakah syarat menggugurkan \'A\'id yang Mansub serta syarat menggugurkan \'A\'id yang Majrur (sama ada melalui Idafah atau Huruf Jarr), berserta contoh bagi keadaan harus dan haram?',
    modelAnswerArabic:
      '١– العَائِدُ المَنْصُوْبُ يُحْذَفُ بِشَرْطَيْنِ: أَنْ يَكُوْنَ ضَمِيْرًا مُتَّصِلًا، وَأَنْ يَكُوْنَ نَاصِبُهُ فِعْلًا تَامًّا ﴿ذَرْنِيْ وَمَنْ خَلَقْتُ وَحِيْدًا﴾ أَوْ وَصْفًا تَامًّا («مَا اللهُ مُوْلِيْكَ فَضْلٌ»)؛ وَيَمْتَنِعُ إِنْ كَانَ مُنْفَصِلًا (الَّذِيْ إِيَّاهُ أَكْرَمْتُ) أَوْ مَنْصُوْبًا بِحَرْفٍ أَوْ فِعْلٍ نَاسِخٍ (الَّذِيْ إِنَّهُ كَرِيْمٌ / كَانَهُ زَيْدٌ).\n٢– العَائِدُ المَجْرُوْرُ بِالإِضَافَةِ يُحْذَفُ إِذَا كَانَ المُضَافُ وَصْفًا عَامِلًا كَاسْمِ الفَاعِلِ لِلْحَالِ أَوِ الاِسْتِقْبَالِ ﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾، وَيَمْتَنِعُ مَعَ غَيْرِ الوَصْفِ (الَّذِيْ أَبُوْهُ كَرِيْمٌ) أَوِ الوَصْفِ غَيْرِ العَامِلِ (الَّذِيْ أَنَا ضَارِبُهُ أَمْسِ).\n٣– العَائِدُ المَجْرُوْرُ بِحَرْفٍ يُحْذَفُ إِذَا جُرَّ المَوْصُوْلُ (أَوْ مَوْصُوْفُهُ) بِحَرْفٍ مُتَّفِقٍ لَفْظًا وَمَعْنًى وَمُتَعَلَّقًا ﴿وَيَشْرَبُ مِمَّا تَشْرَبُوْنَ﴾، وَيَمْتَنِعُ إِنِ اخْتَلَفَ لَفْظًا (مَرَرْتُ بِالَّذِيْ غَضِبْتُ عَلَيْهِ) أَوْ مَعْنًى (مَرَرْتُ بِالَّذِيْ مَرَّ بِهِ عَلَى زَيْدٍ) أَوْ مُتَعَلَّقًا (مَرَرْتُ بِالَّذِيْ فَرِحْتُ بِهِ).',
    modelAnswerMalay:
      '(1) \'A\'id Mansub: syaratnya damir muttasil + dinasab oleh fiil tam atau sifat tam; haram jika munfasil, huruf nasikh, atau fiil/sifat naqis.\n(2) \'A\'id Majrur dengan Idafah: syaratnya mudaf adalah sifat beramal (ism fa\'il bermakna sekarang/akan datang: ﴿مَا أَنْتَ قَاضٍ﴾); haram jika bukan sifat atau sifat tidak beramal.\n(3) \'A\'id Majrur dengan Huruf Jarr: syaratnya mawsul/mawsufnya dijarrkan oleh huruf yang SAMA lafaz, makna, dan muta\'allaq; haram jika berbeza mana-mana antara tiga unsur tersebut.',
    keyPoints: [
      '\'A\'id Mansub: muttasil + fiil tam/sifat tam vs munfasil/nasikh',
      '\'A\'id Majrur Idafah: wasf \'amil (hal/istiqbal) vs bukan wasf / madi',
      '\'A\'id Majrur Harf: sepakat lafaz, makna & amil muta\'allaq',
    ],
  },
  {
    id: 'nahu-ex-8-6',
    subjectId: 'nahu',
    lessonId: 8,
    questionNumber: 'Bab 08 · Tatbiq & Model I\'rab (m.s. 174–175)',
    arabicQuestion:
      'بَيِّنْ نَوْعَ المَوْصُوْلِ وَصِلَتَهُ وَعَائِدَهُ، ثُمَّ أَعْرِبْ مَا تَحْتَهُ خَطٌّ: ١– «كَانَ جَزَائِيْ بِالعَصَا أَنْ أُجْلَدَا»؛ ٢– «مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ»؛ ٣– «وَبِئْرِيْ ذُوْ حَفَرْتُ وَذُوْ طَوَيْتُ».',
    malayQuestion:
      'Nyatakan jenis mawsul, silah, dan \'a\'id (jika ada), kemudian i\'rabkan: (1) «كَانَ جَزَائِيْ بِالعَصَا أَنْ أُجْلَدَا»; (2) «مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ»; dan (3) «وَبِئْرِيْ ذُوْ حَفَرْتُ وَذُوْ طَوَيْتُ».',
    modelAnswerArabic:
      '١– «أَنْ أُجْلَدَا»: «أَنْ» مَوْصُوْلٌ حَرْفِيٌّ لَا يَحْتَاجُ إِلَى عَائِدٍ، وَصِلَتُهُ «أُجْلَدَا»؛ «أَنْ» حَرْفٌ مَصْدَرِيٌّ وَنَصْبٍ، «أُجْلَدَا» مُضَارِعٌ مَبْنِيٌّ لِلْمَجْهُوْلِ مَنْصُوْبٌ (وَالأَلِفُ لِلْإِطْلَاقِ)، وَالمَصْدَرُ المُؤَوَّلُ فِيْ مَحَلِّ نَصْبٍ خَبَرُ كَانَ (التَّقْدِيْرُ: جَلْدِيْ).\n٢– «مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ»: «مَنْ ذَا» اسْمُ اسْتِفْهَامٍ مُرَكَّبٌ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ مُبْتَدَأٌ؛ «الَّذِيْ» اسْمُ مَوْصُوْلٍ خَاصٌّ خَبَرٌ؛ «يَشْفَعُ» صِلَتُهُ وَعَائِدُهُ الضَّمِيْرُ المُسْتَتِرُ فِيْ «يَشْفَعُ» (هُوَ).\n٣– «ذُوْ حَفَرْتُ وَذُوْ طَوَيْتُ»: «ذُوْ» اسْمُ مَوْصُوْلٍ مُشْتَرَكٌ (طَائِيَّةٌ) مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ نَعْتٌ لِـ«بِئْرِيْ»، وَصِلَتُهُ جُمْلَةُ «حَفَرْتُ»، وَعَائِدُهُ مَحْذُوْفٌ مَنْصُوْبٌ بِفِعْلٍ تَامٍّ تَقْدِيْرُهُ: حَفَرْتُهَا.',
    modelAnswerMalay:
      '(1) أَنْ أُجْلَدَا: «أَنْ» mawsul harfi (tiada \'A\'id); masdar mu\'awwal pada kedudukan nasab khabar kana (takdir: جَلْدِيْ).\n(2) مَنْ ذَا الَّذِيْ: «مَنْ ذَا» kata tanya murakkab (mubtada\'), «الَّذِيْ» mawsul khas (khabar), silahnya «يَشْفَعُ» bersama \'A\'id mustatir («هُوَ»).\n(3) ذُوْ حَفَرْتُ: «ذُوْ» mawsul Tayyi\' mabni sukun pada kedudukan rafa\' na\'at bagi بِئْرِيْ; silahnya «حَفَرْتُ» dan \'A\'id mansubnya digugurkan oleh fiil tam (takdir: حَفَرْتُهَا).',
    keyPoints: [
      'Takwilan masdar pada أَنْ أُجْلَدَا sebagai khabar kana',
      'Penggabungan مَنْ ذَا (istifham) diikuti الَّذِيْ (mawsul)',
      'ذُوْ Tayyi\' sebagai sifat kepada بِئْرِيْ beserta hazaf \'A\'id mansub pada حَفَرْتُ',
    ],
  },
  {
    id: 'nahu-ex-9-1',
    subjectId: 'nahu',
    lessonId: 9,
    questionNumber: 'Bab 09 · Soalan 1 & 2 (m.s. 185)',
    arabicQuestion:
      '١– اذْكُرْ خِلَافَ النُّحَاةِ فِيْ أَدَاةِ التَّعْرِيْفِ. ٢– تَأْتِيْ «أَلْ» المُعَرِّفَةُ لِلْعَهْدِ وَالجِنْسِ؛ فَإِلَى كَمْ قِسْمٍ يَنْقَسِمُ كُلٌّ مِنْهُمَا؟ وَمَثِّلْ لِكُلِّ قِسْمٍ.',
    malayQuestion:
      '(1) Nyatakan khilaf ahli nahu mengenai alat ta\'rif («أَلْ»). (2) «أَلْ» al-Mu\'arrifah terbahagi kepada \'Ahdiyyah dan Jinsiyyah; nyatakan bahagian bagi setiap satunya berserta contoh.',
    modelAnswerArabic:
      '١– خِلَافُ النُّحَاةِ فِيْ أَدَاةِ التَّعْرِيْفِ مَذْهَبَانِ: (أ) مَذْهَبُ الخَلِيْلِ بْنِ أَحْمَدَ: أَنَّ الأَدَاةَ هِيَ «أَلْ» بِجُمْلَتِهَا، وَهَمْزَتُهَا هَمْزَةُ قَطْعٍ وَصِلَتْ فِيْ الدَّرْجِ لِكَثْرَةِ الاِسْتِعْمَالِ؛ (ب) مَذْهَبُ سِيْبَوَيْهِ: أَنَّ الأَدَاةَ هِيَ «اللَّامُ» وَحْدَهَا، وَالهَمْزَةُ هَمْزَةُ وَصْلٍ جِيْءَ بِهَا لِلنُّطْقِ بِالسَّاكِنِ.\n٢– تَنْقَسِمُ العَهْدِيَّةُ ثَلَاثَةَ أَقْسَامٍ: العَهْدُ الذِّكْرِيُّ («زَارَنِيْ رَجُلٌ فَأَكْرَمْتُ الرَّجُلَ»)، وَالعَهْدُ الذِّهْنِيُّ («وَصَلَتْنِيْ الرِّسَالَةُ»)، وَالعَهْدُ الحُضُوْرِيُّ («خُذْ هٰذَا الكِتَابَ»). وَتَنْقَسِمُ الجِنْسِيَّةُ قِسْمَيْنِ: الاِسْتِغْرَاقُ لِأَفْرَادِ الجِنْسِ وَيَصِحُّ حُلُوْلُ «كُلّ» مَحَلَّهَا (﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾)، وَتَعْرِيْفُ الحَقِيْقَةِ وَالمَاهِيَّةِ وَلَا يَصِحُّ حُلُوْلُ «كُلّ» مَحَلَّهَا («الحَدِيْدُ أَصْلَبُ مِنَ الذَّهَبِ»).',
    modelAnswerMalay:
      '(1) Khilaf alat ta\'rif: Al-Khalil berpendapat kesemua «أَلْ» (hamzah qat\'), sedangkan Sibawayh berpendapat huruf «اللَّامُ» sahaja (hamzah wasl).\n(2) «أَلْ» \'Ahdiyyah ada 3 jenis: \'Ahd Dhikri («زَارَنِيْ رَجُلٌ فَأَكْرَمْتُ الرَّجُلَ»), \'Ahd Dhihni («وَصَلَتْنِيْ الرِّسَالَةُ»), dan \'Ahd Huduri («خُذْ هٰذَا الكِتَابَ»). «أَلْ» Jinsiyyah ada 2 jenis: Istighraq al-Afrad (sah diganti «كُلّ»: ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾) dan Ta\'rif al-Haqiqah (tidak sah diganti «كُلّ»: «الحَدِيْدُ أَصْلَبُ مِنَ الذَّهَبِ»).',
    keyPoints: [
      'Al-Khalil («أَلْ» keseluruhannya, hamzah qat\') vs Sibawayh («اللَّامُ» sahaja, hamzah wasl)',
      '3 jenis \'Ahdiyyah: Dhikri, Dhihni, Huduri dengan contoh masing-masing',
      '2 jenis Jinsiyyah: Istighraq (ujian «كُلّ») vs Haqiqah/Mahiyyah',
    ],
  },
  {
    id: 'nahu-ex-9-2',
    subjectId: 'nahu',
    lessonId: 9,
    questionNumber: 'Bab 09 · Soalan 3 (m.s. 185)',
    arabicQuestion:
      'تَأْتِيْ «أَلْ» زَائِدَةً لَازِمَةً وَغَيْرَ لَازِمَةٍ؛ وَضِّحْ مَوَاضِعَ كُلٍّ مِنْهُمَا مَعَ التَّمْثِيْلِ، وَبَيِّنْ مَا فِيْ بَعْضِهَا مِنْ خِلَافٍ نَحْوِيٍّ.',
    malayQuestion:
      '«أَلْ» datang dalam bentuk Zaidah Lazimah dan Zaidah Ghayr Lazimah; jelaskan kesemua tempat berlakunya beserta contoh dan khilaf ulama nahu padanya.',
    modelAnswerArabic:
      '١– الزَّائِدَةُ اللَّازِمَةُ فِيْ ثَلَاثَةِ مَوَاضِعَ: (أ) أَعْلَامٍ وُضِعَتْ مَقْرُوْنَةً بِهَا كَـ«اللَّاتُ، العُزَّى، السَّمَوْأَلُ»؛ (ب) كَلِمَةِ «الآنَ» (عِنْدَ ابْنِ مَالِكٍ زَائِدَةٌ لِتَضَمُّنِ الآنَ الإِشَارَةَ، وَعِنْدَ غَيْرِهِ لِلْعَهْدِ الحُضُوْرِيِّ)؛ (ج) المَوْصُوْلَاتِ الخَاصَّةِ كَـ«الَّذِيْ، الَّتِيْ» (عِنْدَ ابْنِ مَالِكٍ زَائِدَةٌ لِأَنَّ التَّعْرِيْفَ بِالصِّلَةِ، وَعِنْدَ غَيْرِهِ مُعَرِّفَةٌ).\n٢– الزَّائِدَةُ غَيْرُ اللَّازِمَةِ لِلضَّرُوْرَةِ الشِّعْرِيَّةِ فِيْ مَوْضِعَيْنِ: (أ) عَلَى العَلَمِ كَـ«بَنَاتِ الأَوْبَرِ» (الأَصْلُ: أَوْبَرَ؛ وَقَالَ المُبَرِّدُ: جَمْعُ ابْنِ أَوْبَرَ فَهِيَ لِلتَّعْرِيْفِ)؛ (ب) عَلَى التَّمْيِيْزِ كَـ«طِبْتَ النَّفْسَ» (عِنْدَ البَصْرِيِّيْنَ زَائِدَةٌ لِأَنَّ التَّمْيِيْزَ وَاجِبُ التَّنْكِيْرِ، وَعِنْدَ الكُوْفِيِّيْنَ مُعَرِّفَةٌ لِجَوَازِ تَعْرِيْفِ التَّمْيِيْزِ).',
    modelAnswerMalay:
      'Zaidah Lazimah berlaku di 3 tempat: (1) \'Alam asal («اللَّاتُ، العُزَّى، السَّمَوْأَلُ»); (2) Kata «الآنَ» (zaidah di sisi Ibnu Malik kerana makna isyarat; ta\'rif huduri di sisi pihak lain); dan (3) Mawsul khas («الَّذِيْ، الَّتِيْ» — zaidah di sisi Ibnu Malik kerana ta\'rif oleh silah; ta\'rif di sisi pihak lain).\nZaidah Ghayr Lazimah (darurat syair) berlaku di 2 tempat: (1) \'Alam («بَنَاتِ الأَوْبَرِ» — al-Mubarrad kata jamak ibni awbar maka ia ta\'rif); dan (2) Tamyiz («طِبْتَ النَّفْسَ» — Basrah kata zaidah kerana tamyiz wajib nakirah; Kufah kata ta\'rif kerana harus tamyiz ma\'rifah).',
    keyPoints: [
      '3 tempat Zaidah Lazimah (\'Alam asal, الآنَ, Mawsul khas) & khilafnya',
      '2 tempat Zaidah Ghayr Lazimah (\'Alam & Tamyiz dalam syair darurat)',
      'Khilaf al-Mubarrad pada بَنَاتِ الأَوْبَرِ & Basrah vs Kufah pada طِبْتَ النَّفْسَ',
    ],
  },
  {
    id: 'nahu-ex-9-3',
    subjectId: 'nahu',
    lessonId: 9,
    questionNumber: 'Bab 09 · Soalan 4 & Takrif Lamh al-Asl (m.s. 181 & 185)',
    arabicQuestion:
      'مَا المُـرَادُ بِـ«أَلْ» الَّتِيْ لِلَمْحِ الأَصْلِ وَبِمَاذَا تَدْخُلُ؟ وَمَا الحُكْمُ فِيْ قَوْلِ ابْنِ مَالِكٍ: «فَذِكْرُ ذَا وَحَذْفُهُ سِيَّانِ»؟ ثُمَّ عَرِّفِ العَلَمَ بِالغَلَبَةِ وَبَيِّنْ أَنْوَاعَهُ وَحُكْمَ حَذْفِ «أَلْ» وَالإِضَافَةِ مِنْهُ.',
    malayQuestion:
      'Apakah yang dimaksudkan dengan «أَلْ» li-Lamh al-Asl, pada kategori apakah ia masuk, dan bagaimanakah komentar pensyarah terhadap ungkapan «سِيَّانِ» oleh Ibnu Malik? Seterusnya takrifkan \'Alam bil-Ghalabah serta jelaskan jenis dan hukum menggugurkan «أَلْ» dan Idafah daripadanya.',
    modelAnswerArabic:
      '«أَلْ» لِلَمْحِ الأَصْلِ تَدْخُلُ عَلَى الأَعْلَامِ المَنْقُوْلَةِ مِنْ صِفَةٍ (الحَارِثُ، المَنْصُوْرُ)، أَوْ مَصْدَرٍ (الفَضْلُ)، أَوِ اسْمِ جِنْسٍ (النُّعْمَانُ) لِمُلَاحَظَةِ مَعْنَاهَا الأَصْلِيِّ؛ وَلَيْسَ ذِكْرُهَا وَحَذْفُهَا سِيَّانِ إِطْلَاقًا لِأَنَّ إِثْبَاتَهَا لِلَمْحِ الأَصْلِ وَحَذْفَهَا لِلْعَلَمِيَّةِ المَحْضَةِ.\nوَالعَلَمُ بِالغَلَبَةِ هُوَ اسْمٌ عَامٌّ غَلَبَ اسْتِعْمَالُهُ عَلَى فَرْدٍ مُعَيَّنٍ، وَهُوَ نَوْعَانِ: ١– مُقْتَرِنٌ بِـ«أَلْ» (المَدِيْنَةُ، الكِتَابُ، الصَّعِقُ) وَحُكْمُهَا وُجُوْبُ حَذْفِهَا فِيْ النِّدَاءِ (يَا صَعِقُ) وَالإِضَافَةِ (مَدِيْنَةُ رَسُوْلِ اللهِ) وَيَشُذُّ حَذْفُهَا فِيْ غَيْرِهِمَا (هٰذَا عَيُّوْقُ طَالِعًا). ٢– مُضَافٌ (ابْنُ عُمَرَ، مَجْلِسُ الأَمْنِ) وَحُكْمُهُ عَدَمُ حَذْفِ الإِضَافَةِ أَبَدًا حَتَّى فِيْ النِّدَاءِ (يَا ابْنَ عُمَرَ).',
    modelAnswerMalay:
      '«أَلْ» li-Lamh al-Asl masuk pada \'Alam manqul dari sifat (الحَارِثُ), masdar (الفَضْلُ), atau ism jins (النُّعْمَانُ) untuk menoleh pada makna asal; mengekalkan atau membuangnya tidaklah sama mutlak kerana ada «أَلْ» menandakan tafa\'ul makna asal.\n\'Alam bil-Ghalabah ada dua jenis: (1) Disertai «أَلْ» (المَدِيْنَةُ، الكِتَابُ، الصَّعِقُ) — wajib gugur «أَلْ» pada Nida\' dan Idafah, dan shadh jika gugur selainnya («هٰذَا عَيُّوْقُ طَالِعًا»); (2) Mudaf (ابْنُ عُمَرَ، مَجْلِسُ الأَمْنِ) — idafahnya wajib kekal selama-lamanya termasuk dalam seruan («يَا ابْنَ عُمَرَ»).',
    keyPoints: [
      '3 sumber \'Alam Manqul (Sifah, Masdar, Ism Jins) & pembetulan makna «سِيَّانِ»',
      '\'Alam bil-Ghalabah Muqtarin bi-Al: wajib hazaf dalam Nida\' & Idafah, shadh selainnya',
      '\'Alam bil-Ghalabah Mudaf: idafah tidak pernah gugur walau dalam Nida\'',
    ],
  },
  {
    id: 'nahu-ex-9-4',
    subjectId: 'nahu',
    lessonId: 9,
    questionNumber: 'Bab 09 · Tatbiq 1 (m.s. 185)',
    arabicQuestion:
      'بَيِّنْ نَوْعَ «أَلْ» فِيْمَا تَحْتَهُ خَطٌّ: ١– ﴿فَعَصَى فِرْعَوْنُ الرَّسُوْلَ﴾؛ ٢– ﴿وَخُلِقَ الإِنْسَانُ ضَعِيْفًا﴾؛ ٣– ﴿أَفَرَأَيْتُمُ اللَّاتَ وَالعُزَّى وَمَنَاةَ الثَّالِثَةَ الأُخْرَى﴾؛ ٤– ﴿وَجَعَلْنَا مِنَ المَاءِ كُلَّ شَيْءٍ حَيٍّ﴾؛ ٥– ﴿وَلَيْسَ الذَّكَرُ كَالأُنْثَى﴾؛ ٦– «الحَسَنُ وَالحُسَيْنُ سَيِّدَا شَبَابِ أَهْلِ الجَنَّةِ».',
    malayQuestion:
      'Nyatakan jenis «أَلْ» pada perkataan bergaris dalam enam ayat Tatbiq 1 (m.s. 185): الرَّسُوْلَ، الإِنْسَانُ، اللَّاتَ وَالعُزَّى، المَاءِ، الذَّكَرُ كَالأُنْثَى، dan الحَسَنُ وَالحُسَيْنُ.',
    modelAnswerArabic:
      '١– الرَّسُوْلَ: «أَلْ» لِلْعَهْدِ الذِّكْرِيِّ (لِتَقَدُّمِ ذِكْرِ «رَسُوْلًا» نَكِرَةً قَبْلَهَا).\n٢– الإِنْسَانُ: «أَلْ» الجِنْسِيَّةُ لِاسْتِغْرَاقِ أَفْرَادِ الجِنْسِ (يَصِحُّ مَوْضِعَهَا «كُلّ»).\n٣– اللَّاتَ وَالعُزَّى: «أَلْ» زَائِدَةٌ لَازِمَةٌ (لِأَنَّهُمَا عَلَمَانِ وُضِعَا مَقْرُوْنَيْنِ بِهَا)؛ أَمَّا «الثَّالِثَةَ الأُخْرَى» فَلِلتَّعْرِيْفِ العَهْدِيِّ/التَّعْيِيْنِيِّ.\n٤– المَاءِ: «أَلْ» الجِنْسِيَّةُ لِتَعْرِيْفِ الحَقِيْقَةِ وَالمَاهِيَّةِ.\n٥– الذَّكَرُ وَالأُنْثَى: «أَلْ» الجِنْسِيَّةُ لِتَعْرِيْفِ الحَقِيْقَةِ (أَوْ لِلْعَهْدِ الذِّكْرِيِّ لِذِكْرِ الأُنْثَى فِيْ الآيَةِ).\n٦– الحَسَنُ وَالحُسَيْنُ: «أَلْ» لِلَمْحِ الأَصْلِ (الصِّفَةِ) لِأَنَّهُمَا عَلَمَانِ مَنْقُوْلَانِ مِنَ الصِّفَةِ، و«الجَنَّةِ» لِلْعَهْدِ الذِّهْنِيِّ.',
    modelAnswerMalay:
      '(1) الرَّسُوْلَ: «أَلْ» \'Ahdiyyah Dhikriyyah (telah disebut «رَسُوْلًا» sebelumnya).\n(2) الإِنْسَانُ: «أَلْ» Jinsiyyah Istighraq al-Afrad (boleh diganti «كُلّ»).\n(3) اللَّاتَ وَالعُزَّى: «أَلْ» Zaidah Lazimah pada nama berhala.\n(4) المَاءِ: «أَلْ» Jinsiyyah li-Ta\'rif al-Haqiqah / al-Mahiyyah.\n(5) الذَّكَرُ كَالأُنْثَى: «أَلْ» Jinsiyyah li-Ta\'rif al-Haqiqah (juga boleh dianggap \'Ahd Dhikri jika merujuk nazar dalam ayat tersebut).\n(6) الحَسَنُ وَالحُسَيْنُ: «أَلْ» li-Lamh al-Asl (dipindahkan daripada sifat حَسَنٌ); الجَنَّةِ: \'Ahd Dhihni.',
    keyPoints: [
      'Membezakan \'Ahd Dhikri (الرَّسُوْلَ) daripada Istighraq (الإِنْسَانُ) dan Haqiqah (المَاءِ)',
      'Mengenal pasti Zaidah Lazimah pada nama berhala (اللَّاتَ وَالعُزَّى)',
      'Mengesan Lamh al-Asl pada \'Alam Manqul (الحَسَنُ وَالحُسَيْنُ)',
    ],
  },
  {
    id: 'nahu-ex-9-5',
    subjectId: 'nahu',
    lessonId: 9,
    questionNumber: 'Bab 09 · Tatbiq 2 (m.s. 185)',
    arabicQuestion:
      'بَيِّنْ نَوْعَ «أَلْ» فِيْ الكَلِمَاتِ التَّالِيَةِ: الكِتَابُ (لِكِتَابِ سِيْبَوَيْهِ) · المُصْحَفُ · الكَعْبَةُ · الهَرَمُ · المَنْصُوْرُ · المُعْتَزُّ · الحَارِثُ · الرَّشِيْدُ · الَّذِيْ · اللَّاتِيْ · النَّجْمُ (الثُّرَيَّا) · الفَضْلُ.',
    malayQuestion:
      'Klasifikasikan jenis «أَلْ» pada kesemua 12 perkataan dalam Tatbiq 2 (m.s. 185): الكِتَابُ، المُصْحَفُ، الكَعْبَةُ، الهَرَمُ، المَنْصُوْرُ، المُعْتَزُّ، الحَارِثُ، الرَّشِيْدُ، الَّذِيْ، اللَّاتِيْ، النَّجْمُ، dan الفَضْلُ.',
    modelAnswerArabic:
      '١– «أَلْ» لِلْغَلَبَةِ (عَلَمٌ بِالغَلَبَةِ): الكِتَابُ (عَلَمٌ عَلَى كِتَابِ سِيْبَوَيْهِ)، المُصْحَفُ (القُرْآنُ الكَرِيْمُ)، الكَعْبَةُ (البَيْتُ الحَرَامُ)، الهَرَمُ (الأَكْبَرُ بِمِصْرَ)، النَّجْمُ (كَوْكَبُ الثُّرَيَّا).\n٢– «أَلْ» لِلَمْحِ الأَصْلِ (عَلَمٌ مَنْقُوْلٌ): المَنْصُوْرُ، المُعْتَزُّ، الحَارِثُ، الرَّشِيْدُ (مَنْقُوْلَةٌ مِنْ صِفَاتٍ)، وَالفَضْلُ (مَنْقُوْلٌ مِنْ مَصْدَرٍ).\n٣– «أَلْ» زَائِدَةٌ لَازِمَةٌ: الَّذِيْ، اللَّاتِيْ (مِنَ الأَسْمَاءِ المَوْصُوْلَةِ الخَاصَّةِ عِنْدَ ابْنِ مَالِكٍ).',
    modelAnswerMalay:
      '(1) «أَلْ» lil-Ghalabah (\'Alam bil-Ghalabah): الكِتَابُ (Kitab Sibawayh), المُصْحَفُ (al-Quran), الكَعْبَةُ (Baitullah), الهَرَمُ (Piramid Agung Mesir), dan النَّجْمُ (bintang al-Thurayya).\n(2) «أَلْ» li-Lamh al-Asl (\'Alam Manqul): المَنْصُوْرُ، المُعْتَزُّ، الحَارِثُ، الرَّشِيْدُ (daripada kata sifat) dan الفَضْلُ (daripada masdar).\n(3) «أَلْ» Zaidah Lazimah: الَّذِيْ dan اللَّاتِيْ (Ism al-Mawsul khas menurut Ibnu Malik).',
    keyPoints: [
      '5 perkataan \'Alam bil-Ghalabah (الكِتَابُ، المُصْحَفُ، الكَعْبَةُ، الهَرَمُ، النَّجْمُ)',
      '5 perkataan Lamh al-Asl (المَنْصُوْرُ، المُعْتَزُّ، الحَارِثُ، الرَّشِيْدُ، الفَضْلُ)',
      '2 perkataan Zaidah Lazimah pada Mawsul khas (الَّذِيْ، اللَّاتِيْ)',
    ],
  },
];

export const NAHU_UNIT3_FLASHCARDS: Flashcard[] = [
  {
    id: 'nahu-fc-5-1',
    subjectId: 'nahu',
    lessonId: 5,
    frontArabic: 'النَّكِرَةُ وَالمَعْرِفَةُ السِّتَّةُ',
    frontHintMalay: 'Takrif Nakirah & 6 Jenis Ma\'rifah (m.s. 83–84)',
    backTitleMalay: 'Terima «أَلْ» Berkesan vs 6 Kategori Ma\'rifah',
    backExplanationMalay:
      'Nakirah menerima «أَلْ» dan terkesan dengannya (رَجُلٌ → الرَّجُلُ) atau menggantinya (ذُوْ). 6 Ma\'rifah: Damir, Isharah, \'Alam, Ber-Al, Mawsul, dan Mudaf kepada salah satu daripadanya.',
    dalilRef: 'نَكِرَةٌ قَابِلُ «أَلْ» مُؤَثِّرَا * أَوْ وَاقِعٌ مَوْقِعَ مَا قَدْ ذُكِرَا',
  },
  {
    id: 'nahu-fc-5-2',
    subjectId: 'nahu',
    lessonId: 5,
    frontArabic: '«نَا» vs «اليَاءُ» وَ«هُمْ»',
    frontHintMalay: 'Damir Kongsi Rafa\', Nasab & Jarr (m.s. 88–89)',
    backTitleMalay: 'Mengapa Hanya «نَا» Dikelaskan Kongsi Tiga Kedudukan?',
    backExplanationMalay:
      '«نَا» kekal muttasil dan satu makna (mutakallim) dalam rafa\', nasab, dan jarr (اعْرِفْ بِنَا فَإِنَّنَا نِلْنَا). «اليَاءُ» berbeza makna (mukhatabah rafa\' vs mutakallim nasab/jarr), dan «هُمْ» munfasil ketika rafa\'.',
    dalilRef: 'لِلرَّفْعِ وَالنَّصْبِ وَجَرٍّ «نَا» صَلَحْ * كَاعْرِفْ بِنَا فَإِنَّنَا نِلْنَا المِنَحْ',
  },
  {
    id: 'nahu-fc-5-3',
    subjectId: 'nahu',
    lessonId: 5,
    frontArabic: 'كَافْعَلْ أُوَافِقْ نَغْتَبِطْ إِذْ تُشْكَرُ',
    frontHintMalay: '4 Tempat Wajib Istitar Damir (m.s. 93–95)',
    backTitleMalay: 'Amar Mufrad + Mudari\' Hamzah, Nun & Ta\' Tunggal',
    backExplanationMalay:
      'Wajib tersembunyi (tidak boleh diganti isim zahir): (1) Amar tunggal (افْعَلْ: أَنْتَ), (2) Mudari\' Hamzah (أُوَافِقْ: أَنَا), (3) Mudari\' Nun (نَغْتَبِطْ: نَحْنُ), dan (4) Mudari\' Ta\' mukhatab tunggal (تُشْكَرُ: أَنْتَ).',
    dalilRef: 'وَمِنْ ضَمِيْرِ الرَّفْعِ مَا يَسْتَتِرُ * كَافْعَلْ أُوَافِقْ نَغْتَبِطْ إِذْ تُشْكَرُ',
  },
  {
    id: 'nahu-fc-5-4',
    subjectId: 'nahu',
    lessonId: 5,
    frontArabic: 'مَوَاضِعُ وَجُوْبِ الاِنْفِصَالِ الأَرْبَعَةُ',
    frontHintMalay: 'Bilakah Damir Wajib Terpisah (m.s. 98–99)?',
    backTitleMalay: 'Amil Terkemudian · Hasr · Sama Martabat · Kedua Lebih Ma\'rifah',
    backExplanationMalay:
      'Wajib infisal apabila: (1) amil di belakang (إِيَّاكَ نَعْبُدُ), (2) dibatasi إِلَّا/إِنَّمَا (إِلَّا إِيَّاهُ), (3) 2 damir sama martabat (أَعْطَيْتُكَ إِيَّاكَ), atau (4) damir kedua lebih ma\'rifah (أَعْطَيْتُهُ إِيَّاكَ).',
    dalilRef: '﴿إِيَّاكَ نَعْبُدُ﴾ ۞ ﴿أَلَّا تَعْبُدُوْا إِلَّا إِيَّاهُ﴾',
  },
  {
    id: 'nahu-fc-5-5',
    subjectId: 'nahu',
    lessonId: 5,
    frontArabic: 'سَلْنِيْهِ · كُنْتُهُ · خِلْتَنِيْهِ',
    frontHintMalay: '3 Tempat Harus Ittisal & Infisal (m.s. 99–101)',
    backTitleMalay: 'Harus Sambung atau Pisah (Khilaf Ibnu Malik vs Sibawayh)',
    backExplanationMalay:
      '(1) 2 damir bukan asal mubtada\'-khabar (سَلْنِيْهِ / سَلْنِيْ إِيَّاهُ); (2) khabar كَانَ (كُنْتُهُ / كُنْتَ إِيَّاهُ); (3) 2 damir asal mubtada\'-khabar (خِلْتَنِيْهِ / خِلْتَنِيْ إِيَّاهُ). Ibnu Malik pilih sambung; Sibawayh pilih pisah.',
    dalilRef: 'وَصِلْ أَوِ افْصِلْ هَاءَ سَلْنِيْهِ * وَمَا أَشْبَهَهُ فِيْ كُنْتُهُ الخُلْفُ انْتَمَى',
  },
  {
    id: 'nahu-fc-5-6',
    subjectId: 'nahu',
    lessonId: 5,
    frontArabic: 'أَحْكَامُ نُوْنِ الوِقَايَةِ',
    frontHintMalay: 'Fiil, Huruf Nasikh, Huruf Jarr & 3 Isim (m.s. 106–113)',
    backTitleMalay: 'Wajib · Kebiasaan Kekal · Kebiasaan Gugur · Sama Rata',
    backExplanationMalay:
      'Wajib: fiil, ism fi\'l, لَيْسَ, مِنْ/عَنْ. Kebiasaan kekal: لَيْتَنِيْ, لَدُنِّيْ, قَدْنِيْ, قَطْنِيْ. Kebiasaan gugur: لَعَلِّيْ. Sama rata: إِنَّ، أَنَّ، لٰكِنَّ، كَأَنَّ. Tertegah: huruf jarr lain & isim biasa.',
    dalilRef: 'وَ«لَيْتَنِيْ» فَشَا وَ«لَيْتِيْ» نَدَرَا * وَمَعَ «لَعَلَّ» اعْكِسْ وَكُنْ مُخَيَّرَا',
  },
  {
    id: 'nahu-fc-6-1',
    subjectId: 'nahu',
    lessonId: 6,
    frontArabic: 'الاِسْمُ · الكُنْيَةُ · اللَّقَبُ',
    frontHintMalay: 'Susunan Wajib Apabila Berhimpun (m.s. 120–122)',
    backTitleMalay: 'Laqab Wajib Selepas Isim; Kunyah Bebas Susunan',
    backExplanationMalay:
      'Laqab (زَيْنُ العَابِدِيْنَ) wajib di belakang Isim (عَلِيٌّ) kecuali jika lebih masyhur (المَسِيْحُ عِيْسَى). Kunyah (أَبُوْ عَلِيٍّ) bebas diletakkan sebelum atau selepas Isim dan Laqab.',
    dalilRef: 'وَاسْمًا أَتَى وَكُنْيَةً وَلَقَبَا * وَأَخِّرَنْ ذَا إِنْ سِوَاهُ صَحِبَا',
  },
  {
    id: 'nahu-fc-6-2',
    subjectId: 'nahu',
    lessonId: 6,
    frontArabic: 'سَعِيْدُ كُرْزٍ vs سَعِيْدٌ أَنْفُ النَّاقَةِ',
    frontHintMalay: 'Hukum I\'rab Isim & Laqab (m.s. 122–124)',
    backTitleMalay: 'Mufrad + Mufrad (Idafah) vs Ada Murakkab (Itba\' / Qat\')',
    backExplanationMalay:
      'Jika kedua-duanya mufrad: wajib Idafah di sisi Basrah (harus Itba\' di sisi Kufah). Jika salah satu/kedua-duanya Murakkab: haram Idafah, wajib pilih Itba\' (badal/\'atf bayan) atau Qat\' (rafa\'/nasab).',
    dalilRef: 'وَإِنْ يَكُوْنَا مُفْرَدَيْنِ فَأَضِفْ * حَتْمًا، وَإِلَّا أَتْبِعِ الَّذِيْ رَدِفْ',
  },
  {
    id: 'nahu-fc-6-3',
    subjectId: 'nahu',
    lessonId: 6,
    frontArabic: 'المُرْتَجَلُ vs المَنْقُوْلُ',
    frontHintMalay: 'Pembahagian \'Alam Mengikut Asal Peletakan (m.s. 124–125)',
    backTitleMalay: 'Dicipta Terus Sebagai Nama vs Dipindahkan',
    backExplanationMalay:
      'Murtajal tiada makna terdahulu (سُعَادُ، إِسْمَاعِيْلُ، طَنْطَا). Manqul dipindahkan daripada masdar (فَضْلٌ), isim jins (أَسَدٌ), wasf (مَحْمُوْدٌ), fiil (يَزِيْدُ), atau ayat (فَتَحَ اللهُ).',
    dalilRef: 'وَمِنْهُ مَنْقُوْلٌ كَفَضْلٍ وَأَسَدْ * وَذُوْ ارْتِجَالٍ كَسُعَادَ وَأُدَدْ',
  },
  {
    id: 'nahu-fc-6-4',
    subjectId: 'nahu',
    lessonId: 6,
    frontArabic: 'المُرَكَّبُ الإِسْنَادِيُّ · المَزْجِيُّ · الإِضَافِيُّ',
    frontHintMalay: 'Hukum I\'rab Tiga Jenis \'Alam Murakkab (m.s. 125–128)',
    backTitleMalay: 'Hikayah · Mabni Kasrah / Mamnu\' · Mudaf + Mudaf Ilayh',
    backExplanationMalay:
      'Isnadi (تَأَبَّطَ شَرًّا): Hikayah. Mazji berakhir وَيْهِ (سِيْبَوَيْهِ): Mabni Kasrah. Mazji lain (بَعْلَبَكُّ): mashhur Mamnu\' min al-Sarf. Idafi (أَبُوْ قُحَافَةَ): Mudaf ikut amil, Mudaf Ilayh majrur.',
    dalilRef: 'وَمَا بِمَزْجٍ رُكِّبَا * ذَا إِنْ بِغَيْرِ «وَيْهِ» تَمَّ أُعْرِبَا',
  },
  {
    id: 'nahu-fc-6-5',
    subjectId: 'nahu',
    lessonId: 6,
    frontArabic: 'عَلَمُ الشَّخْصِ vs عَلَمُ الجِنْسِ',
    frontHintMalay: 'Persamaan Lafaz & Perbezaan Makna (m.s. 128–130)',
    backTitleMalay: 'Sama Pada 5 Hukum Lafaz; Makna \'Alam Jins Umum',
    backExplanationMalay:
      '\'Alam Jins (أُسَامَةُ، ثُعَالَةُ، بَرَّةُ، فَجَارِ) menyamai \'Alam Shakhs pada lafaz (tiada idafah, tiada أَلْ, sah jadi mubtada\', sah ber-hal, tegah tanwin bila ada sebab kedua) tetapi maknanya umum seperti Nakirah.',
    dalilRef: 'وَوَضَعُوْا لِبَعْضِ الأَجْنَاسِ عَلَمْ * كَعَلَمِ الأَشْخَاصِ لَفْظًا، وَهُوَ عَمْ',
  },
  {
    id: 'nahu-fc-7-1',
    subjectId: 'nahu',
    lessonId: 7,
    frontArabic: 'ذَا · ذِيْ · ذِهْ · تِيْ · تَا',
    frontHintMalay: 'Ism Isharah Mufrad Muzakkar & 10 Lafaz Muannath (m.s. 133)',
    backTitleMalay: '1 Lafaz Muzakkar vs 10 Lafaz Muannath',
    backExplanationMalay:
      'Muzakkar: «ذَا» sahaja (hakiki atau hukmi seperti ﴿هٰذَا رَبِّيْ﴾). Muannath ada 10: ذِيْ، ذِهْ، ذِهِ (ikhtilas), ذِهِ (ishba\'), تِيْ، تَا، تِهْ، تِهِ (ikhtilas), تِهِ (ishba\'), dan ذَاتُ.',
    dalilRef: 'بِذَا لِمُفْرَدٍ مُذَكَّرٍ أَشِرْ * بِذِيْ، وَذِهْ تِيْ، تَا عَلَى الأُنْثَى اقْتَصِرْ',
  },
  {
    id: 'nahu-fc-7-2',
    subjectId: 'nahu',
    lessonId: 7,
    frontArabic: 'ذَانِ / ذَيْنِ · تَانِ / تَيْنِ',
    frontHintMalay: 'Ism Isharah Muthanna (m.s. 134)',
    backTitleMalay: 'Alif Ketika Rafa\'; Ya\' Ketika Nasab & Jarr',
    backExplanationMalay:
      'Muthanna Muzakkar: «ذَانِ» (rafa\') dan «ذَيْنِ» (nasab/jarr). Muthanna Muannath: «تَانِ» (rafa\') dan «تَيْنِ» (nasab/jarr). Tidak boleh masuk Lam al-Bu\'d (hanya ذَانِكَ / تَانِكَ).',
    dalilRef: 'وَذَانِ تَانِ، لِلْمُثَنَّى المُرْتَفِعْ * وَفِيْ سِوَاهُ ذَيْنِ تَيْنِ اذْكُرْ تُطِعْ',
  },
  {
    id: 'nahu-fc-7-3',
    subjectId: 'nahu',
    lessonId: 7,
    frontArabic: 'أُوْلَاءِ (المَدُّ) vs أُوْلَى (القَصْرُ)',
    frontHintMalay: 'Ism Isharah Jamak Mutlak (m.s. 134 & 136)',
    backTitleMalay: 'Dialek Hijaz (Mad) vs Tamim (Qasr)',
    backExplanationMalay:
      'Untuk semua jamak (muzakkar/muannath, berakal/kadangkala tidak berakal). «أُوْلَاءِ» (mad) bahasa ahli Hijaz dan bahasa al-Quran (﴿كُلُّ أُوْلٰئِكَ﴾); «أُوْلَى» (qasr) bahasa Tamim.',
    dalilRef: 'وَبِأُوْلَى أَشِرْ لِجَمْعٍ مُطْلَقَا * وَالمَدُّ أَوْلَى...',
  },
  {
    id: 'nahu-fc-7-4',
    subjectId: 'nahu',
    lessonId: 7,
    frontArabic: 'هٰذَاكَ · ذَانِكَ · أُوْلٰئِكَ',
    frontHintMalay: '3 Tempat Tertegah Lam al-Bu\'d (m.s. 135–136)',
    backTitleMalay: 'Wajib Kaf Sahaja Tanpa Lam al-Bu\'d',
    backExplanationMalay:
      'Lam al-Bu\'d tertegah dan wajib Kaf sahaja pada: (1) selepas Ha\' al-Tanbih (هٰذَاكَ — kerana Ha\' menunjukkan dekat, Lam menunjukkan jauh); (2) Muthanna (ذَانِكَ / تَانِكَ); dan (3) Jamak mamdud (أُوْلٰئِكَ).',
    dalilRef: 'بِالكَافِ حَرْفًا دُوْنَ لَامٍ أَوْ مَعَهْ * وَاللَّامُ إِنْ قَدَّمْتَ «هَا» مُمْتَنِعَةْ',
  },
  {
    id: 'nahu-fc-7-5',
    subjectId: 'nahu',
    lessonId: 7,
    frontArabic: 'هُنَا / هٰهُنَا vs هُنَاكَ / هُنَالِكَ / ثَمَّ',
    frontHintMalay: 'Ism Isharah Khusus Tempat (m.s. 137–138)',
    backTitleMalay: '2 Lafaz Tempat Dekat vs 5 Lafaz Tempat Jauh',
    backExplanationMalay:
      'Dekat: «هُنَا» dan «هٰهُنَا» (juga «هُنَّا»). Jauh (Ibnu Malik): «هُنَاكَ»، «هُنَالِكَ»، «هَنَّا / هِنَّا»، «ثَمَّ» (fathah Tha\' — boleh tambah Ta\' «ثَمَّتْ»)، dan «هَنَّتْ». Menurut Jumhur, «هُنَاكَ» untuk sederhana.',
    dalilRef: 'وَبِهُنَا أَوْ هٰهُنَا أَشِرْ إِلَى * دَانِيْ المَكَانِ وَبِهِ الكَافَ صِلَا...',
  },
  {
    id: 'nahu-fc-8-1',
    subjectId: 'nahu',
    lessonId: 8,
    frontArabic: 'المَوْصُوْلُ الحَرْفِيُّ (٥ أَحْرُفٍ)',
    frontHintMalay: 'Huruf Yang Ditakwilkan Menjadi Masdar (m.s. 140–144)',
    backTitleMalay: 'أَنْ · أَنَّ · كَيْ · مَا · لَوْ (Tiada \'A\'id)',
    backExplanationMalay:
      'Semua Mawsul Harfi ditakwilkan bersama ayat selepasnya menjadi Masdar dan TIDAK perlukan \'A\'id: «أَنْ» (fiil mutasarrif), «أَنَّ» (isim + khabar), «كَيْ» (mudari\' sahaja), «مَا» (zarfiyyah/ghayr zarfiyyah), dan «لَوْ» (selepas وَدَّ/أَحَبَّ).',
    dalilRef: 'وَعَلَامَةُ المَوْصُوْلِ الحَرْفِيِّ صِحَّةُ وُقُوْعِ المَصْدَرِ مَوْقِعَهُ',
  },
  {
    id: 'nahu-fc-8-2',
    subjectId: 'nahu',
    lessonId: 8,
    frontArabic: 'اللَّذَانِّ · اللَّتَانِّ · الأُلَى · اللَّذُوْنَ',
    frontHintMalay: 'Mawsul Ismi Khas & Dialek Suku Arab (m.s. 147–150)',
    backTitleMalay: 'Tasydid Nun Muthanna & Jamak Khas',
    backExplanationMalay:
      '8 Mawsul Khas: الَّذِيْ, الَّتِيْ, اللَّذَانِ, اللَّتَانِ, الأُلَى, الَّذِيْنَ, اللَّاتِيْ, اللَّائِيْ. Boleh tasydidkan Nun muthanna (اللَّذَانِّ / ذَانِّ) ganti Ya\'/Alif yang digugurkan; Hudhayl melafazkan «اللَّذُوْنَ» ketika rafa\'.',
    dalilRef: 'جَمْعُ الَّذِيْ الأُلَى الَّذِيْنَ مُطْلَقَا * وَبَعْضُهُمْ بِالوَاوِ رَفْعًا نَطَقَا',
  },
  {
    id: 'nahu-fc-8-3',
    subjectId: 'nahu',
    lessonId: 8,
    frontArabic: 'مَنْ · مَا · أَلْ · ذُوْ · ذَا · أَيٌّ',
    frontHintMalay: '6 Mawsul Mushtarak & Syarat Khasnya (m.s. 151–157)',
    backTitleMalay: 'Satu Lafaz Untuk Semua Jenis & Bilangan',
    backExplanationMalay:
      '«أَلْ» syaratnya sifat sarihah (ism fa\'il/maf\'ul). «ذُوْ» khusus Tayyi\' (masyhur mabni sukun Waw). «ذَا» mesti didahului مَا/مَنْ istifham, bukan mulghah (مَاذَا عِنْدَكَ؟) dan bukan isharah (مَنْ ذَا الشَّاعِرُ؟).',
    dalilRef: 'وَمَنْ وَمَا وَأَلْ تُسَاوِيْ مَا ذُكِرْ * وَهٰكَذَا «ذُوْ» عِنْدَ طَيِّئٍ شُهِرْ',
  },
  {
    id: 'nahu-fc-8-4',
    subjectId: 'nahu',
    lessonId: 8,
    frontArabic: 'أَحْوَالُ «أَيٌّ» المَوْصُوْلَةِ الأَرْبَعَةُ',
    frontHintMalay: 'Bilakah «أَيٌّ» Mabni Atas Dammah? (m.s. 157–159)',
    backTitleMalay: '3 Keadaan Mu\'rab vs 1 Keadaan Mabni Dammah',
    backExplanationMalay:
      '«أَيٌّ» hanya mabni atas dammah apabila (1) DI-IDAFAHKAN dan (2) DIGUGURKAN sadr silahnya serentak (﴿ثُمَّ لَنَنْزِعَنَّ مِنْ كُلِّ شِيْعَةٍ أَيُّهُمْ أَشَدُّ﴾). Dalam 3 keadaan lain ia mu\'rab dengan dammah, fathah, dan kasrah.',
    dalilRef: 'أَيٌّ كَمَا وَأُعْرِبَتْ مَا لَمْ تُضَفْ * وَصَدْرُ صِلَتِهَا ضَمِيْرٌ انْحَذَفْ',
  },
  {
    id: 'nahu-fc-8-5',
    subjectId: 'nahu',
    lessonId: 8,
    frontArabic: 'صِلَةُ الجُمْلَةِ وَشِبْهِ الجُمْلَةِ وَالعَائِدِ',
    frontHintMalay: '4 Syarat Jumlah Silah & Kesesuaian \'A\'id (m.s. 160–163)',
    backTitleMalay: 'Khabariyyah · Bebas Ta\'ajjub · Berdiri Sendiri · Tam',
    backExplanationMalay:
      'Jumlah silah mesti ada \'A\'id, bersifat khabariyyah (bukan perintah/harapan), tiada makna ta\'ajjub, dan tidak perlukan ayat sebelum. Zaraf & Jarr Majrur mesti *tam* (taqdir: اسْتَقَرَّ).',
    dalilRef: 'وَجُمْلَةٌ أَوْ شِبْهُهَا الَّذِيْ وُصِلْ * بِهِ كَمَنْ عِنْدِيَ الَّذِيْ ابْنُهُ كُفِلْ',
  },
  {
    id: 'nahu-fc-8-6',
    subjectId: 'nahu',
    lessonId: 8,
    frontArabic: 'حَذْفُ العَائِدِ (مَرْفُوْعٌ · مَنْصُوْبٌ · مَجْرُوْرٌ)',
    frontHintMalay: 'Ringkasan Syarat Menggugurkan Damir \'A\'id (m.s. 165–173)',
    backTitleMalay: 'Prinsip Asas: Baki Ayat Tidak Boleh Mengelirukan',
    backExplanationMalay:
      'Marfu\': hanya mubtada\' berkhabar mufrad (wajib pada لَا سِيَّمَا زَيْدٌ). Mansub: mesti muttasil + fiil/wasf tam (خَلَقْتُ وَحِيْدًا). Majrur: wasf beramal (أَنْتَ قَاضٍ) atau huruf jarr sama lafaz, makna & amil (مِمَّا تَشْرَبُوْنَ).',
    dalilRef: 'فِيْ عَائِدٍ مُتَّصِلٍ إِنِ انْتَصَبْ بِفِعْلٍ أَوْ وَصْفٍ * كَذَا الَّذِيْ جُرَّ بِمَا المَوْصُوْلُ جُرْ',
  },
  {
    id: 'nahu-fc-9-1',
    subjectId: 'nahu',
    lessonId: 9,
    frontArabic: 'خِلَافُ أَدَاةِ التَّعْرِيْفِ: الخَلِيْلُ وَسِيْبَوَيْهِ',
    frontHintMalay: 'Apakah Huruf Ta\'rif Sebenar pada «أَلْ»? (m.s. 176)',
    backTitleMalay: 'Kesemua «أَلْ» (Al-Khalil) vs «اللَّامُ» Sahaja (Sibawayh)',
    backExplanationMalay:
      'Al-Khalil berpendapat seluruh «أَلْ» ialah huruf ta\'rif dengan hamzah qat\' (diwasalkan dalam sambungan kerana kerap dipakai); Sibawayh berpendapat huruf «اللاَّم» sahaja dan hamzah ialah hamzah wasl pemboleh sebutan sukun.',
    dalilRef: '«أَلْ» حَرْفُ تَعْرِيْفٍ، أَوِ «اللَّامُ» فَقَطْ * فَنَمَطٌ عَرَّفْتَ قُلْ فِيْهِ: النَّمَطْ',
  },
  {
    id: 'nahu-fc-9-2',
    subjectId: 'nahu',
    lessonId: 9,
    frontArabic: '«أَلْ» المُعَرِّفَةُ: العَهْدِيَّةُ وَالجِنْسِيَّةُ',
    frontHintMalay: 'Tiga Jenis \'Ahdiyyah & Dua Jenis Jinsiyyah (m.s. 176–177)',
    backTitleMalay: 'Dhikri · Dhihni · Huduri & Istighraq vs Haqiqah',
    backExplanationMalay:
      '\'Ahdiyyah: Dhikri (telah disebut: فَعَصَى فِرْعَوْنُ الرَّسُوْلَ), Dhihni (diketahui minda), Huduri (hadir sekarang: اليَوْمَ بَرْدٌ). Jinsiyyah: Istighraq (sah diganti «كُلّ»: إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ) vs Haqiqah (tidak sah «كُلّ»: الحَدِيْدُ أَصْلَبُ مِنَ الذَّهَبِ).',
    dalilRef: '﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾ · ﴿فَعَصَى فِرْعَوْنُ الرَّسُوْلَ﴾',
  },
  {
    id: 'nahu-fc-9-3',
    subjectId: 'nahu',
    lessonId: 9,
    frontArabic: '«أَلْ» الزَّائِدَةُ اللَّازِمَةُ وَالاِضْطِرَارِيَّةُ',
    frontHintMalay: 'Lima Tempat Berlaku beserta Khilaf (m.s. 177–180)',
    backTitleMalay: 'Lazimah (3) vs Darurat Syair (2)',
    backExplanationMalay:
      'Lazimah: \'Alam asal (اللَّاتُ، العُزَّى، السَّمَوْأَلُ), kata «الآنَ», dan Mawsul khas (الَّذِيْ، اللَّاتِ). Ghayr Lazimah (darurat syair): pada \'Alam («بَنَاتِ الأَوْبَرِ» — khilaf al-Mubarrad) dan pada Tamyiz («طِبْتَ النَّفْسَ» — khilaf Basrah vs Kufah).',
    dalilRef: 'وَقَدْ تُزَادُ لَازِمًا كَاللَّاتِ * وَالآنَ، وَالَّذِيْنَ، ثُمَّ اللَّاتِ',
  },
  {
    id: 'nahu-fc-9-4',
    subjectId: 'nahu',
    lessonId: 9,
    frontArabic: '«أَلْ» لِلَمْحِ الأَصْلِ (لَمْحِ الصِّفَةِ)',
    frontHintMalay: 'Masuk Pada \'Alam Manqul dari Sifat, Masdar & Ism Jins (m.s. 180–182)',
    backTitleMalay: 'Tafa\'ul & Mengingati Makna Asal Nama',
    backExplanationMalay:
      'Masuk pada \'Alam yang dipindah dari Sifat (الحَارِثُ، المَنْصُوْرُ، الحَسَنُ), Masdar (الفَضْلُ), atau Ism Jins (النُّعْمَانُ). Jika mahu maksud asal (tafa\'ul) kekalkan «أَلْ»; jika hanya nama panggilan tinggalkan «أَلْ». Maka kedua-duanya tidak sama rata secara mutlak.',
    dalilRef: 'وَبَعْضُ الأَعْلَامِ عَلَيْهِ دَخَلَا * لِلَمْحِ مَا قَدْ كَانَ عَنْهُ نُقِلَا',
  },
  {
    id: 'nahu-fc-9-5',
    subjectId: 'nahu',
    lessonId: 9,
    frontArabic: 'العَلَمُ بِالغَلَبَةِ: المُقْتَرِنُ بِـ«أَلْ» وَالمُضَافُ',
    frontHintMalay: 'Perbezaan Hukum Hazaf ketika Nida\' & Idafah (m.s. 182–184)',
    backTitleMalay: '«أَلْ» Wajib Gugur vs Idafah Wajib Kekal',
    backExplanationMalay:
      '«أَلْ» Ghalabah (المَدِيْنَةُ، الكِتَابُ، الصَّعِقُ) WAJIB dibuang dalam Nida\' (يَا صَعِقُ) dan Idafah (مَدِيْنَةُ رَسُوْلِ اللهِ) — gugur tanpanya shadh (هٰذَا عَيُّوْقُ طَالِعًا). Mudaf Ghalabah (ابْنُ عُمَرَ، مَجْلِسُ الأَمْنِ) TIDAK pernah berpisah idafahnya walau ketika Nida\' (يَا ابْنَ عُمَرَ).',
    dalilRef: 'وَحَذْفَ «أَلْ» ذِيْ إِنْ تُنَادِ أَوْ تُضِفْ * أَوْجِبْ، وَفِيْ غَيْرِهِمَا قَدْ تَنْحَذِفْ',
  },
];

export const NAHU_UNIT3_QUIZZES: QuizQuestion[] = [
  {
    id: 'nahu-q-5-1',
    subjectId: 'nahu',
    lessonId: 5,
    questionMalay:
      'Mengapakah perkataan «عَبَّاسٌ» dan «حَسَنٌ» TIDAK dikira Nakirah walaupun menerima «أَلْ» (العَبَّاسُ، الحَسَنُ)?',
    questionArabic:
      'لِمَاذَا لَا تُعَدُّ كَلِمَتَا «عَبَّاسٍ» وَ«حَسَنٍ» نَكِرَتَيْنِ مَعَ قَبُوْلِهِمَا «أَلْ»؟',
    options: [
      'Kerana ia merupakan kata jamak taksir',
      'Kerana kemasukan «أَلْ» tidak memberi kesan ta\'rif (sudah Ma\'rifah sebelum dimasuki «أَلْ»)',
      'Kerana ia menempati kedudukan kata «ذُوْ»',
      'Kerana kedua-duanya adalah isim mawsul',
    ],
    correctIndex: 1,
    explanationMalay:
      'Syarat Nakirah ialah «أَلْ» memberi kesan menukar maknanya menjadi Ma\'rifah; عَبَّاسٌ dan حَسَنٌ sudah pun merupakan \'alam (Ma\'rifah) sebelum dimasuki «أَلْ».',
  },
  {
    id: 'nahu-q-5-2',
    subjectId: 'nahu',
    lessonId: 5,
    questionMalay:
      'Manakah antara ayat berikut yang mengandungi Damir Mustatir secara WAJIB?',
    questionArabic:
      'أَيُّ الجُمَلِ الآتِيَةِ فِيْهَا ضَمِيْرٌ مُسْتَتِرٌ وُجُوْبًا؟',
    options: [
      'مُحَمَّدٌ يَحْضُرُ الدَّرْسَ',
      'هِنْدٌ تَحْضُرُ الحَفْلَ',
      'عَلِيٌّ فَاهِمٌ الدَّرْسَ',
      'نُكْرِمُ الضَّيْفَ وَنَبَشُّ وَجْهَهُ',
    ],
    correctIndex: 3,
    explanationMalay:
      'Fiil mudari\' yang bermula dengan Nun («نُكْرِمُ»، taqdirnya نَحْنُ) ialah salah satu daripada 4 tempat Wajib al-Istitar, manakala يَحْضُرُ, تَحْضُرُ (gha\'ibah), dan فَاهِمٌ adalah Ja\'iz al-Istitar.',
  },
  {
    id: 'nahu-q-5-3',
    subjectId: 'nahu',
    lessonId: 5,
    questionMalay:
      'Dalam ayat «اجْتَهِدْ أَنْتَ», apakah kedudukan I\'rab perkataan «أَنْتَ»?',
    questionArabic:
      'مَا إِعْرَابُ «أَنْتَ» فِيْ قَوْلِنَا: «اجْتَهِدْ أَنْتَ»؟',
    options: [
      'Fa\'il bagi fiil amar اجْتَهِدْ',
      'Mubtada\' mu\'akhkhar',
      'Taukid lafzi kepada damir mustatir wajib (bukan fa\'il)',
      'Maf\'ul bih kepada fiil amar',
    ],
    correctIndex: 2,
    explanationMalay:
      'Fa\'il bagi fiil amar tunggal ialah damir mustatir wajib (أَنْتَ) yang tidak boleh digantikan; jika disebut munfasil «أَنْتَ» selepasnya, ia di-i\'rab-kan sebagai Taukid bagi damir mustatir tersebut.',
  },
  {
    id: 'nahu-q-5-4',
    subjectId: 'nahu',
    lessonId: 5,
    questionMalay:
      'Manakah antara contoh pertemuan dua damir berikut yang WAJIB dipisahkan (Infisal)?',
    questionArabic:
      'أَيُّ الأَمْثِلَةِ الآتِيَةِ يَجِبُ فِيْهِ انْفِصَالُ الضَّمِيْرِ الثَّانِيْ؟',
    options: [
      'الكِتَابُ أَعْطَيْتُكَهُ',
      'أَخِيْ سَأَلْتَنِيْ إِيَّاهُ',
      'الصَّدِيْقُ كُنْتُهُ',
      'الدِّرْهَمُ أَعْطَيْتُهُ إِيَّاكَ',
    ],
    correctIndex: 3,
    explanationMalay:
      'Dalam «أَعْطَيْتُهُ إِيَّاكَ», damir kedua (mukhatab) lebih ma\'rifah daripada damir pertama (gha\'ib), maka wajib memisahkan damir kedua. Sebaliknya كُنْتُهُ dan سَأَلْتَنِيْ إِيَّاهُ harus keduanya, dan أَعْطَيْتُكَهُ bersambung.',
  },
  {
    id: 'nahu-q-5-5',
    subjectId: 'nahu',
    lessonId: 5,
    questionMalay:
      'Antara huruf nasikh berikut, manakah yang KEBANYAKAN fasih menggugurkan Nun al-Wiqayah sebelum Ya\' al-Mutakallim?',
    questionArabic:
      'أَيُّ الحُرُوْفِ النَّاصِبَةِ الآتِيَةِ يَكْثُرُ فِيْهِ تَجْرِيْدُهُ مِنْ نُوْنِ الوِقَايَةِ قَبْلَ يَاءِ المُتَكَلِّمِ؟',
    options: [
      'لَيْتَ (لَيْتِيْ)',
      'لَعَلَّ (لَعَلِّيْ)',
      'مِنْ (مِنِيْ)',
      'لَيْسَ (لَيْسِيْ)',
    ],
    correctIndex: 1,
    explanationMalay:
      'Bagi «لَعَلَّ», kebiasaan yang fasih ialah menggugurkan Nun (لَعَلِّيْ أَبْلُغُ الأَسْبَابَ) berbeza dengan «لَيْتَ» yang kebiasaannya mengekalkan Nun (يَا لَيْتَنِيْ).',
  },
  {
    id: 'nahu-q-5-6',
    subjectId: 'nahu',
    lessonId: 5,
    questionMalay:
      'Apakah tiga kata nama (isim) yang menerima Nun al-Wiqayah secara fasih apabila disandarkan kepada Ya\' al-Mutakallim?',
    questionArabic:
      'مَا الأَسْمَاءُ الثَّلَاثَةُ الَّتِيْ تَدْخُلُهَا نُوْنُ الوِقَايَةِ قَبْلَ يَاءِ المُتَكَلِّمِ؟',
    options: [
      'لَدُنْ، قَدْ، وَقَطْ',
      'أَبٌ، أَخٌ، وَحَمٌ',
      'كِلَا، كِلْتَا، وَاثْنَانِ',
      'إِنَّ، أَنَّ، وَلٰكِنَّ',
    ],
    correctIndex: 0,
    explanationMalay:
      'Hanya tiga isim iaitu «لَدُنْ» (bermakna عِنْدَ), «قَدْ», dan «قَطْ» (bermakna حَسْبُ) menerima Nun al-Wiqayah dengan fasih (مِنْ لَدُنِّيْ، قَدْنِيْ، قَطْنِيْ), manakala menggugurkannya sedikit dan isim lain tertegah.',
  },
  {
    id: 'nahu-q-6-1',
    subjectId: 'nahu',
    lessonId: 6,
    questionMalay:
      'Apakah ciri utama yang membezakan al-\'Alam daripada kesemua jenis Ma\'rifah yang lain?',
    questionArabic:
      'مَا الفَرْقُ الجَوْهَرِيُّ بَيْنَ العَلَمِ وَبَقِيَّةِ المَعَارِفِ؟',
    options: [
      'Al-\'Alam sentiasa bermula dengan أَبٌ atau أُمٌّ',
      'Al-\'Alam menetapkan bendanya secara mutlak tanpa perlu qarinah luar',
      'Al-\'Alam sentiasa menerima huruf «أَلْ» untuk menjadi ma\'rifah',
      'Al-\'Alam hanya digunakan untuk nama tempat dan haiwan',
    ],
    correctIndex: 1,
    explanationMalay:
      'Ma\'rifah lain memerlukan qarinah (mutakallim, isyarat, silah, atau «أَلْ»), sedangkan al-\'Alam menetapkan perkara yang dinamainya dengan lafaz itu sendiri secara mutlak.',
  },
  {
    id: 'nahu-q-6-2',
    subjectId: 'nahu',
    lessonId: 6,
    questionMalay:
      'Antara susunan nama berikut, manakah yang SALAH menurut kaedah susunan Isim, Kunyah dan Laqab (kecuali laqab lebih masyhur)?',
    questionArabic:
      'أَيُّ التَّرَاكِيْبِ الآتِيَةِ مُخَالِفٌ لِلْقَاعِدَةِ الغَالِبَةِ فِيْ تَرْتِيْبِ الاِسْمِ وَاللَّقَبِ وَالكُنْيَةِ؟',
    options: [
      'أَبُوْ حَفْصٍ عُمَرُ',
      'عَلِيٌّ زَيْنُ العَابِدِيْنَ',
      'زَيْنُ العَابِدِيْنَ أَبُوْ عَلِيٍّ',
      'أَنْفُ النَّاقَةِ جَعْفَرٌ',
    ],
    correctIndex: 3,
    explanationMalay:
      'Laqab («أَنْفُ النَّاقَةِ») wajib dikemudiankan selepas Isim («جَعْفَرٌ أَنْفُ النَّاقَةِ»); mendahulukan Laqab atas Isim adalah jarang/menyalahi kaedah umum, sedangkan Kunyah bebas susunannya.',
  },
  {
    id: 'nahu-q-6-3',
    subjectId: 'nahu',
    lessonId: 6,
    questionMalay:
      'Apakah hukum I\'rab bagi «عَبْدُ اللهِ شَرِيْفٌ» atau «سَعِيْدٌ أَنْفُ النَّاقَةِ»?',
    questionArabic:
      'مَا حُكْمُ إِعْرَابِ اللَّقَبِ فِيْ قَوْلِنَا: «سَعِيْدٌ أَنْفُ النَّاقَةِ»؟',
    options: [
      'Wajib Idafah sahaja mengikut mazhab Basrah',
      'Harus Itba\' (badal/\'atf bayan) atau Qat\' kepada rafa\'/nasab, dan haram Idafah',
      'Wajib Mabni atas Fathah kedua-dua bahagiannya',
      'Di-i\'rab secara Hikayah dengan baris muqaddarah',
    ],
    correctIndex: 1,
    explanationMalay:
      'Oleh kerana Laqab («أَنْفُ النَّاقَةِ») berbentuk Murakkab Idafi bukan Mufrad, Idafah tertegah dan hanya harus Itba\' atau Qat\' (mengikut baris rafa\' atau nasab).',
  },
  {
    id: 'nahu-q-6-4',
    subjectId: 'nahu',
    lessonId: 6,
    questionMalay:
      'Apakah cara I\'rab yang paling MASHHUR bagi Murakkab Mazji yang tidak diakhiri dengan «وَيْهِ» seperti «بَعْلَبَكُّ» dan «حَضْرَمَوْتُ»?',
    questionArabic:
      'مَا الأَشْهَرُ فِيْ إِعْرَابِ المُرَكَّبِ المَزْجِيِّ غَيْرِ المَخْتُوْمِ بِـ«وَيْهِ» مِثْلُ: «بَعْلَبَكَّ» وَ«حَضْرَمَوْتَ»؟',
    options: [
      'Di-i\'rab sebagai Mamnu\' min al-Sarf (dammah ketika rafa\', fathah ketika nasab dan jarr)',
      'Mabni atas Kasrah dalam semua keadaan seperti سِيْبَوَيْهِ',
      'Di-i\'rab secara Hikayah dengan baris muqaddarah',
      'Bahagian pertama sentiasa majrur dan bahagian kedua ikut amil',
    ],
    correctIndex: 0,
    explanationMalay:
      'Menurut kaedah yang paling mashhur (dan bait Ibnu Malik «ذَا إِنْ بِغَيْرِ وَيْهِ تَمَّ أُعْرِبَا»), Murakkab Mazji tanpa وَيْهِ di-i\'rab sebagai Mamnu\' min al-Sarf (عَلَمِيَّة + تَرْكِيْب مَزْجِيّ).',
  },
  {
    id: 'nahu-q-6-5',
    subjectId: 'nahu',
    lessonId: 6,
    questionMalay:
      'Antara berikut, manakah hukum yang BENAR tentang \'Alam al-Jins seperti «أُسَامَةُ» (singa) dan «فَجَارِ» (kefasikan)?',
    questionArabic:
      'أَيُّ الأَحْكَامِ الآتِيَةِ صَحِيْحٌ فِيْ حَقِّ عَلَمِ الجِنْسِ مِثْلِ «أُسَامَةَ» وَ«ثُعَالَةَ»؟',
    options: [
      'Sah dimasukkan huruf «أَلْ» padanya seperti الأُسَامَةُ',
      'Sah di-idafah-kan seperti أُسَامَةُ الحَدِيْقَةِ',
      'Sama dengan \'Alam Shakhs pada hukum lafaz (tiada أَلْ dan tiada idafah), tetapi maknanya umum seperti Nakirah',
      'Tidak sah menjadi mubtada\' melainkan didahului oleh penafian atau istifham',
    ],
    correctIndex: 2,
    explanationMalay:
      '\'Alam Jins berkongsi hukum lafaz dengan \'Alam Shakhs (tidak menerima أَلْ, tidak di-idafah-kan, sah jadi mubtada\', sah ber-hal, dan mamnu\' min al-sarf jika ada sebab kedua), namun maknanya umum untuk semua individu dalam jenis itu.',
  },
  {
    id: 'nahu-q-7-1',
    subjectId: 'nahu',
    lessonId: 7,
    questionMalay:
      'Manakah antara lafaz berikut TIDAK termasuk dalam sepuluh lafaz Ism al-Isharah bagi Mufrad Muannath?',
    questionArabic:
      'أَيُّ الأَلْفَاظِ الآتِيَةِ لَيْسَ مِنْ أَلْفَاظِ الإِشَارَةِ لِلْمُفْرَدَةِ المُؤَنَّثَةِ؟',
    options: [
      'ذِيْ وَذِهْ',
      'تِيْ وَتَا',
      'ذَانِ وَتَانِ',
      'ذَاتُ وَتِهْ',
    ],
    correctIndex: 2,
    explanationMalay:
      '«ذَانِ» dan «تَانِ» ialah kata tunjuk bagi Muthanna (ganda dua) dalam keadaan rafa\', bukannya untuk Mufrad Muannath.',
  },
  {
    id: 'nahu-q-7-2',
    subjectId: 'nahu',
    lessonId: 7,
    questionMalay:
      'Apakah perbezaan penggunaan antara «أُوْلَاءِ» (dengan mad) dan «أُوْلَى» (dengan qasr) pada jamak?',
    questionArabic:
      'مَا الفَرْقُ بَيْنَ «أُوْلَاءِ» بِالمَدِّ وَ«أُوْلَى» بِالقَصْرِ فِيْ الإِشَارَةِ إِلَى الجَمْعِ؟',
    options: [
      'أُوْلَاءِ untuk muzakkar sahaja dan أُوْلَى untuk muannath sahaja',
      'أُوْلَاءِ dialek ahli Hijaz (lebih utama & digunakan dalam al-Quran), manakala أُوْلَى dialek Tamim',
      'أُوْلَاءِ untuk tempat dekat dan أُوْلَى untuk tempat jauh',
      'أُوْلَاءِ untuk manusia berakal dan أُوْلَى tertegah bagi al-Quran',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kedua-duanya menunjuk jamak secara mutlak; «أُوْلَاءِ» dengan mad ialah dialek ahli Hijaz yang turun dengannya al-Quran, sedangkan «أُوْلَى» dengan qasr ialah dialek kabilah Tamim.',
  },
  {
    id: 'nahu-q-7-3',
    subjectId: 'nahu',
    lessonId: 7,
    questionMalay:
      'Mengapakah tertegah menyebut «هٰذَالِكَ» (menggabungkan Ha\' al-Tanbih dan Lam al-Bu\'d) dan wajib menggunakan Kaf sahaja menjadi «هٰذَاكَ»?',
    questionArabic:
      'لِمَاذَا يَمْتَنِعُ الإِتْيَانُ بِاللَّامِ مَعَ الكَافِ إِذَا تَقَدَّمَتْ «هَا» التَّنْبِيْهُ كَـ«هٰذَاكَ»؟',
    options: [
      'Kerana Ha\' al-Tanbih menunjukkan dekat sedangkan Lam menunjukkan jauh, maka tidak boleh berhimpun',
      'Kerana Kaf al-Khitab tidak sah masuk selepas Lam al-Bu\'d',
      'Kerana Ha\' al-Tanbih ialah isim yang menjadi mubtada\'',
      'Kerana Ibnu Malik mensyaratkan Lam pada muthanna sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ha\' al-Tanbih memberi maksud dekat (qurb) manakala Lam al-Bu\'d menunjukkan jauh (bu\'d); oleh sebab berlawanan, keduanya tidak boleh berhimpun.',
  },
  {
    id: 'nahu-q-7-4',
    subjectId: 'nahu',
    lessonId: 7,
    questionMalay:
      'Dalam ayat ﴿فَذٰلِكُنَّ الَّذِيْ لُمْتُنَّنِيْ فِيْهِ﴾, apakah jenis Mushar Ilayh (yang ditunjuk) dan Mukhatab (yang diajak bercakap)?',
    questionArabic:
      'فِيْ قَوْلِهِ تَعَالَى: ﴿فَذٰلِكُنَّ الَّذِيْ لُمْتُنَّنِيْ فِيْهِ﴾، مَا نَوْعُ المُشَارِ إِلَيْهِ وَالمُخَاطَبِ؟',
    options: [
      'Mushar ilayh jamak muannath dan mukhatab mufrad muzakkar',
      'Mushar ilayh mufrad muzakkar dan mukhatab jamak muannath',
      'Mushar ilayh muthanna dan mukhatab jamak muzakkar',
      'Kedua-duanya adalah mufrad muannath',
    ],
    correctIndex: 1,
    explanationMalay:
      'Pangkalnya «ذَا» menunjuk kepada satu lelaki (Nabi Yusuf), manakala akhiran Kaf + Nun bertasydid («كُنَّ») menandakan pihak yang diajak bicara ialah jamak perempuan.',
  },
  {
    id: 'nahu-q-7-5',
    subjectId: 'nahu',
    lessonId: 7,
    questionMalay:
      'Pilih padanan Ism al-Isharah bagi tempat JAUH menurut Ibnu Malik serta cara I\'rabnya yang tepat:',
    questionArabic:
      'أَيُّ المَجْمُوْعَاتِ الآتِيَةِ تَتَضَمَّنُ أَسْمَاءَ الإِشَارَةِ لِلْمَكَانِ البَعِيْدِ عِنْدَ ابْنِ مَالِكٍ وَإِعْرَابَهَا الصَّحِيْحَ؟',
    options: [
      'هُنَا وَهٰهُنَا — keduanya mabni atas dammah pada mahall rafa\' fa\'il',
      'هُنَاكَ، هُنَالِكَ، هَنَّا، ثَمَّ، هَنَّتْ — di-i\'rab sebagai ism isharah & zaraf makan fi mahall nasb',
      'ثُمَّ وَهُنَا — keduanya huruf \'atf yang tiada mahall i\'rab',
      'ذٰلِكَ وَتِلْكَ — keduanya khusus untuk tempat sahaja',
    ],
    correctIndex: 1,
    explanationMalay:
      'Menurut Ibnu Malik ada 5 lafaz tempat jauh (هُنَاكَ، هُنَالِكَ، هَنَّا، ثَمَّ dengan fathah Tha\', dan هَنَّتْ) dan di-i\'rab sebagai ism isharah serta zaraf makan pada kedudukan nasab.',
  },
  {
    id: 'nahu-q-8-1',
    subjectId: 'nahu',
    lessonId: 8,
    questionMalay:
      'Antara berikut, manakah perbezaan utama antara Mawsul Harfi (أَنْ، أَنَّ، كَيْ، مَا، لَوْ) dengan Mawsul Ismi?',
    questionArabic:
      'مَا الفَرْقُ الجَوْهَرِيُّ بَيْنَ المَوْصُوْلِ الحَرْفِيِّ وَالمَوْصُوْلِ الاِسْمِيِّ؟',
    options: [
      'Mawsul Harfi ditakwilkan menjadi masdar dan tidak perlukan \'A\'id, manakala Mawsul Ismi wajib mempunyai \'A\'id',
      'Mawsul Harfi wajib mempunyai \'A\'id dan Mawsul Ismi tidak perlukan silah',
      'Mawsul Harfi hanya bersambung dengan isim dan tidak pernah dengan fiil',
      'Mawsul Ismi hanya ada lima perkataan sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Semua Mawsul Harfi ditakwilkan bersama silahnya menjadi satu masdar dan tidak memerlukan damir \'A\'id, sedangkan Mawsul Ismi memerlukan silah beserta damir \'A\'id.',
  },
  {
    id: 'nahu-q-8-2',
    subjectId: 'nahu',
    lessonId: 8,
    questionMalay:
      'Dalam ayat manakah kata «ذَا» memenuhi ketiga-tiga syarat sebagai Ism al-Mawsul?',
    questionArabic:
      'فِيْ أَيِّ جُمْلَةٍ مِمَّا يَأْتِيْ تُعْتَبَرُ «ذَا» اسْمًا مَوْصُوْلًا مُسْتَوْفِيَةً لِلشُّرُوْطِ الثَّلَاثَةِ؟',
    options: [
      'مَنْ ذَا الشَّاعِرُ؟',
      'مَاذَا الكِتَابُ الجَدِيْدُ؟',
      'مَاذَا أَنْفَقْتَهُ فِيْ الخَيْرِ؟ (عَلَى تَقْدِيْرِ: مَا الَّذِيْ أَنْفَقْتَهُ)',
      'هٰذَا الطَّالِبُ مُجْتَهِدٌ',
    ],
    correctIndex: 2,
    explanationMalay:
      '«ذَا» menjadi ism mawsul apabila didahului مَا atau مَنْ istifham, tidak digabungkan menjadi satu kata tanya (mulghah), dan selepasnya layak menjadi silah (bukan kata nama mufrad seperti الشَّاعِرُ yang menjadikan ذَا ism isharah).',
  },
  {
    id: 'nahu-q-8-3',
    subjectId: 'nahu',
    lessonId: 8,
    questionMalay:
      'Bilakah «أَيٌّ» Mawsulah dihukumkan MABNI atas Dammah menurut Ibnu Malik dan jumhur ulama?',
    questionArabic:
      'مَتَى تُبْنَى «أَيٌّ» المَوْصُوْلَةُ عَلَى الضَّمِّ عِنْدَ ابْنِ مَالِكٍ وَالجُمْهُوْرِ؟',
    options: [
      'Apabila ia tidak di-idafahkan dan disebut sadr silahnya',
      'Apabila ia di-idafahkan dan digugurkan sadr silahnya (مثل: ﴿أَيُّهُمْ أَشَدُّ﴾)',
      'Apabila ia berada pada permulaan ayat sebagai mubtada\' sahaja',
      'Apabila ia didahului huruf jarr مِنْ atau عَلَى sahaja',
    ],
    correctIndex: 1,
    explanationMalay:
      '«أَيٌّ» mu\'rab dalam 3 keadaan dan hanya mabni atas dammah dalam 1 keadaan: apabila di-idafahkan dan dibuang permulaan silahnya (mubtada\' mahdhuf).',
  },
  {
    id: 'nahu-q-8-4',
    subjectId: 'nahu',
    lessonId: 8,
    questionMalay:
      'Mengapakah TIDAK BOLEH menggugurkan damir \'A\'id dalam ayat «جَاءَ الَّذِيْ هُوَ أَخْلَاقُهُ عَالِيَةٌ» dan «جَاءَ الَّذِيْ أَكْرَمْتُهُ فِيْ دَارِهِ»?',
    questionArabic:
      'لِمَاذَا يَمْتَنِعُ حَذْفُ العَائِدِ فِيْ: «جَاءَ الَّذِيْ هُوَ أَخْلَاقُهُ عَالِيَةٌ» وَ«جَاءَ الَّذِيْ أَكْرَمْتُهُ فِيْ دَارِهِ»؟',
    options: [
      'Kerana mawsulnya menggunakan الَّذِيْ bukannya مَنْ',
      'Kerana baki ayat selepas digugurkan masih layak menjadi silah (ada damir lain), maka pendengar tidak tahu ada damir yang dibuang',
      'Kerana kata «أَكْرَمْتُ» ialah fiil naqis seperti كَانَ',
      'Kerana jumlah ismiyyah tidak boleh menjadi silah sama sekali',
    ],
    correctIndex: 1,
    explanationMalay:
      'Kaedah induk Hadhf al-\'A\'id melarang pembuangan apabila terdapat damir lain dalam silah (هُ dan هَا) yang menyebabkan baki ayat masih lengkap seolah tiada pengguguran berlaku.',
  },
  {
    id: 'nahu-q-8-5',
    subjectId: 'nahu',
    lessonId: 8,
    questionMalay:
      'Mengapakah harus menggugurkan \'A\'id yang majrur dalam ﴿وَيَشْرَبُ مِمَّا تَشْرَبُوْنَ﴾ tetapi HARAM dalam «مَرَرْتُ بِالَّذِيْ فَرِحْتُ بِهِ»?',
    questionArabic:
      'لِمَاذَا يَجُوْزُ حَذْفُ العَائِدِ المَجْرُوْرِ فِيْ ﴿وَيَشْرَبُ مِمَّا تَشْرَبُوْنَ﴾ وَيَمْتَنِعُ فِيْ «مَرَرْتُ بِالَّذِيْ فَرِحْتُ بِهِ»؟',
    options: [
      'Kerana pada ayat kedua huruf البَاء berbeza muta\'allaqnya (مَرَرْتُ berbanding فَرِحْتُ), sedangkan pada ayat al-Quran ia sepakat lafaz, makna, dan amilnya',
      'Kerana huruf مِنْ tidak sama dengan البَاء dalam semua keadaan',
      'Kerana dalam «مَرَرْتُ بِالَّذِيْ فَرِحْتُ بِهِ» mawsulnya tidak dijarrkan',
      'Kerana «فَرِحْتُ» ialah sifat yang bermakna masa lampau',
    ],
    correctIndex: 0,
    explanationMalay:
      'Untuk membuang \'A\'id majrur dengan huruf jarr, mawsul dan \'A\'id mesti dijarrkan oleh huruf yang sama lafaz, sama makna, DAN sama amil muta\'allaqnya (pada ayat al-Quran: يَشْرَبُ / تَشْرَبُوْنَ — sepakat ketiga-tiganya; pada ayat kedua: مَرَرْتُ berbeza dengan فَرِحْتُ).',
  },
  {
    id: 'nahu-q-8-6',
    subjectId: 'nahu',
    lessonId: 8,
    questionMalay:
      'Dalam firman Allah ﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾, bagaimanakah bentuk \'A\'id yang telah digugurkan dan apakah syarat keharusannya?',
    questionArabic:
      'فِيْ قَوْلِهِ تَعَالَى: ﴿فَاقْضِ مَا أَنْتَ قَاضٍ﴾، مَا نَوْعُ العَائِدِ المَحْذُوْفِ وَمَا شَرْطُ حَذْفِهِ؟',
    options: [
      '\'A\'id Marfu\' kerana menjadi fa\'il bagi قَاضٍ',
      '\'A\'id Majrur bil-Idafah (asalnya: قَاضِيْهِ) kerana mudaf ialah ism fa\'il yang beramal (bermakna sekarang/akan datang)',
      '\'A\'id Mansub oleh fiil أَنْتَ',
      '\'A\'id Majrur dengan huruf jarr مِنْ yang dibuang',
    ],
    correctIndex: 1,
    explanationMalay:
      'Asalnya ialah «مَا أَنْتَ قَاضِيْهِ»; damir «هـ» adalah \'A\'id majrur bil-Idafah kepada sifat beramal («قَاضٍ» — ism fa\'il bermakna sekarang/akan datang), maka harus digugurkan.',
  },
  {
    id: 'nahu-q-9-1',
    subjectId: 'nahu',
    lessonId: 9,
    questionMalay:
      'Apakah jenis «أَلْ» dalam ayat «الرَّجُلُ خَيْرٌ مِنَ المَرْأَةِ» dan firman Allah ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾?',
    questionArabic:
      'مَا نَوْعُ «أَلْ» فِيْ «الرَّجُلُ خَيْرٌ مِنَ المَرْأَةِ» وَفِيْ قَوْلِهِ تَعَالَى ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾؟',
    options: [
      'Kedua-duanya «أَلْ» \'Ahdiyyah Dhikriyyah',
      'Pertama Ta\'rif al-Haqiqah / al-Mahiyyah (tidak sah diganti «كُلّ»), kedua Istighraq Afrad al-Jins (sah diganti «كُلّ»)',
      'Pertama Istighraq Afrad al-Jins, kedua Zaidah Lazimah',
      'Pertama Lamh al-Asl, kedua \'Ahd Huduri',
    ],
    correctIndex: 1,
    explanationMalay:
      'Dalam «الرَّجُلُ خَيْرٌ مِنَ المَرْأَةِ», maksudnya ialah hakikat jenis lelaki secara umum tanpa merangkumi setiap individu (tidak sah diganti «كُلّ»), sedangkan ﴿إِنَّ الإِنْسَانَ لَفِيْ خُسْرٍ﴾ merangkumi setiap individu manusia («كُلَّ إِنْسَانٍ») lalu dinamakan Istighraq al-Jins.',
  },
  {
    id: 'nahu-q-9-2',
    subjectId: 'nahu',
    lessonId: 9,
    questionMalay:
      'Manakah antara pendapat berikut menerangkan khilaf antara Sibawayh dengan Al-Khalil bin Ahmad tentang huruf ta\'rif?',
    questionArabic:
      'مَا الفَرْقُ بَيْنَ مَذْهَبِ الخَلِيْلِ وَمَذْهَبِ سِيْبَوَيْهِ فِيْ أَدَاةِ التَّعْرِيْفِ «أَلْ»؟',
    options: [
      'Al-Khalil berkata alat ta\'rif ialah «اللاَّم» sahaja; Sibawayh berkata kesemua «أَلْ»',
      'Al-Khalil berkata kesemua «أَلْ» (hamzahnya hamzah qat\'); Sibawayh berkata huruf «اللاَّم» sahaja dan hamzahnya ialah hamzah wasl',
      'Kedua-duanya sepakat hamzahnya ialah hamzah wasl yang tidak memberi makna',
      'Al-Khalil berpendapat «أَلْ» sentiasa zaidah manakala Sibawayh kata ia untuk ghalabah',
    ],
    correctIndex: 1,
    explanationMalay:
      'Al-Khalil bin Ahmad berpendapat seluruh «أَلْ» ialah huruf ta\'rif dengan hamzah qat\' yang diwasalkan dalam bacaan sambung kerana kerap dipakai, manakala Sibawayh berkata huruf ta\'rif ialah «اللاَّم» sahaja dan hamzah ialah hamzah wasl bagi memudahkan sebutan huruf sukun.',
  },
  {
    id: 'nahu-q-9-3',
    subjectId: 'nahu',
    lessonId: 9,
    questionMalay:
      'Mengapakah mazhab Kufah tidak menganggap «أَلْ» dalam bait syair «وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو» sebagai zaidah?',
    questionArabic:
      'لِمَاذَا لَا يَعُدُّ الكُوْفِيُّوْنَ «أَلْ» فِيْ قَوْلِ الشَّاعِرِ «وَطِبْتَ النَّفْسَ يَا قَيْسُ عَنْ عَمْرٍو» زَائِدَةً؟',
    options: [
      'Kerana الكُوْفِيُّوْنَ mengharuskan tamyiz datang dalam bentuk ma\'rifah, maka «أَلْ» padanya adalah untuk ta\'rif (berbeza dengan Basrah yang mewajibkan tamyiz nakirah)',
      'Kerana «النَّفْسَ» ialah \'Alam bil-Ghalabah bagi seorang penyair',
      'Kerana tamyiz mesti di-idafahkan kepada kata selepasnya menurut Kufah',
      'Kerana «النَّفْسَ» dalam bait itu ialah fa\'il bukan tamyiz',
    ],
    correctIndex: 0,
    explanationMalay:
      'Ahli nahu Basrah mewajibkan tamyiz bersifat nakirah lalu menilai «أَلْ» pada «النَّفْسَ» sebagai zaidah darurat syair; sebaliknya ahli nahu Kufah mengharuskan tamyiz ma\'rifah, maka «أَلْ» padanya berfungsi sebagai alat ta\'rif.',
  },
  {
    id: 'nahu-q-9-4',
    subjectId: 'nahu',
    lessonId: 9,
    questionMalay:
      'Pilih susunan jenis «أَلْ» yang tepat bagi tiga perkataan berikut: «السَّمَوْأَلُ»، «النُّعْمَانُ»، dan «الصَّعِقُ».',
    questionArabic:
      'اخْتَرِ التَّرْتِيْبَ الصَّحِيْحَ لِنَوْعِ «أَلْ» فِيْ: «السَّمَوْأَلُ» وَ«النُّعْمَانُ» وَ«الصَّعِقُ».',
    options: [
      'Lamh al-Asl · Zaidah Lazimah · Jinsiyyah',
      'Zaidah Lazimah (\'Alam sejak asal) · Lamh al-Asl (dipindah dari nama darah) · \'Alam bil-Ghalabah',
      '\'Alam bil-Ghalabah · Zaidah Ghayr Lazimah · \'Ahd Dhikri',
      'Zaidah Darurat · \'Ahd Huduri · Lamh al-Asl',
    ],
    correctIndex: 1,
    explanationMalay:
      '«السَّمَوْأَلُ» ialah \'Alam yang sejak dicipta disertai «أَلْ» (Zaidah Lazimah); «النُّعْمَانُ» ialah \'Alam Manqul daripada kata nama darah (Lamh al-Asl); dan «الصَّعِقُ» ialah nama umum yang menguasai gelaran Khuwaylid bin Nufayl (\'Alam bil-Ghalabah).',
  },
  {
    id: 'nahu-q-9-5',
    subjectId: 'nahu',
    lessonId: 9,
    questionMalay:
      'Apakah hukum ungkapan «هٰذَا عَيُّوْقُ طَالِعًا» berbanding seruan «يَا نَابِغَةُ أَسْمِعْنَا شِعْرَكَ» dan «يَا ابْنَ عُمَرَ»?',
    questionArabic:
      'مَا حُكْمُ حَذْفِ «أَلْ» وَالإِضَافَةِ فِيْ: «هٰذَا عَيُّوْقُ طَالِعًا» وَ«يَا نَابِغَةُ» وَ«يَا ابْنَ عُمَرَ»؟',
    options: [
      'Ketiga-tiganya wajib membuang «أَلْ» dan wajib membuang idafah',
      '«عَيُّوْقُ» shadh kerana membuang «أَلْ» ghalabah tanpa nida\'/idafah; «يَا نَابِغَةُ» wajib membuang «أَلْ» kerana nida\'; «يَا ابْنَ عُمَرَ» wajib mengekalkan idafah',
      '«عَيُّوْقُ» harus membuang «أَلْ» secara qiyasi dan «يَا نَابِغَةُ» haram membuangnya',
      '«يَا ابْنَ عُمَرَ» sepatutnya dibuang idafahnya menjadi «يَا ابْنُ»',
    ],
    correctIndex: 1,
    explanationMalay:
      '«أَلْ» al-Ghalabah hanya wajib digugurkan ketika Nida\' («يَا نَابِغَةُ») atau Idafah («مَدِيْنَةَ رَسُوْلِ اللهِ»); membuangnya tanpa kedua-dua itu («هٰذَا عَيُّوْقُ طَالِعًا») adalah shadh. Sebaliknya idafah ghalabah tidak pernah digugurkan walau dalam seruan («يَا ابْنَ عُمَرَ»).',
  },
];
