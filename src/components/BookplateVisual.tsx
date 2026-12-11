import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { Lesson } from '../types/curriculum';
import { LessonDiagram } from './LessonDiagram';

interface BookplateVisualProps {
  lesson: Lesson;
  compact?: boolean;
}

export const BookplateVisual: React.FC<BookplateVisualProps> = ({ lesson }) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [lesson.id]);

  return (
    <figure className="rounded-xl border border-[#E5DEC9] bg-[#FFFFFF] overflow-hidden">
      <div className="bg-[#F4EFE4] border-b border-[#E5DEC9] p-3 flex items-center justify-center">
        <div className="w-full max-w-[360px] aspect-[3/2] overflow-hidden rounded-lg border border-[#E5DEC9] bg-[#FBF8F1]">
          {lesson.visualImage && !imageError ? (
            <img
              src={lesson.visualImage}
              alt={`Ilustrasi ilmiah ${lesson.malayTitle} (${lesson.arabicTitle})`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : lesson.diagramKey ? (
            <div className="h-full w-full flex items-center justify-center p-2 bg-[#FBF8F1]">
              <LessonDiagram diagramKey={lesson.diagramKey} />
            </div>
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center p-4 text-center bg-[#F4EFE4]">
              <BookOpen className="h-7 w-7 text-[#92641E] mb-2" aria-hidden="true" />
              <p className="font-arabic text-2xl text-[#1F1D1A]">{lesson.arabicTitle}</p>
              <p className="text-xs font-medium text-[#625B4F] mt-1">{lesson.malayTitle}</p>
            </div>
          )}
        </div>
      </div>
      <figcaption className="px-4 py-3 text-xs leading-relaxed text-[#625B4F]">
        <span className="font-medium text-[#1F1D1A]">Rajah {lesson.numberLabel}</span>
        <span aria-hidden="true"> · </span>
        <span>{lesson.visualCaption}</span>
      </figcaption>
    </figure>
  );
};
