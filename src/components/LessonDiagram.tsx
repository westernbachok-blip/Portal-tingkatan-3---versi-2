import React from 'react';
import type { Lesson } from '../types/curriculum';

interface LessonDiagramProps {
  diagramKey: NonNullable<Lesson['diagramKey']>;
}

export const LessonDiagram: React.FC<LessonDiagramProps> = ({ diagramKey }) => {
  switch (diagramKey) {
    case 'azimah':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah tangga keazaman teguh daripada niat kepada kejayaan"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          <path d="M24 188 H336" stroke="#E5DEC9" strokeWidth="1" />
          {/* Three ascending steps */}
          <rect x="38" y="138" width="84" height="44" rx="4" fill="#F4EFE4" stroke="#92641E" strokeWidth="1.2" />
          <text x="80" y="158" textAnchor="middle" fill="#1F1D1A" fontSize="11" fontWeight="600">
            1. Niat Mulia
          </text>
          <text x="80" y="173" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            الحَزْمُ وَالتَّفْكِيْرُ
          </text>

          <rect x="138" y="94" width="84" height="88" rx="4" fill="#F4EFE4" stroke="#14532D" strokeWidth="1.2" />
          <text x="180" y="124" textAnchor="middle" fill="#14532D" fontSize="11" fontWeight="600">
            2. Sabar &amp; Usaha
          </text>
          <text x="180" y="140" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            الثَّبَاتُ عَلَى العَمَلِ
          </text>

          <rect x="238" y="42" width="88" height="140" rx="4" fill="#14532D" />
          <text x="282" y="88" textAnchor="middle" fill="#FBF8F1" fontSize="11.5" fontWeight="600">
            3. Hasil Nyata
          </text>
          <text x="282" y="106" textAnchor="middle" fill="#E5DEC9" fontSize="9.5">
            النَّجَاحُ وَالبِنَاءُ
          </text>
          <text x="282" y="132" textAnchor="middle" fill="#F4EFE4" fontSize="9">
            أُولُو العَزْمِ
          </text>

          <path d="M98 128 C120 100, 145 86, 175 84" stroke="#92641E" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
          <path d="M196 84 C215 62, 232 48, 255 36" stroke="#14532D" strokeWidth="1.5" fill="none" />
          <circle cx="255" cy="36" r="3" fill="#92641E" />
        </svg>
      );

    case 'zulm':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah tiga jenis kezaliman dalam Islam"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          <circle cx="180" cy="48" r="28" fill="#991B1B" />
          <text x="180" y="46" textAnchor="middle" fill="#FBF8F1" fontSize="11" fontWeight="600">
            الظُّلْمُ
          </text>
          <text x="180" y="60" textAnchor="middle" fill="#F4EFE4" fontSize="9">
            Kezaliman
          </text>

          <line x1="180" y1="76" x2="66" y2="122" stroke="#991B1B" strokeWidth="1.2" />
          <line x1="180" y1="76" x2="180" y2="122" stroke="#92641E" strokeWidth="1.2" />
          <line x1="180" y1="76" x2="294" y2="122" stroke="#991B1B" strokeWidth="1.2" />

          <rect x="20" y="124" width="94" height="72" rx="6" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="1.2" />
          <text x="67" y="145" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="600">
            1. Terhadap Allah
          </text>
          <text x="67" y="162" textAnchor="middle" fill="#1F1D1A" fontSize="9.5">
            Syirik &amp; Ingkar
          </text>
          <text x="67" y="179" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            لَا تُغْفَرُ بِدُوْنِ تَوْبَةٍ
          </text>

          <rect x="133" y="124" width="94" height="72" rx="6" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="1.2" />
          <text x="180" y="145" textAnchor="middle" fill="#92641E" fontSize="10.5" fontWeight="600">
            2. Sesama Insan
          </text>
          <text x="180" y="162" textAnchor="middle" fill="#1F1D1A" fontSize="9.5">
            Harta, Maruah, Darah
          </text>
          <text x="180" y="179" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            مَرْهُوْنٌ بِحَقِّ العِبَادِ
          </text>

          <rect x="246" y="124" width="94" height="72" rx="6" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="1.2" />
          <text x="293" y="145" textAnchor="middle" fill="#1F1D1A" fontSize="10.5" fontWeight="600">
            3. Diri Sendiri
          </text>
          <text x="293" y="162" textAnchor="middle" fill="#1F1D1A" fontSize="9.5">
            Maksiat &amp; Dosa
          </text>
          <text x="293" y="179" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            تَحْتَ المَشِيْئَةِ
          </text>
        </svg>
      );

    case 'tawadu':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah merendah diri mengangkat darjat seorang mukmin"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          {/* Gentle arch symbolizing elevation through humility */}
          <path d="M40 165 Q180 42 320 165" stroke="#E5DEC9" strokeWidth="1.5" fill="none" />
          <path d="M74 156 C125 156, 152 80, 180 80 C208 80, 235 156, 286 156" stroke="#14532D" strokeWidth="2" fill="none" />

          <rect x="30" y="140" width="96" height="50" rx="6" fill="#F4EFE4" stroke="#E5DEC9" />
          <text x="78" y="161" textAnchor="middle" fill="#1F1D1A" fontSize="10" fontWeight="600">
            Menundukkan Diri
          </text>
          <text x="78" y="177" textAnchor="middle" fill="#625B4F" fontSize="9">
            تَوَاضَعَ لِلّٰهِ
          </text>

          <rect x="132" y="34" width="96" height="50" rx="6" fill="#14532D" />
          <text x="180" y="55" textAnchor="middle" fill="#FBF8F1" fontSize="10.5" fontWeight="600">
            Diangkat Darjat
          </text>
          <text x="180" y="71" textAnchor="middle" fill="#E5DEC9" fontSize="9">
            رَفَعَهُ اللهُ
          </text>

          <rect x="234" y="140" width="96" height="50" rx="6" fill="#F4EFE4" stroke="#E5DEC9" />
          <text x="282" y="161" textAnchor="middle" fill="#1F1D1A" fontSize="10" fontWeight="600">
            Menerima Kebenaran
          </text>
          <text x="282" y="177" textAnchor="middle" fill="#625B4F" fontSize="9">
            قَبُوْلُ الحَقِّ
          </text>
        </svg>
      );

    case 'kibr':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah dua unsur utama takabbur dalam hadis Nabi SAW"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          <rect x="108" y="24" width="144" height="44" rx="6" fill="#991B1B" />
          <text x="180" y="44" textAnchor="middle" fill="#FBF8F1" fontSize="11.5" fontWeight="600">
            الكِبْرُ (Takabbur)
          </text>
          <text x="180" y="59" textAnchor="middle" fill="#F4EFE4" fontSize="9">
            Penghalang Syurga
          </text>

          <line x1="148" y1="68" x2="96" y2="112" stroke="#991B1B" strokeWidth="1.2" />
          <line x1="212" y1="68" x2="264" y2="112" stroke="#991B1B" strokeWidth="1.2" />

          <rect x="24" y="114" width="144" height="78" rx="6" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="1.2" />
          <text x="96" y="138" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="600">
            بَطَرُ الحَقِّ
          </text>
          <text x="96" y="156" textAnchor="middle" fill="#1F1D1A" fontSize="10">
            Menolak Kebenaran
          </text>
          <text x="96" y="174" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            Enggan tunduk kepada dalil &amp; nasihat
          </text>

          <rect x="192" y="114" width="144" height="78" rx="6" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="1.2" />
          <text x="264" y="138" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="600">
            غَمْطُ النَّاسِ
          </text>
          <text x="264" y="156" textAnchor="middle" fill="#1F1D1A" fontSize="10">
            Memandang Hina Orang
          </text>
          <text x="264" y="174" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            Merasa diri lebih mulia &amp; sempurna
          </text>
        </svg>
      );

    case 'izzah':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah perbezaan antara kemuliaan diri dan kesombongan"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          <line x1="180" y1="24" x2="180" y2="196" stroke="#E5DEC9" strokeWidth="1.2" strokeDasharray="4 4" />

          <rect x="24" y="34" width="138" height="152" rx="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.2" />
          <text x="93" y="58" textAnchor="middle" fill="#14532D" fontSize="11" fontWeight="600">
            عِزَّةُ النَّفْسِ
          </text>
          <text x="93" y="75" textAnchor="middle" fill="#1F1D1A" fontSize="10">
            Kemuliaan Diri
          </text>
          <line x1="44" y1="88" x2="142" y2="88" stroke="#E5DEC9" strokeWidth="1" />
          <text x="93" y="110" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            Bersumberkan iman
          </text>
          <text x="93" y="130" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            Enggan mengemis
          </text>
          <text x="93" y="150" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            Menghormati sesama insan
          </text>

          <rect x="198" y="34" width="138" height="152" rx="6" fill="#F4EFE4" stroke="#991B1B" strokeWidth="1.2" />
          <text x="267" y="58" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="600">
            الكِبْرُ وَالغُرُوْرُ
          </text>
          <text x="267" y="75" textAnchor="middle" fill="#1F1D1A" fontSize="10">
            Sombong &amp; Bongkak
          </text>
          <line x1="218" y1="88" x2="316" y2="88" stroke="#E5DEC9" strokeWidth="1" />
          <text x="267" y="110" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            Bersumberkan hawa nafsu
          </text>
          <text x="267" y="130" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            Menolak kebenaran
          </text>
          <text x="267" y="150" textAnchor="middle" fill="#625B4F" fontSize="9.5">
            Merendahkan orang lain
          </text>
        </svg>
      );

    case 'ihsan':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah empat cabang ihsan dalam ibadat dan muamalat"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          <circle cx="180" cy="110" r="38" fill="#14532D" />
          <text x="180" y="106" textAnchor="middle" fill="#FBF8F1" fontSize="12" fontWeight="600">
            الإِحْسَانُ
          </text>
          <text x="180" y="122" textAnchor="middle" fill="#E5DEC9" fontSize="9.5">
            Ihsan Menyeluruh
          </text>

          <rect x="20" y="24" width="112" height="48" rx="6" fill="#FFFFFF" stroke="#E5DEC9" />
          <text x="76" y="45" textAnchor="middle" fill="#14532D" fontSize="10" fontWeight="600">
            1. Ibadat kepada Allah
          </text>
          <text x="76" y="60" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            Seolah-olah melihat-Nya
          </text>

          <rect x="228" y="24" width="112" height="48" rx="6" fill="#FFFFFF" stroke="#E5DEC9" />
          <text x="284" y="45" textAnchor="middle" fill="#14532D" fontSize="10" fontWeight="600">
            2. Ibu Bapa &amp; Keluarga
          </text>
          <text x="284" y="60" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            Birr al-Walidain &amp; kasih
          </text>

          <rect x="20" y="148" width="112" height="48" rx="6" fill="#FFFFFF" stroke="#E5DEC9" />
          <text x="76" y="169" textAnchor="middle" fill="#92641E" fontSize="10" fontWeight="600">
            3. Jiran &amp; Fakir Miskin
          </text>
          <text x="76" y="184" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            Santuni &amp; elak menyakiti
          </text>

          <rect x="228" y="148" width="112" height="48" rx="6" fill="#FFFFFF" stroke="#E5DEC9" />
          <text x="284" y="169" textAnchor="middle" fill="#92641E" fontSize="10" fontWeight="600">
            4. Haiwan &amp; Pekerjaan
          </text>
          <text x="284" y="184" textAnchor="middle" fill="#625B4F" fontSize="8.5">
            Itqan &amp; ihsan menyembelih
          </text>

          <line x1="132" y1="64" x2="152" y2="82" stroke="#92641E" strokeWidth="1.2" />
          <line x1="228" y1="64" x2="208" y2="82" stroke="#92641E" strokeWidth="1.2" />
          <line x1="132" y1="156" x2="152" y2="138" stroke="#92641E" strokeWidth="1.2" />
          <line x1="228" y1="156" x2="208" y2="138" stroke="#92641E" strokeWidth="1.2" />
        </svg>
      );

    case 'husn_zann':
      return (
        <svg
          viewBox="0 0 360 220"
          className="w-full h-auto"
          role="img"
          aria-label="Rajah husn al-zann kepada Allah dan sesama manusia"
        >
          <rect width="360" height="220" rx="8" fill="#FBF8F1" />
          <rect x="26" y="34" width="144" height="148" rx="6" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.2" />
          <text x="98" y="60" textAnchor="middle" fill="#14532D" fontSize="10.5" fontWeight="600">
            حُسْنُ الظَّنِّ بِاللهِ
          </text>
          <text x="98" y="78" textAnchor="middle" fill="#1F1D1A" fontSize="9.5">
            Sangka Baik kepada Allah
          </text>
          <line x1="46" y1="92" x2="150" y2="92" stroke="#E5DEC9" />
          <text x="98" y="114" textAnchor="middle" fill="#625B4F" fontSize="9">
            Yakin rahmat &amp; keampunan
          </text>
          <text x="98" y="134" textAnchor="middle" fill="#625B4F" fontSize="9">
            Disertai taubat &amp; amal soleh
          </text>
          <text x="98" y="154" textAnchor="middle" fill="#92641E" fontSize="8.5">
            Bukan angan-angan kosong
          </text>

          <rect x="190" y="34" width="144" height="148" rx="6" fill="#FFFFFF" stroke="#92641E" strokeWidth="1.2" />
          <text x="262" y="60" textAnchor="middle" fill="#92641E" fontSize="10.5" fontWeight="600">
            حُسْنُ الظَّنِّ بِالنَّاسِ
          </text>
          <text x="262" y="78" textAnchor="middle" fill="#1F1D1A" fontSize="9.5">
            Sangka Baik Sesama Insan
          </text>
          <line x1="210" y1="92" x2="314" y2="92" stroke="#E5DEC9" />
          <text x="262" y="114" textAnchor="middle" fill="#625B4F" fontSize="9">
            Elak tajassus &amp; tuduhan
          </text>
          <text x="262" y="134" textAnchor="middle" fill="#625B4F" fontSize="9">
            Berikan keuzuran yang baik
          </text>
          <text x="262" y="154" textAnchor="middle" fill="#14532D" fontSize="8.5">
            Memelihara ukhuwah Islamiyah
          </text>
        </svg>
      );
  }
};
