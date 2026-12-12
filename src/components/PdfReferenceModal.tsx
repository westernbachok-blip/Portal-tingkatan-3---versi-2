import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getBookMetadata } from '../data/curriculum';
import { bookPageToPdfPage, NAHU_BOOK_METADATA } from '../data/nahuMetadata';
import {
  TAFSIR_ILMI_BOOK_METADATA,
  tafsirIlmiBookPageToPdfPage,
} from '../data/tafsirIlmiMetadata';
import {
  TAFSIR_NASAFI_BOOK_METADATA,
  tafsirNasafiBookPageToPdfPage,
} from '../data/tafsirNasafiMetadata';
import {
  SIRAH_BOOK_METADATA,
  sirahBookPageToPdfPage,
} from '../data/sirahMetadata';
import {
  FEQAH_BOOK_METADATA,
  feqahBookPageToPdfPage,
} from '../data/feqahMetadata';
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
    const defaultPage =
      initialBookPage ?? (subjectId === 'nahu' ? 4 : 1);
    setBookPage(defaultPage);
    setPageInput(String(defaultPage));
  }, [open, subjectId, initialBookPage]);

  if (!open) return null;

  const isNahu = subjectId === 'nahu';
  const isTauhid = subjectId === 'tauhid';
  const isTafsirIlmi = subjectId === 'tafsir-ilmi';
  const isTafsirNasafi = subjectId === 'tafsir-nasafi';
  const isSirah = subjectId === 'sirah';
  const isFeqah = subjectId === 'feqah';
  const bookMeta = getBookMetadata(subjectId);

  const maxBookPage = isNahu
    ? NAHU_BOOK_METADATA.totalPdfPages
    : isTafsirNasafi
    ? 170
    : isSirah
    ? 80
    : isFeqah
    ? 60
    : isTafsirIlmi
    ? 40
    : 40;
  const minBookPage =
    isTafsirIlmi || isTafsirNasafi || isSirah || isFeqah ? 0 : 1;
  const safeBookPage = Math.max(
    minBookPage,
    Math.min(maxBookPage, Math.round(bookPage ?? 1))
  );
  const targetPdfPage = isNahu
    ? bookPageToPdfPage(safeBookPage)
    : isTafsirNasafi
    ? safeBookPage <= 0
      ? 1
      : tafsirNasafiBookPageToPdfPage(safeBookPage)
    : isSirah
    ? safeBookPage <= 0
      ? 1
      : sirahBookPageToPdfPage(safeBookPage)
    : isFeqah
    ? safeBookPage <= 0
      ? 1
      : feqahBookPageToPdfPage(safeBookPage)
    : isTafsirIlmi
    ? safeBookPage <= 0
      ? 1
      : tafsirIlmiBookPageToPdfPage(safeBookPage)
    : null;
  const iframeSrc =
    (isNahu || isTafsirIlmi || isTafsirNasafi || isSirah || isFeqah) &&
    targetPdfPage
      ? `${bookMeta.pdfPath}#page=${targetPdfPage}`
      : bookMeta.pdfPath;

  const handleJumpPage = (pageNum: number) => {
    const clamped = Math.max(
      minBookPage,
      Math.min(maxBookPage, Math.round(pageNum))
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
                : isTauhid
                ? 'Ilmu Tauhid & Firaq Islamiyyah (Teks Digital Lengkap)'
                : isTafsirNasafi
                ? "Taysir Tafsir al-Nasafi · Juzuk 'Amma (PDF Rasmi)"
                : isSirah
                ? 'Al-Sirah al-Nabawiyyah · Juzuk 3 YIK (PDF Rasmi)'
                : isFeqah
                ? "Taqrib Fath al-Qarib fi al-Fiqh al-Shafi'i (PDF Rasmi)"
                : isTafsirIlmi
                ? "Al-Tafsir al-'Ilmi Tingkatan 3 YIK (PDF Rasmi)"
                : 'Silsilah Durus al-Akhlaq (PDF Rasmi)'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {Boolean(bookMeta.pdfPath) && (
              <a
                href={bookMeta.pdfPath}
                download={
                  isNahu
                    ? 'Taudhih_al_Nahwi_Tingkatan_3.pdf'
                    : isTafsirNasafi
                    ? 'Taysir_Tafsir_Nasafi_Tingkatan_3_YIK.pdf'
                    : isSirah
                    ? 'Al_Sirah_al_Nabawiyyah_Tingkatan_3_YIK.pdf'
                    : isFeqah
                    ? 'Taqrib_Fath_al_Qarib_Feqah_Tingkatan_3_YIK.pdf'
                    : isTafsirIlmi
                    ? 'Tafsir_Ilmi_Tingkatan_3_YIK.pdf'
                    : 'Akhlak_Tingkatan_3.pdf'
                }
                className="rounded-lg border border-[#E5DEC9] bg-[#FBF8F1] px-3 py-1.5 text-xs font-medium text-[#1F1D1A] hover:bg-[#F4EFE4]"
              >
                Muat Turun PDF
              </a>
            )}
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

        {(isNahu || isTafsirIlmi || isTafsirNasafi || isSirah || isFeqah) && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] bg-[#FBF8F1] px-6 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-medium text-[#625B4F] mr-1">Lompat pantas:</span>
              {(isNahu
                ? [
                    { label: 'Kulit m.s. 1', page: 1 },
                    { label: 'Muqaddimah m.s. 3', page: 3 },
                    { label: 'Bab 1 m.s. 4', page: 4 },
                    { label: 'Bab 2 m.s. 24', page: 24 },
                    { label: 'Fihris m.s. 240', page: 240 },
                  ]
                : isTafsirNasafi
                ? [
                    { label: 'Kulit PDF 1', page: 0 },
                    { label: 'Muqaddimah m.s. 3', page: 3 },
                    { label: "Al-Naba' m.s. 19", page: 19 },
                    { label: 'Al-Duha m.s. 103', page: 103 },
                    { label: 'Al-Nas m.s. 159', page: 159 },
                  ]
                : isSirah
                ? [
                    { label: 'Kulit PDF 1', page: 0 },
                    { label: 'Muqaddimah m.s. 3', page: 3 },
                    { label: 'Fath Makkah m.s. 20', page: 20 },
                    { label: 'Sahabat m.s. 46', page: 46 },
                    { label: 'Soalan m.s. 73', page: 73 },
                    { label: 'Fihris m.s. 80', page: 80 },
                  ]
                : isFeqah
                ? [
                    { label: 'Kulit PDF 1', page: 0 },
                    { label: 'Zakat m.s. 1', page: 1 },
                    { label: 'Nikah m.s. 19', page: 19 },
                    { label: 'Talak m.s. 45', page: 45 },
                    { label: 'Fihris m.s. 58', page: 58 },
                  ]
                : [
                    { label: 'Kulit PDF 1', page: 0 },
                    { label: 'Topik 1 m.s. 1', page: 1 },
                    { label: 'Topik 5 m.s. 16', page: 16 },
                    { label: 'Topik 9 m.s. 31', page: 31 },
                    { label: 'Rujukan m.s. 39', page: 39 },
                  ]
              ).map((item) => (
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
              <label htmlFor="book-page-input" className="text-[#625B4F] font-medium">
                Halaman Kitab:
              </label>
              <input
                id="book-page-input"
                type="number"
                min={minBookPage}
                max={maxBookPage}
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
                {isNahu
                  ? `PDF ${targetPdfPage}/240 (Susunan Songsang)`
                  : isTafsirNasafi
                  ? `PDF ${targetPdfPage}/${TAFSIR_NASAFI_BOOK_METADATA.totalPdfPages}`
                  : isSirah
                  ? `PDF ${targetPdfPage}/${SIRAH_BOOK_METADATA.totalPdfPages}`
                  : isFeqah
                  ? `PDF ${targetPdfPage}/${FEQAH_BOOK_METADATA.totalPdfPages}`
                  : `PDF ${targetPdfPage}/${TAFSIR_ILMI_BOOK_METADATA.totalPdfPages}`}
              </span>
            </form>
          </div>
        )}

        <div className="flex-1 bg-[#F4EFE4]">
          {bookMeta.pdfPath ? (
            <iframe
              key={`${subjectId}-${targetPdfPage ?? 'default'}`}
              src={iframeSrc}
              title={`Kitab ${bookMeta.malaySeriesTitle} PDF`}
              className="h-full w-full border-0"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-8 text-center">
              <div className="max-w-md rounded-2xl border border-[#E5DEC9] bg-[#FFFFFF] p-6 space-y-2">
                <p className="font-arabic text-2xl font-bold text-[#14532D]">
                  {bookMeta.arabicSeriesTitle}
                </p>
                <p className="font-display text-base font-semibold text-[#1F1D1A]">
                  {bookMeta.malaySeriesTitle}
                </p>
                <p className="text-xs leading-relaxed text-[#625B4F]">
                  Kesemua 7 bab asal (halaman 1–35) telah disalin penuh dalam paparan teks Arab berbaris &amp; terjemahan Bahasa Melayu di modul bacaan aplikasi ini.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
