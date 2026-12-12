import { useCallback, useEffect, useRef, useState } from 'react';
import type { AgentClientAction, SubjectId, VoiceActorName } from '../types/curriculum';
import { base64Pcm16ToFloat32, float32ToPcm16Base64 } from '../utils/audioPcm';
import { fetchSpeakAudioStream } from '../utils/audioStreamClient';
import { getTeacherPersona } from '../utils/teacherPersona';

export type { VoiceActorName };

export interface VoiceTranscriptEntry {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface UseLiveVoiceTutorOptions {
  subjectId?: SubjectId;
  lessonId: number;
  pageContext?: string;
  selectedVoice: VoiceActorName;
  onExecuteAgentAction?: (action: AgentClientAction) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: Event) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function useLiveVoiceTutor({
  subjectId = 'akhlak',
  lessonId,
  pageContext,
  selectedVoice,
  onExecuteAgentAction,
}: UseLiveVoiceTutorOptions) {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'live'>('idle');
  const [micActive, setMicActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
  const [voiceProgressStatus, setVoiceProgressStatus] = useState<string | null>(null);
  const [voiceProgressPercent, setVoiceProgressPercent] = useState<number | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [permissionBlocked, setPermissionBlocked] = useState(false);
  const [transcripts, setTranscripts] = useState<VoiceTranscriptEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const speechRecRef = useRef<SpeechRecognitionLike | null>(null);
  const connectTimeoutRef = useRef<number | null>(null);
  const fallbackAbortRef = useRef<AbortController | null>(null);

  const isMutedRef = useRef(false);
  const isSpeakingRef = useRef(false);
  const statusRef = useRef<'idle' | 'connecting' | 'live'>('idle');
  const fallbackModeRef = useRef(false);
  const micActiveRef = useRef(false);
  const manualStopRef = useRef(false);
  const liveReadyReceivedRef = useRef(false);
  const sessionTokenRef = useRef(0);
  const transcriptsRef = useRef<VoiceTranscriptEntry[]>([]);
  const actionHandlerRef = useRef(onExecuteAgentAction);
  const subjectIdRef = useRef<SubjectId>(subjectId);
  const lessonIdRef = useRef(lessonId);
  const pageContextRef = useRef(pageContext);
  const selectedVoiceRef = useRef(selectedVoice);

  useEffect(() => {
    actionHandlerRef.current = onExecuteAgentAction;
  }, [onExecuteAgentAction]);

  useEffect(() => {
    subjectIdRef.current = subjectId;
  }, [subjectId]);

  useEffect(() => {
    lessonIdRef.current = lessonId;
  }, [lessonId]);

  useEffect(() => {
    pageContextRef.current = pageContext;
  }, [pageContext]);

  useEffect(() => {
    selectedVoiceRef.current = selectedVoice;
  }, [selectedVoice]);

  useEffect(() => {
    if (
      statusRef.current === 'live' &&
      !fallbackModeRef.current &&
      wsRef.current &&
      wsRef.current.readyState === WebSocket.OPEN
    ) {
      try {
        wsRef.current.send(
          JSON.stringify({
            subjectId,
            lessonId,
            pageContext,
          })
        );
      } catch {
        // Ignore transient WS send error
      }
    }
  }, [subjectId, lessonId, pageContext]);

  useEffect(() => {
    isMutedRef.current = muted;
    if (muted) {
      setMicLevel(0);
    }
  }, [muted]);

  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(() => {
    fallbackModeRef.current = fallbackMode;
  }, [fallbackMode]);

  useEffect(() => {
    micActiveRef.current = micActive;
  }, [micActive]);

  useEffect(() => {
    transcriptsRef.current = transcripts;
  }, [transcripts]);

  const clearConnectTimeout = useCallback(() => {
    if (connectTimeoutRef.current !== null) {
      window.clearTimeout(connectTimeoutRef.current);
      connectTimeoutRef.current = null;
    }
  }, []);

  const stopSpeechRecognition = useCallback(() => {
    if (speechRecRef.current) {
      try {
        speechRecRef.current.onresult = null;
        speechRecRef.current.onerror = null;
        speechRecRef.current.onend = null;
        if (typeof speechRecRef.current.abort === 'function') {
          speechRecRef.current.abort();
        } else {
          speechRecRef.current.stop();
        }
      } catch {
        // Ignore recognition cleanup errors
      }
      speechRecRef.current = null;
    }
  }, []);

  const stopPlaybackQueue = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // Ignore already-stopped source
      }
    }
    activeSourcesRef.current.clear();

    if (fallbackAudioRef.current) {
      try {
        fallbackAudioRef.current.pause();
        fallbackAudioRef.current.src = '';
      } catch {
        // Ignore audio element stop error
      }
      fallbackAudioRef.current = null;
    }

    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
    setIsSpeaking(false);
  }, []);

  const closeWebSocketOnly = useCallback(() => {
    clearConnectTimeout();
    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      try {
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        ws.close();
      } catch {
        // Ignore close error
      }
    }
  }, [clearConnectTimeout]);

  const stopSession = useCallback(() => {
    manualStopRef.current = true;
    sessionTokenRef.current += 1;
    clearConnectTimeout();
    stopSpeechRecognition();

    if (fallbackAbortRef.current) {
      fallbackAbortRef.current.abort();
      fallbackAbortRef.current = null;
    }

    stopPlaybackQueue();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
      } catch {
        // Ignore disconnect error
      }
      processorRef.current = null;
    }

    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }

    if (inputCtxRef.current) {
      void inputCtxRef.current.close().catch(() => undefined);
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      void outputCtxRef.current.close().catch(() => undefined);
      outputCtxRef.current = null;
    }

    closeWebSocketOnly();

    liveReadyReceivedRef.current = false;
    fallbackModeRef.current = false;
    setFallbackMode(false);
    setIsGeneratingVoice(false);
    setVoiceProgressStatus(null);
    setVoiceProgressPercent(null);
    setStatus('idle');
    setMicActive(false);
    setMuted(false);
    setMicLevel(0);
    setIsSpeaking(false);
  }, [clearConnectTimeout, closeWebSocketOnly, stopPlaybackQueue, stopSpeechRecognition]);

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, [stopSession]);

  useEffect(() => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ subjectId, lessonId, pageContext }));
    }
  }, [subjectId, lessonId, pageContext]);

  const appendTranscript = useCallback(
    (role: 'user' | 'assistant', chunk: string, forceNewTurn = false) => {
      if (!chunk) return;
      setTranscripts((prev) => {
        const last = prev[prev.length - 1];
        if (!forceNewTurn && last && last.role === role) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...last,
            text: `${last.text}${chunk}`,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            role,
            text: chunk,
          },
        ];
      });
    },
    []
  );

  const playGeneratedWav = useCallback(
    async (base64Wav: string, activeToken: number) => {
      if (sessionTokenRef.current !== activeToken) return;
      stopPlaybackQueue();

      const ctx = outputCtxRef.current;
      if (ctx && ctx.state !== 'closed') {
        try {
          if (ctx.state === 'suspended') {
            await ctx.resume();
          }
          const wavBuf = base64ToArrayBuffer(base64Wav);
          const decoded = await ctx.decodeAudioData(wavBuf);
          if (sessionTokenRef.current !== activeToken) return;

          const source = ctx.createBufferSource();
          source.buffer = decoded;
          source.connect(ctx.destination);
          activeSourcesRef.current.add(source);
          setIsSpeaking(true);

          source.onended = () => {
            activeSourcesRef.current.delete(source);
            if (activeSourcesRef.current.size === 0) {
              setIsSpeaking(false);
            }
          };
          source.start();
          return;
        } catch {
          // Fall back to HTMLAudioElement if decodeAudioData fails
        }
      }

      if (sessionTokenRef.current !== activeToken) return;
      const audio = new Audio(`data:audio/wav;base64,${base64Wav}`);
      fallbackAudioRef.current = audio;
      setIsSpeaking(true);

      audio.onended = () => {
        if (fallbackAudioRef.current === audio) {
          fallbackAudioRef.current = null;
        }
        setIsSpeaking(false);
      };
      audio.onerror = () => {
        if (fallbackAudioRef.current === audio) {
          fallbackAudioRef.current = null;
        }
        setIsSpeaking(false);
      };

      await audio.play();
    },
    [stopPlaybackQueue]
  );

  const fallbackExplainAndSpeak = useCallback(
    async (
      promptText: string,
      options?: { skipAppendUser?: boolean; appendUserText?: string }
    ) => {
      const trimmed = promptText.trim();
      if (!trimmed) return;

      const activeToken = sessionTokenRef.current;
      if (fallbackAbortRef.current) {
        fallbackAbortRef.current.abort();
      }
      const controller = new AbortController();
      fallbackAbortRef.current = controller;

      if (!options?.skipAppendUser) {
        appendTranscript('user', options?.appendUserText ?? trimmed, true);
      }

      setError(null);
      setIsGeneratingVoice(true);
      setVoiceProgressStatus('Sedang menjana jawapan guru...');
      setVoiceProgressPercent(10);

      try {
        const currentPersona = getTeacherPersona(selectedVoiceRef.current);
        const history = transcriptsRef.current.slice(-6).map((item) => ({
          role: item.role,
          content: item.text,
        }));

        const explainRes = await fetch('/api/tutor/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            subjectId: subjectIdRef.current,
            lessonId: lessonIdRef.current,
            question: trimmed,
            history,
            pageContext: pageContextRef.current,
            teacherName: currentPersona.name,
            teacherGender: currentPersona.gender,
          }),
        });

        const explainData = (await explainRes.json()) as {
          answer?: string;
          error?: string;
          clientActions?: AgentClientAction[];
        };

        if (!explainRes.ok || !explainData.answer) {
          throw new Error(
            explainData.error ||
              `Tidak dapat menjana jawapan ${currentPersona.name}.`
          );
        }

        if (sessionTokenRef.current !== activeToken) return;

        if (
          Array.isArray(explainData.clientActions) &&
          actionHandlerRef.current
        ) {
          for (const act of explainData.clientActions) {
            actionHandlerRef.current(act);
          }
        }

        appendTranscript('assistant', explainData.answer, true);
        setVoiceProgressStatus('Sedang menjana audio suara...');
        setVoiceProgressPercent(22);

        const speakData = await fetchSpeakAudioStream({
          text: explainData.answer,
          voice: selectedVoiceRef.current,
          splitSentences: false,
          signal: controller.signal,
          isCancelled: () => sessionTokenRef.current !== activeToken,
          onProgress: (pct, statusLabel) => {
            if (sessionTokenRef.current !== activeToken) return;
            const mappedPct = Math.min(99, Math.max(22, Math.round(22 + pct * 0.77)));
            setVoiceProgressPercent(mappedPct);
            setVoiceProgressStatus(statusLabel);
          },
        });

        if (sessionTokenRef.current !== activeToken) return;
        setVoiceProgressPercent(100);
        setVoiceProgressStatus('Audio sedia dimainkan');
        setIsGeneratingVoice(false);
        await playGeneratedWav(speakData.audioWavBase64, activeToken);
      } catch (err: unknown) {
        if (
          (err instanceof DOMException && err.name === 'AbortError') ||
          (err instanceof Error && err.message === 'SESSION_ABORTED')
        ) {
          return;
        }
        if (sessionTokenRef.current !== activeToken) return;
        setIsGeneratingVoice(false);
        setVoiceProgressStatus(null);
        setVoiceProgressPercent(null);
        setError(
          err instanceof Error
            ? err.message
            : 'Gagal menjana suara jawapan guru.'
        );
      }
    },
    [appendTranscript, playGeneratedWav]
  );

  // When running in fallback voice mode with microphone enabled, use SpeechRecognition if available
  useEffect(() => {
    const shouldListen =
      status === 'live' &&
      fallbackMode &&
      micActive &&
      !muted &&
      !isSpeaking &&
      !isGeneratingVoice;

    if (!shouldListen) {
      stopSpeechRecognition();
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      return;
    }

    let cancelled = false;
    try {
      const recognition = new Ctor();
      recognition.lang = 'ms-MY';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        if (cancelled || isMutedRef.current) return;
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const res = event.results[i];
          if (res.isFinal && res[0]?.transcript) {
            finalText += ` ${res[0].transcript}`;
          }
        }
        const cleaned = finalText.trim();
        if (cleaned) {
          void fallbackExplainAndSpeak(cleaned);
        }
      };

      recognition.onerror = () => {
        // Ignore transient recognition errors; user can keep using prompt controls
      };

      recognition.onend = () => {
        if (
          !cancelled &&
          statusRef.current === 'live' &&
          fallbackModeRef.current &&
          micActiveRef.current &&
          !isMutedRef.current &&
          !isSpeakingRef.current
        ) {
          try {
            recognition.start();
          } catch {
            // Ignore restart failure
          }
        }
      };

      speechRecRef.current = recognition;
      recognition.start();
    } catch {
      speechRecRef.current = null;
    }

    return () => {
      cancelled = true;
      stopSpeechRecognition();
    };
  }, [
    fallbackExplainAndSpeak,
    fallbackMode,
    isGeneratingVoice,
    isSpeaking,
    micActive,
    muted,
    status,
    stopSpeechRecognition,
  ]);

  const activateFallbackMode = useCallback(
    (initialPrompt?: string) => {
      if (manualStopRef.current || statusRef.current === 'idle') return;
      if (fallbackModeRef.current) return;

      closeWebSocketOnly();

      if (processorRef.current) {
        try {
          processorRef.current.disconnect();
          processorRef.current.onaudioprocess = null;
        } catch {
          // Ignore disconnect error
        }
        processorRef.current = null;
      }

      if (!outputCtxRef.current || outputCtxRef.current.state === 'closed') {
        outputCtxRef.current = new AudioContext({ sampleRate: 24000 });
        nextStartTimeRef.current = outputCtxRef.current.currentTime;
      }

      fallbackModeRef.current = true;
      setFallbackMode(true);
      setStatus('live');
      setError(null);

      if (initialPrompt?.trim()) {
        void fallbackExplainAndSpeak(initialPrompt, { skipAppendUser: true });
        return;
      }

      const currentTranscripts = transcriptsRef.current;
      const lastEntry = currentTranscripts[currentTranscripts.length - 1];
      if (lastEntry && lastEntry.role === 'user' && lastEntry.text.trim()) {
        void fallbackExplainAndSpeak(lastEntry.text, { skipAppendUser: true });
        return;
      }

      const hasAssistantReply = currentTranscripts.some(
        (t) => t.role === 'assistant'
      );
      if (!hasAssistantReply) {
        const persona = getTeacherPersona(selectedVoiceRef.current);
        void fallbackExplainAndSpeak(
          `Assalamualaikum ${persona.honorific}, sapa saya dengan mesra dan terangkan secara ringkas intipati pelajaran ini dalam 2 hingga 3 ayat sahaja supaya mudah didengar.`,
          { skipAppendUser: true }
        );
      }
    },
    [closeWebSocketOnly, fallbackExplainAndSpeak]
  );

  const playPcmChunk = useCallback((base64Audio: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const floatSamples = base64Pcm16ToFloat32(base64Audio);
    if (floatSamples.length === 0) return;

    const audioBuffer = ctx.createBuffer(1, floatSamples.length, 24000);
    audioBuffer.getChannelData(0).set(floatSamples);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const startTime = Math.max(ctx.currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + audioBuffer.duration;

    activeSourcesRef.current.add(source);
    setIsSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsSpeaking(false);
      }
    };
  }, []);

  const startSession = useCallback(
    async (withMicrophone = true) => {
      if (statusRef.current !== 'idle') return;
      manualStopRef.current = false;
      liveReadyReceivedRef.current = false;
      fallbackModeRef.current = false;
      sessionTokenRef.current += 1;
      const activeToken = sessionTokenRef.current;

      setFallbackMode(false);
      setIsGeneratingVoice(false);
      setVoiceProgressStatus(null);
      setVoiceProgressPercent(null);
      setError(null);
      setPermissionBlocked(false);
      setStatus('connecting');

      try {
        let stream: MediaStream | null = null;
        let inputCtx: AudioContext | null = null;

        if (withMicrophone) {
          if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error(
              'Pelayar ini tidak menyokong akses mikrofon (Web Audio API).'
            );
          }

          stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              channelCount: 1,
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });
          if (manualStopRef.current || sessionTokenRef.current !== activeToken) {
            for (const track of stream.getTracks()) track.stop();
            return;
          }
          streamRef.current = stream;
          inputCtx = new AudioContext({ sampleRate: 16000 });
          inputCtxRef.current = inputCtx;
          setMicActive(true);
        } else {
          setMicActive(false);
        }

        const outputCtx = new AudioContext({ sampleRate: 24000 });
        outputCtxRef.current = outputCtx;
        nextStartTimeRef.current = outputCtx.currentTime;

        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const params = new URLSearchParams({
          subjectId,
          lessonId: String(lessonId),
          voice: selectedVoice,
        });
        if (pageContext) {
          params.set('pageContext', pageContext);
        }
        const wsUrl = `${protocol}//${window.location.host}/api/live-tutor?${params.toString()}`;
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        // If Gemini Live does not become ready within 8s, switch smoothly to generated voice playback
        clearConnectTimeout();
        connectTimeoutRef.current = window.setTimeout(() => {
          if (
            !manualStopRef.current &&
            sessionTokenRef.current === activeToken &&
            !liveReadyReceivedRef.current &&
            !fallbackModeRef.current
          ) {
            activateFallbackMode();
          }
        }, 8000);

        ws.onopen = () => {
          if (stream && inputCtx) {
            if (inputCtx.state === 'suspended') {
              void inputCtx.resume();
            }
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            const zeroGain = inputCtx.createGain();
            zeroGain.gain.value = 0;

            processor.onaudioprocess = (event) => {
              if (
                isMutedRef.current ||
                statusRef.current !== 'live' ||
                fallbackModeRef.current ||
                !wsRef.current ||
                wsRef.current.readyState !== WebSocket.OPEN
              ) {
                return;
              }
              const samples = event.inputBuffer.getChannelData(0);
              let sum = 0;
              for (let i = 0; i < samples.length; i += 8) {
                sum += samples[i] * samples[i];
              }
              const rms = Math.sqrt(sum / Math.max(1, samples.length / 8));
              setMicLevel(Math.min(1, rms * 6));

              const base64Pcm = float32ToPcm16Base64(samples);
              wsRef.current.send(JSON.stringify({ audio: base64Pcm }));
            };

            source.connect(processor);
            processor.connect(zeroGain);
            zeroGain.connect(inputCtx.destination);
            processorRef.current = processor;
          }
        };

        ws.onmessage = (event) => {
          if (sessionTokenRef.current !== activeToken) return;
          let msg: {
            ready?: boolean;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
            clientAction?: AgentClientAction;
          };
          try {
            msg = JSON.parse(event.data as string) as typeof msg;
          } catch {
            return;
          }

          if (msg.error) {
            // Problem communicating live using voice -> seamlessly generate sound & play it
            activateFallbackMode();
            return;
          }

          if (msg.ready) {
            liveReadyReceivedRef.current = true;
            clearConnectTimeout();
            setStatus('live');
          }

          if (msg.clientAction && actionHandlerRef.current) {
            actionHandlerRef.current(msg.clientAction);
          }

          if (msg.inputTranscript) {
            appendTranscript('user', msg.inputTranscript);
          }

          if (msg.outputTranscript) {
            appendTranscript('assistant', msg.outputTranscript);
          }

          if (msg.interrupted) {
            stopPlaybackQueue();
          }

          if (msg.audio) {
            playPcmChunk(msg.audio);
          }
        };

        ws.onerror = () => {
          if (
            !manualStopRef.current &&
            sessionTokenRef.current === activeToken
          ) {
            activateFallbackMode();
          }
        };

        ws.onclose = () => {
          if (
            !manualStopRef.current &&
            sessionTokenRef.current === activeToken &&
            !fallbackModeRef.current &&
            statusRef.current !== 'idle'
          ) {
            activateFallbackMode();
          }
        };
      } catch (err: unknown) {
        const rawMessage = err instanceof Error ? err.message : '';
        const errName = err instanceof Error ? err.name : '';
        const isDenied =
          errName === 'NotAllowedError' ||
          errName === 'PermissionDeniedError' ||
          /permission denied|not allowed/i.test(rawMessage);

        if (isDenied) {
          setPermissionBlocked(true);
          setError(
            'Akses mikrofon tidak dibenarkan oleh pelayar (Permission denied). Sila benarkan Mikrofon pada bar alamat pelayar atau gunakan mod dengar tanpa mikrofon.'
          );
          stopSession();
        } else if (errName === 'NotFoundError') {
          setPermissionBlocked(true);
          setError(
            `Tiada mikrofon dikesan pada peranti ini. Gunakan mod dengar tanpa mikrofon untuk mendengar jawapan suara ${getTeacherPersona(selectedVoice).name}.`
          );
          stopSession();
        } else {
          // Non-permission session error -> activate generated-audio playback fallback
          setMicActive(false);
          statusRef.current = 'connecting';
          activateFallbackMode();
        }
      }
    },
    [
      activateFallbackMode,
      appendTranscript,
      clearConnectTimeout,
      lessonId,
      pageContext,
      playPcmChunk,
      selectedVoice,
      stopPlaybackQueue,
      stopSession,
      subjectId,
    ]
  );

  const sendVoiceTextPrompt = useCallback(
    (promptText: string) => {
      const trimmed = promptText.trim();
      if (!trimmed) return;

      if (
        !fallbackModeRef.current &&
        wsRef.current &&
        wsRef.current.readyState === WebSocket.OPEN
      ) {
        appendTranscript('user', trimmed, true);
        wsRef.current.send(JSON.stringify({ text: trimmed }));
        return;
      }

      if (statusRef.current === 'idle') {
        manualStopRef.current = false;
        sessionTokenRef.current += 1;
        if (!outputCtxRef.current || outputCtxRef.current.state === 'closed') {
          outputCtxRef.current = new AudioContext({ sampleRate: 24000 });
          nextStartTimeRef.current = outputCtxRef.current.currentTime;
        }
        fallbackModeRef.current = true;
        setFallbackMode(true);
        setMicActive(false);
        setStatus('live');
      } else if (!fallbackModeRef.current) {
        activateFallbackMode(trimmed);
        appendTranscript('user', trimmed, true);
        return;
      }

      void fallbackExplainAndSpeak(trimmed);
    },
    [activateFallbackMode, appendTranscript, fallbackExplainAndSpeak]
  );

  const clearError = useCallback(() => {
    setError(null);
    setPermissionBlocked(false);
  }, []);

  return {
    status,
    micActive,
    muted,
    isSpeaking,
    isGeneratingVoice,
    voiceProgressStatus,
    voiceProgressPercent,
    fallbackMode,
    micLevel,
    error,
    permissionBlocked,
    transcripts,
    setMuted,
    startSession,
    stopSession,
    sendVoiceTextPrompt,
    clearError,
  };
}
