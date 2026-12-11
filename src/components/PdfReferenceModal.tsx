import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getBookMetadata } from '../data/curriculum';
import { bookPageToPdfPage, NAHU_BOOK_METADATA } from '../data/nahuMetadata';
import type { SubjectId } from '../types/curriculum';

interface PdfReferenceModalProps {
  open: boolean;
  subjectId?: SubjectId;
  initialBookPage?: number | null;
  onClose: () => void;
}

export const PdfReferenceModal: React.FC<PdfReferenceModalProps> = ({
  open,
  subjectId = 'akhlak',
  initialBookPage = null,
  onClose,
}) => {
  const [bookPage, setBookPage] = useState<number>(initialBookPage ?? 4);
  const [pageInput, setPageInput] = useState<string>(String(initialBookPage ?? 4));

  useEffect(() => {
    if (!open) return;
    const defaultPage = initialBookPage ?? (subjectId === 'nahu' ? 4 : 1);
    setBookPage(defaultPage);
    setPageInput(String(defaultPage));
  }, [open, subjectId, initialBookPage]);

  if (!open) return null;

  const isNahu = subjectId === 'nahu';
  const bookMeta = getBookMetadata(subjectId);
  const safeBookPage = Math.max(
    1,
    Math.min(NAHU_BOOK_METADATA.totalPdfPages, Math.round(bookPage || 1))
  );
  const targetPdfPage = isNahu ? bookPageToPdfPage(safeBookPage) : null;
  const iframeSrc =
    isNahu && targetPdfPage
      ? `${bookMeta.pdfPath}#page=${targetPdfPage}`
      : bookMeta.pdfPath;

  const handleJumpPage = (pageNum: number) => {
    const clamped = Math.max(
      1,
      Math.min(NAHU_BOOK_METADATA.totalPdfPages, Math.round(pageNum))
    );
    setBookPage(clamped);
    setPageInput(String(clamped));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/65 p-4 backdrop-blur-xs"
    >
      <div className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E5DEC9] bg-[#FBF8F1] shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DEC9] bg-[#FFFFFF] px-6 py-3.5">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              Salinan Kitab Asal · Tingkatan 3
            </p>
            <h2
              id="pdf-modal-title"
              className="font-display text-lg font-semibold text-[#1F1D1A]"
            >
              {isNahu
                ? 'Taudhih al-Nahwi: Syarah Ibnu Aqil (PDF Rasmi)'
                : 'Silsilah Durus al-Akhlaq (PDF Rasmi)'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={bookMeta.pdfPath}
              download={
                isNahu ? 'Taudhih_al_Nahwi_Tingkatan_3.pdf' : 'Akhlak_Tingkatan_3.pdf'
              }
              className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4]"
            >
              Muat Turun PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup paparan PDF"
              className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-2 text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {isNahu && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] bg-[#FBF8F1] px-6 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-medium text-[#625B4F] mr-1">Lompat pantas:</span>
              {[
                { label: 'Kulit m.s. 1', page: 1 },
                { label: 'Muqaddimah m.s. 3', page: 3 },
                { label: 'Bab 1 m.s. 4', page: 4 },
                { label: 'Bab 2 m.s. 24', page: 24 },
                { label: 'Fihris m.s. 240', page: 240 },
              ].map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleJumpPage(item.page)}
                  className={`rounded-md border px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    safeBookPage === item.page
                      ? 'border-[#14532D] bg-[#14532D] text-[#FBF8F1]'
                      : 'border-[#E5DEC9] bg-[#FFFFFF] text-[#1F1D1A] hover:bg-[#F4EFE4]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = Number(pageInput);
                if (Number.isFinite(parsed)) {
                  handleJumpPage(parsed);
                }
              }}
              className="flex items-center gap-2"
            >
              <label htmlFor="nahu-book-page-input" className="text-[#625B4F] font-medium">
                Halaman Kitab:
              </label>
              <input
                id="nahu-book-page-input"
                type="number"
                min={1}
                max={240}
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                className="w-16 rounded-md border border-[#E5DEC9] bg-[#FFFFFF] px-2 py-1 text-xs tabular-nums text-[#1F1D1A] focus:border-[#14532D] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md border border-[#E5DEC9] bg-[#FFFFFF] px-2.5 py-1 font-medium text-[#14532D] hover:bg-[#F4EFE4] cursor-pointer"
              >
                Pergi
              </button>
              <span className="text-[#625B4F] tabular-nums">
                PDF {targetPdfPage}/240 (Susunan Songsang)
              </span>
            </form>
          </div>
        )}

        <div className="flex-1 bg-[#F4EFE4]">
          <iframe
            key={`${subjectId}-${targetPdfPage ?? 'default'}`}
            src={iframeSrc}
            title={`Kitab ${bookMeta.malaySeriesTitle} PDF`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
