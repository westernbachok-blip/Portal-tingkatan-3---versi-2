/**
 * Strips Arabic diacritics (tashkeel / harakat) so students can toggle
 * between fully vowelized reading ("Dengan Baris") and unvowelized fluency practice ("Tanpa Baris").
 */
const ARABIC_DIACRITICS_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g;

export function formatArabicText(text: string, showHarakat: boolean): string {
  if (showHarakat) {
    return text;
  }
  return text.replace(ARABIC_DIACRITICS_REGEX, '');
}

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}
