import type {
  Flashcard,
  Lesson,
  QuizQuestion,
  TextbookExercise,
} from '../types/curriculum';
import { NAHU_BOOK_METADATA } from './nahuMetadata';

export const NAHU_UNIT2_LESSONS: Lesson[] = [
  {
    id: 3,
    subjectId: 'nahu',
    numberLabel: '03',
    arabicTitle: 'أَبْوَابُ الإِعْرَابِ بِالنِّيَابَةِ (١): الأَسْمَاءُ السِّتَّةُ وَالمُثَنَّى',
    malayTitle: 'Asma\' Sittah, Muthanna & Mulhaq Muthanna',
    category: 'irab_bina',
    pageRange: 'm.s. 43–55',
    pdfPages: 'hlm. 186–198 (PDF songsang)',
    startBookPage: 43,
    summaryMalay:
      'Menguasai bab pertama dan kedua daripada tujuh bab I\'rab bil-Niyabah: hukum I\'rab Asma\' al-Sittah dengan huruf (Waw, Alif, Ya\'), empat syarat umum dan dua syarat khusus (ذُوْ dan فَم), tiga dialek Arab (Itmam, Qasr, Naqs), serta takrif Muthanna, syaratnya, kata Mulhaq bil-Muthanna, hukum كِلَا dan كِلْتَا, dan dua dialek I\'rab Muthanna.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Unit 2 Kitab Taudhih al-Nahwi (m.s. 43–55): perbahasan terperinci mengenai al-Asma\' al-Sittah dan al-Muthanna serta al-Mulhaq bihi menurut Syarah Ibnu Aqil.',
    subtopics: [
      {
        titleArabic: 'الأَسْمَاءُ السِّتَّةُ وَإِعْرَابُهَا وَشُرُوْطُهَا',
        titleMalay: 'Al-Asma\' al-Sittah: I\'rab & 4+2 Syaratnya',
        bookPage: 43,
      },
      {
        titleArabic: 'اللُّغَاتُ الوَارِدَةُ فِي الأَسْمَاءِ السِّتَّةِ',
        titleMalay: '3 Bahasa dalam Asma\' Sittah: Itmam, Qasr & Naqs',
        bookPage: 47,
      },
      {
        titleArabic: 'المُثَنَّى وَتَعْرِيْفُهُ وَالمُلْحَقُ بِهِ',
        titleMalay: 'Al-Muthanna, Syarat & Mulhaq bil-Muthanna',
        bookPage: 51,
      },
      {
        titleArabic: 'كِلَا وَكِلْتَا وَإِعْرَابُ المُثَنَّى وَالمُلْحَقِ بِهِ',
        titleMalay: 'Kila, Kilta & 2 Bahasa I\'rab Muthanna',
        bookPage: 53,
      },
    ],
    sections: [
      {
        id: 'n3-asma-sittah',
        headingArabic: 'الأَسْمَاءُ السِّتَّةُ وَإِعْرَابُهَا وَشُرُوْطُهَا',
        headingMalay: '1. Al-Asma\' al-Sittah, Dua Mazhab I\'rab & Syarat-Syaratnya (m.s. 43–47)',
        arabicParagraphs: [
          'الأَسْمَاءُ السِّتَّةُ هِيَ: أَبٌ، وَأَخٌ، وَحَمٌ (أَقَارِبُ الزَّوْجِ أَوِ الزَّوْجَةِ)، وَهَنٌ (كَلِمَةٌ يُكْنَى بِهَا عَمَّا يُسْتَقْبَحُ ذِكْرُهُ أَوْ بِمَعْنَى شَيْءٍ)، وَفُوْهُ (أَيْ: فَمٌ بِدُوْنِ المِيْمِ)، وَذُوْ (بِمَعْنَى: صَاحِبٍ).',
          'وَهٰذِهِ الأَسْمَاءُ السِّتَّةُ تُرْفَعُ بِالوَاوِ، وَتُنْصَبُ بِالأَلِفِ، وَتُجَرُّ بِاليَاءِ، تَقُوْلُ: هٰذَا أَبُوْكَ — وَارْحَمْ أَبَاكَ — وَاسْتَمِعْ إِلَى نَصِيْحَةِ أَبِيْكَ. وَفِيْ إِعْرَابِهَا عَلَى تِلْكَ اللُّغَةِ مَذْهَبَانِ: المَشْهُوْرُ أَنَّهَا مُعْرَبَةٌ بِتِلْكَ الحُرُوْفِ نِيَابَةً عَنِ الحَرَكَاتِ الأَصْلِيَّةِ، وَالصَّحِيْحُ أَنَّهَا مُعْرَبَةٌ بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى الوَاوِ وَالأَلِفِ وَاليَاءِ.',
          'يُشْتَرَطُ لِإِعْرَابِ الأَسْمَاءِ السِّتَّةِ بِالحُرُوْفِ أَرْبَعَةُ شُرُوْطٍ عَامَّةٍ فِيْ جَمِيْعِهَا: ١– أَنْ تَكُوْنَ مُفْرَدَةً (فَلَوْ ثُنِّيَتْ أُعْرِبَتْ إِعْرَابَ المُثَنَّى كَـ«أَبَوَانِ»، وَلَوْ جُمِعَتْ أُعْرِبَتْ بِالحَرَكَاتِ الظَّاهِرَةِ كَـ«آبَاءٌ»). ٢– أَنْ تَكُوْنَ مُكَبَّرَةً (فَلَوْ صُغِّرَتْ أُعْرِبَتْ بِالحَرَكَاتِ الظَّاهِرَةِ كَـ«حَضَرَ أُبَيُّكَ وَأُخَيُّكَ»). ٣– أَنْ تَكُوْنَ مُضَافَةً (فَإِنْ لَمْ تُضَفْ أُعْرِبَتْ بِالحَرَكَاتِ الظَّاهِرَةِ كَـ«هٰذَا أَبٌ فَاضِلٌ»). ٤– أَنْ تَكُوْنَ إِضَافَتُهَا لِغَيْرِ يَاءِ المُتَكَلِّمِ (فَإِنْ أُضِيْفَتْ إِلَى يَاءِ المُتَكَلِّمِ أُعْرِبَتْ بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى مَا قَبْلَ اليَاءِ كَـ«أَبِيْ يُحِبُّ الضُّعَفَاءَ»).',
          'وَيُشْتَرَطُ خَاصًّا بِكَلِمَةِ «ذُوْ»: أَنْ تَكُوْنَ بِمَعْنَى صَاحِبٍ وَمُضَافَةً لِاسْمِ جِنْسٍ ظَاهِرٍ غَيْرِ صِفَةٍ (مِثْلُ: وَالِدِيْ ذُوْ فَضْلٍ كَبِيْرٍ، وَلَا يُقَالُ: ذُوْ قَائِمٍ). فَإِنْ كَانَتْ «ذُوْ» مَوْصُوْلَةً بِمَعْنَى الَّذِيْ (وَتُسَمَّى ذُو الطَّائِيَّةَ) فَهِيَ مَبْنِيَّةٌ وَيَلْزَمُ آخِرَهَا الوَاوُ رَفْعًا وَنَصْبًا وَجَرًّا، نَحْوُ: جَاءَنِيْ ذُوْ قَامَ. وَيُشْتَرَطُ خَاصًّا بِكَلِمَةِ «فَمٍ»: زَوَالُ المِيْمِ مِنْ آخِرِهَا (هٰذَا فُوْكَ، نَظِّفْ فَاكَ، عَلَى فِيْكَ)؛ فَإِنْ بَقِيَتِ المِيْمُ أُعْرِبَتْ بِالحَرَكَاتِ الظَّاهِرَةِ (هٰذَا فَمٌ، نَظِّفْ فَمَكَ، عَلَى فَمِكَ).',
        ],
        malayParagraphs: [
          'Al-Asma\' al-Sittah (enam kata nama khas) ialah: أَبٌ (bapa), أَخٌ (saudara lelaki), حَمٌ (keluarga mentua/ipar), هَنٌ (kata kiasan bagi sesuatu yang kurang manis disebut atau bermaksud sesuatu benda), فُوْهُ (mulut tanpa huruf mim), dan ذُوْ (yang bermaksud pemilik/empunya).',
          'Keenam-enam kata ini di-rafa\'-kan dengan Waw (أَبُوْكَ), di-nasab-kan dengan Alif (أَبَاكَ), dan di-jarr-kan dengan Ya\' (أَبِيْكَ). Terdapat dua mazhab ulama tentang cara I\'rabnya: pendapat mashhur mengatakan huruf-huruf tersebut menjadi pengganti (niyabah) kepada baris asal, manakala pendapat sahih pula menyatakan ia di-i\'rab-kan dengan baris muqaddarah (tersembunyi) di atas Waw, Alif, dan Ya\'.',
          'Untuk di-i\'rab-kan dengan huruf, kesemua Asma\' al-Sittah wajib memenuhi empat syarat umum: (1) Mufrad (tunggal — jika muthanna seperti أَبَوَانِ ia mengikut hukum Muthanna, dan jika jamak seperti آبَاءٌ ia menerima baris zahir); (2) Mukabbar (tidak ditasghirkan — jika أُبَيُّكَ maka baris zahir); (3) Mudaf (disandarkan — jika tanpa idafah seperti أَبٌ فَاضِلٌ maka baris zahir); dan (4) Idafahnya bukan kepada Ya\' al-Mutakallim (jika أَبِيْ, ia di-i\'rab-kan dengan baris muqaddarah sebelum Ya\').',
          'Selain itu terdapat dua syarat khusus: bagi «ذُوْ», ia mestilah bermakna «صَاحِب» dan disandarkan kepada kata nama jenis yang zahir bukan sifat (contoh: ذُوْ فَضْلٍ). Jika «ذُوْ» bermakna kata hubung «الَّذِيْ» (dinamakan Dhu al-Ta\'iyyah), hukumnya Mabni dengan mengekalkan Waw dalam semua keadaan. Bagi «فَم» pula, huruf Mim wajib digugurkan (فُوْكَ، فَاكَ، فِيْكَ); jika Mim dikekalkan, ia menerima baris zahir (فَمٌ، فَمَكَ، فَمِكَ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 43–47.',
      },
      {
        id: 'n3-lughat-sittah',
        headingArabic: 'اللُّغَاتُ الوَارِدَةُ فِي الأَسْمَاءِ السِّتَّةِ',
        headingMalay: '2. Tiga Dialek Arab dalam Asma\' al-Sittah: Itmam, Qasr & Naqs (m.s. 47–51)',
        arabicParagraphs: [
          'وَرَدَتْ عَنِ العَرَبِ فِيْ «أَبٍ» وَ«أَخٍ» وَ«حَمٍ» ثَلَاثُ لُغَاتٍ: الأُوْلَى الإِتْمَامُ (وَهُوَ الإِعْرَابُ بِالحُرُوْفِ: سَافَرَ أَبُوْكَ، أَكْرِمْ أَبَاكَ، أَعْطِفُ عَلَى أَبِيْكَ)، وَهِيَ أَشْهَرُهَا.',
          'وَاللُّغَةُ الثَّانِيَةُ القَصْرُ، وَهُوَ إِلْزَامُ آخِرِهَا الأَلِفَ فِيْ جَمِيْعِ الأَحْوَالِ كَالفَتَى، فَتُعْرَبُ بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى الأَلِفِ، تَقُوْلُ: سَافَرَ أَبَاكَ — وَاحْتَرِمْ أَبَاكَ — وَأُعْجِبْتُ بِأَبَاكَ. وَهِيَ أَقَلُّ شُهْرَةً مِنَ الإِتْمَامِ وَلٰكِنَّهَا أَشْهَرُ مِنَ النَّقْصِ.',
          'وَاللُّغَةُ الثَّالِثَةُ النَّقْصُ — أَيْ حَذْفُ الحَرْفِ الأَخِيْرِ — وَإِعْرَابُهَا بِالحَرَكَاتِ الظَّاهِرَةِ، تَقُوْلُ: هٰذَا أَبُكَ وَأَخُكَ وَحَمُكَ — وَاحْتَرِمْ أَبَكَ — وَاعْطِفْ عَلَى أَبِكَ؛ وَهِيَ لُغَةٌ نَادِرَةٌ فِيْ هٰذِهِ الثَّلَاثَةِ.',
          'أَمَّا «هَنٌ» فَفِيْهَا لُغَتَانِ: الإِتْمَامُ (هٰذَا هَنُوْ زَيْدٍ، وَهِيَ قَلِيْلَةٌ)، وَالنَّقْصُ بِحَذْفِ حَرْفِ العِلَّةِ وَاسْتِعْمَالِهَا عَلَى حَرْفَيْنِ (هٰذَا هَنُ زَيْدٍ، رَأَيْتُ هَنَهُ، إِلَى هَنِ زَيْدٍ)، وَالنَّقْصُ فِيْ «هَنٍ» أَحْسَنُ وَأَفْصَحُ مِنَ الإِتْمَامِ. وَأَمَّا «ذُوْ» بِمَعْنَى صَاحِبٍ وَ«فُوْهُ» بِدُوْنِ المِيْمِ فَلَيْسَ فِيْهِمَا إِلَّا لُغَةٌ وَاحِدَةٌ هِيَ الإِتْمَامُ.',
        ],
        malayParagraphs: [
          'Pada kata أَبٌ, أَخٌ, dan حَمٌ terdapat tiga dialek bahasa Arab: Pertama ialah Lughah al-Itmam (sempurna dengan huruf Waw, Alif, dan Ya\'), dan inilah dialek yang paling masyhur.',
          'Kedua ialah Lughah al-Qasr, iaitu mengekalkan huruf Alif pada akhir ketiga-tiga kata tersebut dalam semua kedudukan (seperti isim maqsur الفَتَى), lalu di-i\'rab-kan dengan baris muqaddarah di atas Alif: سَافَرَ أَبَاكَ (rafa\'), احْتَرِمْ أَبَاكَ (nasab), dan بِأَبَاكَ (jarr). Dialek ini kurang masyhur berbanding Itmam tetapi lebih masyhur daripada Naqs.',
          'Ketiga ialah Lughah al-Naqs, iaitu membuang huruf akhir (huruf ilat) dan meng-i\'rab-kannya dengan baris zahir secara langsung pada huruf sebelumnya: هٰذَا أَبُكَ (dammah), احْتَرِمْ أَبَكَ (fathah), dan عَلَى أَبِكَ (kasrah). Ia jarang digunakan bagi أَبٌ, أَخٌ, dan حَمٌ.',
          'Bagi kata هَنٌ pula terdapat dua dialek: Itmam (هَنُوْ — jarang) dan Naqs (هَنُ — membuang huruf ilat dan mengekalkannya dua huruf dengan baris zahir pada Nun), dan Naqs pada هَنٌ adalah lebih baik serta lebih fasih daripada Itmam. Manakala ذُوْ (bermakna pemilik) dan فُوْهُ (tanpa mim) hanya mempunyai satu dialek sahaja iaitu Itmam.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 47–51.',
      },
      {
        id: 'n3-muthanna',
        headingArabic: 'المُثَنَّى وَتَعْرِيْفُهُ وَشُرُوْطُهُ وَالمُلْحَقُ بِهِ',
        headingMalay: '3. Definisi Al-Muthanna, Syarat & Tiga Kategori Mulhaq Muthanna (m.s. 51–53)',
        arabicParagraphs: [
          'تَعْرِيْفُ المُثَنَّى: هُوَ اسْمٌ دَلَّ عَلَى اثْنَيْنِ أَوِ اثْنَتَيْنِ بِزِيَادَةٍ فِيْ آخِرِهِ (أَلِفٍ وَنُوْنٍ فِيْ الرَّفْعِ، وَيَاءٍ وَنُوْنٍ فِيْ النَّصْبِ وَالجَرِّ)، صَالِحٍ لِلتَّجْرِيْدِ (أَيْ إِسْقَاطِ الزِّيَادَةِ وَرُجُوْعِهِ إِلَى مُفْرَدِهِ) وَعَطْفِ مِثْلِهِ عَلَيْهِ، مِثْلُ: كِتَابَانِ (يَرْجِعُ إِلَى كِتَابٍ وَيُغْنِيْ عَنْ قَوْلِنَا: كِتَابٌ وَكِتَابٌ).',
          'وَيَخْرُجُ مِنَ التَّعْرِيْفِ مَا دَلَّ عَلَى اثْنَيْنِ بِدُوْنِ زِيَادَةٍ (نَحْوُ: زَوْجٍ، وَشَفْعٍ)، وَمَا لَا يَصْلُحُ لِلتَّجْرِيْدِ لِأَنَّهُ لَا مُفْرَدَ لَهُ (نَحْوُ: اثْنَانِ وَاثْنَتَانِ وَكِلَا وَكِلْتَا)، وَمَا صَلُحَ لِلتَّجْرِيْدِ وَلٰكِنْ يُعْطَفُ غَيْرُهُ عَلَيْهِ لَا مِثْلُهُ كَمَا ثُنِّيَ بِالتَّغْلِيْبِ (نَحْوُ: القَمَرَيْنِ لِلْقَمَرِ وَالشَّمْسِ، وَالأَبَوَيْنِ لِلْأَبِ وَالأُمِّ، وَالعُمَرَيْنِ لِعُمَرَ وَعَمْرٍو — أَوْ أَبِيْ بَكْرٍ وَعُمَرَ).',
          'أَمَّا المُلْحَقُ بِالمُثَنَّى: فَهُوَ كُلُّ مَا لَا يَصْدُقُ عَلَيْهِ حَدُّ المُثَنَّى مِمَّا دَلَّ عَلَى اثْنَيْنِ بِزِيَادَةٍ أَوْ شِبْهِهَا، وَيَشْمَلُ ثَلَاثَةَ أَنْوَاعٍ: ١– كِلَا، وَكِلْتَا، وَاثْنَانِ، وَاثْنَتَانِ (لِأَنَّهُ لَا مُفْرَدَ لَهَا). ٢– المُثَنَّى بِالتَّغْلِيْبِ، كَالقَمَرَيْنِ، وَالأَبَوَيْنِ. ٣– مَا سُمِّيَ بِالمُثَنَّى مِنْ أَعْلَامِ الأَشْخَاصِ وَالبُلْدَانِ، مِثْلُ: حَسَنَيْنِ، وَمُحَمَّدَيْنِ، وَزَيْدَانَ، وَسَالِمَانَ، وَبَدْرَانَ.',
        ],
        malayParagraphs: [
          'Al-Muthanna ialah kata nama yang menunjukkan bilangan dua (lelaki atau perempuan) melalui penambahan di akhirnya (Alif + Nun ketika rafa\', dan Ya\' + Nun ketika nasab serta jarr), yang sah digugurkan tambahan itu untuk kembali kepada kata tunggalnya (tajrid) serta sah menggabungkan kata yang seumpama dengannya (dengan kata hubung «و»), seperti كِتَابَانِ (asalnya كِتَابٌ, menggantikan كِتَابٌ وَكِتَابٌ).',
          'Berdasarkan takrif ini, terkeluar daripada Muthanna hakiki beberapa kumpulan kata: (a) Kata yang bermakna dua tanpa huruf tambahan, seperti زَوْجٌ dan شَفْعٌ; (b) Kata yang tidak sah ditanggalkan tambahannya kerana tiada bentuk tunggal, seperti اثْنَانِ, اثْنَتَانِ, كِلَا dan كِلْتَا (tidak boleh disebut اثْنٌ atau كِلٌّ); dan (c) Kata yang sah ditanggalkan tambahannya tetapi yang digabungkan bukan kata serupa melainkan berbeza (Taghlib), seperti القَمَرَيْنِ (bulan + matahari) dan الأَبَوَيْنِ (bapa + ibu).',
          'Oleh itu, apa sahaja yang tidak menepati syarat penuh takrif Muthanna tetapi di-i\'rab-kan seperti Muthanna dinamakan al-Mulhaq bil-Muthanna, meliputi tiga kelompok: (1) كِلَا, كِلْتَا, اثْنَانِ, dan اثْنَتَانِ; (2) Muthanna secara Taghlib seperti القَمَرَيْنِ dan الأَبَوَيْنِ; serta (3) Kata nama khas yang berasal daripada bentuk muthanna seperti حَسَنَيْنِ, زَيْدَان, dan سَالِمَان (nota pengarang m.s. 53: dalam urusan rasmi moden lebih baik mengekalkan Alif seperti زَيْدَان agar nama individu tidak berubah-ubah).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 51–53.',
      },
      {
        id: 'n3-kila-irab',
        headingArabic: 'كِلَا وَكِلْتَا وَإِعْرَابُ المُثَنَّى وَالمُلْحَقِ بِهِ',
        headingMalay: '4. Hukum Kila & Kilta serta Dua Dialek I\'rab Muthanna (m.s. 53–55)',
        arabicParagraphs: [
          'يُشْتَرَطُ لِإِلْحَاقِ «كِلَا» وَ«كِلْتَا» بِالمُثَنَّى فِيْ إِعْرَابِهِ: أَنْ تُضَافَا إِلَى ضَمِيْرٍ، مِثْلُ: نَجَحَ الطَّالِبَانِ كِلَاهُمَا، وَالفَتَاتَانِ كِلْتَاهُمَا، وَأَكْرَمْتُ الطَّالِبَيْنِ كِلَيْهِمَا، وَالسَّيِّدَتَيْنِ كِلْتَيْهِمَا. فَإِذَا أُضِيْفَتَا إِلَى اسْمٍ ظَاهِرٍ لَزِمَتْهُمَا الأَلِفُ فِيْ جَمِيْعِ الأَحْوَالِ وَأُعْرِبَتَا بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى الأَلِفِ كَالمَقْصُوْرِ، مِثْلُ: حَضَرَ كِلَا الرَّجُلَيْنِ، وَسَلَّمْتُ عَلَى كِلَا الرَّجُلَيْنِ، وَقَوْلِهِ تَعَالَى: ﴿كِلْتَا الجَنَّتَيْنِ آتَتْ أُكُلَهَا﴾. أَمَّا «اثْنَانِ» و«اثْنَتَانِ» فَمُلْحَقَانِ بِالمُثَنَّى مُطْلَقًا بِدُوْنِ شَرْطٍ.',
          'يُعْرَبُ المُثَنَّى وَالمُلْحَقُ بِهِ فِيْ اللُّغَةِ المَشْهُوْرَةِ: بِالأَلِفِ رَفْعًا، وَبِاليَاءِ المَفْتُوْحِ مَا قَبْلَهَا المَكْسُوْرِ مَا بَعْدَهَا نَصْبًا وَجَرًّا (مِثْلُ: جَاءَ الصَّدِيْقَانِ، صَافَحْتُ الصَّدِيْقَيْنِ، سَلَّمْتُ عَلَى الصَّدِيْقَيْنِ). وَالمَشْهُوْرُ أَنَّ الأَلِفَ نَائِبَةٌ عَنِ الضَّمَّةِ وَاليَاءَ نَائِبَةٌ عَنِ الفَتْحَةِ وَالكَسْرَةِ، وَالصَّحِيْحُ أَنَّ الإِعْرَابَ بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى الأَلِفِ وَاليَاءِ.',
          'وَهُنَاكَ لُغَةٌ قَلِيْلَةٌ (لُغَةُ بَنِي الحَارِثِ وَكِنَانَةَ) وَهِيَ إِلْزَامُ المُثَنَّى وَالمُلْحَقِ بِهِ الأَلِفَ فِيْ جَمِيْعِ الأَحْوَالِ فَيُعْرَبُ بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى الأَلِفِ كَالمَقْصُوْرِ (هٰذَانِ كِتَابَانِ، اشْتَرَيْتُ كِتَابَانِ، نَظَرْتُ إِلَى كِتَابَانِ)، وَعَلَيْهَا خُرِّجَ قَوْلُهُ تَعَالَى: ﴿إِنَّ هٰذَانِ لَسَاحِرَانِ﴾ وَالحَدِيْثُ: «لَا وِتْرَانِ فِيْ لَيْلَةٍ».',
          'وَتَمْتَازُ يَاءُ المُثَنَّى بِأَنَّهَا مَفْتُوْحٌ مَا قَبْلَهَا مَكْسُوْرٌ مَا بَعْدَهَا (شَاهَدْتُ المُسَافِرَيْنِ)، بِخِلَافِ يَاءِ جَمْعِ المُذَكَّرِ السَّالِمِ فَإِنَّهَا مَكْسُوْرٌ مَا قَبْلَهَا مَفْتُوْحٌ مَا بَعْدَهَا (شَاهَدْتُ المُسَافِرِيْنَ).',
        ],
        malayParagraphs: [
          'Syarat bagi «كِلَا» dan «كِلْتَا» untuk mengikut I\'rab Muthanna ialah keduanya wajib disandarkan kepada kata ganti (damir), seperti الطَّالِبَانِ كِلَاهُمَا dan الطَّالِبَيْنِ كِلَيْهِمَا. Jika keduanya disandarkan kepada isim zahir, Alif kekal wajib digunakan dalam semua keadaan dan di-i\'rab-kan dengan baris muqaddarah di atas Alif seperti isim maqsur: حَضَرَ كِلَا الرَّجُلَيْنِ, عَلَى كِلَا الرَّجُلَيْنِ, dan firman Allah: كِلْتَا الجَنَّتَيْنِ آتَتْ أُكُلَهَا. Sebaliknya, «اثْنَانِ» dan «اثْنَتَانِ» sentiasa menjadi Mulhaq bil-Muthanna secara mutlak tanpa sebarang syarat.',
          'Dalam dialek Arab yang masyhur, Muthanna dan Mulhaqnya di-rafa\'-kan dengan Alif serta di-nasab-kan dan di-jarr-kan dengan Ya\' yang berbaris fathah sebelumnya dan kasrah selepasnya. Mengikut pandangan masyhur, Alif dan Ya\' menjadi huruf pengganti (niyabah) kepada tanda asal, manakala pandangan sahih menganggapnya baris muqaddarah di atas Alif dan Ya\'.',
          'Terdapat juga satu dialek yang lebih jarang (dialek Bani al-Harith dan Kinanah) iaitu mengekalkan Alif dalam semua keadaan rafa\', nasab dan jarr lalu di-i\'rab-kan dengan baris muqaddarah di atas Alif seperti isim maqsur. Atas dialek inilah ditakwilkan ayat al-Quran «إِنَّ هٰذَانِ لَسَاحِرَانِ» dan sabda Nabi SAW «لَا وِتْرَانِ فِيْ لَيْلَةٍ».',
          'Perbezaan penting bacaan: Ya\' pada Muthanna berbaris fathah sebelumnya dan kasrah pada Nun selepasnya (المُسَافِرَيْنِ — dua orang musafir), sedangkan Ya\' pada Jam\' Mudhakkar Salim berbaris kasrah sebelumnya dan fathah pada Nun selepasnya (المُسَافِرِيْنَ — sekumpulan musafir).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 53–55.',
      },
    ],
    evidences: [
      {
        id: 'n3-alf-1',
        type: 'alfiyah',
        arabicText:
          'وَارْفَعْ بِوَاوٍ وَانْصِبَنَّ بِالأَلِفْ * وَاجْرُرْ بِيَاءٍ مَا مِنَ الأَسْمَا أُضِفْ\nوَشَرْطُ ذَا الإِعْرَابِ أَنْ يُضَفْنَ لَا * لِلْيَا كَجَا أَخُوْ أَبِيْكَ ذَا اعْتِلَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٤٤ وَ ٤٥',
        sourceMalay: 'Alfiyah Ibnu Malik · I\'rab & Syarat Asma\' Sittah (m.s. 44–45)',
        malayTranslation:
          'Rafa\'kan dengan Waw, nasabkan dengan Alif, dan jarrkan dengan Ya\' enam kata nama yang disifatkan itu. Syarat I\'rab ini ialah hendaklah ia di-idafah-kan bukan kepada Ya\' al-Mutakallim, seperti: Telah datang saudara lelaki bapamu yang memiliki kemuliaan.',
        takeawayMalay:
          'Merangkum tanda huruf Asma\' Sittah serta keempat-empat syarat umum sekaligus (dua secara jelas: idafah dan bukan kepada Ya\'; dua secara tersirat melalui contoh dan dhamir: mufrad dan mukabbar).',
      },
      {
        id: 'n3-alf-2',
        type: 'alfiyah',
        arabicText:
          'مِنْ ذَاكَ ذُوْ — إِنْ صُحْبَةً أَبَانَا * وَالفَمُ حَيْثُ المِيْمُ مِنْهُ بَانَا\nأَبٌ أَخٌ حَمٌ كَذَاكَ وَهَنُ * وَالنَّقْصُ فِيْ هٰذَا الأَخِيْرِ أَحْسَنُ\nوَفِيْ أَبٍ وَتَالِيَيْهِ يَنْدُرُ * وَقَصْرُهَا مِنْ نَقْصِهِنَّ أَشْهَرُ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٤٧ وَ ٥٠',
        sourceMalay: 'Alfiyah Ibnu Malik · Syarat Khas & 3 Bahasa (m.s. 47 & 50)',
        malayTranslation:
          'Antaranya ialah ذُوْ jika ia menunjukkan makna pemilik, dan الفَمُ apabila huruf Mim terpisah daripadanya. Pada أَبٌ, أَخٌ, حَمٌ demikian juga هَنٌ — dan dialek Naqs pada kata terakhir (هَنٌ) adalah lebih elok; sedangkan pada أَبٌ dan dua kata berikutnya (أَخٌ, حَمٌ), Naqs jarang berlaku dan Qasr lebih masyhur daripada Naqs.',
        takeawayMalay:
          'Menetapkan syarat khusus bagi ذُوْ dan فَم serta membezakan kedudukan dialek Itmam, Qasr, dan Naqs pada setiap kata.',
      },
      {
        id: 'n3-syahid-1',
        type: 'syahid',
        arabicText:
          'فَإِمَّا كِرَامٌ مُوْسِرُوْنَ لَقِيْتُهُمْ * فَحَسْبِيَ مِنْ ذُوْ عِنْدَهُمْ مَا كَفَانِيَا',
        sourceArabic: 'شَاهِدُ ذُو الطَّائِيَّةِ — م.س. ٤٦',
        sourceMalay: 'Syahid Syair Arab · Dhu al-Ta\'iyyah Mabni (m.s. 46)',
        malayTranslation:
          'Jika aku menemui golongan pemurah yang berkemampuan, maka cukuplah bagiku daripada apa yang ada di sisi mereka sekadar yang mencukupkanku.',
        takeawayMalay:
          'Bukti «ذُوْ» bermakna «الَّذِيْ» (Isim Mawsul di sisi kabilah Tayyi\') kekal mabni dengan Waw meskipun didahului huruf jarr «مِنْ».',
      },
      {
        id: 'n3-syahid-2',
        type: 'syahid',
        arabicText:
          'إِنَّ أَبَاهَا وَأَبَا أَبَاهَا * قَدْ بَلَغَا فِيْ المَجْدِ غَايَتَاهَا',
        sourceArabic: 'شَاهِدُ لُغَةِ القَصْرِ — م.س. ٤٨',
        sourceMalay: 'Syahid Syair Arab · Lughah al-Qasr & Ilzam al-Alif (m.s. 48)',
        malayTranslation:
          'Sesungguhnya bapanya dan datuknya (bapa kepada bapanya) telah mencapai kemuncak kemuliaan dan kemurahan.',
        takeawayMalay:
          'Menghimpunkan dua syahid: (1) «أَبَا» kekal ber-Alif pada kedudukan jarr idafah (أَبَا أَبَاهَا) mengikut dialek Qasr; (2) «غَايَتَاهَا» kekal ber-Alif ketika nasab sebagai maf\'ul bih mengikut dialek Bani al-Harith pada Muthanna.',
      },
      {
        id: 'n3-syahid-3',
        type: 'syahid',
        arabicText:
          'بِأَبِهِ اقْتَدَى عَدِيٌّ فِيْ الكَرَمْ * وَمَنْ يُشَابِهْ أَبَهُ فَمَا ظَلَمْ',
        sourceArabic: 'رُؤْبَةُ بْنُ العَجَّاجِ — م.س. ٤٨',
        sourceMalay: 'Syahid Ru\'bah bin al-\'Ajjaj · Lughah al-Naqs (m.s. 48)',
        malayTranslation:
          'Adi (bin Hatim al-Ta\'i) meneladani bapanya dalam sifat pemurah; dan sesiapa yang menyerupai bapanya maka dia tidak menzalimi (sesiapa pun).',
        takeawayMalay:
          'Bukti penggunaan dialek Naqs pada «بِأَبِهِ» (majrur dengan kasrah zahir) dan «أَبَهُ» (mansub dengan fathah zahir) selepas huruf ilat dibuang.',
      },
      {
        id: 'n3-alf-3',
        type: 'alfiyah',
        arabicText:
          'بِالأَلِفِ ارْفَعِ المُثَنَّى وَكِلَا * إِذَا بِمُضْمَرٍ مُضَافًا وُصِلَا\nكِلْتَا، كَذَاكَ اثْنَانِ وَاثْنَتَانِ * كَابْنَيْنِ وَابْنَتَيْنِ يَجْرِيَانِ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٥٥',
        sourceMalay: 'Alfiyah Ibnu Malik · I\'rab Muthanna & Mulhaqnya (m.s. 55)',
        malayTranslation:
          'Rafa\'kan al-Muthanna dengan Alif, dan begitu juga كِلَا apabila disambungkan dalam keadaan di-idafah-kan kepada damir; demikian pula كِلْتَا, serta اثْنَانِ dan اثْنَتَانِ berlaku seperti ابْنَيْنِ dan ابْنَتَيْنِ.',
        takeawayMalay:
          'Menegaskan syarat idafah kepada damir bagi كِلَا dan كِلْتَا, berbeza dengan اثْنَانِ dan اثْنَتَانِ yang sentiasa mengikuti I\'rab Muthanna.',
      },
      {
        id: 'n3-quran-1',
        type: 'quran',
        arabicText:
          '﴿كِلْتَا الْجَنَّتَيْنِ آتَتْ أُكُلَهَا﴾ ۞ ﴿إِنَّ هَٰذَانِ لَسَاحِرَانِ﴾',
        sourceArabic: 'سورة الكهف: ٣٣ ۞ سورة طه: ٦٣',
        sourceMalay: 'Surah al-Kahf: 33 & Surah Taha: 63 (m.s. 54–55)',
        malayTranslation:
          'Kedua-dua kebun itu mengeluarkan hasilnya (al-Kahf: 33). Sesungguhnya dua orang ini benar-benar ahli sihir (Taha: 63).',
        takeawayMalay:
          'Dalam ayat pertama, «كِلْتَا» disandarkan kepada isim zahir (الجَنَّتَيْنِ) maka ia kekal ber-Alif (dammah muqaddarah). Dalam ayat kedua, «هٰذَانِ» selepas «إِنَّ» kekal ber-Alif mengikut dialek Bani al-Harith dan Kinanah.',
      },
    ],
    irabModels: [
      {
        id: 'n3-irab-1',
        titleMalay: 'Model I\'rab Asma\' Sittah: جَا أَخُوْ أَبِيْكَ ذَا اعْتِلَا (m.s. 45)',
        sentenceArabic: 'جَا أَخُوْ أَبِيْكَ ذَا اعْتِلَا',
        contextMalay:
          'Nota kaki pengarang (m.s. 45, nota kaki 3) menghuraikan contoh daripada bait Ibnu Malik.',
        breakdown: [
          {
            wordArabic: 'جَا',
            analysisArabic: 'فِعْلٌ مَاضٍ مَبْنِيٌّ عَلَى الفَتْحِ (قُصِرَ لِلضَّرُوْرَةِ الشِّعْرِيَّةِ مِنْ «جَاءَ»).',
            analysisMalay: 'Fiil madi mabni atas fath (dipendekkan daripada جَاءَ untuk wazan syair).',
          },
          {
            wordArabic: 'أَخُوْ',
            analysisArabic: 'فَاعِلٌ مَرْفُوْعٌ وَعَلَامَةُ رَفْعِهِ الوَاوُ نِيَابَةً عَنِ الضَّمَّةِ لِأَنَّهُ مِنَ الأَسْمَاءِ السِّتَّةِ، وَهُوَ مُضَافٌ.',
            analysisMalay: 'Fa\'il marfu\' dengan tanda Waw (niyabah daripada dammah); mudaf.',
          },
          {
            wordArabic: 'أَبِيْكَ',
            analysisArabic: 'أَبِيْ: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ وَعَلَامَةُ جَرِّهِ اليَاءُ نِيَابَةً عَنِ الكَسْرَةِ، وَالكَافُ ضَمِيْرٌ مُتَّصِلٌ مَبْنِيٌّ فِيْ مَحَلِّ جَرٍّ مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Mudaf ilayh majrur dengan tanda Ya\'; Kaf damir mudaf ilayh.',
          },
          {
            wordArabic: 'ذَا',
            analysisArabic: 'حَالٌ مِنْ (أَخُوْ) مَنْصُوْبٌ وَعَلَامَةُ نَصْبِهِ الأَلِفُ نِيَابَةً عَنِ الفَتْحَةِ لِأَنَّهُ مِنَ الأَسْمَاءِ السِّتَّةِ، وَهُوَ مُضَافٌ.',
            analysisMalay: 'Hal bagi أَخُوْ mansub dengan tanda Alif; mudaf.',
          },
          {
            wordArabic: 'اعْتِلَا',
            analysisArabic: 'مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِكَسْرَةٍ مُقَدَّرَةٍ عَلَى الأَلِفِ المَقْصُوْرَةِ (قُصِرَ مِنَ «اعْتِلَاءٍ»).',
            analysisMalay: 'Mudaf ilayh majrur dengan kasrah muqaddarah di atas Alif.',
          },
        ],
      },
      {
        id: 'n3-irab-2',
        titleMalay: 'Model I\'rab Lughah al-Qasr: إِنَّ أَبَاهَا وَأَبَا أَبَاهَا... (m.s. 48)',
        sentenceArabic: 'إِنَّ أَبَاهَا وَأَبَا أَبَاهَا * قَدْ بَلَغَا فِيْ المَجْدِ غَايَتَاهَا',
        contextMalay:
          'Nota kaki pengarang (m.s. 48, nota kaki 1) menjelaskan perbezaan tanda muqaddarah pada dialek Qasr.',
        breakdown: [
          {
            wordArabic: 'أَبَاهَا (الأُوْلَى)',
            analysisArabic: 'أَبَا: اسْمُ «إِنَّ» مَنْصُوْبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى الأَلِفِ عَلَى لُغَةِ القَصْرِ، وَ«هَا» مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Ism Inna mansub dengan fathah muqaddarah di atas Alif (lughah al-qasr).',
          },
          {
            wordArabic: 'وَأَبَا أَبَاهَا',
            analysisArabic: 'أَبَا: مَعْطُوْفٌ عَلَى اسْمِ «إِنَّ» مَنْصُوْبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى الأَلِفِ؛ وَ«أَبَا» الثَّانِيَةُ: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِكَسْرَةٍ مُقَدَّرَةٍ عَلَى الأَلِفِ، وَ«هَا» مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Ma\'tuf mansub; أَبَا ketiga ialah mudaf ilayh majrur dengan kasrah muqaddarah di atas Alif.',
          },
          {
            wordArabic: 'قَدْ بَلَغَا',
            analysisArabic: 'فِعْلٌ مَاضٍ وَأَلِفُ الاِثْنَيْنِ فَاعِلٌ، وَالجُمْلَةُ فِيْ مَحَلِّ رَفْعٍ خَبَرُ «إِنَّ».',
            analysisMalay: 'Fiil madi dan Alif Ithnayn fa\'il; jumlah menjadi khabar Inna.',
          },
          {
            wordArabic: 'غَايَتَاهَا',
            analysisArabic: 'مَفْعُوْلٌ بِهِ لِـ(بَلَغَ) مَنْصُوْبٌ بِفَتْحَةٍ مُقَدَّرَةٍ عَلَى الأَلِفِ عَلَى لُغَةِ مَنْ يُلْزِمُ المُثَنَّى الأَلِفَ، وَ«هَا» مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Maf\'ul bih mansub dengan fathah muqaddarah di atas Alif mengikut dialek mengekalkan Alif pada Muthanna.',
          },
        ],
      },
      {
        id: 'n3-irab-3',
        titleMalay: 'Model I\'rab Kila dengan Damir vs Isim Zahir (m.s. 53–54)',
        sentenceArabic: 'نَجَحَ الطَّالِبَانِ كِلَاهُمَا ۞ كِلْتَا الجَنَّتَيْنِ آتَتْ أُكُلَهَا',
        contextMalay:
          'Perbandingan langsung dua keadaan I\'rab bagi كِلَا dan كِلْتَا daripada contoh kitab (m.s. 53–54).',
        breakdown: [
          {
            wordArabic: 'الطَّالِبَانِ',
            analysisArabic: 'فَاعِلٌ مَرْفُوْعٌ وَعَلَامَةُ رَفْعِهِ الأَلِفُ نِيَابَةً عَنِ الضَّمَّةِ لِأَنَّهُ مُثَنًّى.',
            analysisMalay: 'Fa\'il marfu\' dengan Alif kerana ia Muthanna hakiki.',
          },
          {
            wordArabic: 'كِلَاهُمَا',
            analysisArabic: 'تَوْكِيْدٌ مَعْنَوِيٌّ مَرْفُوْعٌ بِالأَلِفِ نِيَابَةً عَنِ الضَّمَّةِ لِأَنَّهُ مُلْحَقٌ بِالمُثَنَّى لِإِضَافَتِهِ إِلَى الضَّمِيْرِ، وَ«هُمَا» مُضَافٌ إِلَيْهِ.',
            analysisMalay: 'Tawkid ma\'nawi marfu\' dengan Alif sebagai Mulhaq bil-Muthanna kerana disandarkan kepada damir.',
          },
          {
            wordArabic: 'كِلْتَا',
            analysisArabic: 'مُبْتَدَأٌ مَرْفُوْعٌ وَعَلَامَةُ رَفْعِهِ ضَمَّةٌ مُقَدَّرَةٌ عَلَى الأَلِفِ مَنَعَ مِنْ ظُهُوْرِهَا التَّعَذُّرُ (لِإِضَافَتِهَا إِلَى الاِسْمِ الظَّاهِرِ).',
            analysisMalay: 'Mubtada\' marfu\' dengan dammah muqaddarah di atas Alif kerana disandarkan kepada isim zahir.',
          },
          {
            wordArabic: 'الجَنَّتَيْنِ',
            analysisArabic: 'مُضَافٌ إِلَيْهِ مَجْرُوْرٌ وَعَلَامَةُ جَرِّهِ اليَاءُ نِيَابَةً عَنِ الكَسْرَةِ لِأَنَّهُ مُثَنًّى.',
            analysisMalay: 'Mudaf ilayh majrur dengan Ya\' kerana ia Muthanna.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'الأَسْمَاءُ السِّتَّةُ',
        transliteration: 'al-Asma\' al-Sittah',
        meaningMalay: 'Enam isim khas (أب، أخ، حم، هن، فوه، ذو) yang di-i\'rab dengan huruf apabila memenuhi syarat',
        note: 'Rafa\' dengan Waw, Nasab dengan Alif, Jarr dengan Ya\'.',
      },
      {
        termArabic: 'لُغَةُ الإِتْمَامِ',
        transliteration: 'Lughah al-Itmam',
        meaningMalay: 'Dialek menyempurnakan huruf Waw, Alif, dan Ya\' pada Asma\' Sittah',
        note: 'Dialek paling masyhur; wajib bagi ذُوْ dan فُوْهُ.',
      },
      {
        termArabic: 'لُغَةُ القَصْرِ',
        transliteration: 'Lughah al-Qasr',
        meaningMalay: 'Dialek mengekalkan Alif dalam semua keadaan pada أب، أخ، حم',
        note: 'Di-i\'rab dengan baris muqaddarah seperti isim maqsur.',
      },
      {
        termArabic: 'لُغَةُ النَّقْصِ',
        transliteration: 'Lughah al-Naqs',
        meaningMalay: 'Dialek menggugurkan huruf akhir lalu meng-i\'rab dengan baris zahir',
        note: 'Paling fasih bagi هَنٌ dan jarang bagi أب، أخ، حم.',
      },
      {
        termArabic: 'ذُوْ الطَّائِيَّةُ',
        transliteration: 'Dhu al-Ta\'iyyah',
        meaningMalay: 'Lafaz ذُوْ yang digunakan sebagai Isim Mawsul bermakna الَّذِيْ',
        note: 'Mabni dan mengekalkan Waw pada semua kedudukan.',
      },
      {
        termArabic: 'المُثَنَّى',
        transliteration: 'al-Muthanna',
        meaningMalay: 'Isim yang menunjukkan dua dengan tambahan Alif/Ya\' dan Nun yang sah ditanggalkan',
        note: 'Mesti sah digugurkan tambahannya serta di-\'ataf-kan kepada sejenisnya.',
      },
      {
        termArabic: 'المُلْحَقُ بِالمُثَنَّى',
        transliteration: 'al-Mulhaq bil-Muthanna',
        meaningMalay: 'Kata yang mengikut I\'rab Muthanna walaupun tidak menepati syarat penuh takrifnya',
        note: 'Termasuk كلا، كلتا (dengan damir), اثنان، اثنتان، serta taghlib.',
      },
      {
        termArabic: 'التَّغْلِيْبُ',
        transliteration: 'al-Taghlib',
        meaningMalay: 'Mendahulukan salah satu daripada dua kata berlainan untuk dijadikan bentuk Muthanna',
        note: 'Contoh: القَمَرَيْنِ (bulan dan matahari), الأَبَوَيْنِ (bapa dan ibu).',
      },
      {
        termArabic: 'التَّجْرِيْدُ',
        transliteration: 'al-Tajrid',
        meaningMalay: 'Menanggalkan huruf tambahan muthanna untuk kembali kepada kata tunggalnya',
        note: 'Syarat pembeza antara Muthanna hakiki dengan اثنان atau كلا.',
      },
      {
        termArabic: 'لُغَةُ بَنِي الحَارِثِ وَكِنَانَةَ',
        transliteration: 'Lughah Bani al-Harith wa Kinanah',
        meaningMalay: 'Dialek mengekalkan Alif pada Muthanna dalam rafa\', nasab, dan jarr',
        note: 'Contoh: إِنَّ هٰذَانِ لَسَاحِرَانِ.',
      },
    ],
    practicalReflection: {
      titleMalay: 'Senarai Semak Pantas Mengelak Kesilapan Asma\' Sittah & Muthanna',
      pointsMalay: [
        'Sebelum meng-i\'rab Asma\' Sittah dengan Waw/Alif/Ya\', semak 4 syarat umum (mufrad, mukabbar, mudaf, bukan kepada Ya\' Mutakallim) dan syarat khas bagi ذُوْ (makna pemilik) serta فَم (tiada Mim).',
        'Untuk كِلَا dan كِلْتَا, periksa kata selepasnya: jika bersambung dengan damir (كِلَاهُمَا / كِلَيْهِمَا) ia mengikut Muthanna; jika bersambung dengan isim zahir (كِلَا الرَّجُلَيْنِ) ia kekal dengan Alif.',
        'Perhatikan baris huruf sebelum dan selepas Ya\' untuk membezakan Muthanna (المُسَافِرَيْنِ) daripada Jam\' Mudhakkar Salim (المُسَافِرِيْنَ).',
      ],
      actionPromptMalay:
        'Tulis tiga ayat pendek menggunakan أَخُوْكَ, ذُوْ, dan كِلَاهُمَا dalam keadaan rafa\', nasab, dan jarr mengikut kaedah yang dipelajari.',
    },
    tutorPrompts: [
      'Apakah enam syarat penuh supaya Asma\' al-Sittah di-i\'rab-kan dengan huruf?',
      'Terangkan perbezaan antara dialek Itmam, Qasr, dan Naqs berserta contoh syawahidnya.',
      'Mengapakah اثْنَانِ dan القَمَرَيْنِ digolongkan sebagai Mulhaq bil-Muthanna bukan Muthanna hakiki?',
    ],
  },
  {
    id: 4,
    subjectId: 'nahu',
    numberLabel: '04',
    arabicTitle:
      'أَبْوَابُ الإِعْرَابِ بِالنِّيَابَةِ (٢): الجُمُوْعُ، المَمْنُوْعُ، الأَفْعَالُ الخَمْسَةُ وَالمُعْتَلُّ',
    malayTitle:
      'Jam\' Mudhakkar/Mu\'annath, Mamnu\' min al-Sarf, Af\'al Khamsah & Mu\'tall',
    category: 'irab_bina',
    pageRange: 'm.s. 56–82',
    pdfPages: 'hlm. 159–185 (PDF songsang)',
    startBookPage: 56,
    summaryMalay:
      'Menyempurnakan baki lima bab I\'rab bil-Niyabah: Jam\' Mudhakkar Salim beserta syarat dan Mulhaqnya (termasuk Bab Sinin serta baris Nun), Jam\' Mu\'annath Salim dan Mulhaqnya, Mamnu\' min al-Sarf (jarr dengan fathah), Af\'al al-Khamsah (thubut & hadhf nun), serta I\'rab Isim Maqsur/Manqus dan Fiil Mudari\' Mu\'tall al-Akhir, lengkap dengan himpunan Soalan dan Tatbiqat Unit 2.',
    visualImage: NAHU_BOOK_METADATA.subjectIllustration,
    visualCaption:
      'Penutup Unit 2 Kitab Taudhih al-Nahwi (m.s. 56–82): lima bab I\'rab Niyabah beserta perbandingan tanda asli dan cabang pada isim dan fiil serta latihan rasmi kitab.',
    subtopics: [
      {
        titleArabic: 'جَمْعُ المُذَكَّرِ السَّالِمُ وَالمُلْحَقُ بِهِ وَحَرَكَةُ النُّوْنِ',
        titleMalay: 'Jam\' Mudhakkar Salim, Mulhaq & Baris Nun',
        bookPage: 56,
      },
      {
        titleArabic: 'جَمْعُ المُؤَنَّثِ السَّالِمُ وَإِعْرَابُهُ وَالمُلْحَقُ بِهِ',
        titleMalay: 'Jam\' Mu\'annath Salim & Mulhaqnya',
        bookPage: 68,
      },
      {
        titleArabic: 'المَمْنُوْعُ مِنَ الصَّرْفِ',
        titleMalay: 'Al-Mamnu\' min al-Sarf (Tanda Jar Fathah)',
        bookPage: 73,
      },
      {
        titleArabic: 'الأَفْعَالُ الخَمْسَةُ',
        titleMalay: 'Al-Af\'al al-Khamsah (Thubut & Hadhf Nun)',
        bookPage: 74,
      },
      {
        titleArabic: 'المُعْتَلُّ مِنَ الأَسْمَاءِ وَالأَفْعَالِ + أَسْئِلَةٌ وَتَطْبِيْقَاتٌ',
        titleMalay: 'Isim Maqsur/Manqus, Fiil Mu\'tall & Latihan Unit 2',
        bookPage: 75,
      },
    ],
    sections: [
      {
        id: 'n4-jam-mudhakkar',
        headingArabic: 'جَمْعُ المُذَكَّرِ السَّالِمُ وَالمُلْحَقُ بِهِ وَحَرَكَةُ النُّوْنِ',
        headingMalay: '1. Jam\' Mudhakkar Salim, Syarat, Mulhaq (Bab Sinin) & Baris Nun (m.s. 56–68)',
        arabicParagraphs: [
          'جَمْعُ المُذَكَّرِ السَّالِمُ: هُوَ مَا دَلَّ عَلَى أَكْثَرَ مِنِ اثْنَيْنِ بِزِيَادَةِ وَاوٍ وَنُوْنٍ فِيْ حَالَةِ الرَّفْعِ، وَيَاءٍ وَنُوْنٍ مَكْسُوْرٍ مَا قَبْلَهَا فِيْ حَالَتَيِ النَّصْبِ وَالجَرِّ — وَسَلِمَ بِنَاءُ المُفْرَدِ فِيْهِ مِنَ التَّغْيِيْرِ، مِثْلُ: قَدْ أَفْلَحَ المُؤْمِنُوْنَ، أَحْبَبْتُ المُؤْمِنِيْنَ، سَلَّمْتُ عَلَى المُؤْمِنِيْنَ.',
          'لَا يُجْمَعُ هٰذَا الجَمْعَ إِلَّا نَوْعَانِ: ١– الجَامِدُ (العَلَمُ): بِشَرْطِ أَنْ يَكُوْنَ عَلَمًا لِمُذَكَّرٍ عَاقِلٍ، خَالِيًا مِنْ تَاءِ التَّأْنِيْثِ (فَلَا يُقَالُ: طَلْحُوْنَ)، وَمِنَ التَّرْكِيْبِ المَزْجِيِّ وَالإِسْنَادِيِّ (فَلَا يُقَالُ: سِيْبَوَيْهُوْنَ؛ أَمَّا المُرَكَّبُ الإِضَافِيُّ كَعَبْدِ العَزِيْزِ فَيُجْمَعُ صَدْرُهُ: عَبْدُوْ العَزِيْزِ)، وَخَالِيًا مِنْ عَلَامَةِ التَّثْنِيَةِ وَالجَمْعِ (فَلَا يُجْمَعُ رَجُلٌ لِأَنَّهُ اسْمُ جِنْسٍ، وَلَا زَيْنَبُ لِأَنَّهُ مُؤَنَّثٌ، وَلَا لَاحِقٌ لِأَنَّهُ لِغَيْرِ عَاقِلٍ). ٢– الصِّفَةُ: بِشَرْطِ أَنْ تَكُوْنَ لِمُذَكَّرٍ عَاقِلٍ، خَالِيَةً مِنَ التَّاءِ (لَا عَلَّامُوْنَ)، وَلَيْسَتْ عَلَى وَزْنِ أَفْعَلَ فَعْلَاءَ (لَا أَحْمَرُوْنَ)، وَلَا فَعْلَانَ فَعْلَى (لَا سَكْرَانُوْنَ)، وَلَا مِمَّا يَسْتَوِيْ فِيْهِ المُذَكَّرُ وَالمُؤَنَّثُ (لَا صَبُوْرُوْنَ وَلَا جَرِيْحُوْنَ).',
          'أَمَّا المُلْحَقُ بِجَمْعِ المُذَكَّرِ السَّالِمِ فَنَوْعَانِ: ١– مَا لَا وَاحِدَ لَهُ مِنْ لَفْظِهِ: «أُوْلُوْ» بِمَعْنَى أَصْحَابٍ (فَاصْبِرْ كَمَا صَبَرَ أُوْلُوْ العَزْمِ)، وَ«عِشْرُوْنَ» وَبَابُهُ إِلَى التِّسْعِيْنَ. ٢– مَا لَهُ مُفْرَدٌ غَيْرُ مُسْتَكْمِلٍ لِلشُّرُوْطِ: «أَهْلُوْنَ» (مُفْرَدُهُ أَهْلٌ اسْمُ جِنْسٍ)، وَ«عَالَمُوْنَ»، وَ«عِلِّيُّوْنَ» (لِغَيْرِ عَاقِلٍ)، وَ«أَرَضُوْنَ» (مُؤَنَّثٌ تَغَيَّرَ بِنَاؤُهُ)، وَ«بَنُوْنَ» (مُفْرَدُهُ ابْنٌ تَغَيَّرَ بِنَاؤُهُ)، وَ«زَيْدُوْنَ» (مَا سُمِّيَ بِهِ)، وَ«سِنُوْنَ» وَبَابُهُ.',
          'ضَابِطُ بَابِ «سِنِيْنَ» (بَابِ سَنَةٍ): كُلُّ اسْمٍ ثُلَاثِيٍّ حُذِفَتْ لَامُهُ وَعُوِّضَ عَنْهَا هَاءُ التَّأْنِيْثِ وَلَمْ يُسْمَعْ لَهُ جَمْعُ تَكْسِيْرٍ، مِثْلُ: سَنَةٍ وَسِنِيْنَ، وَمِئَةٍ وَمِئِيْنَ، وَثُبَةٍ وَثُبِيْنَ، وَعِضَةٍ وَعِضِيْنَ، وَعِزَةٍ وَعِزِيْنَ (بِخِلَافِ شَفَةٍ وَشَاةٍ وَظُبَةٍ لِوُرُوْدِ جَمْعِ التَّكْسِيْرِ لَهَا). وَفِيْ إِعْرَابِ «سِنِيْنَ» وَبَابِهِ طَرِيْقَتَانِ: المَشْهُوْرَةُ بِالوَاوِ وَاليَاءِ، وَقَدْ يَلْزَمُ اليَاءَ وَيُعْرَبُ بِحَرَكَاتٍ ظَاهِرَةٍ عَلَى النُّوْنِ مِثْلَ «حِيْنٍ» سَمَاعًا (فَإِنَّ سِنِيْنَهُ لَعِبْنَ بِنَا). وَحَقُّ نُوْنِ الجَمْعِ الفَتْحُ (وَكَسْرُهَا شَاذٌّ)، وَحَقُّ نُوْنِ المُثَنَّى الكَسْرُ (وَفَتْحُهَا لُغَةٌ قَلِيْلَةٌ)، وَتُحْذَفُ النُّوْنُ فِيْهِمَا عِنْدَ الإِضَافَةِ.',
        ],
        malayParagraphs: [
          'Jam\' Mudhakkar Salim ialah kata nama yang menunjukkan bilangan lebih daripada dua melalui penambahan Waw dan Nun ketika rafa\', serta Ya\' (berbaris kasrah sebelumnya) dan Nun ketika nasab dan jarr, dengan syarat binaan kata tunggalnya kekal selamat daripada perubahan (contoh: المُؤْمِنُوْنَ / المُؤْمِنِيْنَ).',
          'Hanya dua jenis isim boleh dijamakkan dengan bentuk ini: (1) Kata Jamid berbentuk Nama Khas (\'Alam) yang merujuk lelaki berakal, bebas daripada Ta\' Ta\'nith (tidak boleh طَلْحُوْنَ), bebas daripada tarkib mazji/isnadi (tarkib idafi seperti عَبْدُ العَزِيْزِ dijamakkan bahagian pertamanya: عَبْدُوْ العَزِيْزِ), dan bebas daripada tanda muthanna/jamak. (2) Kata Sifat bagi lelaki berakal, bebas daripada Ta\' Ta\'nith (tidak boleh عَلَّامُوْنَ), bukan wazan أَفْعَلَ فَعْلَاءَ (أَحْمَر), bukan فَعْلَانَ فَعْلَى (سَكْرَان), dan bukan sifat yang sama bentuk untuk lelaki dan perempuan (صَبُوْر، جَرِيْح).',
          'Al-Mulhaq bi-Jam\' al-Mudhakkar al-Salim terbahagi kepada dua kelompok: (1) Kata yang tiada mufrad daripada lafaznya: «أُوْلُوْ» (pemilik) dan angka puluh «عِشْرُوْنَ» hingga «تِسْعُوْنَ». (2) Kata yang mempunyai mufrad tetapi gagal memenuhi syarat atau berubah bentuk: «أَهْلُوْنَ», «عَالَمُوْنَ», «عِلِّيُّوْنَ» (bukan berakal), «أَرَضُوْنَ» (mu\'annath dan baris bertukar), «بَنُوْنَ» (asalnya ابْنٌ), nama khas yang berakhir dengan Waw/Nun seperti «زَيْدُوْنَ», serta «سِنُوْنَ» dan kumpulannya.',
          'Kaedah Bab «سِنِيْنَ» (Bab Sanah) meliputi kata nama tiga huruf yang digugurkan huruf ketiganya (Lam) lalu diganti dengan Ta\' Ta\'nith dan tidak mempunyai jamak taksir dalam bahasa Arab, seperti سَنَة (سِنِيْنَ), مِئَة (مِئِيْنَ), ثُبَة (ثُبِيْنَ), عِضَة (عِضِيْنَ), dan عِزَة (عِزِيْنَ). Sebaliknya شَفَة, شَاة, dan ظُبَة tidak mengikut kaedah ini kerana sudah ada jamak taksirnya. «سِنِيْنَ» di-i\'rab dengan Waw/Ya\', atau mengikut dialek sebahagian Arab yang mengekalkan Ya\' dengan baris zahir di atas Nun seperti «حِيْنٍ» (secara sima\'i). Nun jamak sentiasa berbaris fathah (kasrah adalah shadh), Nun muthanna sentiasa kasrah (fathah adalah dialek kabilah), dan kedua-dua Nun gugur apabila di-idafah-kan.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 56–68.',
      },
      {
        id: 'n4-jam-muannath',
        headingArabic: 'جَمْعُ المُؤَنَّثِ السَّالِمُ وَإِعْرَابُهُ وَالمُلْحَقُ بِهِ',
        headingMalay: '2. Jam\' Mu\'annath Salim, Penggantian Kasrah & Mulhaqnya (m.s. 68–73)',
        arabicParagraphs: [
          'جَمْعُ المُؤَنَّثِ السَّالِمُ (وَيُسَمِّيْهِ ابْنُ مَالِكٍ: الجَمْعُ بِالأَلِفِ وَالتَّاءِ): هُوَ مَا جُمِعَ بِأَلِفٍ وَتَاءٍ مَزِيْدَتَيْنِ لِلدَّلَالَةِ عَلَى الجَمْعِيَّةِ، مِثْلُ: فَاطِمَاتٌ، هِنْدَاتٌ، عَطِيَّاتٌ، سُرَادِقَاتٌ.',
          'فَلَيْسَ مِنْ جَمْعِ المُؤَنَّثِ السَّالِمِ مِثْلُ: «قُضَاةٍ» وَ«غُزَاةٍ» لِأَنَّ الأَلِفَ فِيْهِمَا مُنْقَلِبَةٌ عَنْ أَصْلٍ (قُضَيَةٌ وَغُزَوَةٌ)، وَلَا مِثْلُ: «أَبْيَاتٍ» وَ«أَصْوَاتٍ» وَ«أَقْوَاتٍ» لِأَنَّ التَّاءَ فِيْهَا أَصْلِيَّةٌ، بَلْ كُلُّهَا جَمْعُ تَكْسِيْرٍ.',
          'حُكْمُ إِعْرَابِهِ: يُرْفَعُ بِالضَّمَّةِ الظَّاهِرَةِ، وَيُنْصَبُ وَيُجَرُّ بِالكَسْرَةِ نِيَابَةً عَنِ الفَتْحَةِ فِيْ النَّصْبِ، تَقُوْلُ: الفَائِزَاتُ مُخْلِصَاتٌ — أَكْرَمْتُ الفَائِزَاتِ — سَلَّمْتُ عَلَى الفَائِزَاتِ.',
          'وَيُلْحَقُ بِجَمْعِ المُؤَنَّثِ شَيْئَانِ: ١– «أُوْلَاتُ» (اسْمُ جَمْعٍ لَا وَاحِدَ لَهُ مِنْ لَفْظِهِ: ﴿وَأُوْلَاتُ الأَحْمَالِ﴾، ﴿وَإِنْ كُنَّ أُوْلَاتِ حَمْلٍ﴾). ٢– مَا سُمِّيَ بِهِ مِنْ هٰذَا الجَمْعِ كَـ«أَذْرِعَاتٍ» وَ«بَرَكَاتٍ» وَ«جَمَالَاتٍ» وَ«عَرَفَاتٍ»؛ وَفِيْهِ ثَلَاثَةُ مَذَاهِبَ: إِعْرَابُهُ كَجَمْعِ المُؤَنَّثِ مَعَ التَّنْوِيْنِ (وَهٰذَا هُوَ الصَّحِيْحُ)، أَوْ بِدُوْنِ تَنْوِيْنٍ، أَوْ إِعْرَابُهُ إِعْرَابَ المَمْنُوْعِ مِنَ الصَّرْفِ (يُجَرُّ بِالفَتْحَةِ بِلَا تَنْوِيْنٍ).',
        ],
        malayParagraphs: [
          'Jam\' Mu\'annath Salim — yang dinamakan lebih tepat oleh Ibnu Malik sebagai «Jamak dengan Alif dan Ta\'» kerana ia turut meliputi kata maskulin seperti سُرَادِقَاتٌ dan kata yang berubah bentuk seperti أَخَوَاتٌ — ialah kata yang dijamakkan dengan tambahan Alif dan Ta\' sebagai penunjuk jamak (seperti فَاطِمَاتٌ, هِنْدَاتٌ, عَطِيَّاتٌ).',
          'Oleh itu, kata seperti قُضَاةٌ dan غُزَاةٌ bukan Jam\' Mu\'annath Salim kerana Alifnya berasal daripada huruf dasar (قُضَيَةٌ / غُزَوَةٌ); demikian juga أَبْيَاتٌ, أَقْوَاتٌ, dan أَصْوَاتٌ kerana huruf Ta\'nya ialah huruf asal kata tunggal (بَيْت، قُوْت، صَوْت). Kesemuanya ialah Jam\' Taksir yang di-nasab-kan dengan fathah.',
          'Dari segi I\'rab, Jam\' Mu\'annath Salim di-rafa\'-kan dengan dammah, serta di-nasab-kan dan di-jarr-kan dengan kasrah (kasrah menggantikan fathah pada kedudukan nasab: أَكْرَمْتُ الفَائِزَاتِ). Pendapat segelintir ulama yang mendakwa ia mabni ketika nasab adalah pendapat yang lemah.',
          'Dua kategori menjadi Mulhaq kepada Jam\' Mu\'annath Salim: (1) Lafaz «أُوْلَاتُ» (bermakna para pemilik perempuan kerana tiada mufrad daripada lafaznya: وَإِنْ كُنَّ أُوْلَاتِ حَمْلٍ); dan (2) Nama tempat atau orang yang berasal daripada bentuk jamak ini seperti أَذْرِعَاتٍ, بَرَكَاتٍ, جَمَالَاتٍ, dan عَرَفَاتٍ. Pada kategori kedua ini terdapat tiga mazhab I\'rab: (a) seperti Jam\' Mu\'annath dengan tanwin (pendapat sahih: رَأَيْتُ بَرَكَاتٍ), (b) seperti Jam\' Mu\'annath tanpa tanwin (بَرَكَاتِ), dan (c) seperti Mamnu\' min al-Sarf tanpa tanwin dan dijarrkan dengan fathah (بِجَمَالَاتَ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 68–73.',
      },
      {
        id: 'n4-mamnu-sarf',
        headingArabic: 'المَمْنُوْعُ مِنَ الصَّرْفِ',
        headingMalay: '3. Al-Mamnu\' min al-Sarf: Tanda Jarr Fathah & Syaratnya (m.s. 73)',
        arabicParagraphs: [
          'المَمْنُوْعُ مِنَ الصَّرْفِ هُوَ القِسْمُ الثَّانِيْ مِمَّا تَنُوْبُ فِيْهِ حَرَكَةٌ عَنْ حَرَكَةٍ، وَهُوَ: الاِسْمُ المُعْرَبُ الَّذِيْ لَا يَجُوْزُ تَنْوِيْنُهُ، مِثْلُ: أَحْمَدَ، وَإِبْرَاهِيْمَ، وَسُعَادَ، وَلَيْلَى، وَمَسَاجِدَ، وَمَصَابِيْحَ.',
          'وَحُكْمُهُ فِيْ الإِعْرَابِ: يُرْفَعُ بِالضَّمَّةِ، وَيُنْصَبُ بِالفَتْحَةِ، وَيُجَرُّ بِالفَتْحَةِ أَيْضًا نِيَابَةً عَنِ الكَسْرَةِ بِدُوْنِ تَنْوِيْنٍ، تَقُوْلُ: بَانَتْ سُعَادُ وَأَحْمَدُ — وَشَاهَدْتُ سُعَادَ وَأَحْمَدَ — وَسَلَّمْتُ عَلَى سُعَادَ وَأَحْمَدَ.',
          'وَإِنَّمَا يُجَرُّ المَمْنُوْعُ مِنَ الصَّرْفِ بِالفَتْحَةِ بِشَرْطَيْنِ: أَلَّا يُضَافَ وَأَلَّا يَقْتَرِنَ بِـ«أَلْ». فَإِذَا أُضِيْفَ أَوِ اقْتَرَنَ بِـ«أَلْ» جُرَّ بِالكَسْرَةِ كَأَصْلِهِ، مِثْلُ قَوْلِهِ تَعَالَى: ﴿لَقَدْ خَلَقْنَا الإِنْسَانَ فِيْ أَحْسَنِ تَقْوِيْمٍ﴾ (بِالإِضَافَةِ)، وَ﴿وَأَنْتُمْ عَاكِفُوْنَ فِيْ المَسَاجِدِ﴾ (بِـ«أَلْ»)، وَمِثْلُ: مَرَرْتُ بِأَحْمَدِكُمْ، وَمَرَرْتُ بِالأَحْمَدِ.',
        ],
        malayParagraphs: [
          'Al-Mamnu\' min al-Sarf ialah bahagian kedua bagi I\'rab penggantian baris dengan baris (selepas Jam\' Mu\'annath Salim). Ia merujuk kata nama mu\'rab yang tidak boleh menerima tanwin seperti أَحْمَدُ, إِبْرَاهِيْمُ, سُعَادُ, لَيْلَى, مَسَاجِدُ, dan مَصَابِيْحُ.',
          'Hukum I\'rabnya: ia di-rafa\'-kan dengan dammah tanpa tanwin, di-nasab-kan dengan fathah tanpa tanwin, dan di-jarr-kan dengan fathah menggantikan kasrah: سَلَّمْتُ عَلَى سُعَادَ وَأَحْمَدَ.',
          'Namun jarr dengan fathah ini hanya sah apabila memenuhi dua syarat: tidak di-idafah-kan dan tidak disertai «أَلْ». Jika ia di-idafah-kan atau disertai «أَلْ», ia kembali di-jarr-kan dengan kasrah seperti asal, sebagaimana ayat al-Quran: ﴿فِيْ أَحْسَنِ تَقْوِيْمٍ﴾ (mudaf) dan ﴿فِيْ المَسَاجِدِ﴾ (disertai أَلْ).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 73.',
      },
      {
        id: 'n4-afal-khamsah',
        headingArabic: 'الأَفْعَالُ الخَمْسَةُ',
        headingMalay: '4. Al-Af\'al al-Khamsah & Pembezaan Nun Raf\' vs Nun Niswah (m.s. 74–75)',
        arabicParagraphs: [
          'الأَفْعَالُ الخَمْسَةُ (أَوِ الأَمْثِلَةُ الخَمْسَةُ): هِيَ كُلُّ فِعْلٍ مُضَارِعٍ اتَّصَلَتْ بِهِ أَلِفُ الاِثْنَيْنِ (يَكْتُبَانِ، تَكْتُبَانِ)، أَوْ وَاوُ الجَمَاعَةِ (يَكْتُبُوْنَ، تَكْتُبُوْنَ)، أَوْ يَاءُ المُخَاطَبَةِ (تَكْتُبِيْنَ). وَإِنَّمَا كَانَتْ خَمْسَةً لِأَنَّ المُتَّصِلَ بِالأَلِفِ وَالوَاوِ لَهُ صُوْرَتَانِ (بِاليَاءِ وَالتَّاءِ)، أَمَّا المُتَّصِلُ بِيَاءِ المُخَاطَبَةِ فَلَهُ صُوْرَةٌ وَاحِدَةٌ بِالتَّاءِ.',
          'حُكْمُ إِعْرَابِهَا: تُرْفَعُ بِثُبُوْتِ النُّوْنِ نِيَابَةً عَنِ الضَّمَّةِ (هُمَا يَفْهَمَانِ، أَنْتُمْ تَسْتَحِقُّوْنَ، أَنْتِ تُخْلِصِيْنَ)، وَتُنْصَبُ وَتُجْزَمُ بِحَذْفِ النُّوْنِ (هُمَا لَمْ يُقَصِّرَا، هُمْ لَنْ يُسَافِرُوْا، أَنْتِ لَا تُهْمِلِيْ)، وَقَدِ اجْتَمَعَ الجَزْمُ وَالنَّصْبُ فِيْ قَوْلِهِ تَعَالَى: ﴿فَإِنْ لَمْ تَفْعَلُوْا وَلَنْ تَفْعَلُوْا فَاتَّقُوْا النَّارَ﴾.',
          'تَنْبِيْهٌ مُهِمٌّ: قَوْلُكَ «الرِّجَالُ يَعْفُوْنَ» غَيْرُ قَوْلِكَ «النِّسْوَةُ يَعْفُوْنَ»؛ فَالْأَوَّلُ مِنَ الأَفْعَالِ الخَمْسَةِ وَزْنُهُ (يَفْعُوْنَ)، الوَاوُ فِيْهِ ضَمِيْرُ الجَمْعِ وَالنُّوْنُ عَلَامَةُ الرَّفْعِ فَتُحْذَفُ فِيْ النَّصْبِ وَالجَزْمِ: ﴿وَأَنْ تَعْفُوْا أَقْرَبُ لِلتَّقْوَى﴾. أَمَّا الثَّانِيْ فَلَيْسَ مِنْهَا وَزْنُهُ (يَفْعَلْنَ)، الوَاوُ فِيْهِ لَامُ الكَلِمَةِ وَالنُّوْنُ ضَمِيْرُ النِّسْوَةِ وَالفِعْلُ مَبْنِيٌّ عَلَى السُّكُوْنِ فَتَثْبُتُ النُّوْنُ نَصْبًا وَجَزْمًا: ﴿إِلَّا أَنْ يَعْفُوْنَ﴾.',
        ],
        malayParagraphs: [
          'Al-Af\'al al-Khamsah (lima pola fiil mudari\') ialah setiap fiil mudari\' yang bersambung di akhirnya dengan Alif al-Ithnayn (يَكْتُبَانِ / تَكْتُبَانِ), Waw al-Jama\'ah (يَكْتُبُوْنَ / تَكْتُبُوْنَ), atau Ya\' al-Mukhatabah (تَكْتُبِيْنَ). Jumlahnya lima kerana bentuk Alif dan Waw masing-masing bermula dengan Ya\' (gha\'ib) atau Ta\' (mukhatab), sedangkan Ya\' Mukhatabah hanya bermula dengan Ta\'.',
          'Hukum I\'rabnya: ia di-rafa\'-kan dengan tetapnya huruf Nun (thubut al-Nun) menggantikan dammah, serta di-nasab-kan dan di-jazam-kan dengan membuang huruf Nun (hadhf al-Nun) seperti dalam firman Allah: ﴿فَإِنْ لَمْ تَفْعَلُوْا وَلَنْ تَفْعَلُوْا﴾; dan ketiga-tiga damir (Alif, Waw, Ya\') bertindak sebagai Fa\'il.',
          'Peringatan penting kitab (nota kaki m.s. 75): Bezakan antara «الرِّجَالُ يَعْفُوْنَ» dan «النِّسْوَةُ يَعْفُوْنَ»! Pada yang pertama, ia tergolong dalam Af\'al Khamsah (wazan يَفْعُوْنَ): Waw ialah damir jamak dan Nun ialah tanda rafa\', lalu Nun gugur ketika nasab/jazm (﴿وَأَنْ تَعْفُوْا﴾). Pada yang kedua, ia bukan Af\'al Khamsah (wazan يَفْعَلْنَ): Waw ialah huruf akar kata dan Nun ialah damir Nun al-Niswah (fiil mabni atas sukun), maka Nun tetap kekal ketika nasab/jazm (﴿إِلَّا أَنْ يَعْفُوْنَ﴾).',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 74–75 (nota kaki 1).',
      },
      {
        id: 'n4-mutall',
        headingArabic: 'المُعْتَلُّ مِنَ الأَسْمَاءِ وَالأَفْعَالِ وَإِعْرَابُهُ',
        headingMalay: '5. Isim Maqsur & Manqus serta Fiil Mudari\' Mu\'tall al-Akhir (m.s. 75–79)',
        arabicParagraphs: [
          'المُعْتَلُّ مِنَ الأَسْمَاءِ قِسْمَانِ: ١– المَقْصُوْرُ: هُوَ الاِسْمُ المُعْرَبُ الَّذِيْ آخِرُهُ أَلِفٌ لَازِمَةٌ، مِثْلُ: مُصْطَفَى، وَهُدًى، وَلَيْلَى، وَمُوْسَى (فَيَخْرُجُ الفِعْلُ كَـ«دَعَا»، وَالمَبْنِيُّ كَـ«هٰذَا»، وَالمُثَنَّى كَـ«الْوَالِدَانِ» لِأَنَّ الأَلِفَ غَيْرُ لَازِمَةٍ). وَحُكْمُهُ: تُقَدَّرُ عَلَى الأَلِفِ جَمِيْعُ حَرَكَاتِ الإِعْرَابِ رَفْعًا وَنَصْبًا وَجَرًّا لِلتَّعَذُّرِ.',
          '٢– المَنْقُوْصُ: هُوَ الاِسْمُ المُعْرَبُ الَّذِيْ آخِرُهُ يَاءٌ لَازِمَةٌ مَكْسُوْرٌ مَا قَبْلَهَا، مِثْلُ: المُحَامِيْ، وَالقَاضِيْ، وَالدَّاعِيْ، وَمُرْتَضٍ (فَيَخْرُجُ الفِعْلُ كَـ«يَمْشِيْ»، وَالمَبْنِيُّ كَـ«الَّذِيْ»، وَمَا قَبْلَ يَائِهِ سُكُوْنٌ كَـ«ظَبْيٍ» وَ«رَمْيٍ» فَهُوَ مُعْتَلٌّ جَارٍ مَجْرَى الصَّحِيْحِ). وَحُكْمُهُ: تُقَدَّرُ عَلَيْهِ الضَّمَّةُ وَالكَسْرَةُ لِلثِّقَلِ، وَتَظْهَرُ الفَتْحَةُ فِيْ النَّصْبِ لِخِفَّتِهَا: ﴿أَجِيْبُوْا دَاعِيَ اللهِ﴾. وَلَا يُوْجَدُ اسْمٌ عَرَبِيٌّ مُعْرَبٌ آخِرُهُ وَاوٌ لَازِمَةٌ قَبْلَهَا ضَمَّةٌ (إِلَّا مَبْنِيٌّ كَـ«هُوَ»، أَوْ أَسْمَاءٌ سِتَّةٌ رَفْعًا، أَوْ مَا سُمِّيَ بِهِ كَـ«يَدْعُوْ»، أَوْ مُعَرَّبٌ أَعْجَمِيٌّ كَـ«أَدْكُوْ» وَ«طُوْكْيُوْ» وَيُعْرَبُ بِحَرَكَاتٍ مُقَدَّرَةٍ).',
          'أَمَّا الفِعْلُ المُعْتَلُّ (البَابُ السَّابِعُ مِنْ أَبْوَابِ النِّيَابَةِ): فَهُوَ الفِعْلُ المُضَارِعُ الَّذِيْ آخِرُهُ أَلِفٌ (يَخْشَى)، أَوْ وَاوٌ (يَدْعُوْ)، أَوْ يَاءٌ (يَرْمِيْ). فَفِيْ حَالَةِ الرَّفْعِ تُقَدَّرُ الضَّمَّةُ عَلَى الثَّلَاثَةِ (لِلتَّعَذُّرِ عَلَى الأَلِفِ وَلِلثِّقَلِ عَلَى الوَاوِ وَاليَاءِ). وَفِيْ النَّصْبِ تُقَدَّرُ الفَتْحَةُ عَلَى الأَلِفِ (لَنْ يَسْعَى)، وَتَظْهَرُ الفَتْحَةُ عَلَى الوَاوِ وَاليَاءِ لِخِفَّتِهَا (لَنْ يَرْجُوَ، لَنْ نُبْقِيَ). وَفِيْ الجَزْمِ تُجْزَمُ الأَنْوَاعُ الثَّلَاثَةُ بِحَذْفِ حَرْفِ العِلَّةِ نِيَابَةً عَنِ السُّكُوْنِ: لَمْ يَسْعَ، وَلَمْ يَدْعُ، وَلَمْ يَقْضِ.',
        ],
        malayParagraphs: [
          'Kata nama Mu\'tall terbahagi kepada dua: (1) Al-Maqsur — kata nama mu\'rab yang berakhir dengan Alif lazimah (seperti مُصْطَفَى, هُدًى, لَيْلَى); terkeluar daripadanya fiil seperti دَعَا, kata mabni seperti هٰذَا, dan muthanna seperti الوَالِدَانِ kerana Alifnya tidak tetap. Semua baris (rafa\', nasab, jarr) ditakdirkan di atas Alif kerana ta\'adhdhur (mustahil berbaris).',
          '(2) Al-Manqus — kata nama mu\'rab yang berakhir dengan Ya\' lazimah yang berbaris kasrah huruf sebelumnya (seperti القَاضِيْ, الدَّاعِيْ, مُرْتَضٍ); terkeluar daripadanya fiil (يَمْشِيْ), kata mabni (الَّذِيْ), dan kata yang huruf sebelum Ya\'nya sukun seperti ظَبْيٌ dan رَمْيٌ (di-i\'rab dengan baris zahir sepenuhnya). Hukum Manqus: dammah (rafa\') dan kasrah (jarr) ditakdirkan kerana berat (thiqal), manakala fathah (nasab) dizahirkan kerana ringan (﴿أَجِيْبُوْا دَاعِيَ اللهِ﴾). Tiada kata nama mu\'rab Arab asli berakhir dengan Waw lazimah selepas dammah; jika ada kata pinjaman asing seperti أَدْكُوْ atau طُوْكْيُوْ ia di-i\'rab dengan baris muqaddarah.',
          'Bab ketujuh I\'rab bil-Niyabah ialah Fiil Mudari\' Mu\'tall al-Akhir (berakhir dengan Alif seperti يَخْشَى, Waw seperti يَدْعُوْ, atau Ya\' seperti يَرْمِيْ). Ketika rafa\', dammah ditakdirkan pada ketiga-tiganya. Ketika nasab, fathah ditakdirkan pada Alif (لَنْ يَسْعَى) tetapi dizahirkan pada Waw dan Ya\' (لَنْ يَرْجُوَ, لَنْ نُبْقِيَ). Ketika jazm, ketiga-tiganya dijazamkan dengan membuang huruf ilat menggantikan sukun: لَمْ يَسْعَ, لَمْ يَدْعُ, dan لَمْ يَقْضِ.',
        ],
        footnote: 'Rujukan kitab Taudhih al-Nahwi, m.s. 75–79 (nota kaki 1 m.s. 79 menyebut pengekalan huruf ilat dalam syair atau qiraat tertentu sebagai darurat/dialek).',
      },
    ],
    evidences: [
      {
        id: 'n4-alf-1',
        type: 'alfiyah',
        arabicText:
          'وَارْفَعْ بِوَاوٍ وَبِيَا اجْرُرْ وَانْصِبِ * سَالِمَ جَمْعِ عَامِرٍ وَمُذْنِبِ\nوَشِبْهُ ذَيْنِ وَبِهِ عِشْرُوْنَا * وَبَابُهُ أُلْحِقَ وَالأَهْلُوْنَا\nأُوْلُوْ، وَعَالَمُوْنَ، عِلِّيُّوْنَا * وَأَرَضُوْنَ شَذَّ وَالسِّنُوْنَا\nوَبَابُهُ، وَمِثْلُ حِيْنٍ قَدْ يَرِدْ * ذَا البَابُ وَهُوَ عِنْدَ قَوْمٍ يَطَّرِدْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٥٩ وَ ٦٤',
        sourceMalay: 'Alfiyah Ibnu Malik · Jam\' Mudhakkar Salim & Mulhaqnya (m.s. 59 & 64)',
        malayTranslation:
          'Rafa\'kanlah dengan Waw serta jarrkan dan nasabkanlah dengan Ya\' jamak salim seperti عَامِر (alam) dan مُذْنِب (sifat), beserta kata seumpama keduanya. Disertakan kepadanya عِشْرُوْنَ dan kumpulannya, أَهْلُوْنَ, أُوْلُوْ, عَالَمُوْنَ, عِلِّيُّوْنَ, serta أَرَضُوْنَ secara shadh dan سِنُوْنَ dan babnya; bab سِنُوْنَ ini kadang-kadang berlaku seperti حِيْنٍ (dengan baris di atas Nun) dan menurut sebahagian ulama ia tekal.',
        takeawayMalay:
          'Merangkum I\'rab Jam\' Mudhakkar Salim, syarat kata nama dan sifat melalui contoh عَامِر dan مُذْنِب, serta senarai lengkap Mulhaq bil-Jam\'.',
      },
      {
        id: 'n4-alf-2',
        type: 'alfiyah',
        arabicText:
          'وَنُوْنُ مَجْمُوْعٍ وَمَا بِهِ التَحَقْ * فَافْتَحْ وَقَلَّ مَنْ بِكَسْرِهِ نَطَقْ\nوَنُوْنُ مَا ثُنِّيَ وَالمُلْحَقِ بِهِ * بِعَكْسِ ذَاكَ اسْتَعْمَلُوْهُ فَانْتَبِهْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٦٨',
        sourceMalay: 'Alfiyah Ibnu Malik · Baris Nun Jam\' & Muthanna (m.s. 68)',
        malayTranslation:
          'Fathahkanlah huruf Nun jamak dan apa yang di-mulhaq-kan dengannya (sedikit sekali orang yang menuturkannya dengan kasrah); manakala Nun kata muthanna dan mulhaqnya digunakan sebaliknya (kasrah, dan jarang difathahkan), maka berwaspadalah.',
        takeawayMalay:
          'Garis pemisah sebutan Nun: المُسْلِمِيْنَ (fathah pada Nun) berbanding المُسْلِمَيْنِ (kasrah pada Nun).',
      },
      {
        id: 'n4-syahid-1',
        type: 'syahid',
        arabicText:
          'دَعَانِيْ مِنْ نَجْدٍ فَإِنَّ سِنِيْنَهُ * لَعِبْنَ بِنَا شِيْبًا وَشَيَّبْنَنَا مُرْدَا',
        sourceArabic: 'شَاهِدُ بَابِ سِنِيْنَ — م.س. ٦٤',
        sourceMalay: 'Syahid Syair Arab · I\'rab Sinin seperti Hin (m.s. 64)',
        malayTranslation:
          'Tinggalkanlah aku daripada menyebut negeri Najd, kerana sesungguhnya tahun-tahun kemaraunya telah mempermainkan kami dalam keadaan beruban dan menjadikan kami beruban semasa muda.',
        takeawayMalay:
          'Bukti kata «سِنِيْنَهُ» mengekalkan Ya\' serta Nun (tidak dibuang ketika idafah kepada Ha\') dan di-nasab-kan dengan fathah zahirah di atas Nun seperti «حِيْنٍ».',
      },
      {
        id: 'n4-alf-3',
        type: 'alfiyah',
        arabicText:
          'وَمَا بِتَا وَأَلِفٍ قَدْ جُمِعَا * يُكْسَرُ فِيْ الجَرِّ وَفِيْ النَّصْبِ مَعَا\nكَذَا أُوْلَاتُ وَالَّذِيْ اسْمًا قَدْ جُعِلْ * كَأَذْرِعَاتٍ فِيْهِ ذَا أَيْضًا قُبِلْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٧١ وَ ٧٣',
        sourceMalay: 'Alfiyah Ibnu Malik · Jam\' Mu\'annath Salim & Mulhaq (m.s. 71 & 73)',
        malayTranslation:
          'Kata yang dijamakkan dengan Ta\' dan Alif dikasrahkan pada keadaan jarr dan nasab kedua-duanya; demikian juga أُوْلَاتُ dan apa yang dijadikan nama khas seperti أَذْرِعَاتٍ diterima hukum ini padanya.',
        takeawayMalay:
          'Menegaskan kasrah sebagai tanda nasab Jam\' Mu\'annath Salim serta penghimpunan dua kategori Mulhaqnya.',
      },
      {
        id: 'n4-syahid-2',
        type: 'syahid',
        arabicText:
          'تَنَوَّرْتُهَا مِنْ أَذْرِعَاتٍ وَأَهْلُهَا * بِيَثْرِبَ أَدْنَى دَارِهَا نَظَرٌ عَالِيْ',
        sourceArabic: 'امْرُؤُ القَيْسِ — م.س. ٧٢',
        sourceMalay: 'Syahid Imru\' al-Qays · Tiga Bacaan pada Adhri\'at (m.s. 72)',
        malayTranslation:
          'Aku melihat cahaya apinya (dengan mata hatiku) dari Adhri\'at (di Syam) sedang keluarganya berada di Yathrib (Madinah); rumah yang terdekat dengannya pun memerlukan pandangan yang amat jauh.',
        takeawayMalay:
          'Lafaz «أَذْرِعَاتٍ» diriwayatkan dengan tiga cara bacaan: kasrah bertanwin (أَذْرِعَاتٍ), kasrah tanpa tanwin (أَذْرِعَاتِ), dan fathah tanpa tanwin (أَذْرِعَاتَ — Mamnu\' min al-Sarf).',
      },
      {
        id: 'n4-alf-4',
        type: 'alfiyah',
        arabicText:
          'وَجُرَّ بِالفَتْحَةِ مَا لَا يَنْصَرِفْ * مَا لَمْ يُضَفْ أَوْ يَكُ بَعْدَ «أَلْ» رَدِفْ\nوَاجْعَلْ لِنَحْوِ «يَفْعَلَانِ» النُّوْنَا * رَفْعًا وَتَدْعِيْنَ، وَتَسْأَلُوْنَا\nوَحَذْفُهَا لِلْجَزْمِ وَالنَّصْبِ سِمَةْ * كَلَمْ تَكُوْنِيْ لِتَرُوْمِيْ مَظْلَمَةْ',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٧٣ وَ ٧٥',
        sourceMalay: 'Alfiyah Ibnu Malik · Mamnu\' min al-Sarf & Af\'al Khamsah (m.s. 73 & 75)',
        malayTranslation:
          'Jarrkanlah dengan fathah isim yang tidak bertanwin (Mamnu\' min al-Sarf) selagi ia tidak di-idafah-kan atau mengiringi «أَلْ». Jadikanlah bagi pola seperti يَفْعَلَانِ, تَدْعِيْنَ, dan تَسْأَلُوْنَ huruf Nun sebagai tanda rafa\', dan membuangnya sebagai tanda jazm dan nasab seperti لَمْ تَكُوْنِيْ لِتَرُوْمِيْ مَظْلَمَةْ.',
        takeawayMalay:
          'Merangkum dua syarat jarr fathah bagi Mamnu\' min al-Sarf serta hukum lengkap thubut dan hadhf Nun pada Af\'al Khamsah.',
      },
      {
        id: 'n4-alf-5',
        type: 'alfiyah',
        arabicText:
          'وَسَمِّ مُعْتَلًّا مِنَ الأَسْمَاءِ مَا * كَالمُصْطَفَى وَالمُرْتَقِيْ مَكَارِمَا\nفَالْأَوَّلُ الإِعْرَابُ فِيْهِ قُدِّرَا * جَمِيْعُهُ وَهُوَ الَّذِيْ قَدْ قُصِرَا\nوَالثَّانِ مَنْقُوْصٌ وَنَصْبُهُ ظَهَرْ * وَرَفْعُهُ يُنْوَى كَذَا أَيْضًا يُجَرّ\nفَالْأَلِفَ انْوِ فِيْهِ غَيْرَ الجَزْمِ * وَأَبْدِ نَصْبَ مَا كَيَدْعُوْ يَرْمِيْ\nوَالرَّفْعَ فِيْهِمَا انْوِ، وَاحْذِفْ جَازِمَا * ثَلَاثَهُنَّ تَقْضِ حُكْمًا لَازِمَا',
        sourceArabic: 'أَلْفِيَّةُ ابْنِ مَالِكٍ — م.س. ٧٨ وَ ٧٩',
        sourceMalay: 'Alfiyah Ibnu Malik · Maqsur, Manqus & Fiil Mu\'tall (m.s. 78–79)',
        malayTranslation:
          'Namakan sebagai isim mu\'tall lafaz seperti المُصْطَفَى (maqsur: kesemua i\'rabnya ditakdirkan) dan المُحَامِيْ/المُرْتَقِيْ (manqus: nasabnya zahir, rafa\' dan jarrnya ditakdirkan). Pada fiil mu\'tall pula, takdirkanlah pada Alif selain jazm, zahirkanlah nasab seperti يَدْعُوْ dan يَرْمِيْ, takdirkan rafa\' keduanya, dan buanglah ketiga-tiga huruf ilat ketika menjazamkan.',
        takeawayMalay:
          'Ringkasan menyeluruh I\'rab isim mu\'tall (Maqsur vs Manqus) dan fiil mudari\' mu\'tall al-akhir dalam lima bait.',
      },
      {
        id: 'n4-quran-1',
        type: 'quran',
        arabicText:
          '﴿فِيْ أَحْسَنِ تَقْوِيْمٍ﴾ ۞ ﴿فِيْ المَسَاجِدِ﴾ ۞ ﴿فَإِنْ لَمْ تَفْعَلُوْا وَلَنْ تَفْعَلُوْا﴾ ۞ ﴿إِلَّا أَنْ يَعْفُوْنَ﴾ ۞ ﴿وَأَنْ تَعْفُوْا أَقْرَبُ لِلتَّقْوَى﴾',
        sourceArabic: 'سورة التين: ٤ · البقرة: ١٨٧ · البقرة: ٢٤ · البقرة: ٢٣٧',
        sourceMalay: 'Himpunan Dalil al-Quran Bab 04 (m.s. 73–75)',
        malayTranslation:
          'Dalam bentuk kejadian yang sebaik-baiknya (al-Tin: 4); di dalam masjid-masjid (al-Baqarah: 187); jika kamu tidak mampu melakukannya dan kamu sekali-kali tidak akan dapat melakukannya (al-Baqarah: 24); melainkan jika isteri-isteri itu memaafkan (al-Baqarah: 237); dan pemaafan kamu itu lebih hampir kepada takwa.',
        takeawayMalay:
          'Menunjukkan جَرّ dengan kasrah apabila Mamnu\' min al-Sarf di-idafah-kan atau ber-Alif Lam, gabungan jazm & nasab hadhf Nun pada Af\'al Khamsah, serta perbezaan kekalnya Nun Niswah pada يَعْفُوْنَ berbanding gugurnya Nun Raf\' pada تَعْفُوْا.',
      },
    ],
    irabModels: [
      {
        id: 'n4-irab-1',
        titleMalay: 'Model I\'rab Bab Sinin: دَعَانِيْ مِنْ نَجْدٍ فَإِنَّ سِنِيْنَهُ... (m.s. 64)',
        sentenceArabic: 'دَعَانِيْ مِنْ نَجْدٍ فَإِنَّ سِنِيْنَهُ * لَعِبْنَ بِنَا شِيْبًا وَشَيَّبْنَنَا مُرْدَا',
        contextMalay:
          'Nota kaki pengarang (m.s. 64, nota kaki 2) menghuraikan I\'rab «سِنِيْنَهُ» apabila mengikut hukum «حِيْنٍ».',
        breakdown: [
          {
            wordArabic: 'دَعَانِيْ',
            analysisArabic: 'دَعَا: فِعْلُ أَمْرٍ مَبْنِيٌّ عَلَى حَذْفِ النُّوْنِ، وَالأَلِفُ فَاعِلٌ، وَالنُّوْنُ لِلْوِقَايَةِ، وَاليَاءُ مَفْعُوْلٌ بِهِ.',
            analysisMalay: 'Fiil amar mabni atas hadhf nun, Alif fa\'il, Nun wiqayah, Ya\' maf\'ul bih.',
          },
          {
            wordArabic: 'سِنِيْنَهُ',
            analysisArabic: 'سِنِيْنَ: اسْمُ «إِنَّ» مَنْصُوْبٌ بِالفَتْحَةِ الظَّاهِرَةِ عَلَى النُّوْنِ مَعَ لُزُوْمِ اليَاءِ مِثْلَ «حِيْنٍ»، وَالهَاءُ مُضَافٌ إِلَيْهِ (وَلَمْ تُحْذَفِ النُّوْنُ لِلْإِضَافَةِ).',
            analysisMalay: 'Ism Inna mansub dengan fathah zahirah di atas Nun (mengikut hukum حِيْنٍ, justeru Nun tidak gugur walaupun mudaf).',
          },
          {
            wordArabic: 'لَعِبْنَ',
            analysisArabic: 'فِعْلٌ مَاضٍ مَبْنِيٌّ عَلَى السُّكُوْنِ لِاتِّصَالِهِ بِنُوْنِ النِّسْوَةِ، وَالنُّوْنُ فَاعِلٌ، وَالجُمْلَةُ خَبَرُ «إِنَّ».',
            analysisMalay: 'Fiil madi mabni atas sukun, Nun niswah fa\'il; jumlah menjadi khabar Inna.',
          },
        ],
      },
      {
        id: 'n4-irab-2',
        titleMalay: 'Model I\'rab Syahid Adhri\'at: تَنَوَّرْتُهَا مِنْ أَذْرِعَاتٍ... (m.s. 72)',
        sentenceArabic: 'تَنَوَّرْتُهَا مِنْ أَذْرِعَاتٍ وَأَهْلُهَا * بِيَثْرِبَ أَدْنَى دَارِهَا نَظَرٌ عَالِيْ',
        contextMalay:
          'Nota kaki pengarang (m.s. 72, nota kaki 2) menerangkan I\'rab «أَذْرِعَاتٍ» serta tiga wajah bacaannya.',
        breakdown: [
          {
            wordArabic: 'تَنَوَّرْتُهَا',
            analysisArabic: 'فِعْلٌ مَاضٍ وَتَاءُ الفَاعِلِ فَاعِلٌ، وَ«هَا» ضَمِيْرٌ مُتَّصِلٌ مَفْعُوْلٌ بِهِ.',
            analysisMalay: 'Fiil madi, Ta\' fa\'il, dan Ha\' maf\'ul bih.',
          },
          {
            wordArabic: 'مِنْ أَذْرِعَاتٍ',
            analysisArabic: 'جَارٌّ وَمَجْرُوْرٌ مُتَعَلِّقٌ بِـ(تَنَوَّرَ)؛ وَيُرْوَى بِكَسْرِ التَّاءِ مُنَوَّنًا (كَجَمْعِ المُؤَنَّثِ) أَوْ بِدُوْنِ تَنْوِيْنٍ أَوْ بِفَتْحِ التَّاءِ بِلَا تَنْوِيْنٍ (مَمْنُوْعًا مِنَ الصَّرْفِ لِلْعَلَمِيَّةِ وَالتَّأْنِيْثِ).',
            analysisMalay: 'Jarr majrur; boleh dibaca أَذْرِعَاتٍ (sahih), أَذْرِعَاتِ (tanpa tanwin), atau أَذْرِعَاتَ (Mamnu\' min al-Sarf).',
          },
          {
            wordArabic: 'بِيَثْرِبَ',
            analysisArabic: 'البَاءُ حَرْفُ جَرٍّ، وَ«يَثْرِبَ» مَجْرُوْرٌ بِالبَاءِ وَعَلَامَةُ جَرِّهِ الفَتْحَةُ نِيَابَةً عَنِ الكَسْرَةِ لِأَنَّهُ مَمْنُوْعٌ مِنَ الصَّرْفِ (العَلَمِيَّةُ وَالتَّأْنِيْثُ)، وَالجَارُّ وَالمَجْرُوْرُ خَبَرُ «أَهْلُهَا».',
            analysisMalay: 'Majrur dengan fathah menggantikan kasrah kerana Mamnu\' min al-Sarf (\'alamiyyah dan ta\'nith).',
          },
        ],
      },
      {
        id: 'n4-irab-3',
        titleMalay: 'Model I\'rab Perbandingan: إِلَّا أَنْ يَعْفُوْنَ vs وَأَنْ تَعْفُوْا (m.s. 75)',
        sentenceArabic: '﴿إِلَّا أَنْ يَعْفُوْنَ﴾ ۞ ﴿وَأَنْ تَعْفُوْا أَقْرَبُ لِلتَّقْوَى﴾',
        contextMalay:
          'Nota kaki penting kitab (m.s. 75, nota kaki 1) membezakan fiil mabni bersama Nun Niswah daripada Af\'al al-Khamsah.',
        breakdown: [
          {
            wordArabic: 'أَنْ يَعْفُوْنَ',
            analysisArabic: 'أَنْ: حَرْفُ مَصْدَرِيٍّ وَنَصْبٍ. يَعْفُوْ: فِعْلٌ مُضَارِعٌ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ نَصْبٍ لِاتِّصَالِهِ بِنُوْنِ النِّسْوَةِ (وَزْنُهُ: يَفْعَلْنَ، فَالوَاوُ لَامُ الكَلِمَةِ)، وَالنُّوْنُ فَاعِلٌ.',
            analysisMalay: 'Mudari\' mabni atas sukun pada kedudukan nasab (wazan يَفْعَلْنَ); Waw adalah huruf asal kata dan Nun adalah Nun Niswah (tidak gugur).',
          },
          {
            wordArabic: 'أَنْ تَعْفُوْا',
            analysisArabic: 'تَعْفُوْا: فِعْلٌ مُضَارِعٌ مَنْصُوْبٌ بِـ«أَنْ» وَعَلَامَةُ نَصْبِهِ حَذْفُ النُّوْنِ لِأَنَّهُ مِنَ الأَفْعَالِ الخَمْسَةِ (وَزْنُهُ: تَفْعُوْا)، وَالوَاوُ فَاعِلٌ.',
            analysisMalay: 'Mudari\' mansub dengan hadhf al-Nun kerana termasuk Af\'al Khamsah; Waw adalah damir jamak fa\'il.',
          },
        ],
      },
    ],
    glossary: [
      {
        termArabic: 'جَمْعُ المُذَكَّرِ السَّالِمُ',
        transliteration: 'Jam\' al-Mudhakkar al-Salim',
        meaningMalay: 'Jamak bagi lelaki berakal (\'alam atau sifat) dengan tambahan Waw+Nun atau Ya\'+Nun tanpa berubah binaan mufradnya',
        note: 'Rafa\' dengan Waw; Nasab & Jarr dengan Ya\'.',
      },
      {
        termArabic: 'بَابُ سِنِيْنَ',
        transliteration: 'Bab Sinin / Bab Sanah',
        meaningMalay: 'Isim tiga huruf yang gugur huruf ketiganya lalu diganti Ta\' Ta\'nith tanpa ada jamak taksir',
        note: 'Contoh: سَنَة → سِنُوْنَ/سِنِيْنَ, مِئَة → مِئُوْنَ/مِئِيْنَ.',
      },
      {
        termArabic: 'جَمْعُ المُؤَنَّثِ السَّالِمُ',
        transliteration: 'Jam\' al-Mu\'annath al-Salim',
        meaningMalay: 'Isim yang dijamakkan dengan tambahan Alif dan Ta\' sebagai tanda jamak',
        note: 'Di-nasab-kan dengan kasrah menggantikan fathah (أَكْرَمْتُ الفَائِزَاتِ).',
      },
      {
        termArabic: 'المَمْنُوْعُ مِنَ الصَّرْفِ',
        transliteration: 'al-Mamnu\' min al-Sarf',
        meaningMalay: 'Isim mu\'rab yang tidak menerima tanwin dan di-jarr-kan dengan fathah',
        note: 'Kembali di-jarr-kan dengan kasrah jika mudaf atau ber-أَلْ.',
      },
      {
        termArabic: 'الأَفْعَالُ الخَمْسَةُ',
        transliteration: 'al-Af\'al al-Khamsah',
        meaningMalay: 'Lima pola Fiil Mudari\' yang bersambung dengan Alif Ithnayn, Waw Jama\'ah, atau Ya\' Mukhatabah',
        note: 'Rafa\' dengan thubut al-Nun; Nasab & Jazm dengan hadhf al-Nun.',
      },
      {
        termArabic: 'المَقْصُوْرُ',
        transliteration: 'al-Ism al-Maqsur',
        meaningMalay: 'Isim mu\'rab yang berakhir dengan Alif lazimah',
        note: 'Kesemua tanda i\'rabnya muqaddarah kerana ta\'adhdhur (مُصْطَفَى).',
      },
      {
        termArabic: 'المَنْقُوْصُ',
        transliteration: 'al-Ism al-Manqus',
        meaningMalay: 'Isim mu\'rab yang berakhir dengan Ya\' lazimah selepas kasrah',
        note: 'Dammah & kasrah muqaddarah (thiqal), fathah zahirah (خِفَّة).',
      },
      {
        termArabic: 'المُعْتَلُّ الجَارِيْ مَجْرَى الصَّحِيْحِ',
        transliteration: 'Mu\'tall Jari Majra al-Sahih',
        meaningMalay: 'Isim berakhir Ya\' atau Waw yang huruf sebelumnya bertanda sukun',
        note: 'Di-i\'rab dengan baris zahir sepenuhnya seperti ظَبْيٌ dan دَلْوٌ.',
      },
      {
        termArabic: 'المُضَارِعُ المُعْتَلُّ الآخِرِ',
        transliteration: 'Mudari\' Mu\'tall al-Akhir',
        meaningMalay: 'Fiil Mudari\' yang huruf akhirnya Alif, Waw, atau Ya\'',
        note: 'Dijazamkan dengan membuang huruf ilat (لَمْ يَسْعَ، لَمْ يَدْعُ، لَمْ يَقْضِ).',
      },
      {
        termArabic: 'أُوْلُوْ وَأُوْلَاتُ',
        transliteration: 'Ulu & Ulat',
        meaningMalay: 'Isim jamak bermakna «pemilik» yang tiada kata tunggal daripada lafaznya',
        note: 'أُوْلُوْ mulhaq Jam\' Mudhakkar; أُوْلَاتُ mulhaq Jam\' Mu\'annath.',
      },
    ],
    practicalReflection: {
      titleMalay: 'Peta Ringkas 7 Bab I\'rab bil-Niyabah (Unit 2 Lengkap)',
      pointsMalay: [
        'Tiga bab isim menggantikan baris dengan huruf: Asma\' Sittah (و/ا/ي), Muthanna (ا/ي), dan Jam\' Mudhakkar Salim (و/ي).',
        'Dua bab isim menggantikan baris dengan baris: Jam\' Mu\'annath Salim (kasrah ganti fathah ketika nasab) dan Mamnu\' min al-Sarf (fathah ganti kasrah ketika jarr jika tiada أَلْ dan idafah).',
        'Dua bab fiil mudari\' menggantikan baris asal: Af\'al Khamsah (thubut & hadhf Nun) serta Mudari\' Mu\'tall al-Akhir (hadhf harf al-\'illah ketika jazm).',
      ],
      actionPromptMalay:
        'Bandingkan satu ayat mengandungi الرِّجَالُ لَنْ يَعْفُوْا dengan النِّسْوَةُ لَنْ يَعْفُوْنَ dan terangkan mengapa Nun gugur pada ayat pertama tetapi kekal pada ayat kedua.',
    },
    tutorPrompts: [
      'Apakah syarat khusus kata nama (\'Alam) dan Sifat supaya sah dijamakkan sebagai Jam\' Mudhakkar Salim?',
      'Mengapakah قُضَاةٌ dan أَبْيَاتٌ tidak dikira Jam\' Mu\'annath Salim walaupun berakhir dengan Alif dan Ta\'?',
      'Terangkan perbezaan I\'rab antara Isim Maqsur, Isim Manqus, dan Fiil Mudari\' Mu\'tall al-Akhir.',
    ],
  },
];

export const NAHU_UNIT2_EXERCISES: TextbookExercise[] = [
  {
    id: 'nahu-ex-3-1',
    subjectId: 'nahu',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 1 (m.s. 43–46)',
    arabicQuestion:
      'اذْكُرِ الأَسْمَاءَ السِّتَّةَ وَعَلَامَاتِ إِعْرَابِهَا فِيْ اللُّغَةِ المَشْهُوْرَةِ، ثُمَّ بَيِّنِ الشُّرُوْطَ العَامَّةَ الأَرْبَعَةَ وَالشَّرْطَيْنِ الخَاصَّيْنِ لِإِعْرَابِهَا بِالحُرُوْفِ.',
    malayQuestion:
      'Sebutkan enam kata Asma\' al-Sittah beserta tanda I\'rabnya dalam dialek masyhur, kemudian nyatakan empat syarat umum dan dua syarat khusus agar ia di-i\'rab-kan dengan huruf.',
    modelAnswerArabic:
      'الأَسْمَاءُ السِّتَّةُ هِيَ: أَبٌ، وَأَخٌ، وَحَمٌ، وَهَنٌ، وَفُوْهُ، وَذُوْ؛ تُرْفَعُ بِالوَاوِ وَتُنْصَبُ بِالأَلِفِ وَتُجَرُّ بِاليَاءِ. وَشُرُوْطُهَا العَامَّةُ أَرْبَعَةٌ: أَنْ تَكُوْنَ مُفْرَدَةً، مُكَبَّرَةً، مُضَافَةً، وَإِضَافَتُهَا لِغَيْرِ يَاءِ المُتَكَلِّمِ. وَيُشْتَرَطُ خَاصًّا فِيْ «ذُوْ» أَنْ تَكُوْنَ بِمَعْنَى صَاحِبٍ (مُضَافَةً لِاسْمِ جِنْسٍ ظَاهِرٍ)، وَفِيْ «فَمٍ» زَوَالُ المِيْمِ مِنْ آخِرِهَا.',
    modelAnswerMalay:
      'Asma\' al-Sittah ialah أَبٌ, أَخٌ, حَمٌ, هَنٌ, فُوْهُ, dan ذُوْ; di-rafa\'-kan dengan Waw, di-nasab-kan dengan Alif, dan di-jarr-kan dengan Ya\'. Empat syarat umumnya ialah: mufrad, mukabbar (tidak ditasghir), mudaf, dan disandarkan kepada selain Ya\' al-Mutakallim. Syarat khas bagi «ذُوْ» ialah bermakna pemilik (disandarkan kepada isim jenis zahir bukan sifat), dan bagi «فَم» ialah gugurnya huruf Mim.',
    keyPoints: [
      'Menyenaraikan keenam-enam Asma\' al-Sittah dan tanda huruf (Waw, Alif, Ya\')',
      'Menyebut 4 syarat umum: mufrad, mukabbar, mudaf, bukan kepada Ya\' Mutakallim',
      'Menyebut syarat khas bagi ذُوْ (makna صاحب) dan فَم (zawal al-Mim)',
    ],
  },
  {
    id: 'nahu-ex-3-2',
    subjectId: 'nahu',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 2 (m.s. 44–46)',
    arabicQuestion:
      'بَيِّنْ حُكْمَ إِعْرَابِ الكَلِمَاتِ الَّتِيْ تَحْتَهَا خَطٌّ مَعَ التَّعْلِيْلِ: حَضَرَ أُبَيُّكَ — أَبِيْ يُحِبُّ الضُّعَفَاءَ — هٰذَا فَمٌ يَنْطِقُ بِالحَقِّ — جَاءَنِيْ ذُوْ قَامَ.',
    malayQuestion:
      'Nyatakan cara I\'rab atau Bina\' bagi perkataan أُبَيُّكَ, أَبِيْ, فَمٌ, dan ذُوْ dalam ayat di atas berserta sebabnya.',
    modelAnswerArabic:
      '«أُبَيُّكَ»: مُعْرَبٌ بِالحَرَكَاتِ الظَّاهِرَةِ (فَاعِلٌ مَرْفُوْعٌ بِالضَّمَّةِ) لِأَنَّهُ مُصَغَّرٌ فَخَالَفَ شَرْطَ التَّكْبِيْرِ. «أَبِيْ»: مُعْرَبٌ بِحَرَكَاتٍ مُقَدَّرَةٍ عَلَى مَا قَبْلَ يَاءِ المُتَكَلِّمِ (مُبْتَدَأٌ مَرْفُوْعٌ بِضَمَّةٍ مُقَدَّرَةٍ) لِإِضَافَتِهِ إِلَى يَاءِ المُتَكَلِّمِ. «فَمٌ»: مُعْرَبٌ بِالحَرَكَاتِ الظَّاهِرَةِ (خَبَرٌ مَرْفُوْعٌ بِالضَّمَّةِ) لِبَقَاءِ المِيْمِ فِيْهِ. «ذُوْ»: اسْمٌ مَوْصُوْلٌ مَبْنِيٌّ عَلَى السُّكُوْنِ فِيْ مَحَلِّ رَفْعٍ فَاعِلٌ (لِأَنَّهُ ذُو الطَّائِيَّةُ بِمَعْنَى الَّذِيْ).',
    modelAnswerMalay:
      '«أُبَيُّكَ» di-i\'rab dengan baris zahir (dammah) kerana ditasghirkan. «أَبِيْ» di-i\'rab dengan baris muqaddarah sebelum Ya\' kerana disandarkan kepada Ya\' al-Mutakallim. «فَمٌ» di-i\'rab dengan baris zahir kerana huruf Mim masih kekal. «ذُوْ» adalah Mabni (Dhu al-Ta\'iyyah bermakna الَّذِيْ) pada kedudukan rafa\' fa\'il.',
    keyPoints: [
      'أُبَيُّكَ = baris zahir kerana tasghir',
      'أَبِيْ = baris muqaddarah kerana idafah kepada Ya\' Mutakallim',
      'فَمٌ = baris zahir kerana kekal Mim; ذُوْ = mabni kerana bermakna الَّذِيْ',
    ],
  },
  {
    id: 'nahu-ex-3-3',
    subjectId: 'nahu',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 3 (m.s. 47–50)',
    arabicQuestion:
      'قَارِنْ بَيْنَ اللُّغَاتِ الثَّلَاثِ الوَارِدَةِ فِيْ «أَبٍ، وَأَخٍ، وَحَمٍ» مَعَ التَّمْثِيْلِ لِكُلِّ لُغَةٍ فِيْ حَالَةِ الجَرِّ، ثُمَّ وَضِّحِ الشَّاهِدَ فِيْ: «بِأَبِهِ اقْتَدَى عَدِيٌّ فِيْ الكَرَمْ * وَمَنْ يُشَابِهْ أَبَهُ فَمَا ظَلَمْ».',
    malayQuestion:
      'Bandingkan tiga dialek yang terdapat pada أَبٌ, أَخٌ, dan حَمٌ berserta contoh keadaan jarr setiap satunya, kemudian jelaskan syahid pada bait syair Ru\'bah di atas.',
    modelAnswerArabic:
      'اللُّغَاتُ الثَّلَاثُ هِيَ: ١– الإِتْمَامُ (بِالحُرُوْفِ: أَعْطِفُ عَلَى أَبِيْكَ)، وَهِيَ أَشْهَرُهَا. ٢– القَصْرُ (لُزُوْمُ الأَلِفِ بِحَرَكَاتٍ مُقَدَّرَةٍ: أُعْجِبْتُ بِأَبَاكَ). ٣– النَّقْصُ (حَذْفُ حَرْفِ العِلَّةِ وَالإِعْرَابُ بِالحَرَكَاتِ الظَّاهِرَةِ: أَعْطِفُ عَلَى أَبِكَ). وَالشَّاهِدُ فِيْ البَيْتِ: «بِأَبِهِ» وَ«أَبَهُ»، حَيْثُ جَاءَتْ كَلِمَةُ «أَبٍ» مَنْقُوْصَةً فِيْ المَوْضِعَيْنِ وَمُعْرَبَةً بِالكَسْرَةِ الظَّاهِرَةِ فِيْ الأُوْلَى وَالفَتْحَةِ الظَّاهِرَةِ فِيْ الثَّانِيَةِ.',
    modelAnswerMalay:
      'Tiga dialek itu ialah: (1) Itmam — huruf penuh, contoh jarr: عَلَى أَبِيْكَ (paling masyhur); (2) Qasr — kekal Alif dengan baris muqaddarah, contoh jarr: بِأَبَاكَ; dan (3) Naqs — gugur huruf ilat dengan baris zahir, contoh jarr: عَلَى أَبِكَ. Syahid pada bait syair ialah «بِأَبِهِ» (majrur dengan kasrah zahir) dan «أَبَهُ» (mansub dengan fathah zahir) mengikut dialek Naqs.',
    keyPoints: [
      'Membandingkan Itmam, Qasr, dan Naqs dengan contoh jarr yang tepat',
      'Menjelaskan syahid «بِأَبِهِ» dan «أَبَهُ» (dialek Naqs dengan baris zahir)',
    ],
  },
  {
    id: 'nahu-ex-3-4',
    subjectId: 'nahu',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 4 (m.s. 51–53)',
    arabicQuestion:
      'عَرِّفِ المُثَنَّى، وَاذْكُرْ لِمَاذَا خَرَجَتِ الكَلِمَاتُ الآتِيَةُ مِنْ حَدِّ المُثَنَّى الحَقِيْقِيِّ: «زَوْجٌ»، «اثْنَانِ»، «القَمَرَيْنِ»، «زَيْدَانُ».',
    malayQuestion:
      'Takrifkan al-Muthanna dan nyatakan sebab kalimah «زَوْجٌ», «اثْنَانِ», «القَمَرَيْنِ», dan «زَيْدَانُ» terkeluar daripada takrif Muthanna hakiki.',
    modelAnswerArabic:
      'المُثَنَّى: اسْمٌ دَلَّ عَلَى اثْنَيْنِ أَوِ اثْنَتَيْنِ بِزِيَادَةٍ فِيْ آخِرِهِ، صَالِحٍ لِلتَّجْرِيْدِ وَعَطْفِ مِثْلِهِ عَلَيْهِ. فَتَخْرُجُ كَلِمَةُ «زَوْجٌ» لِأَنَّهَا دَلَّتْ عَلَى اثْنَيْنِ بِدُوْنِ زِيَادَةٍ، وَ«اثْنَانِ» لِأَنَّهَا لَا تَصْلُحُ لِلتَّجْرِيْدِ إِذْ لَا مُفْرَدَ لَهَا، وَ«القَمَرَيْنِ» لِأَنَّهَا ثُنِّيَتْ بِالتَّغْلِيْبِ فَيُعْطَفُ غَيْرُهُ عَلَيْهِ (قَمَرٌ وَشَمْسٌ) لَا مِثْلُهُ، وَ«زَيْدَانُ» لِأَنَّهَا عَلَمٌ سُمِّيَ بِهِ شَخْصٌ وَاحِدٌ فَلَا يَدُلُّ الآنَ عَلَى اثْنَيْنِ.',
    modelAnswerMalay:
      'Muthanna ialah isim yang menunjukkan dua dengan tambahan di akhirnya, sah ditanggalkan tambahan itu, serta sah di-\'ataf-kan kepada seumpamanya. Maka: «زَوْجٌ» terkeluar kerana tiada tambahan huruf; «اثْنَانِ» kerana tiada bentuk tunggal (tidak sah tajrid); «القَمَرَيْنِ» kerana dibentuk secara taghlib (bulan dan matahari, bukan dua bulan); dan «زَيْدَانُ» kerana dijadikan nama khas bagi satu orang.',
    keyPoints: [
      'Menyebut semua unsur takrif Muthanna',
      'زَوْجٌ (tiada ziyadah), اثْنَانِ (tiada mufrad/tajrid)',
      'القَمَرَيْنِ (taghlib), زَيْدَانُ (nama khas / ma summiya bil-muthanna)',
    ],
  },
  {
    id: 'nahu-ex-3-5',
    subjectId: 'nahu',
    lessonId: 3,
    questionNumber: 'Bab 03 · Soalan 5 (m.s. 53–55)',
    arabicQuestion:
      'مَا الفَرْقُ فِيْ الإِعْرَابِ بَيْنَ «كِلَا» فِيْ: «أَكْرَمْتُ الطَّالِبَيْنِ كِلَيْهِمَا» وَ«كِلْتَا» فِيْ: ﴿كِلْتَا الجَنَّتَيْنِ آتَتْ أُكُلَهَا﴾؟ ثُمَّ بَيِّنِ الفَرْقَ الضَّبْطِيَّ بَيْنَ يَاءِ المُثَنَّى وَيَاءِ جَمْعِ المُذَكَّرِ السَّالِمِ.',
    malayQuestion:
      'Apakah perbezaan I\'rab antara «كِلَيْهِمَا» dan «كِلْتَا الجَنَّتَيْنِ» dalam kedua-dua contoh tersebut? Kemudian terangkan perbezaan baris antara Ya\' Muthanna dengan Ya\' Jam\' Mudhakkar Salim.',
    modelAnswerArabic:
      '«كِلَيْهِمَا» مُلْحَقَةٌ بِالمُثَنَّى وَمَنْصُوْبَةٌ بِاليَاءِ لِإِضَافَتِهَا إِلَى الضَّمِيْرِ (تَوْكِيْدٌ مَعْنَوِيٌّ). أَمَّا «كِلْتَا» فِيْ الآيَةِ فَأُضِيْفَتْ إِلَى اسْمٍ ظَاهِرٍ (الجَنَّتَيْنِ) فَلَزِمَتْهَا الأَلِفُ وَأُعْرِبَتْ بِضَمَّةٍ مُقَدَّرَةٍ عَلَى الأَلِفِ كَالمَقْصُوْرِ (مُبْتَدَأٌ). أَمَّا يَاءُ المُثَنَّى فَمَفْتُوْحٌ مَا قَبْلَهَا مَكْسُوْرٌ مَا بَعْدَهَا (المُسَافِرَيْنِ)، وَيَاءُ جَمْعِ المُذَكَّرِ السَّالِمِ مَكْسُوْرٌ مَا قَبْلَهَا مَفْتُوْحٌ مَا بَعْدَهَا (المُسَافِرِيْنَ).',
    modelAnswerMalay:
      '«كِلَيْهِمَا» di-i\'rab sebagai Mulhaq bil-Muthanna (mansub dengan Ya\') kerana disandarkan kepada damir, sedangkan «كِلْتَا» dalam ayat tersebut disandarkan kepada isim zahir (الجَنَّتَيْنِ), maka ia kekal ber-Alif dan di-rafa\'-kan dengan dammah muqaddarah seperti isim maqsur. Perbezaan barisnya: Ya\' Muthanna berbaris fathah sebelumnya dan kasrah pada Nun selepasnya (المُسَافِرَيْنِ), manakala Ya\' Jam\' Mudhakkar Salim berbaris kasrah sebelumnya dan fathah pada Nun selepasnya (المُسَافِرِيْنَ).',
    keyPoints: [
      'كِلَيْهِمَا = Mulhaq Muthanna (mansub dengan Ya\') kerana idafah kepada damir',
      'كِلْتَا = dammah muqaddarah atas Alif kerana idafah kepada isim zahir',
      'Fathah sebelum Ya\' + kasrah Nun (Muthanna) vs kasrah sebelum Ya\' + fathah Nun (Jam\')',
    ],
  },
  {
    id: 'nahu-ex-4-1',
    subjectId: 'nahu',
    lessonId: 4,
    questionNumber: 'Bab 04 · Soalan 14 & 15 (m.s. 81)',
    arabicQuestion:
      'لَا يُجْمَعُ جَمْعَ مُذَكَّرٍ سَالِمٍ إِلَّا العَلَمُ أَوِ الصِّفَةُ، فَمَا شُرُوْطُ كُلٍّ مِنْهُمَا مَعَ التَّمْثِيْلِ؟ ثُمَّ اذْكُرِ الأَنْوَاعَ المُلْحَقَةَ بِهِ.',
    malayQuestion:
      'Apakah syarat-syarat bagi kata \'Alam dan Sifat yang boleh dijamakkan sebagai Jam\' Mudhakkar Salim berserta contohnya, serta sebutkan kelompok kata Mulhaq bil-Jam\'?',
    modelAnswerArabic:
      'يُشْتَرَطُ فِيْ العَلَمِ: أَنْ يَكُوْنَ لِمُذَكَّرٍ عَاقِلٍ، خَالِيًا مِنْ تَاءِ التَّأْنِيْثِ وَمِنَ التَّرْكِيْبِ (المَزْجِيِّ وَالإِسْنَادِيِّ) وَمِنْ عَلَامَةِ التَّثْنِيَةِ وَالجَمْعِ، مِثْلُ: مُحَمَّدُوْنَ وَعَامِرُوْنَ. وَيُشْتَرَطُ فِيْ الصِّفَةِ: أَنْ تَكُوْنَ لِمُذَكَّرٍ عَاقِلٍ، خَالِيَةً مِنَ التَّاءِ، وَلَيْسَتْ عَلَى وَزْنِ أَفْعَلَ فَعْلَاءَ وَلَا فَعْلَانَ فَعْلَى وَلَا مِمَّا يَسْتَوِيْ فِيْهِ المُذَكَّرُ وَالمُؤَنَّثُ، مِثْلُ: صَالِحُوْنَ وَمُذْنِبُوْنَ. وَيُلْحَقُ بِهِ: أُوْلُوْ، وَعِشْرُوْنَ وَبَابُهُ، وَأَهْلُوْنَ، وَعَالَمُوْنَ، وَعِلِّيُّوْنَ، وَأَرَضُوْنَ، وَبَنُوْنَ، وَسِنُوْنَ وَبَابُهُ، وَمَا سُمِّيَ بِهِ كَزَيْدُوْنَ.',
    modelAnswerMalay:
      'Syarat \'Alam: nama khas lelaki berakal, bebas Ta\' Ta\'nith, bebas tarkib mazji/isnadi, dan bebas tanda muthanna/jamak (contoh: مُحَمَّدُوْنَ). Syarat Sifat: sifat lelaki berakal, bebas Ta\', bukan wazan أَفْعَل فَعْلَاء (أَحْمَر), bukan فَعْلَان فَعْلَى (سَكْرَان), dan bukan yang sama lelaki/perempuan (صَبُوْر), seperti صَالِحُوْنَ. Antara Mulhaqnya: أُوْلُوْ, عِشْرُوْنَ–تِسْعُوْنَ, أَهْلُوْنَ, عَالَمُوْنَ, عِلِّيُّوْنَ, أَرَضُوْنَ, بَنُوْنَ, سِنُوْنَ, dan nama khas seperti زَيْدُوْنَ.',
    keyPoints: [
      'Menyatakan syarat \'Alam (mudhakkar, \'aqil, tiada Ta\', tiada tarkib mazji/isnadi, tiada tanda dual/jamak)',
      'Menyatakan syarat Sifat (mudhakkar, \'aqil, tiada Ta\', bukan أَفْعَل/فَعْلَان/صَبُوْر)',
      'Menyenaraikan jenis Mulhaq bi-Jam\' al-Mudhakkar beserta contoh',
    ],
  },
  {
    id: 'nahu-ex-4-2',
    subjectId: 'nahu',
    lessonId: 4,
    questionNumber: 'Bab 04 · Soalan 16 & 17 (m.s. 81)',
    arabicQuestion:
      'مَا بَابُ «سِنِيْنَ»؟ وَمَا الطَّرِيْقَتَانِ فِيْ إِعْرَابِهِ؟ ثُمَّ لِمَ لَمْ تَكُنْ كَلِمَتَا «شَفَةٍ» وَ«شَاةٍ» مِنْ بَابِ «سَنَةٍ»؟',
    malayQuestion:
      'Apakah takrif Bab «سِنِيْنَ» dan dua cara I\'rabnya? Mengapakah perkataan «شَفَةٌ» dan «شَاةٌ» tidak termasuk dalam Bab «سَنَةٌ»?',
    modelAnswerArabic:
      'بَابُ «سِنِيْنَ» (سَنَةٍ): كُلُّ اسْمٍ ثُلَاثِيٍّ حُذِفَتْ لَامُهُ وَعُوِّضَ عَنْهَا هَاءُ التَّأْنِيْثِ وَلَمْ يُسْمَعْ لَهُ جَمْعُ تَكْسِيْرٍ (مِثْلُ: سَنَةٍ وَمِئَةٍ وَثُبَةٍ وَعِضَةٍ وَعِزَةٍ). وَيُعْرَبُ بِطَرِيْقَتَيْنِ: الأُوْلَى كَجَمْعِ المُذَكَّرِ بِالوَاوِ وَاليَاءِ (وَهُوَ الأَشْهَرُ)، وَالثَّانِيَةُ بِلُزُوْمِ اليَاءِ وَالإِعْرَابِ بِحَرَكَاتٍ ظَاهِرَةٍ عَلَى النُّوْنِ كَـ«حِيْنٍ» سَمَاعًا (مَرَّتْ سِنِيْنٌ طَوِيْلَةٌ). وَلَمْ تَكُنْ «شَفَةٌ» وَ«شَاةٌ» مِنْ هٰذَا البَابِ لِأَنَّهُ قَدْ سُمِعَ لَهُمَا جَمْعُ تَكْسِيْرٍ عَنِ العَرَبِ (شِفَاهٌ وَشِيَاهٌ).',
    modelAnswerMalay:
      'Bab «سِنِيْنَ» ialah isim tiga huruf yang digugurkan huruf ketiganya (Lam) lalu diganti Ta\' Ta\'nith serta tidak memiliki jamak taksir. Ia di-i\'rab secara masyhur dengan Waw/Ya\' (سِنُوْنَ/سِنِيْنَ), atau mengekalkan Ya\' dengan baris zahir di atas Nun seperti حِيْنٍ secara sima\'i. Kata شَفَةٌ dan شَاةٌ tidak termasuk bab ini kerana kedua-duanya mempunyai jamak taksir (شِفَاهٌ dan شِيَاهٌ).',
    keyPoints: [
      'Menyatakan 3 syarat Bab Sinin: tiga huruf, gugur Lam diganti Ta\', tiada jamak taksir',
      'Menyebut 2 cara I\'rab: Waw/Ya\' vs baris zahir di atas Nun seperti حِيْنٍ',
      'Menjelaskan pengecualian شَفَةٌ dan شَاةٌ kerana adanya jamak taksir (شِفَاهٌ، شِيَاهٌ)',
    ],
  },
  {
    id: 'nahu-ex-4-3',
    subjectId: 'nahu',
    lessonId: 4,
    questionNumber: 'Bab 04 · Soalan 19, 20 & 21 (m.s. 81)',
    arabicQuestion:
      'لِمَ لَمْ تَكُنِ الكَلِمَاتُ الآتِيَةُ جَمْعَ مُؤَنَّثٍ سَالِمًا مَعَ أَنَّ آخِرَهَا أَلِفٌ وَتَاءٌ: «أَصْوَاتٌ»، «أَقْوَاتٌ»، «قُضَاةٌ»، «غُزَاةٌ»؟ ثُمَّ اذْكُرِ المَذَاهِبَ الثَّلَاثَةَ فِيْ إِعْرَابِ مَا سُمِّيَ بِهِ كَـ«أَذْرِعَاتٍ».',
    malayQuestion:
      'Mengapakah perkataan «أَصْوَاتٌ», «أَقْوَاتٌ», «قُضَاةٌ», dan «غُزَاةٌ» bukan Jam\' Mu\'annath Salim walaupun berakhir dengan Alif dan Ta\'? Kemudian nyatakan tiga mazhab I\'rab bagi nama khas seperti «أَذْرِعَاتٍ».',
    modelAnswerArabic:
      '«أَصْوَاتٌ» وَ«أَقْوَاتٌ» لَيْسَتَا جَمْعَ مُؤَنَّثٍ لِأَنَّ التَّاءَ فِيْهِمَا أَصْلِيَّةٌ (صَوْتٌ وَقُوْتٌ). وَ«قُضَاةٌ» وَ«غُزَاةٌ» لِأَنَّ الأَلِفَ فِيْهِمَا مُنْقَلِبَةٌ عَنْ أَصْلٍ (قُضَيَةٌ وَغُزَوَةٌ)؛ فَجَمِيْعُهَا جَمْعُ تَكْسِيْرٍ تُنْصَبُ بِالفَتْحَةِ. أَمَّا مَا سُمِّيَ بِهِ كَـ«أَذْرِعَاتٍ» فَفِيْهِ ثَلَاثَةُ مَذَاهِبَ: ١– إِعْرَابُ جَمْعِ المُؤَنَّثِ بِالضَّمَّةِ وَالكَسْرَةِ مَعَ التَّنْوِيْنِ (الصَّحِيْحُ)، ٢– مِثْلُهُ بِدُوْنِ تَنْوِيْنٍ، ٣– إِعْرَابُ المَمْنُوْعِ مِنَ الصَّرْفِ (يُجَرُّ بِالفَتْحَةِ بِلَا تَنْوِيْنٍ).',
    modelAnswerMalay:
      '«أَصْوَاتٌ» dan «أَقْوَاتٌ» bukan Jam\' Mu\'annath Salim kerana Ta\'nya asli (صَوْت، قُوْت); «قُضَاةٌ» dan «غُزَاةٌ» bukan kerana Alifnya berbalik daripada huruf asal (قُضَيَة، غُزَوَة) — semuanya jamak taksir (mansub dengan fathah). Pada nama khas seperti أَذْرِعَاتٍ terdapat 3 mazhab: (1) Jam\' Mu\'annath dengan tanwin (sahih), (2) tanpa tanwin, dan (3) Mamnu\' min al-Sarf (jarr dengan fathah tanpa tanwin).',
    keyPoints: [
      'أَصْوَاتٌ / أَقْوَاتٌ = Ta\' asli; قُضَاةٌ / غُزَاةٌ = Alif bukan tambahan (jamak taksir)',
      'Tiga mazhab bagi أَذْرِعَاتٍ: kasrah bertanwin, kasrah tanpa tanwin, dan Mamnu\' min al-Sarf',
    ],
  },
  {
    id: 'nahu-ex-4-4',
    subjectId: 'nahu',
    lessonId: 4,
    questionNumber: 'Bab 04 · Soalan 22 (m.s. 81)',
    arabicQuestion:
      'كَيْفَ يُعْرَبُ المَمْنُوْعُ مِنَ الصَّرْفِ وَمَتَى يُجَرُّ بِالكَسْرَةِ؟ وَكَيْفَ يُعْرَبُ كُلٌّ مِنَ المَقْصُوْرِ وَالمَنْقُوْصِ وَالفِعْلِ المُضَارِعِ المُعْتَلِّ الآخِرِ مَعَ التَّمْثِيْلِ؟',
    malayQuestion:
      'Bagaimanakah I\'rab Mamnu\' min al-Sarf dan bilakah ia di-jarr-kan dengan kasrah? Terangkan juga I\'rab Isim Maqsur, Isim Manqus, dan Fiil Mudari\' Mu\'tall al-Akhir berserta contohnya.',
    modelAnswerArabic:
      'المَمْنُوْعُ مِنَ الصَّرْفِ يُرْفَعُ بِالضَّمَّةِ وَيُنْصَبُ وَيُجَرُّ بِالفَتْحَةِ بِلَا تَنْوِيْنٍ (سَلَّمْتُ عَلَى أَحْمَدَ)، وَيُجَرُّ بِالكَسْرَةِ إِذَا أُضِيْفَ أَوِ اقْتَرَنَ بِـ«أَلْ» (فِيْ أَحْسَنِ تَقْوِيْمٍ، فِيْ المَسَاجِدِ). وَالمَقْصُوْرُ تُقَدَّرُ عَلَيْهِ الحَرَكَاتُ الثَّلَاثُ (جَاءَ مُصْطَفَى). وَالمَنْقُوْصُ تُقَدَّرُ عَلَيْهِ الضَّمَّةُ وَالكَسْرَةُ وَتَظْهَرُ الفَتْحَةُ (رَأَيْتُ القَاضِيَ). وَالمُضَارِعُ المُعْتَلُّ الآخِرِ تُقَدَّرُ الضَّمَّةُ فِيْ رَفْعِهِ (يَخْشَى، يَدْعُوْ، يَرْمِيْ)، وَتَظْهَرُ الفَتْحَةُ عَلَى الوَاوِ وَاليَاءِ (لَنْ يَرْجُوَ، لَنْ يَرْمِيَ) وَتُقَدَّرُ عَلَى الأَلِفِ (لَنْ يَسْعَى)، وَيُجْزَمُ بِحَذْفِ حَرْفِ العِلَّةِ (لَمْ يَسْعَ، لَمْ يَدْعُ، لَمْ يَقْضِ).',
    modelAnswerMalay:
      'Mamnu\' min al-Sarf di-rafa\'-kan dengan dammah serta di-nasab/jarr-kan dengan fathah tanpa tanwin, tetapi kembali di-jarr-kan dengan kasrah apabila mudaf atau ber-أَلْ. Isim Maqsur mengambil ketiga-tiga baris secara muqaddarah; Isim Manqus mengambil dammah dan kasrah muqaddarah tetapi fathah zahirah; Fiil Mudari\' Mu\'tall mengambil dammah muqaddarah, fathah zahirah pada Waw/Ya\' (muqaddarah pada Alif), dan jazam dengan membuang huruf ilat.',
    keyPoints: [
      'Mamnu\' min al-Sarf: jarr fathah kecuali jika mudaf atau ber-أَلْ',
      'Maqsur (semua muqaddarah) vs Manqus (fathah zahirah)',
      'Mudari\' Mu\'tall: rafa\' muqaddarah, nasab zahirah pada Waw/Ya\', jazm dengan hadhf harf al-\'illah',
    ],
  },
  {
    id: 'nahu-ex-4-5',
    subjectId: 'nahu',
    lessonId: 4,
    questionNumber: 'Bab 04 · Tatbiqat 4 (m.s. 82)',
    arabicQuestion:
      'أَعْرِبْ مَا تَحْتَهُ خَطٌّ وَوَضِّحِ المُلْحَقَ بِجَمْعِ المُذَكَّرِ السَّالِمِ وَسَبَبَهُ: ﴿المَالُ وَالبَنُوْنَ زِيْنَةُ الحَيَاةِ الدُّنْيَا﴾ — ﴿عَنِ اليَمِيْنِ وَعَنِ الشِّمَالِ عِزِيْنَ﴾ — ﴿إِنَّ كِتَابَ الأَبْرَارِ لَفِيْ عِلِّيِّيْنَ﴾ — ﴿الحَمْدُ لِلّٰهِ رَبِّ العَالَمِيْنَ﴾.',
    malayQuestion:
      'Berikan I\'rab bagi kalimah «البَنُوْنَ», «عِزِيْنَ», «عِلِّيِّيْنَ», dan «العَالَمِيْنَ» dalam ayat al-Quran di atas, serta nyatakan mengapa kesemuanya tergolong sebagai Mulhaq bukan Jam\' Mudhakkar Salim hakiki.',
    modelAnswerArabic:
      '«البَنُوْنَ»: مَعْطُوْفٌ عَلَى «المَالُ» مَرْفُوْعٌ بِالوَاوِ (مُلْحَقٌ لِأَنَّ مُفْرَدَهُ «ابْنٌ» تَغَيَّرَ بِنَاؤُهُ فِيْ الجَمْعِ). «عِزِيْنَ»: حَالٌ مَنْصُوْبٌ بِاليَاءِ (مُلْحَقٌ مِنْ بَابِ سِنِيْنَ لِأَنَّ مُفْرَدَهُ «عِزَةٌ» مُؤَنَّثٌ غَيْرُ عَاقِلٍ). «عِلِّيِّيْنَ»: مَجْرُوْرٌ بِـ«فِيْ» وَعَلَامَةُ جَرِّهِ اليَاءُ (مُلْحَقٌ لِأَنَّهُ اسْمٌ لِأَعْلَى الجَنَّةِ غَيْرُ عَاقِلٍ). «العَالَمِيْنَ»: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ بِاليَاءِ (مُلْحَقٌ لِأَنَّ مُفْرَدَهُ «عَالَمٌ» اسْمُ جِنْسٍ جَامِدٌ لَيْسَ عَلَمًا وَلَا صِفَةً).',
    modelAnswerMalay:
      '«البَنُوْنَ» ma\'tuf marfu\' dengan Waw (Mulhaq kerana binaan mufradnya ابْنٌ berubah). «عِزِيْنَ» hal mansub dengan Ya\' (Mulhaq Bab Sinin kerana mufradnya عِزَةٌ mu\'annath bukan berakal). «عِلِّيِّيْنَ» majrur dengan Ya\' (Mulhaq kerana nama tingkat syurga yang tidak berakal). «العَالَمِيْنَ» mudaf ilayh majrur dengan Ya\' (Mulhaq kerana mufradnya عَالَمٌ isim jins bukan \'alam atau sifat).',
    keyPoints: [
      'I\'rab tepat bagi setiap kalimah (Ma\'tuf/Waw, Hal/Ya\', Majrur/Ya\', Mudaf Ilayh/Ya\')',
      'Sebab ilhak: berubah binaan mufrad (بَنُوْنَ), Bab Sinin (عِزِيْنَ), tidak berakal (عِلِّيِّيْنَ), isim jins (العَالَمِيْنَ)',
    ],
  },
  {
    id: 'nahu-ex-4-6',
    subjectId: 'nahu',
    lessonId: 4,
    questionNumber: 'Bab 04 · Tatbiqat 5 (m.s. 82)',
    arabicQuestion:
      'أَعْرِبْ مَا تَحْتَهُ خَطٌّ وَبَيِّنِ العَلَامَةَ الفَرْعِيَّةَ وَالسَّبَبَ: ﴿وَإِنْ كُنَّ أُوْلَاتِ حَمْلٍ﴾ — ﴿وَلَا تَمْشِ فِيْ الأَرْضِ مَرَحًا﴾ — ﴿فَإِنْ لَمْ تَفْعَلُوْا وَلَنْ تَفْعَلُوْا﴾ — «عَدْلُ الحَاكِمِ يَوْمًا يَعْدِلُ عِبَادَةَ سِنِيْنَ».',
    malayQuestion:
      'I\'rabkan perkataan «أُوْلَاتِ», «تَمْشِ», «تَفْعَلُوْا», dan «سِنِيْنَ» serta nyatakan tanda I\'rab cabang (Far\'iyyah) dan sebabnya.',
    modelAnswerArabic:
      '«أُوْلَاتِ»: خَبَرُ «كَانَ» مَنْصُوْبٌ بِالكَسْرَةِ نِيَابَةً عَنِ الفَتْحَةِ لِأَنَّهُ مُلْحَقٌ بِجَمْعِ المُؤَنَّثِ السَّالِمِ. «تَمْشِ»: فِعْلٌ مُضَارِعٌ مَجْزُوْمٌ بِـ«لَا» النَّاهِيَةِ وَعَلَامَةُ جَزْمِهِ حَذْفُ حَرْفِ العِلَّةِ (اليَاءِ) نِيَابَةً عَنِ السُّكُوْنِ لِأَنَّهُ مُعْتَلُّ الآخِرِ. «تَفْعَلُوْا» (الأُوْلَى وَالثَّانِيَةُ): فِعْلٌ مُضَارِعٌ مَجْزُوْمٌ بِـ«لَمْ» / مَنْصُوْبٌ بِـ«لَنْ» وَعَلَامَةُ جَزْمِهِ أَوْ نَصْبِهِ حَذْفُ النُّوْنِ نِيَابَةً عَنِ السُّكُوْنِ وَالفَتْحَةِ لِأَنَّهُ مِنَ الأَفْعَالِ الخَمْسَةِ. «سِنِيْنَ»: مُضَافٌ إِلَيْهِ مَجْرُوْرٌ وَعَلَامَةُ جَرِّهِ اليَاءُ نِيَابَةً عَنِ الكَسْرَةِ لِأَنَّهُ مُلْحَقٌ بِجَمْعِ المُذَكَّرِ السَّالِمِ.',
    modelAnswerMalay:
      '«أُوْلَاتِ» khabar kana mansub dengan kasrah ganti fathah (Mulhaq Jam\' Mu\'annath). «تَمْشِ» mudari\' majzum dengan membuang huruf ilat Ya\' ganti sukun (Mu\'tall al-Akhir). «تَفْعَلُوْا» majzum/mansub dengan membuang Nun ganti sukun/fathah (Af\'al Khamsah). «سِنِيْنَ» mudaf ilayh majrur dengan Ya\' ganti kasrah (Mulhaq Jam\' Mudhakkar).',
    keyPoints: [
      'أُوْلَاتِ = kasrah ganti fathah; تَمْشِ = buang Ya\' ganti sukun',
      'تَفْعَلُوْا = buang Nun ganti sukun/fathah; سِنِيْنَ = Ya\' ganti kasrah',
    ],
  },
];

export const NAHU_UNIT2_FLASHCARDS: Flashcard[] = [
  {
    id: 'nahu-fc-3-1',
    subjectId: 'nahu',
    lessonId: 3,
    frontArabic: 'الأَسْمَاءُ السِّتَّةُ وَشُرُوْطُهَا',
    frontHintMalay: 'Enam Kata & Syarat I\'rab Huruf (m.s. 43–47)',
    backTitleMalay: 'أَبٌ، أَخٌ، حَمٌ، هَنٌ، فُوْهُ، ذُوْ',
    backExplanationMalay:
      'Rafa\' dengan Waw, Nasab dengan Alif, Jarr dengan Ya\' dengan 4 syarat umum (mufrad, mukabbar, mudaf, bukan kepada Ya\' Mutakallim) + 2 syarat khas (ذُوْ bermakna pemilik; فَم tanpa Mim).',
    dalilRef: 'وَارْفَعْ بِوَاوٍ وَانْصِبَنَّ بِالأَلِفْ * وَاجْرُرْ بِيَاءٍ مَا مِنَ الأَسْمَا أُضِفْ',
  },
  {
    id: 'nahu-fc-3-2',
    subjectId: 'nahu',
    lessonId: 3,
    frontArabic: 'اللُّغَاتُ الثَّلَاثُ: الإِتْمَامُ وَالقَصْرُ وَالنَّقْصُ',
    frontHintMalay: 'Dialek dalam Asma\' Sittah (m.s. 47–50)',
    backTitleMalay: 'Huruf Penuh vs Alif Tetap vs Baris Zahir',
    backExplanationMalay:
      'Pada أَبٌ، أَخٌ، حَمٌ: Itmam paling masyhur, Qasr (kekal Alif seperti أَبَاكَ) pertengahan, Naqs (gugur huruf akhir seperti أَبُكَ) jarang. Pada هَنٌ, Naqs lebih fasih daripada Itmam.',
    dalilRef: 'وَالنَّقْصُ فِيْ هٰذَا الأَخِيْرِ أَحْسَنُ * وَقَصْرُهَا مِنْ نَقْصِهِنَّ أَشْهَرُ',
  },
  {
    id: 'nahu-fc-3-3',
    subjectId: 'nahu',
    lessonId: 3,
    frontArabic: 'المُلْحَقُ بِالمُثَنَّى',
    frontHintMalay: '3 Kelompok Kata Mengikut I\'rab Muthanna (m.s. 53–54)',
    backTitleMalay: 'Tiada Mufrad · Taghlib · Nama Khas',
    backExplanationMalay:
      'Merangkumi: (1) كِلَا dan كِلْتَا apabila disandarkan kepada damir, serta اثْنَانِ وَاثْنَتَانِ mutlak; (2) Muthanna Taghlib seperti القَمَرَيْنِ dan الأَبَوَيْنِ; (3) Nama khas bentuk muthanna seperti زَيْدَان.',
    dalilRef: 'كَذَاكَ اثْنَانِ وَاثْنَتَانِ * كَابْنَيْنِ وَابْنَتَيْنِ يَجْرِيَانِ',
  },
  {
    id: 'nahu-fc-3-4',
    subjectId: 'nahu',
    lessonId: 3,
    frontArabic: 'كِلَا وَكِلْتَا مَعَ الضَّمِيْرِ وَالظَّاهِرِ',
    frontHintMalay: 'Syarat Penggantian Huruf (m.s. 53–54)',
    backTitleMalay: 'Damir → Muthanna | Isim Zahir → Maqsur',
    backExplanationMalay:
      'Dengan damir: الطَّالِبَانِ كِلَاهُمَا / الطَّالِبَيْنِ كِلَيْهِمَا (Alif & Ya\'). Dengan isim zahir: كِلْتَا الجَنَّتَيْنِ / عَلَى كِلَا الرَّجُلَيْنِ (tetap Alif dengan baris muqaddarah).',
    dalilRef: 'بِالأَلِفِ ارْفَعِ المُثَنَّى وَكِلَا * إِذَا بِمُضْمَرٍ مُضَافًا وُصِلَا',
  },
  {
    id: 'nahu-fc-4-1',
    subjectId: 'nahu',
    lessonId: 4,
    frontArabic: 'شُرُوْطُ جَمْعِ المُذَكَّرِ السَّالِمِ',
    frontHintMalay: 'Untuk \'Alam & Sifat (m.s. 57–60)',
    backTitleMalay: 'Lelaki Berakal · Bebas Ta\' · Bebas Tarkib/Wazan Terlarang',
    backExplanationMalay:
      '\'Alam: lelaki berakal, tiada Ta\' (طَلْحَة), tiada tarkib mazji/isnadi, tiada tanda dual/jamak. Sifat: lelaki berakal, tiada Ta\', bukan أَفْعَل فَعْلَاء, فَعْلَان فَعْلَى, atau sama jantina (صَبُوْر).',
    dalilRef: 'وَارْفَعْ بِوَاوٍ وَبِيَا اجْرُرْ وَانْصِبِ * سَالِمَ جَمْعِ عَامِرٍ وَمُذْنِبِ',
  },
  {
    id: 'nahu-fc-4-2',
    subjectId: 'nahu',
    lessonId: 4,
    frontArabic: 'بَابُ سِنِيْنَ (بَابُ سَنَةٍ)',
    frontHintMalay: 'Kaedah & Pengecualian (m.s. 62–65)',
    backTitleMalay: '3 Huruf Gugur Lam + Ta\' Ta\'nith + Tiada Jamak Taksir',
    backExplanationMalay:
      'Contoh sah: سَنَة (سِنِيْنَ), مِئَة (مِئِيْنَ), ثُبَة (ثُبِيْنَ), عِضَة (عِضِيْنَ), عِزَة (عِزِيْنَ). Tidak termasuk شَفَة/شَاة kerana ada jamak taksir (شِفَاه، شِيَاه).',
    dalilRef: 'وَمِثْلُ حِيْنٍ قَدْ يَرِدْ ذَا البَابُ وَهُوَ عِنْدَ قَوْمٍ يَطَّرِدْ',
  },
  {
    id: 'nahu-fc-4-3',
    subjectId: 'nahu',
    lessonId: 4,
    frontArabic: 'جَمْعُ المُؤَنَّثِ السَّالِمُ وَالمُلْحَقُ بِهِ',
    frontHintMalay: 'Penggantian Kasrah & Nama Khas (m.s. 68–73)',
    backTitleMalay: 'Alif & Ta\' Tambahan · Nasab dengan Kasrah',
    backExplanationMalay:
      'أَصْوَاتٌ dan قُضَاةٌ ialah jamak taksir (Ta\'/Alif asli), bukan Jam\' Mu\'annath. Mulhaqnya: أُوْلَاتُ serta nama khas seperti أَذْرِعَاتٍ (3 mazhab bacaan).',
    dalilRef: 'وَمَا بِتَا وَأَلِفٍ قَدْ جُمِعَا * يُكْسَرُ فِيْ الجَرِّ وَفِيْ النَّصْبِ مَعَا',
  },
  {
    id: 'nahu-fc-4-4',
    subjectId: 'nahu',
    lessonId: 4,
    frontArabic: 'شَرْطُ جَرِّ المَمْنُوْعِ مِنَ الصَّرْفِ بِالفَتْحَةِ',
    frontHintMalay: 'Bilakah Kembali Berbaris Kasrah? (m.s. 73)',
    backTitleMalay: 'Tiada Mudaf & Tiada «أَلْ» → Fathah',
    backExplanationMalay:
      'Asal: سَلَّمْتُ عَلَى أَحْمَدَ (fathah tanpa tanwin). Jika mudaf (فِيْ أَحْسَنِ تَقْوِيْمٍ) atau ber-أَلْ (فِيْ المَسَاجِدِ) maka kembali di-jarr-kan dengan kasrah.',
    dalilRef: 'وَجُرَّ بِالفَتْحَةِ مَا لَا يَنْصَرِفْ * مَا لَمْ يُضَفْ أَوْ يَكُ بَعْدَ «أَلْ» رَدِفْ',
  },
  {
    id: 'nahu-fc-4-5',
    subjectId: 'nahu',
    lessonId: 4,
    frontArabic: 'الرِّجَالُ يَعْفُوْنَ vs النِّسْوَةُ يَعْفُوْنَ',
    frontHintMalay: 'Af\'al Khamsah vs Nun al-Niswah (m.s. 75)',
    backTitleMalay: 'يَفْعُوْنَ (Mu\'rab) vs يَفْعَلْنَ (Mabni)',
    backExplanationMalay:
      'Pada lelaki: Nun adalah tanda rafa\' (gugur: وَأَنْ تَعْفُوْا). Pada perempuan: Waw huruf akar dan Nun ialah damir Nun Niswah (tetap: إِلَّا أَنْ يَعْفُوْنَ).',
    dalilRef: 'فَإِنْ لَمْ تَفْعَلُوْا وَلَنْ تَفْعَلُوْا ۞ إِلَّا أَنْ يَعْفُوْنَ',
  },
  {
    id: 'nahu-fc-4-6',
    subjectId: 'nahu',
    lessonId: 4,
    frontArabic: 'المَقْصُوْرُ وَالمَنْقُوْصُ وَالمُضَارِعُ المُعْتَلُّ',
    frontHintMalay: 'Ringkasan Baris Muqaddarah & Hadhf (m.s. 75–79)',
    backTitleMalay: 'Ta\'adhdhur · Thiqal · Hadhf Harf al-\'Illah',
    backExplanationMalay:
      'Maqsur (مُصْطَفَى): 3 baris muqaddarah. Manqus (القَاضِيْ): fathah zahirah, dammah/kasrah muqaddarah. Mudari\' Mu\'tall: fathah zahirah pada Waw/Ya\' sahaja; jazm buang huruf ilat.',
    dalilRef: 'وَاحْذِفْ جَازِمًا ثَلَاثَهُنَّ تَقْضِ حُكْمًا لَازِمَا',
  },
];

export const NAHU_UNIT2_QUIZZES: QuizQuestion[] = [
  {
    id: 'nahu-q-3-1',
    subjectId: 'nahu',
    lessonId: 3,
    questionMalay:
      'Manakah antara ayat berikut yang mengandungi Asma\' al-Sittah yang di-i\'rab-kan dengan HURUF (Waw, Alif, atau Ya\')?',
    questionArabic:
      'أَيُّ الأَمْثِلَةِ الآتِيَةِ يُعْرَبُ فِيْهِ الاِسْمُ بِالحُرُوْفِ إِعْرَابَ الأَسْمَاءِ السِّتَّةِ؟',
    options: [
      'أَبِيْ يُحِبُّ الضُّعَفَاءَ',
      'حَضَرَ أُبَيُّكَ الكَرِيْمُ',
      'هٰذَا فَمٌ يَنْطِقُ بِالحَقِّ',
      'اسْتَمِعْ إِلَى نَصِيْحَةِ أَبِيْكَ',
    ],
    correctIndex: 3,
    explanationMalay:
      'Dalam «أَبِيْكَ», kata «أَبٌ» memenuhi kesemua 4 syarat umum (mufrad, mukabbar, mudaf, dan disandarkan kepada Kaf bukan Ya\' al-Mutakallim), maka ia majrur dengan Ya\'.',
  },
  {
    id: 'nahu-q-3-2',
    subjectId: 'nahu',
    lessonId: 3,
    questionMalay:
      'Apakah hukum perkataan «ذُوْ» dalam syair «فَحَسْبِيَ مِنْ ذُوْ عِنْدَهُمْ مَا كَفَانِيَا»?',
    questionArabic:
      'مَا حُكْمُ كَلِمَةِ «ذُوْ» فِيْ قَوْلِ الشَّاعِرِ: فَحَسْبِيَ مِنْ ذُوْ عِنْدَهُمْ مَا كَفَانِيَا؟',
    options: [
      'Mu\'rab majrur dengan Waw kerana dialek Itmam',
      'Isim Mawsul (Dhu al-Ta\'iyyah) yang Mabni atas Sukun pada kedudukan jarr',
      'Mu\'rab dengan baris muqaddarah seperti isim maqsur',
      'Mu\'rab dengan baris zahir mengikut dialek Naqs',
    ],
    correctIndex: 1,
    explanationMalay:
      '«ذُوْ» di sini bermakna «الَّذِيْ» (Dhu al-Ta\'iyyah), bukan bermakna «صَاحِب»; maka ia tidak termasuk Asma\' al-Sittah yang mu\'rab, sebaliknya kekal Mabni dengan Waw.',
  },
  {
    id: 'nahu-q-3-3',
    subjectId: 'nahu',
    lessonId: 3,
    questionMalay:
      'Mengapakah kata «كِلَا» dalam ayat «سَلَّمْتُ عَلَى كِلَا الرَّجُلَيْنِ» kekal dengan Alif dan tidak bertukar menjadi «كِلَيْ»?',
    questionArabic:
      'لِمَاذَا لَزِمَتِ الأَلِفُ كَلِمَةَ «كِلَا» فِيْ قَوْلِكَ: سَلَّمْتُ عَلَى كِلَا الرَّجُلَيْنِ؟',
    options: [
      'Kerana ia disandarkan kepada isim zahir bukan kepada damir',
      'Kerana ia mengikut dialek Naqs dalam Asma\' al-Sittah',
      'Kerana ia berada dalam keadaan rafa\' sebagai fa\'il',
      'Kerana lafaz كِلَا tidak boleh dimasuki huruf jarr',
    ],
    correctIndex: 0,
    explanationMalay:
      '«كِلَا» dan «كِلْتَا» hanya mengikut I\'rab Muthanna (dengan Alif dan Ya\') apabila disandarkan kepada damir; jika disandarkan kepada isim zahir (الرَّجُلَيْنِ), ia kekal ber-Alif dengan baris muqaddarah seperti isim maqsur.',
  },
  {
    id: 'nahu-q-3-4',
    subjectId: 'nahu',
    lessonId: 3,
    questionMalay:
      'Dalam kalimah «إِنَّ هٰذَانِ لَسَاحِرَانِ», bagaimanakah kedudukan I\'rab «هٰذَانِ» menurut huraian kitab?',
    questionArabic:
      'كَيْفَ خُرِّجَ قَوْلُهُ تَعَالَى: ﴿إِنَّ هٰذَانِ لَسَاحِرَانِ﴾ فِيْ الكِتَابِ؟',
    options: [
      'Mengikut dialek Itmam dalam Asma\' al-Sittah',
      'Mengikut dialek Bani al-Harith dan Kinanah yang mengekalkan Alif pada Muthanna dengan fathah muqaddarah',
      'Kerana هٰذَانِ adalah Jam\' Mudhakkar Salim',
      'Kerana إِنَّ tidak beramal pada Isim Isharah',
    ],
    correctIndex: 1,
    explanationMalay:
      'Sebahagian kabilah Arab seperti Bani al-Harith dan Kinanah mengekalkan huruf Alif pada Muthanna dalam ketiga-tiga keadaan rafa\', nasab dan jarr lalu meng-i\'rab-kannya dengan baris muqaddarah di atas Alif.',
  },
  {
    id: 'nahu-q-4-1',
    subjectId: 'nahu',
    lessonId: 4,
    questionMalay:
      'Manakah antara perkataan berikut yang SAH dijamakkan sebagai Jam\' Mudhakkar Salim secara qiyasi?',
    questionArabic:
      'أَيُّ الكَلِمَاتِ الآتِيَةِ يَجُوْزُ جَمْعُهَا جَمْعَ مُذَكَّرٍ سَالِمٍ قِيَاسًا؟',
    options: [
      'طَلْحَة (nama khas lelaki berakhir Ta\' Ta\'nith)',
      'عَلَّامَة (sifat berlebih-lebihan dengan Ta\')',
      'صَبُوْر (sifat sama bentuk lelaki dan perempuan)',
      'مُذْنِب (sifat lelaki berakal tanpa Ta\')',
    ],
    correctIndex: 3,
    explanationMalay:
      '«مُذْنِب» memenuhi semua syarat Sifat untuk Jam\' Mudhakkar Salim (مُذْنِبُوْنَ), manakala طَلْحَة dan عَلَّامَة berakhir Ta\' Ta\'nith, dan صَبُوْر sama bentuk untuk lelaki dan perempuan.',
  },
  {
    id: 'nahu-q-4-2',
    subjectId: 'nahu',
    lessonId: 4,
    questionMalay:
      'Mengapakah perkataan «شَفَة» dan «شَاة» TIDAK termasuk dalam Bab «سِنِيْنَ»?',
    questionArabic:
      'لِمَاذَا لَا تَدْخُلُ كَلِمَتَا «شَفَةٍ» وَ«شَاةٍ» فِيْ بَابِ «سِنِيْنَ»؟',
    options: [
      'Kerana kedua-duanya mempunyai jamak taksir yang didengari daripada Arab (شِفَاهٌ dan شِيَاهٌ)',
      'Kerana kedua-duanya ialah kata nama khas lelaki',
      'Kerana huruf ketiganya tidak digugurkan',
      'Kerana kedua-duanya dijamakkan dengan Alif dan Ta\' sahaja',
    ],
    correctIndex: 0,
    explanationMalay:
      'Syarat Bab «سِنِيْنَ» ialah tidak ada jamak taksir baginya; oleh kerana شَفَةٌ dijamakkan kepada شِفَاهٌ dan شَاةٌ kepada شِيَاهٌ, ia tidak dijamakkan seperti سِنِيْنَ melainkan secara shadh.',
  },
  {
    id: 'nahu-q-4-3',
    subjectId: 'nahu',
    lessonId: 4,
    questionMalay:
      'Apakah jenis jamak bagi perkataan «أَصْوَاتٌ» dan «قُضَاةٌ» serta tanda nasabnya?',
    questionArabic:
      'مَا نَوْعُ الجَمْعِ فِيْ «أَصْوَاتٍ» وَ«قُضَاةٍ» وَمَا عَلَامَةُ نَصْبِهِمَا؟',
    options: [
      'Jam\' Mu\'annath Salim, mansub dengan kasrah',
      'Jam\' Taksir, mansub dengan fathah (kerana Ta\' pada أَصْوَاتٌ dan Alif pada قُضَاةٌ bukan tambahan)',
      'Mulhaq Jam\' Mu\'annath, mansub dengan kasrah',
      'Jam\' Mudhakkar Salim, mansub dengan Ya\'',
    ],
    correctIndex: 1,
    explanationMalay:
      'Pada «أَصْوَاتٌ» huruf Ta\' adalah huruf asal (صَوْتٌ), dan pada «قُضَاةٌ» huruf Alif berpindah daripada Ya\' (قُضَيَةٌ); maka kedua-duanya ialah Jam\' Taksir yang mansub dengan fathah.',
  },
  {
    id: 'nahu-q-4-4',
    subjectId: 'nahu',
    lessonId: 4,
    questionMalay:
      'Mengapakah perkataan «المَسَاجِدِ» dalam ayat ﴿وَأَنْتُمْ عَاكِفُوْنَ فِيْ المَسَاجِدِ﴾ di-jarr-kan dengan kasrah bukan fathah?',
    questionArabic:
      'لِمَاذَا جُرَّتْ كَلِمَةُ «المَسَاجِدِ» بِالكَسْرَةِ فِيْ قَوْلِهِ تَعَالَى: ﴿فِيْ المَسَاجِدِ﴾؟',
    options: [
      'Kerana ia bukan Mamnu\' min al-Sarf',
      'Kerana ia disertai «أَلْ» (al-Ta\'rif)',
      'Kerana ia merupakan Jam\' Mu\'annath Salim',
      'Kerana huruf sebelumnya ialah huruf qasam',
    ],
    correctIndex: 1,
    explanationMalay:
      '«مَسَاجِدُ» ialah Mamnu\' min al-Sarf (sighah muntaha al-jumu\'), namun apabila ia disertai «أَلْ» atau di-idafah-kan, ia kembali di-jarr-kan dengan kasrah.',
  },
  {
    id: 'nahu-q-4-5',
    subjectId: 'nahu',
    lessonId: 4,
    questionMalay:
      'Dalam ayat ﴿إِلَّا أَنْ يَعْفُوْنَ﴾, mengapakah huruf Nun pada «يَعْفُوْنَ» tidak digugurkan walaupun didahului oleh «أَنْ» yang menasabkan?',
    questionArabic:
      'لِمَاذَا ثَبَتَتِ النُّوْنُ فِيْ «إِلَّا أَنْ يَعْفُوْنَ» مَعَ دُخُوْلِ «أَنْ» النَّاصِبَةِ؟',
    options: [
      'Kerana Nun itu ialah Nun al-Niswah (damir fa\'il perempuan) dan fiilnya Mabni atas Sukun, bukan Af\'al Khamsah',
      'Kerana أَنْ di situ tidak beramal',
      'Kerana يَعْفُوْنَ ialah bentuk mufrad bagi lelaki',
      'Kerana ia dibaca mengikut dialek Bani Asad',
    ],
    correctIndex: 0,
    explanationMalay:
      '«يَعْفُوْنَ» bagi perempuan mengikut wazan يَفْعَلْنَ; Waw adalah huruf akar kata dan Nun adalah damir Nun al-Niswah, justeru fiil ini mabni atas sukun pada kedudukan nasab dan Nunnya tidak gugur.',
  },
  {
    id: 'nahu-q-4-6',
    subjectId: 'nahu',
    lessonId: 4,
    questionMalay:
      'Manakah antara ayat berikut yang menunjukkan tanda I\'rab ZAHIR (bukan muqaddarah) pada isim atau fiil mu\'tall?',
    questionArabic:
      'أَيُّ الأَمْثِلَةِ الآتِيَةِ تَظْهَرُ فِيْهِ حَرَكَةُ الإِعْرَابِ عَلَى المُعْتَلِّ وَلَا تُقَدَّرُ؟',
    options: [
      'جَاءَ مُصْطَفَى إِلَى المَدْرَسَةِ',
      'يَدْعُوْ المُؤْمِنُ رَبَّهُ',
      'قَابَلْتُ القَاضِيَ فِيْ المَحْكَمَةِ',
      'لَنْ يَسْعَى الصَّالِحُ إِلَى الشَّرِّ',
    ],
    correctIndex: 2,
    explanationMalay:
      'Pada Isim Manqus («القَاضِيَ»), fathah ketika nasab dizahirkan di atas huruf Ya\' kerana ringan (khiffah), manakala pada Maqsur (مُصْطَفَى / يَسْعَى) dan rafa\' fiil mu\'tall (يَدْعُوْ) barisnya ditakdirkan.',
  },
];
