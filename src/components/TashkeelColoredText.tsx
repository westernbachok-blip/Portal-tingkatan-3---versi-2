import React, { useLayoutEffect, useRef, useState } from 'react';
import { formatArabicText } from '../utils/arabic';

export const TASHKEEL_LEGEND = [
  { label: 'Fathah / Tanwin Atas', sample: 'بَ بً', color: '#DC2626' },
  { label: 'Kasrah / Tanwin Bawah', sample: 'بِ بٍ', color: '#2563EB' },
  { label: 'Dammah / Tanwin Depan', sample: 'بُ بٌ', color: '#059669' },
  { label: 'Sukun', sample: 'بْ', color: '#D97706' },
  { label: 'Syaddah', sample: 'بّ', color: '#7C3AED' },
] as const;

// Color-code ONLY the 8 core combining Arabic Harakat so structural letters/marks
// (like Superscript Alef U+0670, Maddah U+0653, and Quranic waqf signs) never
// shift glyph shaping or collide with consonants.
const FATHAH_REGEX = /[\u064E\u064B]/;
const KASRAH_REGEX = /[\u0650\u064D]/;
const DAMMAH_REGEX = /[\u064F\u064C]/;
const SUKUN_REGEX = /[\u0652]/;
const SHADDAH_REGEX = /[\u0651]/;
const COLORED_TASHKEEL_REGEX = /[\u064B-\u0652]/g;

function filterMarks(
  word: string,
  keepPredicate: (ch: string) => boolean
): string {
  let out = '';
  for (const ch of word) {
    if (!COLORED_TASHKEEL_REGEX.test(ch)) {
      COLORED_TASHKEEL_REGEX.lastIndex = 0;
      out += ch;
    } else {
      COLORED_TASHKEEL_REGEX.lastIndex = 0;
      if (keepPredicate(ch)) {
        out += ch;
      }
    }
  }
  return out;
}

const ColoredTashkeelWord: React.FC<{
  word: string;
  isActive?: boolean;
}> = ({ word, isActive = false }) => {
  const hasFathah = FATHAH_REGEX.test(word);
  const hasKasrah = KASRAH_REGEX.test(word);
  const hasDammah = DAMMAH_REGEX.test(word);
  const hasSukun = SUKUN_REGEX.test(word);
  const hasShaddah = SHADDAH_REGEX.test(word);

  const hasAnyColoredMark =
    hasFathah || hasKasrah || hasDammah || hasSukun || hasShaddah;

  const baseRef = useRef<HTMLSpanElement | null>(null);
  const layerRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [layerMismatch, setLayerMismatch] = useState(false);

  useLayoutEffect(() => {
    setLayerMismatch(false);
  }, [word]);

  useLayoutEffect(() => {
    if (!hasAnyColoredMark || layerMismatch) return;
    const baseEl = baseRef.current;
    if (!baseEl) return;

    const baseWidth = baseEl.getBoundingClientRect().width;
    if (baseWidth <= 0) return;

    for (const layerEl of layerRefs.current) {
      if (!layerEl) continue;
      const layerWidth = layerEl.getBoundingClientRect().width;
      if (Math.abs(layerWidth - baseWidth) > 0.4) {
        setLayerMismatch(true);
        return;
      }
    }
  }, [word, hasAnyColoredMark, layerMismatch]);

  if (!hasAnyColoredMark || layerMismatch) {
    return (
      <span className="arabic-tashkeel-no-kern text-[#000000]">
        {word}
      </span>
    );
  }

  const baseOnly = word.replace(COLORED_TASHKEEL_REGEX, '');
  const fathahLayer = hasFathah
    ? filterMarks(word, (c) => FATHAH_REGEX.test(c) || SHADDAH_REGEX.test(c))
    : '';
  const kasrahLayer = hasKasrah
    ? filterMarks(word, (c) => KASRAH_REGEX.test(c) || SHADDAH_REGEX.test(c))
    : '';
  const dammahLayer = hasDammah
    ? filterMarks(word, (c) => DAMMAH_REGEX.test(c) || SHADDAH_REGEX.test(c))
    : '';
  const sukunLayer = hasSukun
    ? filterMarks(word, (c) => SUKUN_REGEX.test(c))
    : '';
  const shaddahLayer = hasShaddah
    ? filterMarks(word, (c) => SHADDAH_REGEX.test(c))
    : '';

  const shieldClass = isActive
    ? 'arabic-base-shield-active'
    : 'arabic-base-shield';

  layerRefs.current = [];
  const registerLayerRef = (idx: number) => (el: HTMLSpanElement | null) => {
    layerRefs.current[idx] = el;
  };

  return (
    <span className="relative inline-block arabic-tashkeel-no-kern text-right">
      {/* Base skeleton reserves exact width matched to every right-pinned layer */}
      <span
        ref={baseRef}
        className="select-text whitespace-nowrap text-[#000000]"
      >
        {baseOnly}
      </span>
      <span className="sr-only">{word}</span>

      {/* Colored diacritic layers pinned to top-right; consonant glyphs are masked by top shield */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 right-0 whitespace-nowrap text-right opacity-90"
      >
        {hasFathah && (
          <span
            ref={registerLayerRef(0)}
            className="absolute top-0 right-0 whitespace-nowrap text-[#DC2626]"
          >
            {fathahLayer}
          </span>
        )}
        {hasKasrah && (
          <span
            ref={registerLayerRef(1)}
            className="absolute top-0 right-0 whitespace-nowrap text-[#2563EB]"
          >
            {kasrahLayer}
          </span>
        )}
        {hasDammah && (
          <span
            ref={registerLayerRef(2)}
            className="absolute top-0 right-0 whitespace-nowrap text-[#059669]"
          >
            {dammahLayer}
          </span>
        )}
        {hasSukun && (
          <span
            ref={registerLayerRef(3)}
            className="absolute top-0 right-0 whitespace-nowrap text-[#D97706]"
          >
            {sukunLayer}
          </span>
        )}
        {hasShaddah && (
          <span
            ref={registerLayerRef(4)}
            className="absolute top-0 right-0 whitespace-nowrap text-[#7C3AED]"
          >
            {shaddahLayer}
          </span>
        )}
      </span>

      {/* Solid pure-black base letters with background-colored stroke shield sit above colored layers */}
      <span
        aria-hidden="true"
        className={`pointer-events-none select-none absolute top-0 right-0 whitespace-nowrap text-right text-[#000000] ${shieldClass}`}
      >
        {baseOnly}
      </span>
    </span>
  );
};

interface KaraokeTextProps {
  text: string;
  isArabic?: boolean;
  showHarakat?: boolean;
  colorTashkeel?: boolean;
  activeWordIdx?: number | null;
  highlightVariant?: 'inline' | 'popup';
}

export const KaraokeText: React.FC<KaraokeTextProps> = ({
  text,
  isArabic = false,
  showHarakat = true,
  colorTashkeel = false,
  activeWordIdx = null,
  highlightVariant = 'inline',
}) => {
  const parts = text.split(/(\s+)/);
  let wordCounter = 0;

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (/^\s+$/.test(part)) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }

        const currentIdx = wordCounter;
        wordCounter += 1;

        const isActive = activeWordIdx !== null && activeWordIdx === currentIdx;
        const displayToken = isArabic
          ? formatArabicText(part, showHarakat)
          : part;

        const padClass =
          highlightVariant === 'popup' ? 'px-1.5 rounded-[10px]' : 'px-0.5 rounded-[4px]';

        const activeTextColor = isArabic ? 'text-[#000000]' : 'text-[#1E3A8A]';
        const highlightClass = isActive
          ? `${padClass} bg-[#DBEAFE] ${activeTextColor}`
          : `${padClass} text-inherit`;

        if (isArabic && showHarakat && colorTashkeel) {
          return (
            <span
              key={idx}
              data-karaoke-active={isActive ? 'true' : undefined}
              className={`inline-block transition-colors duration-75 ${highlightClass}`}
            >
              <ColoredTashkeelWord
                word={displayToken}
                isActive={isActive}
              />
            </span>
          );
        }

        return (
          <span
            key={idx}
            data-karaoke-active={isActive ? 'true' : undefined}
            className={`transition-colors duration-75 ${highlightClass}`}
          >
            {displayToken}
          </span>
        );
      })}
    </>
  );
};
