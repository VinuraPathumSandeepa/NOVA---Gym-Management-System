import { useMemo } from 'react';
import { useAppearance, type ThemePalette } from './use-appearance';

const normalized = (value: string) => value.toLowerCase();
const pageNames = /^(container|page|centerContainer|loadingWrap|carouselContainer)$/i;
const pageColors = new Set(['#f8f9fa', '#fafafa', '#f8fafc', '#f6f8f2', '#f6f8fb', '#f3f6fb', '#ffffff', '#fff']);
const surfaceColors = new Set(['#ffffff', '#fff', '#f9f9f9', '#f8fafc']);
const elevatedColors = new Set(['#f0f0f0', '#f0faf2', '#f5f7fb', '#f3f4f6', '#e9ecef', '#eef2f0', '#f7f9f8', '#f2f2f2', '#f8f9fa']);
const textColors = new Set(['#1a1a1a', '#111827', '#1f2b33', '#25303a', '#1f2937', '#212529', '#11181c', '#0f172a', '#18251c', '#1f252b', '#2b2b2b', '#3a4650']);
const secondaryColors = new Set(['#666666', '#6b7280', '#5f6870', '#687076', '#596b60', '#718478', '#999999', '#8a8a8a']);
const borderColors = new Set(['#e9ecef', '#e5e7eb', '#e2e8f0', '#dddddd', '#f0f0f0', '#d9e4dc', '#eeeeee', '#e8e8e8', '#e6edf2', '#e7ecf3', '#e5edd8', '#e3e9ef', '#dfe3e7', '#e6edf6']);
const cardNames = /(^card$|Card$|^reviewCard$|^bigCard$)/;

function themedStyle(name: string, base: Record<string, any>, palette: ThemePalette, dark: boolean) {
  const result = { ...base };
  for (const [property, value] of Object.entries(base)) {
    if (typeof value !== 'string') continue;
    const color = normalized(value);
    if (property === 'backgroundColor') {
      if (dark && color === '#e8f8eb') result[property] = '#193A22';
      else if (dark && (color === '#eef4ff' || color === '#eef3ff')) result[property] = palette.elevated;
      else if (dark && (color === '#f8d7da' || color === '#fff7f7' || color === '#fff1f0')) result[property] = '#3A2427';
      else if (dark && (color === '#fef3c7' || color === '#fff3cd')) result[property] = '#45391C';
      else if (dark && color === '#dcfce7') result[property] = '#21452C';
      else if (dark && color === '#fee2e2') result[property] = '#472727';
      else if (dark && color === '#dff4cd') result[property] = '#21452C';
      else if (pageNames.test(name) && pageColors.has(color)) result[property] = palette.background;
      else if (surfaceColors.has(color)) result[property] = palette.surface;
      else if (elevatedColors.has(color)) result[property] = palette.elevated;
      else if (color === '#f0f4f1') result[property] = palette.background;
    } else if (property === 'color') {
      if (textColors.has(color)) result[property] = palette.text;
      else if (secondaryColors.has(color)) result[property] = palette.secondary;
      else if (dark && color === '#1a9e2e') result[property] = palette.accent;
      else if (dark && color === '#856404') result[property] = '#F4C568';
      else if (dark && color === '#e53935') result[property] = '#FF7772';
      else if (dark && color === '#1d5e12') result[property] = palette.accent;
    } else if (property.toLowerCase().includes('border') && property.toLowerCase().includes('color')) {
      if (borderColors.has(color)) result[property] = palette.border;
      else if (dark && color === '#ffd7d5') result[property] = '#67403E';
    }
  }
  if (dark && 'shadowOpacity' in result) result.shadowOpacity = 0;
  if (dark && 'elevation' in result) result.elevation = 0;
  if (cardNames.test(name) && !('borderWidth' in result)) {
    result.borderWidth = 1;
    result.borderColor = palette.border;
  }
  return result;
}

export function useThemedStyles<T extends Record<string, any>>(base: T): T {
  const { palette, scheme } = useAppearance();
  return useMemo(() => Object.fromEntries(
    Object.entries(base).map(([name, style]) => [name, themedStyle(name, style, palette, scheme === 'dark')]),
  ) as T, [base, palette, scheme]);
}
