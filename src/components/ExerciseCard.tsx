import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Sparkles, Volume2 } from 'lucide-react';
import type { SubjectId, TextbookExercise } from '../types/curriculum';
import { formatArabicText } from '../utils/arabic';
import { QuranMp3Links } from './QuranMp3Links';

interface CheckResult {
  status: string;
  scorePercent: number;
  strengths: string[];
  missingPoints: string[];
  feedbackMalay: string;
  suggestedAnswerArabic: string;
  suggestedAnswerMalay: string;
}

interface ExerciseCardProps {
  subjectId?: SubjectId;
  exercise: TextbookExercise;
  lessonTitleMalay?: string;
  draft: string;
  isPracticed: boolean;
  showHarakat: boolean;
  arabicFontScale: number;
  onDraftChange: (text: string) => void;
  onMarkPracticed: () => void;
  onSpeakArabicText?: (
    text: string,
    titleLabel?: string,
    quranSource?: string
  ) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  subjectId = 'akhlak',
  exercise,
  lessonTitleMalay,
  draft,
  isPracticed,
  showHarakat,
  arabicFontScale,
  onDraftChange,
  onMarkPracticed,
  onSpeakArabicText,
}) => {
  const [showModel, setShowModel] = useState(false);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);

  const arabicSizePx = Math.round(20 * arabicFontScale);

  const handleToggleModel = () => {
    const next = !showModel;
    setShowModel(next);
    if (next) {
      onMarkPracticed();
    }
  };

  const handleCheckWithAI = async () => {
    if (!draft.trim() || checking) return;
    setChecking(true);
    setCheckError(null);

    try {
      const res = await fetch('/api/tutor/check-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId,
          lessonId: exercise.lessonId,
          exerciseId: exercise.id,
          studentAnswer: draft,
        }),
      });
      const data = (await res.json()) as CheckResult & { error?: string };
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Gagal menyemak jawapan.');
      }
      setCheckResult(data);
      onMarkPracticed();
    } catch (err: unknown) {
      setCheckError(
        err instanceof Error
          ? err.message
          : 'Ralat semasa menghubungi Tutor AI.'
      );
    } finally {
      setChecking(false);
    }
  };

  return (
    <article className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 sm:p-6">
      {/* Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9] text-xs">
        <div className="flex items-center gap-2 text-[#625B4F]">
          <span className="font-semibold text-[#92641E]">
            Soalan {exercise.questionNumber}
          </span>
          {lessonTitleMalay && (
            <>
              <span aria-hidden="true">·</span>
              <span>{lessonTitleMalay}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onMarkPracticed}
          className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
            isPracticed ? 'text-[#14532D]' : 'text-[#625B4F] hover:text-[#1F1D1A]'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isPracticed ? 'Telah Dilatih' : 'Tandai Dilatih'}</span>
        </button>
      </div>

      {/* Bilingual Question */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          {onSpeakArabicText && (
            <button
              type="button"
              onClick={() =>
                onSpeakArabicText(
                  exercise.arabicQuestion,
                  `Latihan Soalan ${exercise.questionNumber} · Arab`
                )
              }
              title="Dengar soalan Arab (Paparan 300%)"
              aria-label={`Dengar soalan Arab ${exercise.questionNumber}`}
              className="mt-1.5 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#14532D] hover:border-[#14532D] shrink-0 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <p
            className="flex-1 font-arabic text-[#1F1D1A] leading-loose text-right"
            style={{ fontSize: `${arabicSizePx}px` }}
          >
            {formatArabicText(exercise.arabicQuestion, showHarakat)}
          </p>
        </div>
        <QuranMp3Links
          text={exercise.arabicQuestion}
          onPlayVerse={onSpeakArabicText}
          compact
        />
        <div className="flex items-start justify-between gap-2">
          <p className="flex-1 text-sm sm:text-base font-medium text-[#1F1D1A] leading-relaxed">
            {exercise.malayQuestion}
          </p>
          {onSpeakArabicText && (
            <button
              type="button"
              onClick={() =>
                onSpeakArabicText(
                  exercise.malayQuestion,
                  `Latihan Soalan ${exercise.questionNumber} · Melayu`
                )
              }
              title="Dengar soalan dalam Bahasa Melayu"
              aria-label={`Dengar soalan Melayu ${exercise.questionNumber}`}
              className="mt-0.5 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#625B4F] hover:border-[#14532D] hover:text-[#14532D] shrink-0 cursor-pointer"
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Student Draft Textarea */}
      <div className="mt-5">
        <label
          htmlFor={`draft-${exercise.id}`}
          className="block text-xs font-medium text-[#625B4F] mb-1.5"
        >
          Draf jawapan anda (Bahasa Melayu atau Bahasa Arab — disimpan automatik):
        </label>
        <textarea
          id={`draft-${exercise.id}`}
          rows={3}
          value={draft}
          onChange={(e) => onDraftChange(e.target.value)}
          placeholder="Tulis jawapan anda di sini sebelum menyemak skema kitab..."
          className="w-full rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#625B4F]/75 focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
        />
      </div>

      {/* Action Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleToggleModel}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
        >
          {showModel ? (
            <EyeOff className="h-3.5 w-3.5 text-[#625B4F]" aria-hidden="true" />
          ) : (
            <Eye className="h-3.5 w-3.5 text-[#92641E]" aria-hidden="true" />
          )}
          <span>{showModel ? 'Sembunyi Jawapan Contoh' : 'Lihat Jawapan Contoh'}</span>
        </button>

        <button
          type="button"
          disabled={checking || !draft.trim()}
          onClick={() => void handleCheckWithAI()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] disabled:opacity-50 transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{checking ? 'Menyemak...' : 'Semak dengan Tutor AI'}</span>
        </button>
      </div>

      {/* AI Check Error */}
      {checkError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-[#991B1B]/30 bg-[#991B1B]/5 p-3.5 text-xs text-[#991B1B] flex items-center justify-between gap-3"
        >
          <span>{checkError}</span>
          <button
            type="button"
            onClick={() => void handleCheckWithAI()}
            className="font-semibold underline shrink-0 cursor-pointer"
          >
            Cuba lagi
          </button>
        </div>
      )}

      {/* AI Check Evaluation */}
      {checkResult && (
        <div className="mt-5 rounded-xl border border-[#14532D]/25 bg-[#FBF8F1] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E5DEC9]">
            <span className="text-xs font-semibold text-[#14532D]">
              Penilaian Tutor AI · {checkResult.status}
            </span>
            <span className="font-display tabular-nums text-sm font-semibold text-[#1F1D1A]">
              Anggaran Skor: {checkResult.scorePercent}%
            </span>
          </div>

          <p className="text-sm text-[#1F1D1A] leading-relaxed">
            {checkResult.feedbackMalay}
          </p>

          {checkResult.strengths.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#14532D]">Kekuatan jawapan:</p>
              <ul className="mt-1 list-disc list-inside text-xs text-[#1F1D1A] space-y-0.5">
                {checkResult.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {checkResult.missingPoints.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[#92641E]">
                Perkara yang boleh ditambah:
              </p>
              <ul className="mt-1 list-disc list-inside text-xs text-[#625B4F] space-y-0.5">
                {checkResult.missingPoints.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 border-t border-[#E5DEC9]">
            <p className="text-xs font-medium text-[#625B4F]">Cadangan jawapan kemas:</p>
            <p className="font-arabic mt-1 text-lg text-[#14532D] leading-loose">
              {formatArabicText(checkResult.suggestedAnswerArabic, showHarakat)}
            </p>
            <p className="mt-1 text-xs text-[#1F1D1A] leading-relaxed">
              {checkResult.suggestedAnswerMalay}
            </p>
          </div>
        </div>
      )}

      {/* Official Textbook Model Answer */}
      {showModel && (
        <div className="mt-5 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4]/70 p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#92641E]">
              Skema Jawapan Contoh Kitab
            </p>
            {onSpeakArabicText && (
              <button
                type="button"
                onClick={() =>
                  onSpeakArabicText(
                    exercise.modelAnswerArabic,
                    `Jawapan Contoh ${exercise.questionNumber} · Arab`
                  )
                }
                className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FFFFFF] px-2 py-1 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] cursor-pointer"
              >
                <Volume2 className="h-3 w-3" aria-hidden="true" />
                <span>Dengar Jawapan Arab</span>
              </button>
            )}
          </div>
          <p
            className="font-arabic text-[#14532D] leading-loose text-right"
            style={{ fontSize: `${Math.max(18, arabicSizePx - 2)}px` }}
          >
            {formatArabicText(exercise.modelAnswerArabic, showHarakat)}
          </p>
          <QuranMp3Links
            text={exercise.modelAnswerArabic}
            onPlayVerse={onSpeakArabicText}
            compact
          />
          <p className="text-sm text-[#1F1D1A] leading-relaxed">
            {exercise.modelAnswerMalay}
          </p>
          <div className="pt-2 border-t border-[#E5DEC9]">
            <p className="text-xs font-medium text-[#625B4F] mb-1">
              Isi penting skema pemarkahan:
            </p>
            <ul className="list-disc list-inside text-xs text-[#1F1D1A] space-y-0.5">
              {exercise.keyPoints.map((kp, idx) => (
                <li key={idx}>{kp}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
};
