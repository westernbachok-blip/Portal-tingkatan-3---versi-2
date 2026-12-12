import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView, SubjectId } from '../types/curriculum';

interface NavbarProps {
  activeView: AppView;
  subjectId?: SubjectId;
  onNavigate: (view: AppView) => void;
  onResumeLesson: () => void;
}

const NAV_ITEMS: Array<{ id: AppView; label: string }> = [
  { id: 'portal', label: 'Portal' },
  { id: 'home', label: 'Halaman Utama' },
  { id: 'fihris', label: 'Kandungan' },
  { id: 'exercises', label: 'Latihan' },
  { id: 'quiz', label: 'Kuiz & Kad' },
  { id: 'progress', label: 'Kemajuan' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  subjectId = 'akhlak',
  onNavigate,
  onResumeLesson,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DEC9] bg-[#FBF8F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('portal')}
          className="font-display text-lg font-semibold tracking-tight text-[#1F1D1A] hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-sm"
        >
          {activeView === 'portal'
            ? 'Portal Tingkatan 3'
            : `Portal Tingkatan 3 · ${
                subjectId === 'nahu'
                  ? 'Nahu'
                  : subjectId === 'tauhid'
                  ? 'Tauhid'
                  : subjectId === 'tafsir-ilmi'
                  ? 'Tafsir Ilmi'
                  : subjectId === 'tafsir-nasafi'
                  ? 'Tafsir Nasafi'
                  : subjectId === 'sirah'
                  ? 'Sirah Nabawiah'
                  : subjectId === 'feqah'
                  ? 'Feqah'
                  : 'Akhlak'
              }`}
        </button>

        {/* Zone 2: concise single-line nav links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.id ||
              (item.id === 'fihris' && activeView === 'lesson');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                  isActive
                    ? 'border-[#14532D] text-[#14532D]'
                    : 'border-transparent text-[#625B4F] hover:text-[#1F1D1A] hover:border-[#E5DEC9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile drawer button */}
        <div className="flex items-center gap-2.5 shrink-0">

          <button
            type="button"
            onClick={() => {
              onResumeLesson();
              setMobileOpen(false);
            }}
            className="rounded-lg bg-[#14532D] px-3.5 py-2 text-xs font-semibold text-[#FBF8F1] hover:bg-[#0f3f22] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
          >
            Sambung Belajar
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#E5DEC9] bg-[#FFFFFF] p-2 text-[#1F1D1A] hover:bg-[#F4EFE4] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5DEC9] bg-[#FBF8F1] px-4 py-3 space-y-2">
          <nav aria-label="Navigasi mudah alih" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeView === item.id ||
                (item.id === 'fihris' && activeView === 'lesson');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#14532D] text-[#FBF8F1]'
                      : 'text-[#1F1D1A] hover:bg-[#F4EFE4]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
