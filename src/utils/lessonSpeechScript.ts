import type { Lesson, WordSpanTiming } from '../types/curriculum';

export type LessonReadLang = 'ms' | 'ar';

export interface SpeechSegment {
  id: string;
  domId: string;
  wordOffset: number;
  text: string;
}

export interface TimedSpeechChunk {
  startSec: number;
  endSec: number;
  segmentIds: string[];
  domId?: string;
  wordOffset?: number;
  alignedVersion?: number;
  wordTimings?: WordSpanTiming[];
  text: string;
}

export interface WordTimingEntry {
  segId: string;
  wordIdx: number;
  localWordIdx: number;
  chunkIdx: number;
  word: string;
  startSec: number;
  endSec: number;
}

export function cleanSpeechText(text: string): string {
  return text
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

/**
 * Splits an Arabic paragraph or passage into natural spoken sentences
 * so each sentence can be shown in the 300% Tashkeel popup with a 2-second pause after its final word.
 */
export function splitArabicIntoSentences(text: string): string[] {
  const cleaned = cleanSpeechText(text);
  if (!cleaned) return [];

  const rawParts = cleaned
    .split(/(?<=[.!?؟۔\n])\s+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  if (rawParts.length <= 1) return [cleaned];

  // Merge tiny standalone markers (e.g., "أ –" or "١.") into the following sentence
  const merged: string[] = [];
  for (let i = 0; i < rawParts.length; i += 1) {
    const part = rawParts[i];
    const wordCount = tokenizeWords(part).length;
    if (wordCount <= 2 && i + 1 < rawParts.length && part.length < 18) {
      rawParts[i + 1] = `${part} ${rawParts[i + 1]}`;
    } else {
      merged.push(part);
    }
  }

  return merged.length > 0 ? merged : [cleaned];
}

/**
 * Computes relative spoken duration weight for a word, stripping Arabic diacritics
 * so harakat marks do not artificially inflate Arabic word durations.
 */
export function computeWordWeight(word: string): number {
  const base = word.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
  const lettersOnly = base.replace(/[^\p{L}\p{N}]/gu, '');
  if (lettersOnly.length === 0) {
    return 0.2;
  }
  const baseWeight = Math.max(2, lettersOnly.length + 1.5);
  const pauseBonus = /[.!?؟۔]$/.test(word) ? 4.2 : /[,،;:]$/.test(word) ? 2.0 : 0;
  return baseWeight + pauseBonus;
}

export function buildLessonSpeechSegments(
  lesson: Lesson,
  language: LessonReadLang
): SpeechSegment[] {
  const segments: SpeechSegment[] = [];

  if (language === 'ar') {
    const pushArabicField = (domId: string, rawText: string) => {
      const sentences = splitArabicIntoSentences(rawText);
      let offset = 0;
      sentences.forEach((sentence, sIdx) => {
        const wordCount = tokenizeWords(sentence).length;
        if (wordCount === 0) return;
        segments.push({
          id: `${domId}::${sIdx}`,
          domId,
          wordOffset: offset,
          text: sentence,
        });
        offset += wordCount;
      });
    };

    // Match the Arabic title directly displayed in LessonWorkspaceView
    pushArabicField('title-ar', lesson.arabicTitle);

    for (const section of lesson.sections) {
      if (section.headingArabic.trim()) {
        pushArabicField(`${section.id}-head-ar`, section.headingArabic);
      }
      section.arabicParagraphs.forEach((para, idx) => {
        if (para.trim()) {
          pushArabicField(`${section.id}-p-${idx}-ar`, para);
        }
      });
      if (section.bulletPointsArabic) {
        section.bulletPointsArabic.forEach((bp, idx) => {
          if (bp.trim()) {
            pushArabicField(`${section.id}-bp-${idx}-ar`, bp);
          }
        });
      }
    }

    lesson.evidences.forEach((ev) => {
      if (ev.arabicText.trim()) {
        pushArabicField(`ev-${ev.id}-ar`, ev.arabicText);
      }
    });

    return segments.filter((s) => s.text.length > 0);
  }

  // Malay segments matching LessonWorkspaceView order
  const pushMalayField = (domId: string, rawText: string) => {
    const cleaned = cleanSpeechText(rawText);
    if (!cleaned) return;
    segments.push({
      id: domId,
      domId,
      wordOffset: 0,
      text: cleaned,
    });
  };

  pushMalayField('title-ms', lesson.malayTitle);

  if (lesson.summaryMalay.trim()) {
    pushMalayField('summary-ms', lesson.summaryMalay);
  }

  for (const section of lesson.sections) {
    if (section.headingMalay.trim()) {
      pushMalayField(`${section.id}-head-ms`, section.headingMalay);
    }
    section.malayParagraphs.forEach((para, idx) => {
      if (para.trim()) {
        pushMalayField(`${section.id}-p-${idx}-ms`, para);
      }
    });
    if (section.bulletPointsMalay) {
      section.bulletPointsMalay.forEach((bp, idx) => {
        if (bp.trim()) {
          pushMalayField(`${section.id}-bp-${idx}-ms`, bp);
        }
      });
    }
  }

  lesson.evidences.forEach((ev) => {
    if (ev.malayTranslation.trim()) {
      pushMalayField(`ev-${ev.id}-trans-ms`, ev.malayTranslation);
    }
    if (ev.takeawayMalay.trim()) {
      pushMalayField(
        `ev-${ev.id}-take-ms`,
        `Pengajaran utama: ${ev.takeawayMalay}`
      );
    }
  });

  if (lesson.practicalReflection.titleMalay.trim()) {
    pushMalayField('ref-title-ms', lesson.practicalReflection.titleMalay);
  }
  lesson.practicalReflection.pointsMalay.forEach((pt, idx) => {
    if (pt.trim()) {
      pushMalayField(`ref-pt-${idx}-ms`, pt);
    }
  });
  if (lesson.practicalReflection.actionPromptMalay.trim()) {
    pushMalayField(
      'ref-action-ms',
      `Tindakan harian: ${lesson.practicalReflection.actionPromptMalay}`
    );
  }

  return segments.filter((s) => s.text.length > 0);
}

/**
 * Groups ordered segments into TTS request chunks (<= maxChars) while preserving exact segmentIds.
 * For Arabic sentence-by-sentence reading, each segment maps 1:1 to a single chunk.
 */
export function groupSegmentsIntoTtsChunks(
  segments: SpeechSegment[],
  maxChars = 1100,
  oneSegmentPerChunk = false
): Array<{
  text: string;
  segmentIds: string[];
  domId?: string;
  wordOffset?: number;
}> {
  if (oneSegmentPerChunk) {
    return segments.map((seg) => ({
      text: seg.text,
      segmentIds: [seg.id],
      domId: seg.domId,
      wordOffset: seg.wordOffset,
    }));
  }

  const chunks: Array<{
    text: string;
    segmentIds: string[];
    domId?: string;
    wordOffset?: number;
  }> = [];
  let currentText = '';
  let currentIds: string[] = [];

  for (const seg of segments) {
    if (seg.text.length > maxChars) {
      if (currentText) {
        chunks.push({ text: currentText.trim(), segmentIds: currentIds });
        currentText = '';
        currentIds = [];
      }
      chunks.push({
        text: seg.text,
        segmentIds: [seg.id],
        domId: seg.domId,
        wordOffset: seg.wordOffset,
      });
      continue;
    }

    const candidate = currentText ? `${currentText} ${seg.text}` : seg.text;
    if (candidate.length > maxChars && currentIds.length > 0) {
      chunks.push({ text: currentText.trim(), segmentIds: currentIds });
      currentText = seg.text;
      currentIds = [seg.id];
    } else {
      currentText = candidate;
      currentIds.push(seg.id);
    }
  }

  if (currentText.trim() && currentIds.length > 0) {
    chunks.push({ text: currentText.trim(), segmentIds: currentIds });
  }

  return chunks;
}

/**
 * Expands timed audio chunks into exact per-word start/end timestamps
 * weighted by base letter length and punctuation pauses.
 */
export function buildWordTimeline(
  lesson: Lesson,
  language: LessonReadLang,
  timedChunks: TimedSpeechChunk[],
  fallbackTotalDurationSec = 0
): WordTimingEntry[] {
  const segments = buildLessonSpeechSegments(lesson, language);
  const segMap = new Map<string, SpeechSegment>(segments.map((s) => [s.id, s]));

  const entries: WordTimingEntry[] = [];

  if (timedChunks.length > 0) {
    timedChunks.forEach((chunk, chunkIdx) => {
      const chunkDuration = Math.max(0.05, chunk.endSec - chunk.startSec);
      const chunkWords: Array<{
        segId: string;
        wordIdx: number;
        localWordIdx: number;
        word: string;
        weight: number;
      }> = [];

      for (const segId of chunk.segmentIds) {
        const seg = segMap.get(segId);
        if (seg) {
          const words = tokenizeWords(seg.text);
          words.forEach((word, localIdx) => {
            chunkWords.push({
              segId: seg.domId,
              wordIdx: seg.wordOffset + localIdx,
              localWordIdx: localIdx,
              word,
              weight: computeWordWeight(word),
            });
          });
        } else if (chunk.segmentIds.length === 1 && chunk.text) {
          const domId = chunk.domId ?? segId.split('::')[0];
          const wordOffset = chunk.wordOffset ?? 0;
          const words = tokenizeWords(chunk.text);
          words.forEach((word, localIdx) => {
            chunkWords.push({
              segId: domId,
              wordIdx: wordOffset + localIdx,
              localWordIdx: localIdx,
              word,
              weight: computeWordWeight(word),
            });
          });
        }
      }

      if (
        Array.isArray(chunk.wordTimings) &&
        chunk.wordTimings.length === chunkWords.length &&
        chunkWords.length > 0
      ) {
        chunkWords.forEach((item, i) => {
          const wt = chunk.wordTimings![i];
          entries.push({
            segId: item.segId,
            wordIdx: item.wordIdx,
            localWordIdx: item.localWordIdx,
            chunkIdx,
            word: item.word,
            startSec: wt.startSec,
            endSec: wt.endSec,
          });
        });
        return;
      }

      const totalWeight = chunkWords.reduce((acc, w) => acc + w.weight, 0) || 1;
      let cursor = chunk.startSec;

      for (const item of chunkWords) {
        const dur = (item.weight / totalWeight) * chunkDuration;
        entries.push({
          segId: item.segId,
          wordIdx: item.wordIdx,
          localWordIdx: item.localWordIdx,
          chunkIdx,
          word: item.word,
          startSec: cursor,
          endSec: cursor + dur,
        });
        cursor += dur;
      }
    });
    return entries;
  }

  if (fallbackTotalDurationSec <= 0) return entries;

  const allWords: Array<{
    segId: string;
    wordIdx: number;
    localWordIdx: number;
    chunkIdx: number;
    word: string;
    weight: number;
  }> = [];

  segments.forEach((seg, chunkIdx) => {
    const words = tokenizeWords(seg.text);
    words.forEach((word, localIdx) => {
      allWords.push({
        segId: seg.domId,
        wordIdx: seg.wordOffset + localIdx,
        localWordIdx: localIdx,
        chunkIdx,
        word,
        weight: computeWordWeight(word),
      });
    });
  });

  const totalWeight = allWords.reduce((acc, w) => acc + w.weight, 0) || 1;
  let cursor = 0;
  for (const item of allWords) {
    const dur = (item.weight / totalWeight) * fallbackTotalDurationSec;
    entries.push({
      segId: item.segId,
      wordIdx: item.wordIdx,
      localWordIdx: item.localWordIdx,
      chunkIdx: item.chunkIdx,
      word: item.word,
      startSec: cursor,
      endSec: cursor + dur,
    });
    cursor += dur;
  }

  return entries;
}

/**
 * Builds word-level relative timings for any standalone spoken Arabic sentence.
 */
export function buildSentenceWordTimeline(
  sentenceText: string,
  durationSec: number
): Array<{ wordIdx: number; word: string; startSec: number; endSec: number }> {
  const words = tokenizeWords(sentenceText);
  if (words.length === 0 || durationSec <= 0) return [];
  const weights = words.map(computeWordWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  let cursor = 0;
  return words.map((word, idx) => {
    const dur = (weights[idx] / totalWeight) * durationSec;
    const item = {
      wordIdx: idx,
      word,
      startSec: cursor,
      endSec: cursor + dur,
    };
    cursor += dur;
    return item;
  });
}
