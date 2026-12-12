import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, RotateCw, Volume2 } from 'lucide-react';
import type {
  Flashcard,
  FlashcardMastery,
  QuizAttempt,
  QuizQuestion,
} from '../types/curriculum';
import { formatArabicText } from '../utils/arabic';
import { QuranMp3Links } from './QuranMp3Links';

interface FlashcardsAndQuizModuleProps {
  scopeTitle: string;
  lessonId: number | 'all';
  cards: Flashcard[];
  questions: QuizQuestion[];
  flashcardMastery: Record<string, FlashcardMastery>;
  showHarakat: boolean;
  onSetCardMastery: (cardId: string, mastery: FlashcardMastery) => void;
  onRecordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'completedAt'>) => void;
  onSpeakArabicText?: (
    text: string,
    titleLabel?: string,
    quranSource?: string
  ) => void;
}

export const FlashcardsAndQuizModule: React.FC<FlashcardsAndQuizModuleProps> = ({
  scopeTitle,
  lessonId,
  cards,
  questions,
  flashcardMastery,
  showHarakat,
  onSetCardMastery,
  onRecordQuizAttempt,
  onSpeakArabicText,
}) => {
  const [subTab, setSubTab] = useState<'cards' | 'quiz'>(
    cards.length > 0 ? 'cards' : 'quiz'
  );

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
    setQIndex(0);
    setAnswers({});
    setQuizFinished(false);
    if (cards.length === 0 && questions.length > 0) {
      setSubTab('quiz');
    }
  }, [lessonId, cards.length, questions.length]);

  const activeCard = cards[cardIndex];
  const currentQuestion = questions[qIndex];

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion || answers[currentQuestion.id] !== undefined) {
      return;
    }
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleFinishQuiz = () => {
    const score = questions.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setQuizFinished(true);
    onRecordQuizAttempt({
      scope: scopeTitle,
      lessonId,
      score,
      total: questions.length,
    });
  };

  const handleRetakeQuiz = () => {
    setAnswers({});
    setQIndex(0);
    setQuizFinished(false);
  };

  const scoreSoFar = questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Sub-mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Mod kad imbas dan kuiz"
          className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'cards'}
            disabled={cards.length === 0}
            onClick={() => setSubTab('cards')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
              subTab === 'cards'
                ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Kad Imbas ({cards.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'quiz'}
            disabled={questions.length === 0}
            onClick={() => setSubTab('quiz')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 ${
              subTab === 'quiz'
                ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                : 'text-[#625B4F] hover:text-[#1F1D1A]'
            }`}
          >
            Kuiz Kendiri ({questions.length})
          </button>
        </div>

        <p className="text-xs text-[#625B4F] tabular-nums">
          {subTab === 'cards' && cards.length > 0
            ? `Kad ${cardIndex + 1} daripada ${cards.length}`
            : questions.length > 0
            ? `Soalan ${qIndex + 1} daripada ${questions.length}`
            : 'Tiada item'}
        </p>
      </div>

      {/* FLASHCARDS VIEW */}
      {subTab === 'cards' && activeCard && (
        <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3 text-xs text-[#625B4F]">
            <span>{activeCard.frontHintMalay}</span>
            <span
              className={`font-medium ${
                flashcardMastery[activeCard.id] === 'mastered'
                  ? 'text-[#14532D]'
                  : flashcardMastery[activeCard.id] === 'review'
                  ? 'text-[#92641E]'
                  : 'text-[#625B4F]'
              }`}
            >
              Status:{' '}
              {flashcardMastery[activeCard.id] === 'mastered'
                ? 'Dikuasai'
                : flashcardMastery[activeCard.id] === 'review'
                ? 'Perlu Ulang'
                : 'Baharu'}
            </span>
          </div>

          <div className="mt-5 relative">
            {onSpeakArabicText && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (!flipped) {
                    onSpeakArabicText(
                      activeCard.frontArabic,
                      `Kad Imbas · ${activeCard.backTitleMalay}`,
                      activeCard.frontArabic.includes('﴿')
                        ? activeCard.dalilRef
                        : undefined
                    );
                  } else {
                    onSpeakArabicText(
                      `${activeCard.backTitleMalay}. ${activeCard.backExplanationMalay}`,
                      `Kad Imbas · ${activeCard.backTitleMalay}`
                    );
                  }
                }}
                title={
                  flipped
                    ? 'Dengar penerangan kad imbas'
                    : 'Dengar sebutan Arab kad imbas'
                }
                aria-label={
                  flipped
                    ? 'Dengar penerangan kad imbas'
                    : 'Dengar sebutan Arab kad imbas'
                }
                className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-2.5 py-1.5 text-[11px] font-medium text-[#14532D] hover:border-[#14532D] cursor-pointer shadow-xs"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{flipped ? 'Dengar Huraian' : 'Dengar Arab'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="w-full min-h-[220px] rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-6 sm:p-8 text-center flex flex-col items-center justify-center hover:border-[#92641E] transition-colors cursor-pointer"
            >
              {!flipped ? (
                <>
                  <p className="font-arabic text-3xl sm:text-4xl text-[#14532D] leading-relaxed">
                    {formatArabicText(activeCard.frontArabic, showHarakat)}
                  </p>
                  <p className="mt-4 text-xs font-medium text-[#625B4F]">
                    Klik kad untuk melihat maksud dan huraian
                  </p>
                </>
              ) : (
                <div className="max-w-lg space-y-2.5">
                  <h4 className="font-display text-xl font-semibold text-[#1F1D1A]">
                    {activeCard.backTitleMalay}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#1F1D1A]">
                    {activeCard.backExplanationMalay}
                  </p>
                  {activeCard.dalilRef && (
                    <p className="pt-2 text-xs font-medium text-[#92641E]">
                      Dalil: {formatArabicText(activeCard.dalilRef, showHarakat)}
                    </p>
                  )}
                </div>
              )}
            </button>
          </div>
          <QuranMp3Links
            text={activeCard.frontArabic}
            fallbackSourceLabel={activeCard.dalilRef}
            onPlayVerse={onSpeakArabicText}
            compact
          />

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DEC9]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((prev) => (prev - 1 + cards.length) % cards.length);
                }}
                disabled={cards.length <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Sebelum</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((prev) => (prev + 1) % cards.length);
                }}
                disabled={cards.length <= 1}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] disabled:opacity-40 cursor-pointer"
              >
                <span>Seterusnya</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSetCardMastery(activeCard.id, 'review');
                  if (cards.length > 1) {
                    setFlipped(false);
                    setCardIndex((prev) => (prev + 1) % cards.length);
                  }
                }}
                className="rounded-lg border border-[#92641E]/40 bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#92641E] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Perlu Ulang
              </button>
              <button
                type="button"
                onClick={() => {
                  onSetCardMastery(activeCard.id, 'mastered');
                  if (cards.length > 1) {
                    setFlipped(false);
                    setCardIndex((prev) => (prev + 1) % cards.length);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sudah Kuasai</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUIZ VIEW */}
      {subTab === 'quiz' && questions.length > 0 && (
        <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 sm:p-8">
          {quizFinished ? (
            <div className="space-y-6">
              <div className="border-b border-[#E5DEC9] pb-4 flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#92641E]">
                    Keputusan Kuiz · {scopeTitle}
                  </p>
                  <h4 className="font-display mt-1 text-2xl font-semibold text-[#1F1D1A]">
                    Markah Anda:{' '}
                    <span className="tabular-nums text-[#14532D]">
                      {scoreSoFar} / {questions.length}
                    </span>{' '}
                    ({Math.round((scoreSoFar / questions.length) * 100)}%)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleRetakeQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ulang Kuiz</span>
                </button>
              </div>

              <div className="divide-y divide-[#E5DEC9]">
                {questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div key={q.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-medium text-[#1F1D1A]">
                          <span className="tabular-nums text-[#625B4F] mr-1.5">
                            {idx + 1}.
                          </span>
                          {q.questionMalay}
                        </p>
                        <span
                          className={`text-xs font-semibold shrink-0 ${
                            isCorrect ? 'text-[#14532D]' : 'text-[#991B1B]'
                          }`}
                        >
                          {isCorrect ? 'Betul' : 'Kurang Tepat'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#14532D]">
                        Jawapan tepat: {q.options[q.correctIndex]}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#625B4F]">
                        {q.explanationMalay}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            currentQuestion && (
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#625B4F] pb-3 border-b border-[#E5DEC9]">
                  <span>{scopeTitle}</span>
                  <span className="tabular-nums font-medium">
                    Dijawab: {Object.keys(answers).length} / {questions.length}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {currentQuestion.questionArabic && (
                    <div className="flex items-start justify-between gap-2">
                      {onSpeakArabicText && (
                        <button
                          type="button"
                          onClick={() =>
                            onSpeakArabicText(
                              currentQuestion.questionArabic!,
                              `Kuiz ${scopeTitle} · Arab`
                            )
                          }
                          title="Dengar teks Arab soalan"
                          aria-label="Dengar teks Arab soalan"
                          className="mt-1 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#14532D] hover:border-[#14532D] shrink-0 cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                      <p className="flex-1 font-arabic text-2xl text-[#14532D] leading-relaxed text-right">
                        {formatArabicText(currentQuestion.questionArabic, showHarakat)}
                      </p>
                    </div>
                  )}
                  {currentQuestion.questionArabic && (
                    <QuranMp3Links
                      text={currentQuestion.questionArabic}
                      onPlayVerse={onSpeakArabicText}
                      compact
                    />
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="flex-1 font-display text-lg font-semibold text-[#1F1D1A] leading-snug">
                      {currentQuestion.questionMalay}
                    </h4>
                    {onSpeakArabicText && (
                      <button
                        type="button"
                        onClick={() =>
                          onSpeakArabicText(
                            currentQuestion.questionMalay,
                            `Soalan Kuiz ${qIndex + 1} · ${scopeTitle}`
                          )
                        }
                        title="Dengar soalan kuiz"
                        aria-label="Dengar soalan kuiz"
                        className="mt-0.5 rounded-md border border-[#E5DEC9] bg-[#FBF8F1] p-1.5 text-[#625B4F] hover:border-[#14532D] hover:text-[#14532D] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const selected = answers[currentQuestion.id];
                    const hasAnswered = selected !== undefined;
                    const isSelected = selected === idx;
                    const isCorrectOpt = idx === currentQuestion.correctIndex;

                    let styleClass =
                      'border-[#E5DEC9] bg-[#FBF8F1] text-[#1F1D1A] hover:border-[#14532D]';
                    if (hasAnswered) {
                      if (isCorrectOpt) {
                        styleClass =
                          'border-[#14532D] bg-[#14532D]/10 text-[#14532D] font-medium';
                      } else if (isSelected && !isCorrectOpt) {
                        styleClass =
                          'border-[#991B1B] bg-[#991B1B]/10 text-[#991B1B]';
                      } else {
                        styleClass = 'border-[#E5DEC9] bg-[#FFFFFF] text-[#625B4F]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                      >
                        <span className="tabular-nums font-semibold mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {answers[currentQuestion.id] !== undefined && (
                  <div className="mt-4 rounded-xl border border-[#E5DEC9] bg-[#F4EFE4]/60 p-4 text-xs leading-relaxed text-[#1F1D1A] flex items-start justify-between gap-3">
                    <div>
                      <span className="font-semibold text-[#14532D]">Huraian: </span>
                      {currentQuestion.explanationMalay}
                    </div>
                    {onSpeakArabicText && (
                      <button
                        type="button"
                        onClick={() =>
                          onSpeakArabicText(
                            currentQuestion.explanationMalay,
                            `Huraian Kuiz ${qIndex + 1} · ${scopeTitle}`
                          )
                        }
                        title="Dengar huraian jawapan"
                        aria-label="Dengar huraian jawapan"
                        className="rounded-md border border-[#E5DEC9] bg-[#FFFFFF] p-1.5 text-[#14532D] hover:border-[#14532D] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={qIndex === 0}
                      onClick={() => setQIndex((prev) => Math.max(0, prev - 1))}
                      className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] disabled:opacity-40 cursor-pointer"
                    >
                      Soalan Sebelum
                    </button>
                    {qIndex < questions.length - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setQIndex((prev) => Math.min(questions.length - 1, prev + 1))
                        }
                        className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
                      >
                        Soalan Seterusnya
                      </button>
                    )}
                  </div>

                  {Object.keys(answers).length === questions.length && (
                    <button
                      type="button"
                      onClick={handleFinishQuiz}
                      className="rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] cursor-pointer"
                    >
                      Tamat &amp; Simpan Skor
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};
