export const Palette = {
  purple: '#C575F8',
  lime: '#D8FF54',
  ink: '#181818',
  white: '#FFFFFF',
  inkSoft: '#242424',
  inkLine: '#333333',
  muted: '#A3A3A3',
} as const;

export type ThemeColors = {
  background: string;
  surface: string;
  card: string;
  line: string;
  text: string;
  textBody: string;
  textMuted: string;
  accentText: string;
  tagText: string;
  overlay: string;
  onAccent: string;
};

export const Themes: Record<'light' | 'dark', ThemeColors> = {
  dark: {
    background: Palette.ink,
    surface: Palette.inkSoft,
    card: Palette.white,
    line: Palette.inkLine,
    text: Palette.white,
    textBody: '#CFCFCF',
    textMuted: Palette.muted,
    accentText: Palette.lime,
    tagText: Palette.purple,
    overlay: 'rgba(0, 0, 0, 0.65)',
    onAccent: Palette.ink,
  },
  light: {
    background: '#F2F2EE',
    surface: Palette.white,
    card: Palette.white,
    line: '#E2E2DC',
    text: Palette.ink,
    textBody: '#3C3C3C',
    textMuted: '#6E6E6E',
    accentText: '#8A3FD1',
    tagText: '#8A3FD1',
    overlay: 'rgba(24, 24, 24, 0.45)',
    onAccent: Palette.ink,
  },
};
