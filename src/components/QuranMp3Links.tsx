import React from 'react';
import { ExternalLink, Volume2 } from 'lucide-react';
import {
  extractQuranVersesFromText,
  type ExtractedQuranVerse,
} from '../utils/quranReference';

interface QuranMp3LinksProps {
  text: string;
  fallbackSourceLabel?: string;
  onPlayVerse?: (
    text: string,
    titleLabel?: string,
    quranSource?: string
  ) => void;
  compact?: boolean;
}

export const QuranMp3Links: React.FC<QuranMp3LinksProps> = ({
  text,
  fallbackSourceLabel,
  onPlayVerse,
  compact = false,
}) => {
  const verses: ExtractedQuranVerse[] = extractQuranVersesFromText(
    text,
    fallbackSourceLabel
  );

  if (verses.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${
        compact ? 'pt-1.5' : 'pt-2.5 border-t border-[#E5DEC9]/70'
      }`}
    >
      <span className="text-[11px] font-medium text-[#625B4F]">
        MP3 Al-Quran:
      </span>
      {verses.map((v) => (
        <span
          key={v.verseKey}
          className="inline-flex items-center gap-1.5 text-[11px]"
        >
          {onPlayVerse && (
            <button
              type="button"
              onClick={() =>
                onPlayVerse(
                  v.excerpt || text,
                  `Bacaan Al-Quran · ${v.label}`,
                  v.quranSource
                )
              }
              title={`Mainkan bacaan Qari ${v.label}`}
              className="inline-flex items-center gap-1 text-[#14532D] font-semibold hover:underline cursor-pointer"
            >
              <Volume2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{v.label}</span>
            </button>
          )}
          {!onPlayVerse && (
            <span className="font-medium text-[#1F1D1A]">{v.label}</span>
          )}
          <a
            href={v.mp3Url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Buka fail MP3 dalam talian (${v.label})`}
            className="inline-flex items-center gap-0.5 text-[#92641E] hover:text-[#14532D] hover:underline"
          >
            <span>MP3</span>
            <ExternalLink className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          </a>
        </span>
      ))}
    </div>
  );
};
