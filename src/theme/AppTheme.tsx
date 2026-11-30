import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { Themes, ThemeColors } from '@/constants/palette';

type Scheme = 'light' | 'dark';

type AppTheme = {
  scheme: Scheme;
  colors: ThemeColors;
  toggleScheme: () => void;
};

const AppThemeContext = createContext<AppTheme>({
  scheme: 'dark',
  colors: Themes.dark,
  toggleScheme: () => {},
});

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [chosenScheme, setChosenScheme] = useState<Scheme | null>(null);
  const scheme: Scheme = chosenScheme ?? (systemScheme === 'light' ? 'light' : 'dark');

  const value = useMemo(
    () => ({
      scheme,
      colors: Themes[scheme],
      toggleScheme: () => setChosenScheme(scheme === 'dark' ? 'light' : 'dark'),
    }),
    [scheme],
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  return useContext(AppThemeContext);
}
