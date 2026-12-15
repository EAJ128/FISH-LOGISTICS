import { createContext, useContext } from 'react';
import { TA } from './ta';

export type Lang = 'en' | 'ta';
export const LangContext = createContext<Lang>('en');

/** English text is the key. {name} placeholders are filled from vars. Unknown text stays as it is. */
export function useT() {
  const lang = useContext(LangContext);
  return (en: string, vars: Record<string, string | number> = {}) =>
    ((lang === 'ta' && TA[en]) || en).replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m));
}
