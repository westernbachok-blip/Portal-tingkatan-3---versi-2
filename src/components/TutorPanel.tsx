import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Mic, RotateCcw, Send, Sparkles, Square, Volume2 } from 'lucide-react';
import type { AgentClientAction, Lesson, SubjectId, VoiceActorName } from '../types/curriculum';
import { fetchSpeakAudioStream } from '../utils/audioStreamClient';
import {
  getTeacherPersona,
  isArabicDominantText,
} from '../utils/teacherPersona';
import { VoiceTutorSection } from './VoiceTutorSection';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface TutorPanelProps {
  subjectId?: SubjectId;
  lesson: Lesson;
  initialMode?: 'text' | 'voice';
  pageContext?: string;
  selectedVoice?: VoiceActorName;
  onChangeVoice?: (voice: VoiceActorName) => void;
  onSpeakArabicText?: (text: string, titleLabel?: string) => void;
  onExecuteAgentAction?: (action: AgentClientAction) => void;
}

export const TutorPanel: React.FC<TutorPanelProps> = ({
  subjectId = 'akhlak',
  lesson,
  initialMode = 'text',
  pageContext,
  selectedVoice: externalVoice,
  onChangeVoice: externalOnChangeVoice,
  onSpeakArabicText,
  onExecuteAgentAction,
}) => {
  const [mode, setMode] = useState<'text' | 'voice'>(initialMode);
  const [localVoice, setLocalVoice] = useState<VoiceActorName>('Charon');
  const selectedVoice = externalVoice ?? localVoice;
  const setSelectedVoice = externalOnChangeVoice ?? setLocalVoice;

  const persona = getTeacherPersona(selectedVoice);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(
    null
  );

  // TTS playback state for text replies
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [loadingTtsId, setLoadingTtsId] = useState<string | null>(null);
  const [loadingTtsPercent, setLoadingTtsPercent] = useState<number>(0);
  const [loadingTtsStatus, setLoadingTtsStatus] = useState<string>('Sedang menyediakan suara...');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speakAbortRef = useRef<AbortController | null>(null);
  const speakTokenRef = useRef(0);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setMessages([]);
    setInput('');
    setError(null);
    setLastFailedQuestion(null);
    speakTokenRef.current += 1;
    if (speakAbortRef.current) {
      speakAbortRef.current.abort();
      speakAbortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setLoadingTtsId(null);
    setSpeakingMsgId(null);
  }, [lesson.id, subjectId]);

  useEffect(() => {
    return () => {
      speakTokenRef.current += 1;
      if (speakAbortRef.current) {
        speakAbortRef.current.abort();
        speakAbortRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stopTtsAudio = () => {
    speakTokenRef.current += 1;
    if (speakAbortRef.current) {
      speakAbortRef.current.abort();
      speakAbortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setLoadingTtsId(null);
    setSpeakingMsgId(null);
  };

  const handleSpeakMessage = async (msg: ChatMessage) => {
    if (isArabicDominantText(msg.content) && onSpeakArabicText) {
      stopTtsAudio();
      onSpeakArabicText(
        msg.content,
        `Bacaan Arab · ${persona.name} (Bab ${lesson.numberLabel})`
      );
      return;
    }

    if (speakingMsgId === msg.id || loadingTtsId === msg.id) {
      stopTtsAudio();
      return;
    }
    stopTtsAudio();

    const activeToken = speakTokenRef.current;
    const controller = new AbortController();
    speakAbortRef.current = controller;

    setLoadingTtsId(msg.id);
    setLoadingTtsPercent(5);
    setLoadingTtsStatus('Sedang menyemak simpanan audio...');
    setError(null);

    try {
      const data = await fetchSpeakAudioStream({
        text: msg.content,
        voice: selectedVoice,
        splitSentences: false,
        signal: controller.signal,
        isCancelled: () => speakTokenRef.current !== activeToken,
        onProgress: (pct, statusLabel) => {
          if (speakTokenRef.current !== activeToken) return;
          setLoadingTtsPercent(pct);
          setLoadingTtsStatus(statusLabel);
        },
      });

      if (speakTokenRef.current !== activeToken) return;

      const audio = new Audio(`data:audio/wav;base64,${data.audioWavBase64}`);
      audioRef.current = audio;
      setLoadingTtsId(null);
      setSpeakingMsgId(msg.id);
      audio.onended = () => {
        if (speakTokenRef.current === activeToken) {
          setSpeakingMsgId(null);
          audioRef.current = null;
        }
      };
      audio.onerror = () => {
        if (speakTokenRef.current === activeToken) {
          setSpeakingMsgId(null);
          audioRef.current = null;
        }
      };
      await audio.play();
    } catch (err: unknown) {
      if (
        (err instanceof DOMException && err.name === 'AbortError') ||
        (err instanceof Error && err.message === 'SESSION_ABORTED')
      ) {
        return;
      }
      if (speakTokenRef.current !== activeToken) return;
      setError(
        err instanceof Error
          ? err.message
          : 'Tidak dapat memainkan audio bacaan.'
      );
      setSpeakingMsgId(null);
    } finally {
      if (speakTokenRef.current === activeToken) {
        setLoadingTtsId(null);
      }
    }
  };

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    setLastFailedQuestion(null);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/tutor/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId,
          lessonId: lesson.id,
          question: trimmed,
          pageContext,
          teacherName: persona.name,
          teacherGender: persona.gender,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as {
        answer?: string;
        clientActions?: AgentClientAction[];
        error?: string;
      };
      if (!res.ok || !data.answer) {
        throw new Error(
          data.error || `Gagal mendapatkan jawapan daripada ${persona.name}.`
        );
      }

      if (Array.isArray(data.clientActions) && onExecuteAgentAction) {
        for (const action of data.clientActions) {
          onExecuteAgentAction(action);
        }
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.answer,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : `Ralat rangkaian semasa menghubungi ${persona.name}.`;
      setError(msg);
      setLastFailedQuestion(trimmed);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
      {/* Tutor Header with Teacher Persona Switch & Mode Toggle */}
      <div className="border-b border-[#E5DEC9] bg-[#FBF8F1] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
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
              {persona.roleLabel} · Bab {lesson.numberLabel}
            </p>
            <h3 className="font-display text-lg font-semibold text-[#1F1D1A]">
              {persona.name} ({lesson.malayTitle})
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Pilih Guru Lelaki atau Perempuan"
            className="inline-flex items-center gap-0.5 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-0.5"
          >
            <button
              type="button"
              onClick={() => setSelectedVoice('Charon')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                persona.gender === 'male'
                  ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                  : 'text-[#625B4F]'
              }`}
            >
              Ustaz Adli
            </button>
            <button
              type="button"
              onClick={() => setSelectedVoice('Kore')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                persona.gender === 'female'
                  ? 'bg-[#FFFFFF] text-[#14532D] shadow-xs'
                  : 'text-[#625B4F]'
              }`}
            >
              Ustazah Fatimah
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Mod interaksi Tutor AI"
            className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] bg-[#F4EFE4] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'text'}
              onClick={() => setMode('text')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'text'
                  ? 'bg-[#FFFFFF] text-[#1F1D1A] shadow-xs'
                  : 'text-[#625B4F] hover:text-[#1F1D1A]'
              }`}
            >
              Perbualan Teks
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'voice'}
              onClick={() => {
                stopTtsAudio();
                setMode('voice');
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'voice'
                  ? 'bg-[#14532D] text-[#FBF8F1] shadow-xs'
                  : 'text-[#625B4F] hover:text-[#1F1D1A]'
              }`}
            >
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Suara Langsung</span>
            </button>
          </div>

          {mode === 'text' && messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                stopTtsAudio();
                setMessages([]);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#625B4F] hover:text-[#1F1D1A] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sesi Baru</span>
            </button>
          )}
        </div>
      </div>

      {mode === 'voice' ? (
        <VoiceTutorSection
          subjectId={subjectId}
          lesson={lesson}
          pageContext={pageContext}
          selectedVoice={selectedVoice}
          onChangeVoice={setSelectedVoice}
          onExecuteAgentAction={onExecuteAgentAction}
        />
      ) : (
        <>
          {/* Quick Prompts */}
          <div className="border-b border-[#E5DEC9] bg-[#FFFFFF] px-5 py-4">
            <p className="text-xs font-medium text-[#625B4F] mb-2.5">
              Cadangan soalan pantas untuk bab ini:
            </p>
            <div className="flex flex-wrap gap-2">
              {lesson.tutorPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendQuestion(prompt)}
                  className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-left text-xs font-medium text-[#1F1D1A] hover:border-[#14532D] hover:text-[#14532D] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Area */}
          <div className="p-5 space-y-4 min-h-[260px] max-h-[460px] overflow-y-auto bg-[#FBF8F1]/40">
            {messages.length === 0 ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <Sparkles
                  className="h-7 w-7 text-[#92641E] mx-auto mb-2.5"
                  aria-hidden="true"
                />
                <p className="font-display text-base font-semibold text-[#1F1D1A]">
                  {persona.name} Sedia Membantu Pemahaman Anda
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#625B4F]">
                  {subjectId === 'nahu'
                    ? 'Tanyakan kaedah nahu, maksud bait Alfiyah Ibnu Malik, dan analisis I\'rab, atau tukar ke tab '
                    : subjectId === 'tauhid'
                    ? 'Tanyakan huraian akidah Ahl al-Sunnah, perbezaan aliran firaq, dan dalil al-Quran atau hadis, atau tukar ke tab '
                    : subjectId === 'tafsir-ilmi'
                    ? 'Tanyakan maksud mufradat ayat, sabab nuzul, tafsiran ayat kauniyyah, dan fakta I\'jaz \'Ilmi, atau tukar ke tab '
                    : subjectId === 'tafsir-nasafi'
                    ? 'Tanyakan maksud mufradat surah Juzuk \'Amma, Asrar Balaghiyyah, sabab nuzul, dan pengajaran Imam al-Nasafi, atau tukar ke tab '
                    : subjectId === 'sirah'
                    ? 'Tanyakan peristiwa ghazawat, isi Khutbah Wada\', akhlak Rasulullah SAW, dan kisah ketokohan 7 sahabat agung, atau tukar ke tab '
                    : subjectId === 'feqah'
                    ? 'Tanyakan hukum zakat, syarat sah nikah, hak wali dan mahar, talak, khulu\', dan rujuk mengikut mazhab Syafi\'i, atau tukar ke tab '
                    : 'Tanyakan maksud istilah Arab, huraian dalil al-Quran dan hadis, atau tukar ke tab '}
                  <strong className="text-[#14532D]">Suara Langsung</strong> untuk berbual secara lisan dengan {persona.name}.
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const isPlaying = speakingMsgId === msg.id;
                const isLoadingAudio = loadingTtsId === msg.id;

                return (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#14532D] text-[#FBF8F1]'
                          : 'border border-[#E5DEC9] bg-[#FFFFFF] text-[#1F1D1A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1">
                        <p className="text-[11px] font-medium opacity-75">
                          {msg.role === 'user' ? 'Anda' : persona.name}
                        </p>
                        {msg.role === 'assistant' && (
                          <button
                            type="button"
                            onClick={() => void handleSpeakMessage(msg)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#14532D] hover:underline cursor-pointer tabular-nums"
                          >
                            {isPlaying ? (
                              <>
                                <Square className="h-3 w-3" aria-hidden="true" />
                                <span>Sedang membaca · Henti</span>
                              </>
                            ) : isLoadingAudio ? (
                              <>
                                <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                                <span>
                                  {loadingTtsStatus} {loadingTtsPercent}%
                                </span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Dengar</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                      {isLoadingAudio && (
                        <div className="mb-2.5 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-2.5 py-1.5 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#14532D]">
                            <span className="truncate">{loadingTtsStatus}</span>
                            <span className="tabular-nums font-semibold shrink-0">
                              {loadingTtsPercent}%
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-[#E5DEC9] overflow-hidden">
                            <div
                              className="h-full bg-[#14532D] transition-[width] duration-200"
                              style={{ width: `${loadingTtsPercent}%` }}
                            />
                          </div>
                        </div>
                      )}
                      <div className="space-y-2">{msg.content}</div>
                    </div>
                  </div>
                );
              })
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] px-4 py-3 text-sm text-[#625B4F]">
                  {persona.name} sedang menyusun huraian berpandukan teks kitab...
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#991B1B]/30 bg-[#991B1B]/5 p-4 text-sm text-[#991B1B] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <span>{error}</span>
                {lastFailedQuestion && (
                  <button
                    type="button"
                    onClick={() => void sendQuestion(lastFailedQuestion)}
                    className="rounded-lg border border-[#991B1B] px-3 py-1 text-xs font-semibold text-[#991B1B] hover:bg-[#991B1B] hover:text-[#FFFFFF] transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    Cuba Semula
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#E5DEC9] bg-[#FFFFFF] p-4 flex flex-col gap-2 sm:flex-row sm:items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder={`Tanya soalan kepada ${persona.name} tentang ${lesson.malayTitle}...`}
              aria-label={`Tulis soalan untuk ${persona.name}`}
              className="flex-1 rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#625B4F] focus:border-[#14532D] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14532D] px-4 py-2.5 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hantar Soalan</span>
            </button>
          </form>
        </>
      )}
    </div>
  );
};
