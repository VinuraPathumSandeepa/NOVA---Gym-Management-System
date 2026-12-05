import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AppearancePreference = 'light' | 'dark' | 'system';
export type ThemePalette = {
  background: string; surface: string; elevated: string; border: string;
  text: string; secondary: string; muted: string; input: string; accent: string;
};

const STORAGE_KEY = 'nova.appearance.preference';
export const palettes: Record<'light' | 'dark', ThemePalette> = {
  light: {
    background: '#F0F4F1', surface: '#FFFFFF', elevated: '#F7FAF8',
    border: '#D9E4DC', text: '#18251C', secondary: '#596B60',
    muted: '#718478', input: '#F5FAF6', accent: '#2ECC40',
  },
  dark: {
    background: '#101713', surface: '#1C2720', elevated: '#243229',
    border: '#34453A', text: '#F0F5F1', secondary: '#A6B8AC',
    muted: '#8CA295', input: '#243229', accent: '#49D55D',
  },
};

type AppearanceContextValue = {
  preference: AppearancePreference;
  scheme: 'light' | 'dark';
  palette: ThemePalette;
  setPreference: (value: AppearancePreference) => void;
  ready: boolean;
};
const AppearanceContext = createContext<AppearanceContextValue | null>(null);

export function AppearanceProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, updatePreference] = useState<AppearancePreference>('system');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (active && (stored === 'light' || stored === 'dark' || stored === 'system')) updatePreference(stored);
      })
      .catch(() => {})
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const setPreference = useCallback((value: AppearancePreference) => {
    updatePreference(value);
    AsyncStorage.setItem(STORAGE_KEY, value).catch(() => {});
  }, []);
  const scheme = preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;
  const context = useMemo(() => ({ preference, scheme, palette: palettes[scheme], setPreference, ready }), [preference, scheme, setPreference, ready]);
  return <AppearanceContext.Provider value={context}>{children}</AppearanceContext.Provider>;
}

export function useAppearance() {
  const context = useContext(AppearanceContext);
  if (!context) throw new Error('AppearanceProvider is missing');
  return context;
}
