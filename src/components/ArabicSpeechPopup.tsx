import React, { useEffect, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Loader2,
  RotateCcw,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import type { ArabicPopupState } from '../types/curriculum';
import type { TeacherPersona } from '../utils/teacherPersona';
import { KaraokeText } from './TashkeelColoredText';

interface ArabicSpeechPopupProps {
  popupState: ArabicPopupState;
  persona: TeacherPersona;
  onReplayCurrent: () => void;
  onSkipNext?: () => void;
  onCloseStop: () => void;
}

export const ArabicSpeechPopup: React.FC<ArabicSpeechPopupProps> = ({
  popupState,
  persona,
  onReplayCurrent,
  onSkipNext,
  onCloseStop,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const lastSentenceIdxRef = useRef<number>(-1);

  useEffect(() => {
    if (!popupState.visible) {
      lastSentenceIdxRef.current = -1;
      return;
    }

    const container = scrollContainerRef.current;
    if (!container) return;

    const isNewSentence = lastSentenceIdxRef.current !== popupState.sentenceIndex;
    lastSentenceIdxRef.current = popupState.sentenceIndex;

    const frameId = window.requestAnimationFrame(() => {
      const activeEl = container.querySelector<HTMLElement>(
        '[data-karaoke-active="true"]'
      );
      if (!activeEl) {
        if (isNewSentence) {
          container.scrollTop = 0;
        }
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const lineCenterOffset =
        activeRect.top +
        activeRect.height / 2 -
        (containerRect.top + containerRect.height / 2);

      const maxScrollTop = Math.max(
        0,
        container.scrollHeight - container.clientHeight
      );
      const targetScrollTop = Math.max(
        0,
        Math.min(maxScrollTop, container.scrollTop + lineCenterOffset)
      );

      if (isNewSentence) {
        container.scrollTop = targetScrollTop;
      } else if (Math.abs(container.scrollTop - targetScrollTop) > 12) {
        container.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth',
        });
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [
    popupState.visible,
    popupState.sentenceIndex,
    popupState.sentenceText,
    popupState.activeWordIdx,
  ]);

  if (!popupState.visible) return null;

  const hasNext = popupState.sentenceIndex + 1 < popupState.totalSentences;
  const isBusyStatus = popupState.isLoadingAudio;
  const displayPercent =
    typeof popupState.loadingPercent === 'number'
      ? Math.max(0, Math.min(100, Math.round(popupState.loadingPercent)))
      : popupState.isLoadingAudio
      ? 0
      : 100;
  const statusLabel =
    popupState.loadingStatus ||
    (popupState.isLoadingAudio
      ? 'Menjana & memuat turun audio...'
      : 'Audio sedia');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Paparan Bacaan Arab"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[6px] p-4 sm:p-8"
    >
      <div className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-[28px] border border-black/10 bg-white shadow-[0_24px_64px_-12px_rgba(0,0,0,0.22)] overflow-hidden">
        {/* Clean iPad-style Header */}
        <div className="px-6 py-4 border-b border-neutral-200/80 bg-neutral-50/80 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {popupState.reciterName ? (
              <div
                className="h-10 w-10 rounded-full border border-[#14532D]/25 bg-[#14532D]/10 text-[#14532D] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <BookOpen className="h-5 w-5" />
              </div>
            ) : (
              <div className="h-10 w-10 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 shrink-0">
                <img
                  src={persona.avatarUrl}
                  alt={persona.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-medium text-neutral-500 truncate">
                {popupState.reciterName
                  ? `${popupState.reciterName} · Bacaan Al-Quran`
                  : persona.name}
                {popupState.totalSentences > 1 &&
                  ` · Ayat ${popupState.sentenceIndex + 1} daripada ${popupState.totalSentences}`}
              </p>
              <h2 className="text-sm sm:text-base font-semibold text-neutral-900 truncate">
                {popupState.titleLabel}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                popupState.isPausingAfterLastWord
                  ? 'bg-[#DBEAFE] text-[#1E3A8A]'
                  : popupState.isLoadingAudio
                  ? 'bg-neutral-100 text-neutral-600'
                  : 'bg-[#EFF6FF] text-[#1E40AF]'
              }`}
            >
              {popupState.isLoadingAudio ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Menyediakan suara {displayPercent}%</span>
                </>
              ) : popupState.isPausingAfterLastWord ? (
                <span>
                  {hasNext ? 'Jeda 4 saat · Ayat seterusnya' : 'Jeda 4 saat · Selesai'}
                </span>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sedang membaca</span>
                </>
              )}
            </span>

            <button
              type="button"
              onClick={onCloseStop}
              aria-label="Tutup paparan bacaan"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200/70 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Spacious 300% Arabic Reading Canvas with Color-Coded Tashkeel */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-6 py-12 sm:px-12 sm:py-20 bg-white flex flex-col min-h-[260px]"
        >
          <p
            dir="rtl"
            lang="ar"
            className="my-auto font-arabic text-center text-[#000000] leading-[2.2] w-full break-words"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            <KaraokeText
              text={popupState.sentenceText}
              isArabic
              showHarakat
              colorTashkeel
              activeWordIdx={popupState.activeWordIdx}
              highlightVariant="popup"
            />
          </p>
        </div>

        {/* Clean iPad-style Action Bar */}
        <div className="px-6 py-4 border-t border-neutral-200/80 bg-neutral-50/70 flex flex-wrap items-center justify-end gap-2.5 shrink-0">
          {/* Status + % box directly left of Ulang Ayat, followed by action buttons */}
          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <div
              role="status"
              aria-live="polite"
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isBusyStatus
                  ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1E40AF]'
                  : 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]'
              }`}
            >
              {isBusyStatus ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {statusLabel} ·{' '}
                <strong className="tabular-nums font-semibold">
                  {displayPercent}%
                </strong>
              </span>
            </div>

            <button
              type="button"
              onClick={onReplayCurrent}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ulang Ayat</span>
            </button>

            {hasNext && onSkipNext && (
              <button
                type="button"
                onClick={onSkipNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                <span>Ayat Seterusnya</span>
                <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={onCloseStop}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <span>Tutup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
