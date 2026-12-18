import { useCallback, useEffect, useState } from 'react';
import { type LanguageCode, SUPPORTED_LANGUAGES } from '../i18n/translations';

export type FontScale = 'normal' | 'large' | 'xlarge';
export type ThemeMode =
  | 'light'
  | 'dark'
  | 'black'
  | 'white-gold'
  | 'royal-blue'
  | 'custom';

export interface CustomThemeConfig {
  accentHex: string;
  baseSurface: 'light' | 'dark';
}

const APP_SETTINGS_KEY = 'jannat_ka_safar_app_settings_v1';
export const THEME_STORAGE_KEY = 'jks_theme';
export const CUSTOM_THEME_STORAGE_KEY = 'jks_custom_theme';
export const LANGUAGE_STORAGE_KEY = 'jks_language';
export const GREETING_AUDIO_STORAGE_KEY = 'jks_greeting_farewell_audio';

const DEFAULT_CUSTOM_THEME: CustomThemeConfig = {
  accentHex: '#0f5132',
  baseSurface: 'light',
};

const FONT_SCALE_PERCENT: Record<FontScale, string> = {
  normal: '100%',
  large: '110%',
  xlarge: '118%',
};

const THEME_META_COLORS: Record<Exclude<ThemeMode, 'custom'>, string> = {
  light: '#0f5132',
  dark: '#0d1512',
  black: '#000000',
  'white-gold': '#8f6708',
  'royal-blue': '#143c8c',
};

const CUSTOM_CSS_VAR_KEYS = [
  '--jks-canvas',
  '--jks-card',
  '--jks-inset',
  '--jks-ink',
  '--jks-muted',
  '--jks-line',
  '--jks-brand',
  '--jks-brand-deep',
  '--jks-brand-ink',
  '--jks-on-brand',
  '--jks-gold',
  '--jks-gold-hover',
  '--jks-tint',
  '--jks-danger',
  '--jks-danger-bg',
] as const;

export function isValidThemeMode(val: unknown): val is ThemeMode {
  return (
    val === 'light' ||
    val === 'dark' ||
    val === 'black' ||
    val === 'white-gold' ||
    val === 'royal-blue' ||
    val === 'custom'
  );
}

export function isValidLanguageCode(val: unknown): val is LanguageCode {
  return SUPPORTED_LANGUAGES.some((item) => item.code === val);
}

function normalizeHex(hex: string): string {
  const clean = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toLowerCase();
  return DEFAULT_CUSTOM_THEME.accentHex;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = normalizeHex(hex);
  const r = Number.parseInt(normalized.slice(1, 3), 16);
  const g = Number.parseInt(normalized.slice(3, 5), 16);
  const b = Number.parseInt(normalized.slice(5, 7), 16);
  return { r, g, b };
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${clamp(r).toString(16).padStart(2, '0')}${clamp(g)
    .toString(16)
    .padStart(2, '0')}${clamp(b).toString(16).padStart(2, '0')}`;
}

function relativeLuminance(r: number, g: number, b: number): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function darkenHex(hex: string, factor: number): string {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r * (1 - factor), g * (1 - factor), b * (1 - factor));
}

function lightenHex(hex: string, factor: number): string {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + (255 - r) * factor, g + (255 - g) * factor, b + (255 - b) * factor);
}

function loadFontScale(): FontScale {
  try {
    const raw = window.localStorage.getItem(APP_SETTINGS_KEY);
    if (!raw) return 'normal';
    const parsed = JSON.parse(raw) as { fontScale?: unknown };
    if (
      parsed.fontScale === 'normal' ||
      parsed.fontScale === 'large' ||
      parsed.fontScale === 'xlarge'
    ) {
      return parsed.fontScale;
    }
    return 'normal';
  } catch {
    return 'normal';
  }
}

function loadThemeMode(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidThemeMode(stored) ? stored : 'light';
  } catch {
    return 'light';
  }
}

function loadCustomTheme(): CustomThemeConfig {
  try {
    const raw = window.localStorage.getItem(CUSTOM_THEME_STORAGE_KEY);
    if (!raw) return DEFAULT_CUSTOM_THEME;
    const parsed = JSON.parse(raw) as Partial<CustomThemeConfig>;
    return {
      accentHex: typeof parsed.accentHex === 'string' ? normalizeHex(parsed.accentHex) : '#0f5132',
      baseSurface: parsed.baseSurface === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return DEFAULT_CUSTOM_THEME;
  }
}

function loadLanguage(): LanguageCode {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isValidLanguageCode(stored) ? stored : 'en';
  } catch {
    return 'en';
  }
}

function loadGreetingAudioEnabled(): boolean {
  try {
    const stored = window.localStorage.getItem(GREETING_AUDIO_STORAGE_KEY);
    if (stored === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function applyLanguageToDocument(language: LanguageCode) {
  const root = document.documentElement;
  const info = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  root.lang = info.code;
  root.dir = info.dir;
}

export function applyThemeToDocument(themeMode: ThemeMode, customTheme: CustomThemeConfig) {
  const root = document.documentElement;
  root.dataset.theme = themeMode;

  const isDarkSurface =
    themeMode === 'dark' ||
    themeMode === 'black' ||
    (themeMode === 'custom' && customTheme.baseSurface === 'dark');

  if (isDarkSurface) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  // Clear any previous inline custom color overrides first
  for (const key of CUSTOM_CSS_VAR_KEYS) {
    root.style.removeProperty(key);
  }

  if (themeMode === 'custom') {
    const accent = normalizeHex(customTheme.accentHex);
    const { r, g, b } = hexToRgb(accent);
    const lum = relativeLuminance(r, g, b);
    const brandDeep = darkenHex(accent, 0.24);
    const onBrand = lum > 0.36 ? '#111815' : '#ffffff';

    if (customTheme.baseSurface === 'dark') {
      root.style.setProperty('--jks-canvas', '#0d1117');
      root.style.setProperty('--jks-card', '#151c24');
      root.style.setProperty('--jks-inset', '#10161d');
      root.style.setProperty('--jks-ink', '#eef3f8');
      root.style.setProperty('--jks-muted', '#a3b1c2');
      root.style.setProperty('--jks-line', '#26313f');
      root.style.setProperty('--jks-brand', accent);
      root.style.setProperty('--jks-brand-deep', brandDeep);
      root.style.setProperty('--jks-brand-ink', lum < 0.28 ? lightenHex(accent, 0.45) : accent);
      root.style.setProperty('--jks-on-brand', onBrand);
      root.style.setProperty('--jks-gold', '#d4aa34');
      root.style.setProperty('--jks-gold-hover', '#e0b94a');
      root.style.setProperty('--jks-tint', `rgba(${r}, ${g}, ${b}, 0.16)`);
      root.style.setProperty('--jks-danger', '#f87171');
      root.style.setProperty('--jks-danger-bg', '#b91c1c');
    } else {
      root.style.setProperty('--jks-canvas', '#f7f8fa');
      root.style.setProperty('--jks-card', '#ffffff');
      root.style.setProperty('--jks-inset', '#f1f3f7');
      root.style.setProperty('--jks-ink', '#131a24');
      root.style.setProperty('--jks-muted', '#4c596b');
      root.style.setProperty('--jks-line', '#dce1ea');
      root.style.setProperty('--jks-brand', accent);
      root.style.setProperty('--jks-brand-deep', brandDeep);
      root.style.setProperty('--jks-brand-ink', lum > 0.42 ? darkenHex(accent, 0.35) : accent);
      root.style.setProperty('--jks-on-brand', onBrand);
      root.style.setProperty('--jks-gold', '#c59b27');
      root.style.setProperty('--jks-gold-hover', '#d3a832');
      root.style.setProperty('--jks-tint', `rgba(${r}, ${g}, ${b}, 0.08)`);
      root.style.setProperty('--jks-danger', '#991b1b');
      root.style.setProperty('--jks-danger-bg', '#7f1d1d');
    }
  }

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    const color =
      themeMode === 'custom'
        ? normalizeHex(customTheme.accentHex)
        : THEME_META_COLORS[themeMode];
    themeMeta.setAttribute('content', color);
  }
}

export function useAppSettings() {
  const [fontScale, setFontScaleState] = useState<FontScale>(loadFontScale);
  const [themeMode, setThemeModeState] = useState<ThemeMode>(loadThemeMode);
  const [customTheme, setCustomThemeState] = useState<CustomThemeConfig>(loadCustomTheme);
  const [language, setLanguageState] = useState<LanguageCode>(loadLanguage);
  const [greetingAudioEnabled, setGreetingAudioEnabledState] = useState<boolean>(
    loadGreetingAudioEnabled,
  );

  useEffect(() => {
    document.documentElement.style.fontSize = FONT_SCALE_PERCENT[fontScale];
    try {
      window.localStorage.setItem(APP_SETTINGS_KEY, JSON.stringify({ fontScale }));
    } catch {
      // Ignore storage quota errors
    }
  }, [fontScale]);

  useEffect(() => {
    applyThemeToDocument(themeMode, customTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
      window.localStorage.setItem(CUSTOM_THEME_STORAGE_KEY, JSON.stringify(customTheme));
    } catch {
      // Ignore storage quota errors
    }
  }, [themeMode, customTheme]);

  useEffect(() => {
    applyLanguageToDocument(language);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        GREETING_AUDIO_STORAGE_KEY,
        greetingAudioEnabled ? 'true' : 'false',
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [greetingAudioEnabled]);

  const setFontScale = useCallback((nextScale: FontScale) => {
    setFontScaleState(nextScale);
  }, []);

  const setThemeMode = useCallback((nextTheme: ThemeMode) => {
    setThemeModeState(nextTheme);
  }, []);

  const updateCustomTheme = useCallback((patch: Partial<CustomThemeConfig>) => {
    setCustomThemeState((prev) => ({
      accentHex: patch.accentHex ? normalizeHex(patch.accentHex) : prev.accentHex,
      baseSurface: patch.baseSurface ?? prev.baseSurface,
    }));
    setThemeModeState('custom');
  }, []);

  const setLanguage = useCallback((nextLang: LanguageCode) => {
    setLanguageState(nextLang);
  }, []);

  const setGreetingAudioEnabled = useCallback((enabled: boolean) => {
    setGreetingAudioEnabledState(enabled);
  }, []);

  const resetAppSettings = useCallback(() => {
    setFontScaleState('normal');
    setThemeModeState('light');
    setCustomThemeState(DEFAULT_CUSTOM_THEME);
    setLanguageState('en');
    setGreetingAudioEnabledState(true);
  }, []);

  return {
    fontScale,
    setFontScale,
    themeMode,
    setThemeMode,
    customTheme,
    updateCustomTheme,
    language,
    setLanguage,
    greetingAudioEnabled,
    setGreetingAudioEnabled,
    resetAppSettings,
  };
}
