import React from 'react';
import { X } from 'lucide-react';
import { getBookMetadata, getBookMuqaddimah } from '../data/curriculum';
import type { SubjectId } from '../types/curriculum';

interface MuqaddimahModalProps {
  open: boolean;
  subjectId?: SubjectId;
  onClose: () => void;
}

export const MuqaddimahModal: React.FC<MuqaddimahModalProps> = ({
  open,
  subjectId = 'akhlak',
  onClose,
}) => {
  if (!open) return null;

  const bookMeta = getBookMetadata(subjectId);
  const muqaddimah = getBookMuqaddimah(subjectId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="muqaddimah-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/60 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5DEC9] bg-[#FBF8F1] shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E5DEC9] bg-[#FBF8F1] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#92641E]">
              00 · {bookMeta.publisherMalay}
            </p>
            <h2
              id="muqaddimah-title"
              className="font-display text-xl font-semibold text-[#1F1D1A]"
            >
              {muqaddimah.titleMalay}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Muqaddimah"
            className="rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-2 text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {bookMeta.manuscriptHeroPhoto && (
            <div className="mx-auto w-full max-w-[360px] aspect-[3/2] overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#F4EFE4]">
              <img
                src={bookMeta.manuscriptHeroPhoto}
                alt={`Manuskrip asal ${bookMeta.malaySeriesTitle}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <p className="font-arabic text-center text-2xl font-bold text-[#14532D]">
            {muqaddimah.bismillahArabic}
          </p>

          <div className="space-y-5">
            {muqaddimah.paragraphsArabic.map((ar, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] p-5 space-y-3"
              >
                <p className="font-arabic text-xl leading-[2] text-right text-[#1F1D1A]">
                  {ar}
                </p>
                <p className="text-sm leading-relaxed text-[#625B4F]">
                  {muqaddimah.paragraphsMalay[idx]}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E5DEC9] pt-4 text-center space-y-1">
            <p className="font-arabic text-lg font-bold text-[#14532D]">
              {muqaddimah.signOffArabic}
            </p>
            <p className="text-xs font-medium text-[#625B4F]">
              {muqaddimah.signOffMalay}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
