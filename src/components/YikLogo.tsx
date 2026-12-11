import React, { useId } from 'react';

interface YikLogoProps {
  className?: string;
}

export const YikLogo: React.FC<YikLogoProps> = ({ className = 'h-24 w-24' }) => {
  const uid = useId().replace(/:/g, '');
  const shieldClipId = `yik-shield-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 220 225"
      className={className}
      role="img"
      aria-label="Logo Rasmi Yayasan Islam Kelantan"
    >
      <defs>
        <clipPath id={shieldClipId}>
          <path d="M 44 16 L 176 16 L 176 112 C 176 150 144 176 110 190 C 76 176 44 150 44 112 Z" />
        </clipPath>
      </defs>

      {/* Outer Metallic Grey Shield Frame & Crisp Dark Outline */}
      <path
        d="M 38 10 L 182 10 L 182 113 C 182 154 148 182 110 197 C 72 182 38 154 38 113 Z"
        fill="#E5E7EB"
        stroke="#1F2937"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Clipped Two-Tone Shield Interior (Royal Blue Top + Crimson Red Bottom) */}
      <g clipPath={`url(#${shieldClipId})`}>
        {/* Top Royal Blue Band */}
        <rect x="40" y="14" width="140" height="79" fill="#1852A4" />
        {/* Bottom Crimson Red Band */}
        <rect x="40" y="93" width="140" height="102" fill="#DE1E26" />
        {/* Subtle crisp division line */}
        <line x1="40" y1="93" x2="180" y2="93" stroke="#111827" strokeWidth="1" opacity="0.45" />
      </g>

      {/* Inner Shield Trim */}
      <path
        d="M 44 16 L 176 16 L 176 112 C 176 150 144 176 110 190 C 76 176 44 150 44 112 Z"
        fill="none"
        stroke="#374151"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Open White Kitab (Top Blue Band) */}
      <g transform="translate(110, 44)">
        {/* Book Dark Binding / Shadow Base */}
        <path
          d="M -42 15 C -26 9 -10 11 0 18 C 10 11 26 9 42 15 L 44 19 C 26 14 10 16 0 23 C -10 16 -26 14 -44 19 Z"
          fill="#111827"
        />
        {/* Outer Lower Pages Layer */}
        <path
          d="M -40 12 L -35 -10 C -22 -14 -8 -12 0 -4 C 8 -12 22 -14 35 -10 L 40 12 C 25 8 10 10 0 17 C -10 10 -25 8 -40 12 Z"
          fill="#F9FAFB"
          stroke="#111827"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Upper Open Pages Layer */}
        <path
          d="M -35 -10 L -29 -17 C -18 -20 -6 -16 0 -7 C 6 -16 18 -20 29 -17 L 35 -10 C 22 -14 8 -12 0 -4 C -8 -12 -22 -14 -35 -10 Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Center Book Spine & Circle */}
        <line x1="0" y1="-7" x2="0" y2="17" stroke="#111827" strokeWidth="1.6" />
        <circle cx="0" cy="18" r="5.5" fill="#111827" />
        {/* Text Lines Left Page */}
        <path d="M -25 -9 Q -16 -10 -7 -5" fill="none" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M -27 -3 Q -17 -4 -7 1" fill="none" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M -29 3 Q -18 2 -7 7" fill="none" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M -30 8 Q -19 7 -8 11" fill="none" stroke="#111827" strokeWidth="1.3" strokeLinecap="round" />
        {/* Text Lines Right Page */}
        <path d="M 7 -5 Q 16 -10 25 -9" fill="none" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 7 1 Q 17 -4 27 -3" fill="none" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 7 7 Q 18 2 29 3" fill="none" stroke="#111827" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 8 11 Q 19 7 30 8" fill="none" stroke="#111827" strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Arabic Calligraphy: المؤسسة الإسلامية بكلنتان */}
      <text
        x="110"
        y="83"
        textAnchor="middle"
        direction="rtl"
        lang="ar"
        fill="#FACC15"
        fontSize="14.5"
        fontWeight="700"
        fontFamily="'Amiri', 'Noto Naskh Arabic', serif"
      >
        المؤسسة الإسلامية بكلنتان
      </text>

      {/* Kelantan Emblem in White (Crimson Red Band) */}
      <g transform="translate(110, 136)" fill="#FFFFFF">
        {/* Upward Crescent Moon */}
        <path
          d="M -25 -2 A 26 26 0 1 0 25 -2 A 20.5 21 0 1 1 -25 -2 Z"
          fill="#FFFFFF"
        />

        {/* Five-Pointed Star */}
        <polygon
          points="0,-24 3,-15 12,-15 5,-9 7,0 0,-5 -7,0 -5,-9 -12,-15 -3,-15"
          fill="#FFFFFF"
        />

        {/* Two Vertical Spears (Lembing) */}
        <g>
          {/* Left Spear */}
          <rect x="-13.2" y="-23" width="2.4" height="44" rx="1" />
          <polygon points="-12,-33 -15.5,-22 -8.5,-22" />
          {/* Right Spear */}
          <rect x="10.8" y="-23" width="2.4" height="44" rx="1" />
          <polygon points="12,-33 8.5,-22 15.5,-22" />
        </g>

        {/* Two Crossed Keris */}
        <g>
          {/* Left-top hilt to bottom-right blade */}
          <path
            d="M -33 -11 C -36 -13 -37 -17 -33 -19 C -29 -20 -26 -17 -26 -13 L -22 -14 L -25 -8 L -28 -10 L 18 17 L -26 -7 Z"
            fill="#FFFFFF"
          />
          {/* Right-top hilt to bottom-left blade */}
          <path
            d="M 33 -11 C 36 -13 37 -17 33 -19 C 29 -20 26 -17 26 -13 L 22 -14 L 25 -8 L 28 -10 L -18 17 L 26 -7 Z"
            fill="#FFFFFF"
          />
        </g>
      </g>

      {/* Emerald Green Folded Ribbon Scroll */}
      <g>
        {/* Dark Green Back Folds */}
        <polygon points="36,158 51,168 38,184 26,174" fill="#065F46" stroke="#111827" strokeWidth="1.4" strokeLinejoin="round" />
        <polygon points="184,158 169,168 182,184 194,174" fill="#065F46" stroke="#111827" strokeWidth="1.4" strokeLinejoin="round" />

        {/* Left Swallowtail Arm (1983M) */}
        <path
          d="M 38 158 L 10 176 L 19 185 L 12 197 L 40 183 Z"
          fill="#00A651"
          stroke="#111827"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Right Swallowtail Arm (١٤٠٣) */}
        <path
          d="M 182 158 L 210 176 L 201 185 L 208 197 L 180 183 Z"
          fill="#00A651"
          stroke="#111827"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Main Front Curved Banner */}
        <path
          d="M 28 169 C 68 196 152 196 192 169 L 184 196 C 146 221 74 221 36 196 Z"
          fill="#00A651"
          stroke="#111827"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Left Year Label: 1983M */}
        <text
          x="25"
          y="184"
          textAnchor="middle"
          fill="#FDE047"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="sans-serif"
          transform="rotate(-24 25 184)"
        >
          1983M
        </text>

        {/* Right Hijri Year Label: ١٤٠٣ */}
        <text
          x="195"
          y="184"
          textAnchor="middle"
          direction="rtl"
          fill="#FDE047"
          fontSize="10"
          fontWeight="800"
          fontFamily="'Amiri', serif"
          transform="rotate(24 195 184)"
        >
          ١٤٠٣
        </text>

        {/* Center Jawi Text: ياياسن إسلام كلنتن (unbroken horizontal cursive glyphs inside curved ribbon) */}
        <text
          x="110"
          y="207"
          textAnchor="middle"
          direction="rtl"
          lang="ms-Arab"
          fill="#FDE047"
          fontSize="15"
          fontWeight="700"
          fontFamily="'Amiri', 'Noto Naskh Arabic', serif"
        >
          ياياسن إسلام كلنتن
        </text>
      </g>
    </svg>
  );
};
