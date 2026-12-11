export interface QuranReference {
  surah: number;
  ayahStart: number;
  ayahEnd: number;
}

const SURAH_LIST: Array<[number, string[]]> = [
  [1, ['al-fatihah', 'fatihah']],
  [2, ['al-baqarah', 'baqarah']],
  [3, ["ali 'imran", 'ali imran', "al-'imran", 'al imran', 'imran']],
  [4, ["al-nisa'", 'al-nisa', "an-nisa'", 'an-nisa', 'nisa']],
  [5, ["al-ma'idah", 'al-maidah', 'maidah']],
  [6, ["al-an'am", 'al-anam', 'anam']],
  [7, ["al-a'raf", 'al-araf', 'araf']],
  [8, ['al-anfal', 'anfal']],
  [9, ['al-tawbah', 'at-taubah', 'at-tawbah', 'al-taubah', 'taubah']],
  [10, ['yunus']],
  [11, ['hud']],
  [12, ['yusuf']],
  [13, ["al-ra'd", "ar-ra'd", 'al-rad', 'rad']],
  [14, ['ibrahim']],
  [15, ['al-hijr', 'hijr']],
  [16, ['al-nahl', 'an-nahl', 'nahl']],
  [17, ["al-isra'", 'al-isra', 'isra', 'bani israil']],
  [18, ['al-kahf', 'al-kahfi', 'kahf', 'kahfi']],
  [19, ['maryam']],
  [20, ['taha', 'ta-ha']],
  [21, ["al-anbiya'", 'al-anbiya', 'anbiya']],
  [22, ['al-hajj', 'al-haj', 'hajj']],
  [23, ["al-mu'minun", 'al-muminun', 'muminun']],
  [24, ['al-nur', 'an-nur', 'nur']],
  [25, ['al-furqan', 'furqan']],
  [26, ["al-syu'ara'", "al-shu'ara'", "ash-shu'ara", 'syuara']],
  [27, ['al-naml', 'an-naml', 'naml']],
  [28, ['al-qasas', 'qasas']],
  [29, ["al-'ankabut", 'al-ankabut', 'ankabut']],
  [30, ['al-rum', 'ar-rum', 'rum']],
  [31, ['luqman']],
  [32, ['al-sajdah', 'as-sajdah', 'sajdah']],
  [33, ['al-ahzab', 'ahzab']],
  [34, ["saba'", 'saba']],
  [35, ['fatir']],
  [36, ['yasin', 'ya-sin', 'ya sin']],
  [37, ['al-saffat', 'as-saffat', 'saffat']],
  [38, ['sad']],
  [39, ['al-zumar', 'az-zumar', 'zumar']],
  [40, ['ghafir', "al-mu'min"]],
  [41, ['fussilat']],
  [42, ['al-syura', 'ash-shura', 'al-shura', 'syura']],
  [43, ['al-zukhruf', 'az-zukhruf', 'zukhruf']],
  [44, ['al-dukhan', 'ad-dukhan', 'dukhan']],
  [45, ['al-jathiyah', 'jathiyah']],
  [46, ['al-ahqaf', 'ahqaf']],
  [47, ['muhammad']],
  [48, ['al-fath', 'fath']],
  [49, ['al-hujurat', 'hujurat']],
  [50, ['qaf']],
  [51, ['al-dhariyat', 'adh-dhariyat', 'al-zariyat', 'zariyat']],
  [52, ['al-tur', 'at-tur', 'tur']],
  [53, ['al-najm', 'an-najm', 'najm']],
  [54, ['al-qamar', 'qamar']],
  [55, ['al-rahman', 'ar-rahman', 'rahman']],
  [56, ["al-waqi'ah", 'al-waqiah', 'waqiah']],
  [57, ['al-hadid', 'hadid']],
  [58, ['al-mujadalah', 'al-mujadilah', 'mujadalah']],
  [59, ['al-hasyr', 'al-hashr', 'hasyr']],
  [60, ['al-mumtahanah', 'mumtahanah']],
  [61, ['al-saff', 'as-saff', 'al-saf', 'saff']],
  [62, ["al-jumu'ah", 'al-jumuah', 'jumuah']],
  [63, ['al-munafiqun', 'munafiqun']],
  [64, ['al-taghabun', 'at-taghabun', 'taghabun']],
  [65, ['al-talaq', 'at-talaq', 'talaq']],
  [66, ['al-tahrim', 'at-tahrim', 'tahrim']],
  [67, ['al-mulk', 'mulk']],
  [68, ['al-qalam', 'qalam']],
  [69, ['al-haqqah', 'haqqah']],
  [70, ["al-ma'arij", 'al-maarij', 'maarij']],
  [71, ['nuh']],
  [72, ['al-jinn', 'jinn']],
  [73, ['al-muzzammil', 'muzzammil']],
  [74, ['al-muddathir', 'al-muddaththir', 'muddathir']],
  [75, ['al-qiyamah', 'qiyamah']],
  [76, ['al-insan', 'insan']],
  [77, ['al-mursalat', 'mursalat']],
  [78, ["al-naba'", 'an-naba', 'al-naba', 'naba']],
  [79, ["al-nazi'at", 'an-naziat', 'al-naziat']],
  [80, ["'abasa", 'abasa']],
  [81, ['al-takwir', 'at-takwir', 'takwir']],
  [82, ['al-infitar', 'infitar']],
  [83, ['al-mutaffifin', 'mutaffifin']],
  [84, ['al-insyiqaq', 'al-inshiqaq']],
  [85, ['al-buruj', 'buruj']],
  [86, ['al-tariq', 'at-tariq', 'tariq']],
  [87, ["al-a'la", 'al-ala']],
  [88, ['al-ghasyiyah', 'al-ghashiyah']],
  [89, ['al-fajr', 'fajr']],
  [90, ['al-balad', 'balad']],
  [91, ['al-syams', 'ash-shams', 'al-shams']],
  [92, ['al-lail', 'al-layl', 'lail']],
  [93, ['al-duha', 'ad-duha', 'duha']],
  [94, ['al-syarh', 'ash-sharh', 'al-insyirah', 'al-inshirah']],
  [95, ['al-tin', 'at-tin', 'tin']],
  [96, ["al-'alaq", 'al-alaq', 'alaq']],
  [97, ['al-qadr', 'qadr']],
  [98, ['al-bayyinah', 'bayyinah']],
  [99, ['al-zalzalah', 'zalzalah']],
  [100, ['al-adiyat', "al-'adiyat", 'adiyat']],
  [101, ["al-qari'ah", 'al-qariah', 'qariah']],
  [102, ['al-takathur', 'at-takathur', 'takathur']],
  [103, ["al-'asr", 'al-asr', 'asr']],
  [104, ['al-humazah', 'humazah']],
  [105, ['al-fil', 'fil']],
  [106, ['quraisy', 'quraish']],
  [107, ["al-ma'un", 'al-maun', 'maun']],
  [108, ['al-kauthar', 'al-kawthar', 'kauthar']],
  [109, ['al-kafirun', 'kafirun']],
  [110, ['al-nasr', 'an-nasr', 'nasr']],
  [111, ['al-masad', 'al-lahab']],
  [112, ['al-ikhlas', 'ikhlas']],
  [113, ['al-falaq', 'falaq']],
  [114, ['al-nas', 'an-nas', 'nas']],
];

function normalizeSurahKey(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^surah\s+/i, '')
    .replace(/[’'`ʻ]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

const SURAH_LOOKUP = new Map<string, number>();
for (const [num, aliases] of SURAH_LIST) {
  for (const alias of aliases) {
    SURAH_LOOKUP.set(normalizeSurahKey(alias), num);
    SURAH_LOOKUP.set(normalizeSurahKey(alias).replace(/['\- ]/g, ''), num);
  }
}

export function parseQuranReference(sourceLabel: string): QuranReference | null {
  if (!sourceLabel || typeof sourceLabel !== 'string') return null;

  const match = sourceLabel.match(
    /^\s*(?:surah\s+)?(.+?)\s*[:：]\s*(\d+)(?:\s*[–—-]\s*(\d+))?\s*$/i
  );
  if (!match) return null;

  const rawSurah = normalizeSurahKey(match[1]);
  const compactSurah = rawSurah.replace(/['\- ]/g, '');
  const surah = SURAH_LOOKUP.get(rawSurah) ?? SURAH_LOOKUP.get(compactSurah);
  if (!surah) return null;

  const ayahStart = Number.parseInt(match[2], 10);
  const ayahEnd = match[3] ? Number.parseInt(match[3], 10) : ayahStart;
  if (!Number.isFinite(ayahStart) || ayahStart < 1) return null;
  if (!Number.isFinite(ayahEnd) || ayahEnd < ayahStart) return null;

  return {
    surah,
    ayahStart,
    ayahEnd: Math.min(ayahStart + 15, ayahEnd),
  };
}
