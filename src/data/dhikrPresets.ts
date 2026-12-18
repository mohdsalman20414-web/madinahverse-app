export type DhikrId =
  | 'subhanallah'
  | 'alhamdulillah'
  | 'allahuakbar'
  | 'astaghfirullah'
  | 'durood'
  | 'custom';

export type TargetPreset = '33' | '99' | '100' | '1000' | 'open' | 'custom';

export type TasbeehStyleMode = 'beads' | 'digital' | 'blind';

export type BeadStringSize = 33 | 99;

export interface DhikrOption {
  id: DhikrId;
  label: string;
  arabic: string;
  meaning: string;
}

export const DHIKR_OPTIONS: DhikrOption[] = [
  {
    id: 'subhanallah',
    label: 'SubhanAllah',
    arabic: 'سُبْحَانَ اللَّهِ',
    meaning: 'Glory be to Allah',
  },
  {
    id: 'alhamdulillah',
    label: 'Alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    meaning: 'All praise is due to Allah',
  },
  {
    id: 'allahuakbar',
    label: 'Allahu Akbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    meaning: 'Allah is the Greatest',
  },
  {
    id: 'astaghfirullah',
    label: 'Astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    meaning: 'I seek forgiveness from Allah',
  },
  {
    id: 'durood',
    label: 'Durood-e-Pak',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    meaning: 'O Allah, send blessings upon Muhammad ﷺ',
  },
  {
    id: 'custom',
    label: 'Custom Zikr',
    arabic: 'ذِكْرُ اللَّهِ',
    meaning: 'Your personal Zikr or Durood phrase',
  },
];

export const TARGET_PRESETS: Array<{ id: TargetPreset; label: string }> = [
  { id: '33', label: '33' },
  { id: '99', label: '99' },
  { id: '100', label: '100' },
  { id: '1000', label: '1000' },
  { id: 'open', label: 'Open' },
  { id: 'custom', label: 'Custom' },
];

export function getDhikrById(id: DhikrId, customText?: string): DhikrOption {
  const match = DHIKR_OPTIONS.find((item) => item.id === id) ?? DHIKR_OPTIONS[0];
  if (id === 'custom' && customText && customText.trim().length > 0) {
    return {
      ...match,
      label: customText.trim(),
      arabic: 'ذِكْرُ اللَّهِ',
      meaning: 'Custom Zikr saved on your device',
    };
  }
  return match;
}

export function resolveTargetValue(preset: TargetPreset, customTarget: number): number | null {
  if (preset === '33') return 33;
  if (preset === '99') return 99;
  if (preset === '100') return 100;
  if (preset === '1000') return 1000;
  if (preset === 'open') return null;
  return customTarget >= 1 ? customTarget : 33;
}
