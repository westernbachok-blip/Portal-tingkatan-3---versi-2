import React, { useState } from 'react';
import { Mic, MicOff, PhoneOff, Send, Volume2 } from 'lucide-react';
import { useLiveVoiceTutor, type VoiceActorName } from '../hooks/useLiveVoiceTutor';
import type { AgentClientAction, Lesson, SubjectId } from '../types/curriculum';
import { getTeacherPersona, VOICE_OPTIONS } from '../utils/teacherPersona';

interface VoiceTutorSectionProps {
  subjectId?: SubjectId;
  lesson: Lesson;
  pageContext?: string;
  contextSubtitle?: string;
  contextTopicLabel?: string;
  selectedVoice: VoiceActorName;
  onChangeVoice: (voice: VoiceActorName) => void;
  onExecuteAgentAction?: (action: AgentClientAction) => void;
}

export const VoiceTutorSection: React.FC<VoiceTutorSectionProps> = ({
  subjectId = 'akhlak',
  lesson,
  pageContext,
  contextSubtitle,
  contextTopicLabel,
  selectedVoice,
  onChangeVoice,
  onExecuteAgentAction,
}) => {
  const [typedPrompt, setTypedPrompt] = useState('');
  const persona = getTeacherPersona(selectedVoice);

  const {
    status,
    micActive,
    muted,
    isSpeaking,
    isGeneratingVoice,
    voiceProgressStatus,
    voiceProgressPercent,
    error,
    permissionBlocked,
    transcripts,
    setMuted,
    startSession,
    stopSession,
    sendVoiceTextPrompt,
    clearError,
  } = useLiveVoiceTutor({
    subjectId,
    lessonId: lesson.id,
    pageContext,
    selectedVoice,
    onExecuteAgentAction,
  });

  const handleTypedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedPrompt.trim()) return;
    sendVoiceTextPrompt(typedPrompt);
    setTypedPrompt('');
  };

  return (
    <div className="p-5 space-y-5 bg-[#FBF8F1]/40">
      {/* Control Card */}
      <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full overflow-hidden border border-[#14532D] bg-[#F4EFE4] shrink-0">
              <img
                src={persona.avatarUrl}
                alt={persona.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <p className="text-xs font-medium text-[#92641E]">
                {contextSubtitle ?? `Perbualan Suara Masa Nyata · Bab ${lesson.numberLabel}`}
              </p>
              <h4 className="font-display text-lg font-semibold text-[#1F1D1A]">
                Bercakap Terus dengan {persona.name}
              </h4>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Quick Teacher Persona Switch */}
            <div
              role="group"
              aria-label="Pilih Guru"
              className="inline-flex items-center rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-0.5"
            >
              <button
                type="button"
                disabled={status !== 'idle'}
                onClick={() => onChangeVoice('Charon')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-60 ${
                  persona.gender === 'male'
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#625B4F]'
                }`}
              >
                Ustaz Adli
              </button>
              <button
                type="button"
                disabled={status !== 'idle'}
                onClick={() => onChangeVoice('Kore')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-60 ${
                  persona.gender === 'female'
                    ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                    : 'text-[#625B4F]'
                }`}
              >
                Ustazah Fatimah
              </button>
            </div>

            <select
              id="voice-select"
              aria-label="Pilih nada suara guru"
              value={selectedVoice}
              disabled={status !== 'idle'}
              onChange={(e) => onChangeVoice(e.target.value as VoiceActorName)}
              className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1.5 text-xs font-medium text-[#1F1D1A] disabled:opacity-60"
            >
              {VOICE_OPTIONS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#625B4F]">
          Mulakan sesi suara bersama <strong className="text-[#14532D]">{persona.name}</strong> untuk bertanya tentang{' '}
          <strong className="text-[#1F1D1A]">{contextTopicLabel ?? lesson.malayTitle}</strong> secara
          lisan, berlatih menyebut istilah Arab, atau meminta ujian soal jawab
          lisan.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E5DEC9]">
          {status === 'idle' ? (
            <>
              <button
                type="button"
                onClick={() => void startSession(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors cursor-pointer"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                <span>Mula Perbualan Suara</span>
              </button>

              <button
                type="button"
                onClick={() => void startSession(false)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-4 py-2.5 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] transition-colors cursor-pointer"
              >
                <Volume2 className="h-4 w-4 text-[#92641E]" aria-hidden="true" />
                <span>Mod Dengar Tanpa Mikrofon</span>
              </button>
            </>
          ) : (
            <>
              {micActive && (
                <button
                  type="button"
                  onClick={() => setMuted((prev) => !prev)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    muted
                      ? 'border-[#92641E] bg-[#92641E]/10 text-[#92641E]'
                      : 'border-[#E5DEC9] bg-[#FBF8F1] text-[#1F1D1A] hover:bg-[#F4EFE4]'
                  }`}
                >
                  {muted ? (
                    <>
                      <MicOff className="h-4 w-4" aria-hidden="true" />
                      <span>Mikrofon Disenyapkan</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                      <span>Mikrofon Aktif</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={stopSession}
                className="inline-flex items-center gap-2 rounded-lg border border-[#991B1B]/30 bg-[#991B1B]/10 px-4 py-2.5 text-xs font-semibold text-[#991B1B] hover:bg-[#991B1B] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <PhoneOff className="h-4 w-4" aria-hidden="true" />
                <span>Tamatkan Sesi</span>
              </button>

              <span className="text-xs font-medium text-[#14532D] inline-flex items-center gap-1.5 ml-auto tabular-nums">
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {status === 'connecting'
                    ? 'Menyambung sesi suara...'
                    : isGeneratingVoice
                    ? `${voiceProgressStatus || 'Sedang menjana audio suara...'} ${
                        voiceProgressPercent ?? 0
                      }%`
                    : isSpeaking
                    ? `${persona.name} sedang bercakap`
                    : !micActive
                    ? 'Mod dengar aktif (taip atau pilih soalan)'
                    : muted
                    ? 'Mikrofon disenyapkan'
                    : 'Sedang mendengar suara anda'}
                </span>
              </span>
            </>
          )}
        </div>

        {isGeneratingVoice && voiceProgressPercent !== null && (
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
              <div
                className="h-full bg-[#14532D] transition-[width] duration-200"
                style={{ width: `${voiceProgressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Quick voice prompts & typed input when live */}
        {status === 'live' && (
          <div className="pt-3 border-t border-[#E5DEC9] space-y-3">
            <div>
              <p className="text-xs font-medium text-[#625B4F] mb-2">
                Klik untuk mulakan topik lisan serta-merta:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    sendVoiceTextPrompt(
                      `Assalamualaikum ${persona.honorific}, terangkan secara ringkas maksud ${lesson.malayTitle} (${lesson.arabicTitle}) dalam bab ini.`
                    )
                  }
                  className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:border-[#14532D] cursor-pointer"
                >
                  Terangkan intipati bab
                </button>
                <button
                  type="button"
                  onClick={() =>
                    sendVoiceTextPrompt(
                      `Uji saya secara lisan dengan satu soalan penting daripada tajuk ${lesson.malayTitle}.`
                    )
                  }
                  className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:border-[#14532D] cursor-pointer"
                >
                  Ujian lisan 1 soalan
                </button>
                <button
                  type="button"
                  onClick={() =>
                    sendVoiceTextPrompt(
                      subjectId === 'nahu'
                        ? `Bacakan dan jelaskan satu bait Alfiyah Ibnu Malik atau contoh analisis I'rab utama untuk tajuk ${lesson.malayTitle}.`
                        : subjectId === 'tauhid'
                        ? `Bacakan dan jelaskan satu dalil naqli atau hujah aqli akidah utama untuk tajuk ${lesson.malayTitle}.`
                        : subjectId === 'tafsir-ilmi'
                        ? `Bacakan dan jelaskan satu ayat al-Quran serta fakta I'jaz 'Ilmi utama untuk tajuk ${lesson.malayTitle}.`
                        : subjectId === 'tafsir-nasafi'
                        ? `Bacakan dan jelaskan satu ayat daripada ${lesson.malayTitle} berserta rahsia balaghah (Asrar Balaghiyyah) menurut Tafsir al-Nasafi.`
                        : subjectId === 'sirah'
                        ? `Ceritakan secara ringkas ibrah sejarah atau akhlak teladan utama daripada tajuk ${lesson.malayTitle}.`
                        : subjectId === 'feqah'
                        ? `Bacakan dan jelaskan dalil serta hukum fiqh mazhab Syafi'i utama untuk tajuk ${lesson.malayTitle}.`
                        : `Bacakan dan jelaskan satu dalil al-Quran atau hadis utama untuk tajuk ${lesson.malayTitle}.`
                    )
                  }
                  className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:border-[#14532D] cursor-pointer"
                >
                  {subjectId === 'nahu'
                    ? "Dengar Nazam & I'rab"
                    : subjectId === 'tauhid'
                    ? 'Dengar Dalil & Hujah'
                    : subjectId === 'tafsir-ilmi'
                    ? "Dengar Ayat & I'jaz 'Ilmi"
                    : subjectId === 'tafsir-nasafi'
                    ? 'Dengar Ayat & Balaghah'
                    : subjectId === 'sirah'
                    ? 'Dengar Ibrah & Dalil'
                    : subjectId === 'feqah'
                    ? 'Dengar Dalil & Hukum'
                    : 'Dengar dalil utama'}
                </button>
              </div>
            </div>

            <form
              onSubmit={handleTypedSubmit}
              className="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={typedPrompt}
                onChange={(e) => setTypedPrompt(e.target.value)}
                placeholder="Atau taip soalan di sini untuk dijawab dengan suara..."
                aria-label="Taip soalan untuk dijawab dengan suara"
                className="flex-1 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-2 text-xs text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!typedPrompt.trim()}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hantar</span>
              </button>
            </form>
          </div>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-[#991B1B]/30 bg-[#991B1B]/5 p-4 text-xs text-[#991B1B] space-y-2.5"
        >
          <p className="leading-relaxed">{error}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            {permissionBlocked && status === 'idle' && (
              <button
                type="button"
                onClick={() => void startSession(false)}
                className="rounded-lg bg-[#14532D] px-3 py-1.5 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] cursor-pointer"
              >
                Guna Mod Dengar Tanpa Mikrofon
              </button>
            )}
            <button
              type="button"
              onClick={clearError}
              className="font-semibold underline cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Live Transcript Log */}
      <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-4 min-h-[180px] max-h-[320px] overflow-y-auto space-y-3">
        <p className="text-xs font-medium text-[#625B4F] border-b border-[#E5DEC9] pb-2">
          Transkrip Perbualan Suara
        </p>

        {transcripts.length === 0 ? (
          <p className="py-8 text-center text-xs text-[#625B4F]">
            {status === 'live'
              ? micActive
                ? 'Mula bercakap ke mikrofon atau pilih satu topik lisan di atas. Transkrip suara akan muncul di sini.'
                : `Pilih topik di atas atau taip soalan anda untuk mendengar jawapan suara daripada ${persona.name}.`
              : 'Tekan "Mula Perbualan Suara" untuk berbual dengan mikrofon, atau pilih "Mod Dengar Tanpa Mikrofon".'}
          </p>
        ) : (
          transcripts.map((item) => (
            <div
              key={item.id}
              className={`rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                item.role === 'user'
                  ? 'bg-[#F4EFE4] text-[#1F1D1A]'
                  : 'border border-[#E5DEC9] bg-[#FBF8F1] text-[#1F1D1A]'
              }`}
            >
              <p className="text-[11px] font-semibold text-[#92641E] mb-0.5">
                {item.role === 'user' ? 'Anda' : `${persona.name} (Suara)`}
              </p>
              <p>{item.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
