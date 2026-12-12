import React, { useCallback, useRef, useState } from 'react';
import { ArabicSpeechPopup } from './components/ArabicSpeechPopup';
import { ExercisesView } from './components/ExercisesView';
import { FihrisView } from './components/FihrisView';
import {
  FloatingMualimWidget,
  type ArabicPopupControls,
} from './components/FloatingMualimWidget';
import { HomeView } from './components/HomeView';
import { LessonWorkspaceView } from './components/LessonWorkspaceView';
import { MuqaddimahModal } from './components/MuqaddimahModal';
import { Navbar } from './components/Navbar';
import { PdfReferenceModal } from './components/PdfReferenceModal';
import { PortalView, type PortalSubject } from './components/PortalView';
import { ProgressView } from './components/ProgressView';
import { QuizAndCardsView } from './components/QuizAndCardsView';
import {
  getBookMetadata,
  getLessonsForSubject,
  normalizeSubjectId,
} from './data/curriculum';
import { NAHU_TOC_CHAPTERS } from './data/nahuMetadata';
import { useStudentProgress } from './hooks/useStudentProgress';
import type {
  AgentClientAction,
  AppView,
  ArabicPopupState,
  LessonModuleTab,
  ReadingSyncState,
  SubjectId,
  VoiceActorName,
} from './types/curriculum';
import { unlockAudioEffects } from './utils/soundEffects';
import { getTeacherPersona } from './utils/teacherPersona';

export function App() {
  // App opens on Portal Tingkatan 3 first
  const [activeView, setActiveView] = useState<AppView>('portal');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('akhlak');
  const activeSubjectId: SubjectId = normalizeSubjectId(selectedSubjectId);

  const {
    progress,
    progressBySubject,
    prefs,
    setLastVisitedLesson,
    toggleLessonCompleted,
    setExerciseDraft,
    markExercisePracticed,
    saveBookmark,
    updateBookmarkNote,
    removeBookmark,
    setFlashcardMastery,
    recordQuizAttempt,
    resetProgress,
    setReadingMode,
    setShowHarakat,
    adjustArabicFontScale,
  } = useStudentProgress(activeSubjectId);

  const [selectedLessonId, setSelectedLessonId] = useState<number>(
    progress.lastVisitedLessonId || 1
  );
  const [activeModuleTab, setActiveModuleTab] = useState<LessonModuleTab>('teks');
  const [tutorInitialMode, setTutorInitialMode] = useState<'text' | 'voice'>('text');
  const [selectedVoice, setSelectedVoice] = useState<VoiceActorName>('Puck');

  const [muqaddimahOpen, setMuqaddimahOpen] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [pdfTargetBookPage, setPdfTargetBookPage] = useState<number | null>(null);

  const [readingSync, setReadingSync] = useState<ReadingSyncState | null>(null);
  const [arabicPopupState, setArabicPopupState] =
    useState<ArabicPopupState | null>(null);
  const [arabicSpeakRequest, setArabicSpeakRequest] = useState<{
    id: number;
    text: string;
    titleLabel?: string;
    quranSource?: string;
  } | null>(null);

  const popupControlsRef = useRef<ArabicPopupControls | null>(null);
  const persona = getTeacherPersona(selectedVoice);
  const activeBookMetadata = getBookMetadata(activeSubjectId);

  const handleOpenPdfModal = useCallback((bookPage?: number) => {
    setPdfTargetBookPage(typeof bookPage === 'number' ? bookPage : null);
    setPdfOpen(true);
  }, []);

  const handleSelectPortalSubject = (subject: PortalSubject) => {
    void unlockAudioEffects();
    const nextSubject = normalizeSubjectId(subject.id);
    const nextProgress = progressBySubject[nextSubject];
    const nextLessons = getLessonsForSubject(nextSubject);
    const savedId = nextProgress?.lastVisitedLessonId || 1;
    const safeId = nextLessons.some((l) => l.id === savedId)
      ? savedId
      : (nextLessons[0]?.id ?? 1);

    setSelectedSubjectId(subject.id);
    setSelectedLessonId(safeId);
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (
    lessonId: number,
    initialTab: LessonModuleTab = 'teks',
    subjectOverride?: SubjectId
  ) => {
    void unlockAudioEffects();
    const targetSubject = subjectOverride ?? activeSubjectId;
    if (subjectOverride && subjectOverride !== selectedSubjectId) {
      setSelectedSubjectId(subjectOverride);
    }
    const subjectLessons = getLessonsForSubject(targetSubject);
    const safeLessonId = subjectLessons.some((l) => l.id === lessonId)
      ? lessonId
      : (subjectLessons[0]?.id ?? 1);

    setSelectedLessonId(safeLessonId);
    if (targetSubject === activeSubjectId) {
      setLastVisitedLesson(safeLessonId);
    }
    setActiveModuleTab(initialTab);
    setTutorInitialMode('text');
    setActiveView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVoiceTutor = (lessonId: number) => {
    void unlockAudioEffects();
    const subjectLessons = getLessonsForSubject(activeSubjectId);
    const safeLessonId = subjectLessons.some((l) => l.id === lessonId)
      ? lessonId
      : (subjectLessons[0]?.id ?? 1);

    setSelectedLessonId(safeLessonId);
    setLastVisitedLesson(safeLessonId);
    setActiveModuleTab('tutor');
    setTutorInitialMode('voice');
    setActiveView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeLesson = () => {
    handleOpenLesson(progress.lastVisitedLessonId || 1, 'teks');
  };

  const handleSpeakArabicText = useCallback(
    (text: string, titleLabel?: string, quranSource?: string) => {
      setArabicSpeakRequest({
        id: Date.now() + Math.random(),
        text,
        titleLabel,
        quranSource,
      });
    },
    []
  );

  const handleExecuteAgentAction = (action: AgentClientAction) => {
    if (action.type === 'openLesson') {
      setMuqaddimahOpen(false);
      setPdfOpen(false);
      const targetSubject = action.subjectId ?? activeSubjectId;
      if (action.subjectId && action.subjectId !== selectedSubjectId) {
        setSelectedSubjectId(action.subjectId);
      }
      const subjectLessons = getLessonsForSubject(targetSubject);
      const safeLessonId = subjectLessons.some((l) => l.id === action.lessonId)
        ? action.lessonId
        : (subjectLessons[0]?.id ?? 1);

      setSelectedLessonId(safeLessonId);
      if (targetSubject === activeSubjectId) {
        setLastVisitedLesson(safeLessonId);
      }
      setActiveModuleTab(action.module ?? 'teks');
      if (action.module === 'tutor') {
        setTutorInitialMode('text');
      }
      setActiveView('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (action.type === 'navigateAppPage') {
      if (action.subjectId && action.subjectId !== selectedSubjectId) {
        const nextSubject = normalizeSubjectId(action.subjectId);
        const nextProgress = progressBySubject[nextSubject];
        const nextLessons = getLessonsForSubject(nextSubject);
        const savedId = nextProgress?.lastVisitedLessonId || 1;
        const safeId = nextLessons.some((l) => l.id === savedId)
          ? savedId
          : (nextLessons[0]?.id ?? 1);
        setSelectedSubjectId(nextSubject);
        setSelectedLessonId(safeId);
      }
      if (action.page === 'muqaddimah') {
        setMuqaddimahOpen(true);
        return;
      }
      setMuqaddimahOpen(false);
      setPdfOpen(false);
      setActiveView(action.page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col paper-surface text-[#1F1D1A]">
      <Navbar
        activeView={activeView}
        subjectId={activeSubjectId}
        onNavigate={handleNavigate}
        onResumeLesson={handleResumeLesson}
      />

      <div className="flex-1">
        {activeView === 'portal' && (
          <PortalView
            selectedSubjectId={selectedSubjectId}
            progress={progress}
            progressBySubject={progressBySubject}
            onSelectSubject={handleSelectPortalSubject}
          />
        )}

        {activeView === 'home' && (
          <HomeView
            selectedSubjectId={selectedSubjectId}
            teacherName={persona.name}
            progress={progress}
            onOpenLesson={handleOpenLesson}
            onOpenVoiceTutor={handleOpenVoiceTutor}
            onNavigate={handleNavigate}
            onOpenMuqaddimah={() => setMuqaddimahOpen(true)}
            onOpenPdfModal={handleOpenPdfModal}
          />
        )}

        {activeView === 'fihris' && (
          <FihrisView
            subjectId={activeSubjectId}
            progress={progress}
            onOpenLesson={handleOpenLesson}
            onOpenMuqaddimah={() => setMuqaddimahOpen(true)}
            onOpenPdfModal={handleOpenPdfModal}
          />
        )}

        {activeView === 'lesson' && (
          <LessonWorkspaceView
            subjectId={activeSubjectId}
            lessonId={selectedLessonId}
            activeTab={activeModuleTab}
            initialTutorMode={tutorInitialMode}
            readingSync={readingSync}
            selectedVoice={selectedVoice}
            onChangeVoice={setSelectedVoice}
            onSpeakArabicText={handleSpeakArabicText}
            onOpenPdfModal={handleOpenPdfModal}
            progress={progress}
            prefs={prefs}
            onSelectLesson={(id, tab) => handleOpenLesson(id, tab ?? activeModuleTab)}
            onSelectTab={setActiveModuleTab}
            onExecuteAgentAction={handleExecuteAgentAction}
            onSetReadingMode={setReadingMode}
            onSetShowHarakat={setShowHarakat}
            onAdjustArabicFontScale={adjustArabicFontScale}
            onToggleCompleted={toggleLessonCompleted}
            onSaveBookmark={saveBookmark}
            onRemoveBookmark={removeBookmark}
            onSetExerciseDraft={setExerciseDraft}
            onMarkExercisePracticed={markExercisePracticed}
            onSetFlashcardMastery={setFlashcardMastery}
            onRecordQuizAttempt={recordQuizAttempt}
          />
        )}

        {activeView === 'exercises' && (
          <ExercisesView
            subjectId={activeSubjectId}
            progress={progress}
            prefs={prefs}
            onSetShowHarakat={setShowHarakat}
            onSetExerciseDraft={setExerciseDraft}
            onMarkExercisePracticed={markExercisePracticed}
            onOpenLesson={(id) => handleOpenLesson(id, 'teks')}
            onSpeakArabicText={handleSpeakArabicText}
          />
        )}

        {activeView === 'quiz' && (
          <QuizAndCardsView
            subjectId={activeSubjectId}
            progress={progress}
            prefs={prefs}
            onSetCardMastery={setFlashcardMastery}
            onRecordQuizAttempt={recordQuizAttempt}
            onSpeakArabicText={handleSpeakArabicText}
          />
        )}

        {activeView === 'progress' && (
          <ProgressView
            subjectId={activeSubjectId}
            progress={progress}
            onOpenLesson={handleOpenLesson}
            onToggleCompleted={toggleLessonCompleted}
            onUpdateBookmarkNote={updateBookmarkNote}
            onRemoveBookmark={removeBookmark}
            onResetProgress={resetProgress}
          />
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="mt-12 border-t border-[#E5DEC9] bg-[#F4EFE4]/60">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#625B4F]">
          <p>
            Portal Tingkatan 3 · {activeBookMetadata.publisherMalay} · Apps dibangunkan oleh: Dr. Zukeri Ibrahim
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('portal')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              Portal
            </button>
            <button
              type="button"
              onClick={() => setMuqaddimahOpen(true)}
              className="hover:text-[#14532D] cursor-pointer"
            >
              Muqaddimah Kitab
            </button>
            {Boolean(activeBookMetadata.pdfPath) && (
              <button
                type="button"
                onClick={() =>
                  handleOpenPdfModal(
                    activeSubjectId === 'nahu'
                      ? 4
                      : activeSubjectId === 'tafsir-ilmi' ||
                          activeSubjectId === 'tafsir-nasafi' ||
                          activeSubjectId === 'sirah' ||
                          activeSubjectId === 'feqah'
                      ? 0
                      : undefined
                  )
                }
                className="hover:text-[#14532D] cursor-pointer"
              >
                Salinan PDF
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavigate('fihris')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              {activeSubjectId === 'nahu'
                ? `Kandungan (${NAHU_TOC_CHAPTERS.length} Bab)`
                : activeSubjectId === 'tauhid'
                ? 'Kandungan (7 Bab)'
                : activeSubjectId === 'tafsir-ilmi'
                ? 'Kandungan (10 Topik)'
                : activeSubjectId === 'tafsir-nasafi'
                ? 'Kandungan (38 Pelajaran)'
                : activeSubjectId === 'sirah'
                ? 'Kandungan (17 Pelajaran)'
                : activeSubjectId === 'feqah'
                ? 'Kandungan (11 Pelajaran)'
                : 'Kandungan (15 Bab)'}
            </button>
          </div>
        </div>
      </footer>

      <MuqaddimahModal
        open={muqaddimahOpen}
        subjectId={activeSubjectId}
        onClose={() => setMuqaddimahOpen(false)}
      />
      <PdfReferenceModal
        open={pdfOpen}
        subjectId={activeSubjectId}
        initialBookPage={pdfTargetBookPage}
        onClose={() => setPdfOpen(false)}
      />

      {arabicPopupState && (
        <ArabicSpeechPopup
          popupState={arabicPopupState}
          persona={persona}
          onReplayCurrent={() => popupControlsRef.current?.replay()}
          onSkipNext={() => popupControlsRef.current?.skipNext()}
          onCloseStop={() => popupControlsRef.current?.stop()}
        />
      )}

      <FloatingMualimWidget
        subjectId={activeSubjectId}
        activeView={activeView}
        currentLessonId={selectedLessonId}
        activeModuleTab={activeModuleTab}
        selectedVoice={selectedVoice}
        onChangeVoice={setSelectedVoice}
        arabicSpeakRequest={arabicSpeakRequest}
        popupControlsRef={popupControlsRef}
        onNavigateLesson={(id, tab) => handleOpenLesson(id, tab ?? 'teks')}
        onExecuteAgentAction={handleExecuteAgentAction}
        onReadingSyncChange={setReadingSync}
        onArabicPopupStateChange={setArabicPopupState}
      />
    </div>
  );
}

export default App;
