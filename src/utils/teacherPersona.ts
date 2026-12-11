import type { VoiceActorName } from '../types/curriculum';

export type TeacherGender = 'male' | 'female';

export interface TeacherPersona {
  name: string;
  shortName: string;
  gender: TeacherGender;
  honorific: string;
  roleLabel: string;
  avatarUrl: string;
  defaultVoice: VoiceActorName;
}

export const USTAZ_ADLI: TeacherPersona = {
  name: 'Ustaz Adli',
  shortName: 'Ustaz Adli',
  gender: 'male',
  honorific: 'Ustaz',
  roleLabel: 'Guru Akhlak · Lelaki',
  avatarUrl: '/src/assets/images/mualim_teacher_portrait_1796961063094.jpg',
  defaultVoice: 'Puck',
};

export const USTAZAH_FATIMAH: TeacherPersona = {
  name: 'Ustazah Fatimah',
  shortName: 'Ustazah Fatimah',
  gender: 'female',
  honorific: 'Ustazah',
  roleLabel: 'Guru Akhlak · Perempuan',
  avatarUrl: '/src/assets/images/ustazah_fatimah_portrait_1796963245973.jpg',
  defaultVoice: 'Zephyr',
};

export function isFemaleVoice(voice: VoiceActorName): boolean {
  return voice === 'Kore' || voice === 'Zephyr';
}

export function getTeacherPersona(voice: VoiceActorName): TeacherPersona {
  return isFemaleVoice(voice) ? USTAZAH_FATIMAH : USTAZ_ADLI;
}

export const VOICE_OPTIONS: Array<{
  id: VoiceActorName;
  label: string;
  gender: TeacherGender;
}> = [
  { id: 'Puck', label: 'Ustaz Adli (Puck · Mesra & Jelas)', gender: 'male' },
  { id: 'Charon', label: 'Ustaz Adli (Charon · Tenang)', gender: 'male' },
  { id: 'Zephyr', label: 'Ustazah Fatimah (Zephyr · Mesra & Jelas)', gender: 'female' },
  { id: 'Kore', label: 'Ustazah Fatimah (Kore · Lembut)', gender: 'female' },
];

export function isArabicDominantText(text: string): boolean {
  const arabicMatches = text.match(/[\u0600-\u06FF]/g) ?? [];
  const latinMatches = text.match(/[A-Za-z]/g) ?? [];
  const totalLetters = arabicMatches.length + latinMatches.length;
  if (arabicMatches.length < 4 || totalLetters === 0) return false;
  return arabicMatches.length / totalLetters >= 0.45;
}
