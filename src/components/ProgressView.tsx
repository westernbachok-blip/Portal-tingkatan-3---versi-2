import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, Pencil, Trash2 } from 'lucide-react';
import {
  getExercisesForSubject,
  getFlashcardsForSubject,
  getLessonForSubject,
  getLessonsForSubject,
} from '../data/curriculum';
import type { LessonModuleTab, StudentProgress, SubjectId } from '../types/curriculum';

interface ProgressViewProps {
  subjectId?: SubjectId;
  progress: StudentProgress;
  onOpenLesson: (lessonId: number, tab?: LessonModuleTab) => void;
  onToggleCompleted: (lessonId: number) => void;
  onUpdateBookmarkNote: (bookmarkId: string, note: string) => void;
  onRemoveBookmark: (bookmarkId: string) => void;
  onResetProgress: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  subjectId = 'akhlak',
  progress,
  onOpenLesson,
  onToggleCompleted,
  onUpdateBookmarkNote,
  onRemoveBookmark,
  onResetProgress,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const isNahu = subjectId === 'nahu';
  const isTauhid = subjectId === 'tauhid';
  const isTafsirIlmi = subjectId === 'tafsir-ilmi';
  const isTafsirNasafi = subjectId === 'tafsir-nasafi';
  const isSirah = subjectId === 'sirah';
  const isFeqah = subjectId === 'feqah';
  const lessons = useMemo(() => getLessonsForSubject(subjectId), [subjectId]);
  const exercises = useMemo(() => getExercisesForSubject(subjectId), [subjectId]);
  const flashcards = useMemo(() => getFlashcardsForSubject(subjectId), [subjectId]);

  const completedCount = progress.completedLessons.length;
  const practicedCount = progress.practicedExercises.length;
  const masteredCards = Object.values(progress.flashcardMastery).filter(
    (m) => m === 'mastered'
  ).length;
  const reviewCards = Object.values(progress.flashcardMastery).filter(
    (m) => m === 'review'
  ).length;

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = isNahu
      ? 'rekod-taudhih-nahu-tingkatan-3.json'
      : isTauhid
      ? 'rekod-tauhid-tingkatan-3.json'
      : isTafsirIlmi
      ? 'rekod-tafsir-ilmi-tingkatan-3.json'
      : isTafsirNasafi
      ? 'rekod-tafsir-nasafi-tingkatan-3.json'
      : isSirah
      ? 'rekod-sirah-nabawiyah-tingkatan-3.json'
      : isFeqah
      ? 'rekod-feqah-tingkatan-3.json'
      : 'rekod-durus-akhlaq-tingkatan-3.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#E5DEC9] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#92641E]">
            سِجِلُّ التَّقَدُّمِ · Simpanan Pelayar Lokal
          </p>
          <h1 className="font-display mt-1.5 text-3xl sm:text-4xl font-semibold text-[#1F1D1A] text-balance">
            Kemajuan Pelajar &amp; Penanda Buku
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#625B4F]">
            Pantau pencapaian merentas {lessons.length} pelajaran ({isNahu ? 'Taudhih al-Nahwi' : isTauhid ? 'Ilmu Tauhid & Firaq' : isTafsirIlmi ? "Al-Tafsir al-'Ilmi" : isTafsirNasafi ? "Taysir Tafsir al-Nasafi (Juzuk 'Amma)" : isSirah ? 'Al-Sirah al-Nabawiyyah (Juzuk 3)' : isFeqah ? "Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i" : 'Durus al-Akhlaq'}), latihan buku teks, nota peribadi, kad imbas, dan sejarah keputusan kuiz anda. Semua data disimpan secara lokal dalam pelayar ini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Muat Turun Rekod (JSON)</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-lg border border-[#991B1B]/30 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#991B1B] hover:bg-[#991B1B]/5 cursor-pointer"
            >
              Set Semula Rekod
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-[#991B1B]/40 bg-[#991B1B]/5 px-3 py-1.5">
              <span className="text-xs font-medium text-[#991B1B]">
                Padam semua rekod?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded bg-[#991B1B] px-2.5 py-1 text-[11px] font-semibold text-[#FFFFFF] cursor-pointer"
              >
                Ya, Padam
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-[11px] font-medium text-[#625B4F] hover:text-[#1F1D1A] cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4-Card KPI Summary */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
          <p className="text-xs font-medium text-[#625B4F]">Pelajaran Selesai</p>
          <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#14532D]">
            {completedCount}{' '}
            <span className="text-base font-normal text-[#625B4F]">/ {lessons.length}</span>
          </p>
          <p className="mt-1 text-xs text-[#625B4F] tabular-nums">
            {Math.round((completedCount / Math.max(1, lessons.length)) * 100)}% modul interaktif lengkap
          </p>
        </div>

        <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
          <p className="text-xs font-medium text-[#625B4F]">Latihan Kitab Dilatih</p>
          <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#1F1D1A]">
            {practicedCount}{' '}
            <span className="text-base font-normal text-[#625B4F]">/ {exercises.length}</span>
          </p>
          <p className="mt-1 text-xs text-[#625B4F]">
            {isNahu
              ? 'Soalan & Tatbiqat Nahu'
              : isTauhid
              ? 'Soalan Kitab & Peperiksaan al-Azhar'
              : isTafsirIlmi
              ? "Soalan Tafsir & I'jaz 'Ilmi"
              : isTafsirNasafi
              ? "Soalan Tafsir & Balaghah Juzuk 'Amma"
              : isSirah
              ? 'Soalan Al-Sirah al-Nabawiyyah'
              : isFeqah
              ? "Soalan Fiqh Syafi'i"
              : "Soalan Namazij al-As'ilah"}
          </p>
        </div>

        <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
          <p className="text-xs font-medium text-[#625B4F]">Penguasaan Kad Imbas</p>
          <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#1F1D1A]">
            {masteredCards}{' '}
            <span className="text-base font-normal text-[#625B4F]">/ {flashcards.length}</span>
          </p>
          <p className="mt-1 text-xs text-[#92641E] tabular-nums">
            {reviewCards} kad ditandai perlu ulang
          </p>
        </div>

        <div className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5">
          <p className="text-xs font-medium text-[#625B4F]">Ujian Kuiz Direkodkan</p>
          <p className="font-display tabular-nums mt-2 text-2xl font-semibold text-[#1F1D1A]">
            {progress.quizHistory.length}
          </p>
          <p className="mt-1 text-xs text-[#625B4F]">
            {progress.bookmarks.length} penanda buku aktif
          </p>
        </div>
      </section>

      {/* Lesson Checklist Matrix */}
      <section className="mt-8 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
        <div className="pb-4 border-b border-[#E5DEC9] flex items-baseline justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-[#1F1D1A]">
            Senarai Penguasaan {lessons.length} Pelajaran
          </h2>
          <span className="text-xs text-[#625B4F]">
            Klik status untuk menandai selesai atau buka bab
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => {
            const isDone = progress.completedLessons.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className="rounded-xl border border-[#E5DEC9] bg-[#FBF8F1] p-4 flex items-start justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => onOpenLesson(lesson.id, 'teks')}
                  className="text-left min-w-0 flex-1 cursor-pointer group"
                >
                  <p className="text-xs font-medium text-[#92641E] tabular-nums">
                    Bab {lesson.numberLabel} · {lesson.pageRange}
                  </p>
                  <p className="font-display text-sm font-semibold text-[#1F1D1A] group-hover:text-[#14532D] truncate">
                    {lesson.malayTitle}
                  </p>
                  <p className="font-arabic text-base text-[#14532D]">
                    {lesson.arabicTitle}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleCompleted(lesson.id)}
                  aria-label={
                    isDone
                      ? `Tandakan Bab ${lesson.numberLabel} belum selesai`
                      : `Tandakan Bab ${lesson.numberLabel} selesai`
                  }
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold shrink-0 cursor-pointer ${
                    isDone
                      ? 'bg-[#14532D] text-[#FBF8F1]'
                      : 'border border-[#E5DEC9] bg-[#FFFFFF] text-[#625B4F] hover:text-[#1F1D1A]'
                  }`}
                >
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span>{isDone ? 'Selesai' : 'Tandai'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bookmarks & Quiz History Grid */}
      <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Editable Bookmarks */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
          <h2 className="font-display text-xl font-semibold text-[#1F1D1A] pb-3 border-b border-[#E5DEC9]">
            Penanda Buku &amp; Nota ({progress.bookmarks.length})
          </h2>

          {progress.bookmarks.length === 0 ? (
            <p className="mt-4 text-sm text-[#625B4F] leading-relaxed">
              Anda belum menyimpan sebarang penanda buku. Buka mana-mana pelajaran dan gunakan ruangan &quot;Penanda &amp; Nota Bab Ini&quot; di panel kanan.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#E5DEC9]">
              {progress.bookmarks.map((bm) => {
                const lesson = getLessonForSubject(subjectId, bm.lessonId);
                const isEditing = editingId === bm.id;

                return (
                  <li key={bm.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(bm.lessonId, 'teks')}
                        className="text-left group cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[#92641E]">
                          Bab {lesson.numberLabel} · {lesson.malayTitle}
                        </p>
                        <p className="text-[11px] text-[#625B4F]">
                          Dikemaskini:{' '}
                          {new Date(bm.updatedAt).toLocaleDateString('ms-MY')}
                        </p>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label="Edit nota penanda"
                          onClick={() => {
                            setEditingId(bm.id);
                            setEditDraft(bm.note);
                          }}
                          className="rounded p-1.5 text-[#625B4F] hover:bg-[#F4EFE4] hover:text-[#1F1D1A] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Padam penanda"
                          onClick={() => onRemoveBookmark(bm.id)}
                          className="rounded p-1.5 text-[#991B1B] hover:bg-[#991B1B]/10 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={editDraft}
                          onChange={(e) => setEditDraft(e.target.value)}
                          className="w-full rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-2 text-xs text-[#1F1D1A]"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onUpdateBookmarkNote(bm.id, editDraft.trim());
                              setEditingId(null);
                            }}
                            className="rounded-lg bg-[#14532D] px-3 py-1 text-xs font-semibold text-[#FBF8F1] cursor-pointer"
                          >
                            Simpan
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="text-xs text-[#625B4F] cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-[#1F1D1A] leading-relaxed">
                        {bm.note || 'Tiada catatan tambahan.'}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Quiz History Table */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6">
          <h2 className="font-display text-xl font-semibold text-[#1F1D1A] pb-3 border-b border-[#E5DEC9]">
            Sejarah Markah Kuiz ({progress.quizHistory.length})
          </h2>

          {progress.quizHistory.length === 0 ? (
            <p className="mt-4 text-sm text-[#625B4F] leading-relaxed">
              Belum ada percubaan kuiz direkodkan. Cuba kuiz di dalam setiap bab atau simulasi {lessons.length} bab melalui halaman Kuiz &amp; Kad.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E5DEC9] text-xs text-[#625B4F]">
                    <th className="py-2 font-medium">Skop Ujian</th>
                    <th className="py-2 font-medium">Tarikh</th>
                    <th className="py-2 font-medium text-right">Markah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DEC9]">
                  {progress.quizHistory.map((item) => {
                    const pct = Math.round((item.score / item.total) * 100);
                    return (
                      <tr key={item.id}>
                        <td className="py-2.5 pr-3 text-xs font-medium text-[#1F1D1A]">
                          {item.scope}
                        </td>
                        <td className="py-2.5 pr-3 text-xs text-[#625B4F] whitespace-nowrap">
                          {new Date(item.completedAt).toLocaleDateString('ms-MY')}
                        </td>
                        <td className="py-2.5 text-right text-xs font-semibold tabular-nums text-[#14532D] whitespace-nowrap">
                          {item.score}/{item.total} ({pct}%)
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
